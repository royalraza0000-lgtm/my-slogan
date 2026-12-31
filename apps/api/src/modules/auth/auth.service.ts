import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { randomBytes } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { MembershipRole } from "@prisma/client";
import { PrismaService } from "../../database/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { SignupDto } from "./dto/signup.dto";

const PASSWORD_ROUNDS = 12;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {
    if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET must be configured in production");
    }
  }

  async signup(input: SignupDto) {
    const email = input.email.trim().toLowerCase();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException("An account with this email already exists");

    const passwordHash = await hash(input.password, PASSWORD_ROUNDS);
    const baseSlug = input.organizationName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "workspace";
    const slug = `${baseSlug}-${randomBytes(4).toString("hex")}`;

    try {
      const created = await this.prisma.$transaction(async (tx) => {
        const organization = await tx.organization.create({
          data: { name: input.organizationName.trim(), slug },
        });
        const user = await tx.user.create({
          data: {
            email,
            fullName: input.fullName.trim(),
            passwordHash,
          },
        });
        const membership = await tx.membership.create({
          data: {
            organizationId: organization.id,
            userId: user.id,
            role: MembershipRole.OWNER,
          },
        });
        return { organization, user, membership };
      });

      return this.createSession(created.user, created.organization, created.membership.role);
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
        throw new ConflictException("An account with this email already exists");
      }
      throw error;
    }
  }

  async login(input: LoginDto) {
    const email = input.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { memberships: { include: { organization: true }, orderBy: { createdAt: "asc" } } },
    });

    if (!user || !user.isActive || !(await compare(input.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const membership = user.memberships[0];
    if (!membership) {
      throw new UnauthorizedException("This account is not assigned to a workspace");
    }

    return this.createSession(user, membership.organization, membership.role);
  }

  private async createSession(
    user: { id: string; email: string; fullName: string },
    organization: { id: string; name: string; slug: string },
    role: MembershipRole,
  ) {
    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      orgId: organization.id,
      role,
    });

    if (!accessToken) throw new InternalServerErrorException("Could not create session");
    return {
      accessToken,
      tokenType: "Bearer",
      expiresIn: "15m",
      user: { id: user.id, email: user.email, fullName: user.fullName },
      organization: { id: organization.id, name: organization.name, slug: organization.slug },
      role,
    };
  }
}

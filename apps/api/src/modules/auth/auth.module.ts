import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { randomBytes } from "node:crypto";
import { PrismaModule } from "../../database/prisma.module";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? randomBytes(32).toString("hex"),
      signOptions: { expiresIn: "15m" },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}

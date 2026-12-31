import { Module } from "@nestjs/common";
import { HealthController } from "./health/health.controller";
import { PrismaModule } from "./database/prisma.module";
import { CallsModule } from "./modules/calls/calls.module";
import { AuthModule } from "./modules/auth/auth.module";

@Module({
  imports: [PrismaModule, AuthModule, CallsModule],
  controllers: [HealthController],
})
export class AppModule {}

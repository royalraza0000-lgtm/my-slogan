import { Module } from "@nestjs/common";
import { HealthController } from "./health/health.controller";
import { PrismaModule } from "./database/prisma.module";
import { CallsModule } from "./modules/calls/calls.module";

@Module({
  imports: [PrismaModule, CallsModule],
  controllers: [HealthController],
})
export class AppModule {}

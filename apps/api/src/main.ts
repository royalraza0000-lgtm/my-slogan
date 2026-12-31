import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

function getAllowedOrigins(value: string | undefined): Set<string> {
  const configured = value?.split(",").map((origin) => origin.trim()).filter(Boolean);
  const origins = configured?.length ? configured : ["http://localhost:3000"];

  return new Set(
    origins.map((origin) => {
      try {
        const parsed = new URL(origin);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          throw new Error("Only HTTP(S) origins are supported");
        }
        return parsed.origin;
      } catch {
        throw new Error(`Invalid WEB_APP_URL origin: ${origin}`);
      }
    }),
  );
}

function getPort(value: string | undefined): number {
  const port = Number(value ?? 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("API_PORT/PORT must be an integer between 1 and 65535");
  }
  return port;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const allowedOrigins = getAllowedOrigins(process.env.WEB_APP_URL);

  app.setGlobalPrefix("api/v1");
  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (error: Error | null, allow?: boolean) => void,
    ) => {
      // Requests without an Origin header are non-browser/server-to-server requests.
      callback(null, !origin || allowedOrigins.has(origin));
    },
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = getPort(process.env.API_PORT ?? process.env.PORT);
  await app.listen(port, "0.0.0.0");
  console.log(`MY SLOGAN API listening on port ${port}`);
}

bootstrap().catch((error: unknown) => {
  console.error("MY SLOGAN API failed to start:", error);
  process.exitCode = 1;
});

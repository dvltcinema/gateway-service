import "./observability/tracing";

import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './core/app.module';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from "@nestjs/swagger";
import { getCorsConfig, getValidationPipeConfig } from "./core/config";
import cookieParser from "cookie-parser";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);
  const logger = new Logger();

  app.use(cookieParser(config.getOrThrow<string>("COOKIES_SECRET")));

  app.useGlobalPipes(new ValidationPipe(getValidationPipeConfig()));

  app.enableCors(getCorsConfig(config));

  //Swagger init
  const swaggerConfig =
    new DocumentBuilder()
      .setTitle('DevoltonCinema API')
      .setDescription('API Gateway for Devolton Cinema microservices.')
      .setVersion('1.0.0')
      .addBearerAuth()
      .build();

  const swaggerDocs: OpenAPIObject = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("/docs", app, swaggerDocs, { yamlDocumentUrl: "/openapi.yaml" });

  const PORT = config.getOrThrow<number>('HTTP_PORT');
  const HOST = config.getOrThrow<string>('HTTP_HOST');

  await app.listen(PORT);
  logger.log(`🚀 Gateway running on ${HOST}`);
  logger.log(`📄 Swagger: ${HOST}/docs`);
}

bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

declare const process: {
  env: {
    PORT?: string;
  };
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port: number = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  await app.listen(port);
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DomainExceptionFilter } from './modules/shared/filters/domain-exception.filter';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './modules/shared/presentation/interceptors/response.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Mi API NestJS')
    .setDescription('Documentación generada con Swagger')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token',
    )

    
    .build();

    

  const document = SwaggerModule.createDocument(app, config);

  app.enableCors({
    origin: 'http://localhost:3001', // Next.js
    credentials: true,
  });

  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     whitelist: true,
  //     forbidNonWhitelisted: true,
  //     transform: true,
  //   }),
  // );

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // 👈 Esto es crucial
      transformOptions: {
        enableImplicitConversion: true, // 👈 Esto también
      },
      whitelist: true, // Opcional: remueve propiedades no decoradas
    }),
  );


  
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new DomainExceptionFilter());

  

  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

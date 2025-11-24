import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.enableCors({
		origin: '*', // Tighten in production
		credentials: true,
	});

	const port = process.env.PORT || 4000;
	await app.listen(port);
	console.log(`🚀 Backend running on http://localhost:${port}`);
	console.log(`📍 Health check: http://localhost:${port}/health`);
}
bootstrap();

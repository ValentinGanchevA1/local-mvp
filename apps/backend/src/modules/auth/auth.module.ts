import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TwilioService } from './twilio.service';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from '../users/users.module';

@Module({
	imports: [
		ThrottlerModule.forRoot({
			ttl: 300, // 5 minutes
			limit: 3, // 3 OTP requests
		}),
		JwtModule.register({
			secret: process.env.JWT_SECRET || 'freeact-super-secret-2025',
			signOptions: { expiresIn: '7d' },
		}),
		UsersModule,
	],
	controllers: [AuthController],
	providers: [AuthService, TwilioService],
	exports: [AuthService],
})
export class AuthModule {}

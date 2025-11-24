import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ThrottlerGuard } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
	constructor(private auth: AuthService) {}

	@Post('send-otp')
	@UseGuards(ThrottlerGuard)
	async sendOtp(@Body('phone') phone: string) {
		await this.auth.sendOtp(phone);
		return { success: true };
	}

	@Post('verify-otp')
	async verifyOtp(@Body() body: { phone: string; code: string }) {
		return this.auth.verifyOtp(body.phone, body.code);
	}
}

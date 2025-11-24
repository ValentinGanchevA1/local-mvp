import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TwilioService } from './twilio.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
	constructor(
		private twilio: TwilioService,
		private jwt: JwtService,
		private users: UsersService,
	) {}

	async sendOtp(phone: string): Promise<void> {
		// E.164 validation handled by class-validator
		await this.twilio.sendOtp(phone);
	}

	async verifyOtp(phone: string, code: string): Promise<{ token: string; isNewUser: boolean }> {
		const isValid = await this.twilio.verifyOtp(phone, code);
		if (!isValid) throw new UnauthorizedException('Invalid OTP');

		let user = await this.users.findByPhone(phone);
		const isNewUser = !user;

		if (!user) {
			user = await this.users.create({ phone, isVisible: true });
		}

		const token = this.jwt.sign({ sub: user.id, phone });

		return { token, isNewUser };
	}
}

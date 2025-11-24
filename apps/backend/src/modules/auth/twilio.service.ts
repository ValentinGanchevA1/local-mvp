import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Twilio from 'twilio';

@Injectable()
export class TwilioService {
	private client: Twilio.Twilio;

	constructor(private config: ConfigService) {
		this.client = Twilio(
			config.get('TWILIO_ACCOUNT_SID'),
			config.get('TWILIO_AUTH_TOKEN'),
		);
	}

	async sendOtp(phone: string): Promise<void> {
		await this.client.verify.v2
			.services(this.config.get('TWILIO_VERIFY_SID'))
			.verifications.create({ to: phone, channel: 'sms' });
	}

	async verifyOtp(phone: string, code: string): Promise<boolean> {
		const result = await this.client.verify.v2
			.services(this.config.get('TWILIO_VERIFY_SID'))
			.verificationChecks.create({ to: phone, code });

		return result.status === 'approved';
	}
}

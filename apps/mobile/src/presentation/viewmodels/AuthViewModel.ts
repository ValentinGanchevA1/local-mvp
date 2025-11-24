import { create } from 'zustand';
import { api } from '../../infrastructure/api';
import { socketService } from '../../infrastructure/socket';
import { LocationService } from '../../infrastructure/location/LocationService';

interface AuthState {
	phone: string;
	isLoading: boolean;
	error: string | null;

	sendOtp: (phone: string) => Promise<void>;
	verifyOtp: (code: string) => Promise<void>;
}

export const useAuth = create<AuthState>((set, get) => ({
	phone: '',
	isLoading: false,
	error: null,

	sendOtp: async (phone: string) => {
		set({ isLoading: true, error: null, phone });
		try {
			await api.post('/auth/send-otp', { phone });
		} catch (err) {
			set({ error: 'Failed to send OTP' });
		} finally {
			set({ isLoading: false });
		}
	},

	verifyOtp: async (code: string) => {
		set({ isLoading: true, error: null });
		try {
			const { token, isNewUser } = await api.post('/auth/verify-otp', {
				phone: get().phone,
				code,
			});

			await SecureStore.setItemAsync('jwt', token);
			socketService.connect(token);
			await LocationService.start(); // Immediately start broadcasting location

			// Navigate to ProfileSetup if new user, else Map
		} catch (err) {
			set({ error: 'Invalid OTP' });
		} finally {
			set({ isLoading: false });
		}
	},
}));

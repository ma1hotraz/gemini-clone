import { create } from 'zustand';

export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  otpSent: false,
  step: 'phone',
  phone: '',

  sendOtp: (phone) => {
    set({ otpSent: true, step: 'otp', phone });
    setTimeout(() => {
      console.log(`OTP sent to ${phone}`);
    }, 1000);
  },

  verifyOtp: (otp, onSuccess) => {
    const { phone } = get();
    setTimeout(() => {
      const mockUser = { phone, id: Date.now() };
      localStorage.setItem('user', JSON.stringify(mockUser));
      set({ user: mockUser, step: 'phone', otpSent: false, phone: '' });
      if (onSuccess) onSuccess();
    }, 1000);
  },

  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, otpSent: false, step: 'phone', phone: '' });
  },

  resetStep: () => {
    set({ step: 'phone', otpSent: false, phone: '' });
  },
}));

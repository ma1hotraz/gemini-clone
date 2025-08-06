import React from 'react';
import PhoneLoginForm from '../components/auth/PhoneLoginForm';
import OTPForm from '../components/auth/OTPForm';
import { useAuthStore } from '../store/authStore';
import { Bot, Sparkles } from 'lucide-react';

const AuthPage = () => {
  const { step, otpSent } = useAuthStore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </div>
              </div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Gemini Clone
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {step === 'phone' ? 'Sign in with your phone number' : 'Enter the OTP sent to your phone'}
            </p>
          </div>
          
          {step === 'phone' ? <PhoneLoginForm /> : <OTPForm />}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

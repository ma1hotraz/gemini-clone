import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Shield, ArrowRight, CheckCircle } from 'lucide-react';

const schema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

const OTPForm = () => {
  const { phone, verifyOtp } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    verifyOtp(data.otp, () => {
      toast.success('Login successful!');
      navigate('/dashboard');
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Enter the OTP sent to <strong className="text-blue-600 dark:text-blue-400">{phone}</strong>
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          <Shield className="w-4 h-4 inline mr-2" />
          OTP Code
        </label>
        <input
          {...register('otp')}
          type="text"
          inputMode="numeric"
          maxLength={6}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-center text-lg font-mono tracking-widest"
          placeholder="Enter 6-digit OTP"
        />
        {errors.otp && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
            {errors.otp.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 font-medium flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        <CheckCircle className="w-4 h-4" />
        <span>Verify & Continue</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default OTPForm;

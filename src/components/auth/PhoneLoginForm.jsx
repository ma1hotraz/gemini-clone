import React, { useEffect, useState } from 'react';
import { fetchCountriesWithDialCodes } from '../../utils/countryUtils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'react-toastify';
import { Phone, Globe, ArrowRight } from 'lucide-react';

const phoneSchema = z.object({
  countryCode: z.string().min(1, 'Please select a country code'),
  phone: z.string().min(6, 'Phone number must be at least 6 digits').regex(/^\d+$/, 'Phone number must contain only digits'),
});

const PhoneLoginForm = () => {
  const { sendOtp } = useAuthStore();
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(phoneSchema),
  });

  useEffect(() => {
    const loadCountries = async () => {
      try {
        const result = await fetchCountriesWithDialCodes();
        setCountries(result);
      } catch (error) {
        console.error('Error loading countries:', error);
        toast.error('Failed to load countries');
      }
    };
    loadCountries();
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);
    const fullNumber = `${data.countryCode}${data.phone}`;
    
    try {
      sendOtp(fullNumber);
      toast.success('OTP sent successfully!');
    } catch (error) {
      toast.error('Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          <Globe className="w-4 h-4 inline mr-2" />
          Country Code
        </label>
        <div className="relative">
          <select 
            {...register('countryCode')} 
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country.code} value={country.dialCode}>
                {country.name} ({country.dialCode})
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <div className="w-4 h-4 border-r-2 border-b-2 border-gray-400 transform rotate-45"></div>
          </div>
        </div>
        {errors.countryCode && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
            {errors.countryCode.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          <Phone className="w-4 h-4 inline mr-2" />
          Phone Number
        </label>
        <input 
          {...register('phone')} 
          type="tel"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          placeholder="Enter your phone number"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
            {errors.phone.message}
          </p>
        )}
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Sending OTP...</span>
          </>
        ) : (
          <>
            <span>Send OTP</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};

export default PhoneLoginForm;

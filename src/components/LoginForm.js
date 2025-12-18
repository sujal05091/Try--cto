import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import InputField from './InputField';
import FormButton from './FormButton';

const LoginForm = ({ onSubmit, isLoading, onValidation }) => {
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Validate form
  useEffect(() => {
    const isValid = validateForm(true);
    onValidation(isValid);
  }, [formData, onValidation]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const validateForm = (silent = false) => {
    const newErrors = {};

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email or phone number is required';
    } else {
      const isEmail = formData.emailOrPhone.includes('@');
      if (isEmail && !validateEmail(formData.emailOrPhone)) {
        newErrors.emailOrPhone = 'Please enter a valid email address';
      } else if (!isEmail && !validatePhone(formData.emailOrPhone)) {
        newErrors.emailOrPhone = 'Please enter a valid phone number (10+ digits)';
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!silent) {
      setErrors(newErrors);
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData(prev => ({
      ...prev,
      [name]: newValue,
    }));

    if (touched[name]) {
      const newErrors = { ...errors };
      if (name === 'emailOrPhone') {
        if (!value.trim()) {
          newErrors.emailOrPhone = 'Email or phone number is required';
        } else {
          const isEmail = value.includes('@');
          if (isEmail && !validateEmail(value)) {
            newErrors.emailOrPhone = 'Please enter a valid email address';
          } else if (!isEmail && !validatePhone(value)) {
            newErrors.emailOrPhone = 'Please enter a valid phone number (10+ digits)';
          } else {
            delete newErrors.emailOrPhone;
          }
        }
      } else if (name === 'password') {
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
      }
      setErrors(newErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
      setSuccessMessage('Login successful! Redirecting...');
      setFormData({
        emailOrPhone: '',
        password: '',
        rememberMe: false,
      });
      setTouched({});
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' });
    }
  };

  return (
    <div className="w-full animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-8 animate-slideDown">
        <div className="inline-block mb-4 p-3 bg-gradient-to-br from-orange-100 to-red-100 rounded-full">
          <span className="text-3xl">🍔</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          FoodExpress
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Your favorite food, delivered to your door
        </p>
      </div>

      {/* Form Container */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 animate-slideUp"
      >
        {/* Success Message */}
        {successMessage && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg animate-slideDown">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-green-700 text-sm">{successMessage}</p>
          </div>
        )}

        {/* Error Message */}
        {errors.submit && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-red-700 text-sm">{errors.submit}</p>
          </div>
        )}

        {/* Email/Phone Field */}
        <div className="animate-slideUp animation-delay-100">
          <InputField
            icon={Mail}
            label="Email or Phone"
            name="emailOrPhone"
            type="text"
            placeholder="your@email.com or 98XXXXXXXX"
            value={formData.emailOrPhone}
            onChange={handleInputChange}
            onBlur={handleBlur}
            error={touched.emailOrPhone && errors.emailOrPhone}
            required
          />
        </div>

        {/* Password Field */}
        <div className="animate-slideUp animation-delay-200">
          <div className="relative">
            <InputField
              icon={Lock}
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              onBlur={handleBlur}
              error={touched.password && errors.password}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200 mt-1"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between animate-slideUp animation-delay-300">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              className="w-4 h-4 accent-orange-500 rounded cursor-pointer transition-all duration-200"
            />
            <span className="text-sm text-gray-700 group-hover:text-orange-600 transition-colors duration-200">
              Remember me
            </span>
          </label>
          <a
            href="#forgot-password"
            onClick={(e) => {
              e.preventDefault();
              alert('Forgot password feature would be implemented here');
            }}
            className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors duration-200"
          >
            Forgot password?
          </a>
        </div>

        {/* Login Button */}
        <FormButton
          isLoading={isLoading}
          disabled={Object.keys(errors).length > 0 && Object.keys(touched).length > 0}
          text="Login"
          loadingText="Logging in..."
        />

        {/* Sign Up Link */}
        <div className="text-center animate-slideUp animation-delay-400">
          <p className="text-gray-600 text-sm">
            Don't have an account?{' '}
            <a
              href="#signup"
              onClick={(e) => {
                e.preventDefault();
                alert('Sign up feature would be implemented here');
              }}
              className="font-semibold text-orange-600 hover:text-orange-700 transition-colors duration-200"
            >
              Sign up
            </a>
          </p>
        </div>

        {/* Divider with Social Login Placeholder */}
        <div className="relative my-8 animate-slideUp animation-delay-500">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-4 animate-slideUp animation-delay-500">
          <button
            type="button"
            className="py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 text-gray-700 font-medium text-sm flex items-center justify-center gap-2 hover:shadow-md"
            onClick={() => alert('Google login would be implemented here')}
          >
            <span>Google</span>
          </button>
          <button
            type="button"
            className="py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 text-gray-700 font-medium text-sm flex items-center justify-center gap-2 hover:shadow-md"
            onClick={() => alert('Apple login would be implemented here')}
          >
            <span>Apple</span>
          </button>
        </div>
      </form>

      {/* Footer */}
      <p className="text-center text-gray-500 text-xs mt-6 animate-fadeIn animation-delay-600">
        By logging in, you agree to our{' '}
        <a href="#terms" className="text-orange-600 hover:underline">
          Terms of Service
        </a>{' '}
        and{' '}
        <a href="#privacy" className="text-orange-600 hover:underline">
          Privacy Policy
        </a>
      </p>
    </div>
  );
};

export default LoginForm;

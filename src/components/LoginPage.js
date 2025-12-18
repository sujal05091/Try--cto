import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import LoginForm from './LoginForm';
import AnimatedBackground from './AnimatedBackground';
import foodDeliveryAnimation from '../animations/food-delivery.json';

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const handleFormValidation = (isValid) => {
    setIsFormValid(isValid);
  };

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Login data:', formData);
      // Backend integration point
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 overflow-hidden relative">
      {/* Animated background elements */}
      <AnimatedBackground />

      <div className="relative z-20 flex flex-col lg:flex-row items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 py-8">
        {/* Left side - Animation (hidden on mobile, shown on lg) */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center mb-8 lg:mb-0">
          <div className="w-full max-w-sm">
            <Lottie
              animationData={foodDeliveryAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Right side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="w-full max-w-md">
            <LoginForm
              onSubmit={handleSubmit}
              isLoading={isLoading}
              onValidation={handleFormValidation}
            />
          </div>
        </div>
      </div>

      {/* Mobile animation - shown on mobile, hidden on lg */}
      <div className="lg:hidden absolute top-0 left-0 right-0 h-48 z-10 opacity-30">
        <Lottie
          animationData={foodDeliveryAnimation}
          loop={true}
          autoplay={true}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default LoginPage;

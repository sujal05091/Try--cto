import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient blob 1 */}
      <div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-orange-300 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
      ></div>

      {/* Animated gradient blob 2 */}
      <div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"
      ></div>

      {/* Animated gradient blob 3 */}
      <div
        className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-red-300 to-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"
      ></div>

      {/* Floating food emojis */}
      <div className="absolute top-10 left-10 text-4xl animate-float opacity-40">🍕</div>
      <div className="absolute top-20 right-20 text-3xl animate-float opacity-30 animation-delay-1000">
        🍗
      </div>
      <div className="absolute bottom-20 left-1/4 text-3xl animate-float opacity-40 animation-delay-2000">
        🍜
      </div>
      <div className="absolute bottom-10 right-1/4 text-4xl animate-float opacity-30 animation-delay-3000">
        🍔
      </div>
      <div className="absolute top-1/3 right-10 text-3xl animate-float opacity-25 animation-delay-1500">
        🍱
      </div>

      {/* Animated lines for decoration */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent opacity-30"></div>
    </div>
  );
};

export default AnimatedBackground;

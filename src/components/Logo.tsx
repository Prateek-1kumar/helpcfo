import React from 'react';

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon - Circular G */}
      <div className="relative">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12"
        >
          {/* Outer Circle */}
          <circle
            cx="24"
            cy="24"
            r="23"
            fill="url(#logoGradient)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          {/* Letter G */}
          <path
            d="M24 8C15.1634 8 8 15.1634 8 24C8 32.8366 15.1634 40 24 40C29.5228 40 34.4183 37.0411 37.0711 32.7639L32.2426 29.4142C30.5858 31.9706 27.4853 33.6569 24 33.6569C18.8497 33.6569 14.6569 29.4641 14.6569 24.2138C14.6569 18.9635 18.8497 14.7707 24 14.7707C27.0706 14.7707 29.7793 16.1265 31.5147 18.2426H24V24.4285H38C38 15.1634 30.8366 8 24 8Z"
            fill="white"
          />

          {/* Gradient Definition */}
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#4a7c59" />
              <stop offset="50%" stopColor="#2d5d5a" />
              <stop offset="100%" stopColor="#1a4a47" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Logo Text */}
      <div className="text-white font-bold text-2xl md:text-3xl tracking-tight">
        HELPCFO
      </div>
    </div>
  );
};

export default Logo;

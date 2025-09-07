import React from 'react';

const GeometricPatterns = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle Mesh Background Lines - Exactly as shown in image */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="meshLines" patternUnits="userSpaceOnUse" width="80" height="80">
            <path d="M0,0 L80,80 M0,80 L80,0" stroke="white" strokeWidth="1" />
            <path d="M40,0 L40,80 M0,40 L80,40" stroke="white" strokeWidth="0.5" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#meshLines)" />
      </svg>

      {/* Flowing Diagonal Lines - Subtle background texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.3]"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-200,300 Q400,200 800,400 T1600,300 T2200,500"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M-100,500 Q500,400 1000,600 T1800,500 T2300,700"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M0,700 Q600,600 1200,800 T2000,700 T2400,900"
          stroke="white"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Precise 8x8 Dotted Pattern - Top Right (exactly positioned) */}
      <div className="absolute top-20 right-24 lg:top-28 lg:right-40 xl:top-20 xl:right-48">
        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={`top-${i}`}
              className="w-1.5 h-1.5 bg-white rounded-full opacity-70"
            />
          ))}
        </div>
      </div>

      {/* Precise 8x8 Dotted Pattern - Bottom Left (exactly positioned) */}
      <div className="absolute bottom-24 left-24 lg:bottom-32 lg:left-70 xl:bottom-30 xl:left-88">
        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={`bottom-${i}`}
              className="w-1.5 h-1.5 bg-white rounded-full opacity-50"
            />
          ))}
        </div>
      </div>

      {/* Additional subtle geometric accents */}
      <div className="absolute top-1/3 right-1/4 w-3 h-3 border border-white opacity-10 rotate-45 hidden xl:block"></div>
      <div className="absolute bottom-1/3 left-1/5 w-2 h-2 bg-white opacity-8 rounded-full hidden xl:block"></div>
    </div>
  );
};

export default GeometricPatterns;

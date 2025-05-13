
import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  withText?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', withText = true, className = '' }) => {
  const sizeClasses = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12',
    large: 'h-16 w-16'
  };

  const textSizeClasses = {
    small: 'text-lg',
    medium: 'text-xl',
    large: 'text-2xl'
  };

  return (
    <Link to="/" className={`flex items-center ${className}`}>
      <img
        src="/public/lovable-uploads/5ffb30aa-68c4-4666-8b0f-877e67093d32.png"
        alt="Breizhteam Connections Logo"
        className={`${sizeClasses[size]}`}
      />
      {withText && (
        <div className="ml-2">
          <span className={`font-bold ${textSizeClasses[size]} text-breizhteam-black`}>
            Breizhteam
          </span>
          <span className={`font-normal ${textSizeClasses[size]} text-breizhteam-orange ml-1`}>
            Connections
          </span>
        </div>
      )}
    </Link>
  );
};

export default Logo;

import React from 'react';

interface CornerCutButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
  backgroundColor?: string;
  textColor?: string;
}

const CornerCutButton: React.FC<CornerCutButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  style,
  backgroundColor,
  textColor,
}) => {
  // Determine text color class
  const textColorClass = textColor ? '' : 'text-white';
  
  // Determine background classes
  const getBackgroundClasses = () => {
    if (backgroundColor) {
      return '';
    }
    return 'bg-gradient-to-r from-brand via-red-800 to-brand bg-[length:200%_100%] hover:bg-[length:200%_100%] hover:bg-[position:200%_0]';
  };

  const baseClasses = `inline-block text-center overflow-hidden rounded-none font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${textColorClass} ${getBackgroundClasses()}`;
  
  const sizeClasses = {
    sm: 'min-w-[100px] py-[12px] px-[16px] text-sm',
    md: 'min-w-[180px] py-[18px] px-[24px] text-lg',
    lg: 'min-w-[200px] py-[20px] px-[32px] text-xl'
  };

  const variantClasses = {
    primary: backgroundColor ? '' : 'bg-gradient-to-r from-brand via-red-800 to-brand',
    secondary: backgroundColor ? '' : 'bg-gradient-to-r from-gray-600 via-gray-700 to-gray-600'
  };

  const clipPathStyle = {
    clipPath: 'polygon(24% 0, 88% 0, 100% 0, 100% 77%, 100% 100%, 0 100%, 0 80%, 0 30%, 7% 0)'
  };

  // Custom styles for background and text color
  const customStyles = {
    ...clipPathStyle,
    ...(backgroundColor && { backgroundColor }),
    ...(textColor && { color: textColor }),
    ...style
  };


  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      style={customStyles}
    >
      <span>{children}</span>
      {icon && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
};

export default CornerCutButton;

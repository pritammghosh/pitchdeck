import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "transition-all duration-200 flex items-center justify-center gap-2 font-medium";
  
  const variants = {
    // Solid Black Pill
    primary: "px-6 py-2.5 rounded-full bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
    // Outline Pill
    secondary: "px-6 py-2.5 rounded-full border-2 border-gray-200 bg-white text-gray-900 hover:border-gray-900 hover:bg-gray-50",
    // Subtle
    ghost: "px-4 py-2 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100",
    // Circular Icon
    icon: "w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 shadow-sm"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
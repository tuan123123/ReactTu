import React from 'react'

interface Props {
  children: React.ReactNode;
  color?: string;
  onClick: () => void;
  className?: string;
}


const Button = ({ children, color = 'primary', onClick, className = '' }: Props) => {
  return (
    <button
      className={`btn btn-${color} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
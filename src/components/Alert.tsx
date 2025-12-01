import React from 'react'

interface Props {
  children?: React.ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  onClose?: () => void;
}

const Alert = ({ children, color = 'warning', onClose }: Props) => {
  return (
    <div className={"alert alert-" + color} role="alert">
      <div className="alert-content">{children}</div>
      {onClose && (
        <button
          aria-label="Close"
          className="btn btn-sm btn-light"
          onClick={onClose}
          style={{ marginLeft: '8px' }}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
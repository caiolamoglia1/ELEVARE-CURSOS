import React from 'react';
import clsx from 'clsx';

const Input = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  containerClassName = '',
  ...props
}) => {
  const inputClasses = clsx(
    'w-full px-4 py-2 bg-background text-text-primary border rounded-lg transition-colors focus:outline-none focus:ring-2',
    error
      ? 'border-error focus:border-error focus:ring-error'
      : 'border-text-secondary border-opacity-30 focus:border-secondary focus:ring-secondary',
    leftIcon && 'pl-10',
    rightIcon && 'pr-10',
    props.disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <div className={clsx('w-full', containerClassName)}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
            {leftIcon}
          </div>
        )}
        
        <input className={inputClasses} {...props} />
        
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
            {rightIcon}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
      
      {!error && helperText && (
        <p className="mt-1 text-sm text-text-secondary">{helperText}</p>
      )}
    </div>
  );
};

export const Textarea = ({
  label,
  error,
  helperText,
  className = '',
  containerClassName = '',
  rows = 4,
  ...props
}) => {
  const textareaClasses = clsx(
    'w-full px-4 py-2 bg-background text-text-primary border rounded-lg transition-colors focus:outline-none focus:ring-2 resize-none',
    error
      ? 'border-error focus:border-error focus:ring-error'
      : 'border-text-secondary border-opacity-30 focus:border-secondary focus:ring-secondary',
    props.disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <div className={clsx('w-full', containerClassName)}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <textarea className={textareaClasses} rows={rows} {...props} />

      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
      
      {!error && helperText && (
        <p className="mt-1 text-sm text-text-secondary">{helperText}</p>
      )}
    </div>
  );
};

export const Select = ({
  label,
  error,
  helperText,
  options = [],
  className = '',
  containerClassName = '',
  ...props
}) => {
  const selectClasses = clsx(
    'w-full px-4 py-2 bg-background text-text-primary border rounded-lg transition-colors focus:outline-none focus:ring-2 appearance-none cursor-pointer',
    error
      ? 'border-error focus:border-error focus:ring-error'
      : 'border-text-secondary border-opacity-30 focus:border-secondary focus:ring-secondary',
    props.disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <div className={clsx('w-full', containerClassName)}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <div className="relative">
        <select className={selectClasses} {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            className="w-5 h-5 text-text-secondary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
      
      {!error && helperText && (
        <p className="mt-1 text-sm text-text-secondary">{helperText}</p>
      )}
    </div>
  );
};

export default Input;

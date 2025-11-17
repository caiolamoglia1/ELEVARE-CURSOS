import React from 'react';
import clsx from 'clsx';
import { gerarCorAvatar, obterIniciais } from '../../utils/helpers';

const Avatar = ({
  src,
  alt,
  nome,
  size = 'md',
  showOnline = false,
  online = false,
  className = ''
}) => {
  const sizes = {
    xs: 'w-8 h-8 text-xs',
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-20 h-20 text-xl',
    '2xl': 'w-24 h-24 text-2xl'
  };

  const corFundo = gerarCorAvatar(nome || alt);
  const iniciais = obterIniciais(nome || alt);

  return (
    <div className={clsx('relative inline-block', className)}>
      <div
        className={clsx(
          'rounded-full flex items-center justify-center font-bold overflow-hidden',
          sizes[size]
        )}
        style={{
          backgroundColor: src ? 'transparent' : corFundo
        }}
      >
        {src ? (
          <img
            src={src}
            alt={alt || nome}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="text-white">{iniciais}</span>
        )}
      </div>

      {showOnline && (
        <span
          className={clsx(
            'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background',
            online ? 'bg-success' : 'bg-text-secondary'
          )}
        />
      )}
    </div>
  );
};

export default Avatar;

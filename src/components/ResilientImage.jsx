import { useState } from 'react';
import { Server } from 'lucide-react';

export function ResilientImage({ src, alt, className = '', fallbackTitle }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-200 flex flex-col items-center justify-center p-8 text-center ${className}`}
      >
        <Server className="w-8 h-8 text-neutral-500 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-neutral-700">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

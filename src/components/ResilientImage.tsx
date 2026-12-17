import {useEffect, useState, type CSSProperties} from 'react';
import {ImageIcon} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}

export function ResilientImage({src, alt, className = '', style}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        style={style}
        className={`flex flex-col items-center justify-center bg-slate-50 border border-slate-200 text-slate-400 p-6 min-h-40 ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-2 text-slate-300" />
        <span className="text-xs font-medium text-slate-500 text-center">
          {alt || 'Image non sélectionnée'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'Visuel landing page'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={style}
      className={className}
    />
  );
}

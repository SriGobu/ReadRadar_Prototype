interface AvatarProps {
  initials: string;
  color: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

export function Avatar({ initials, color, size = 'md', className = '' }: AvatarProps) {
  return (
    <div className={`${sizes[size]} ${color} rounded-lg flex items-center justify-center font-semibold text-white shrink-0 ${className}`}>
      {initials}
    </div>
  );
}

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  glow?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32',
  '2xl': 'w-44 h-44',
};

export default function Logo({ size = 'md', glow = false, className = '' }: LogoProps) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {glow && (
        <div className="absolute inset-0 rounded-full bg-teal-400/20 blur-2xl scale-150 pointer-events-none" />
      )}
      <img
        src="/ChatGPT_Image_Jun_12,_2026,_11_01_49_PM.png"
        alt="In Him Daily"
        className={`relative object-contain ${sizeMap[size]} ${glow ? 'drop-shadow-lg' : ''}`}
      />
    </div>
  );
}

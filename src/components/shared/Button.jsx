import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  // Terracotta #D97757 with Charcoal #1E241E achieves 5.07:1 WCAG AA contrast
  primary:
    'bg-[#D97757] text-[#1E241E] hover:bg-[#E28769] active:scale-[0.985]',
  sage:
    'bg-[#3A4D39] text-[#FAF8F5] hover:bg-[#263425] active:scale-[0.985]',
  outline:
    'border border-[#1E241E]/25 bg-transparent text-[#1E241E] hover:border-[#3A4D39] hover:bg-[#3A4D39] hover:text-[#FAF8F5] active:scale-[0.985]',
  outlineLight:
    'border border-[#FAF8F5]/40 bg-transparent text-[#FAF8F5] hover:border-[#FAF8F5] hover:bg-[#FAF8F5]/10 active:scale-[0.985]',
  subtle:
    'bg-[#ECEFE9] text-[#1E241E] hover:bg-[#DFE5DA] active:scale-[0.985]',
  ghost:
    'bg-transparent text-[#1E241E] hover:bg-[#ECEFE9] active:scale-[0.985]',
};

const SIZE_CLASSES = {
  sm: 'min-h-[42px] px-4 py-2 text-[13px]',
  md: 'min-h-[46px] px-5 py-2.5 text-sm',
  lg: 'min-h-[52px] px-7 py-3.5 text-[15px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  external = false,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClass =
    'inline-flex items-center justify-center gap-2.5 rounded-[6px] font-semibold tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-200 disabled:opacity-45 disabled:pointer-events-none select-none';
  const combined = `${baseClass} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={combined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {children}
    </button>
  );
}

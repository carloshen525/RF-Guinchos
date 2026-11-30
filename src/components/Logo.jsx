export default function Logo({ size = 'normal', className = '' }) {
  const heightClass =
    size === 'large'
      ? 'h-16 sm:h-20'
      : size === 'small'
        ? 'h-9'
        : 'h-11 sm:h-14';

  return (
    <img
      src="/images/logo-rf-guinchos.png"
      alt="RF Guinchos — Guincho RF em Santo André"
      className={`${heightClass} w-auto object-contain select-none ${className}`}
      draggable={false}
    />
  );
}

import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  withTagline?: boolean;
  className?: string;
}

export default function Logo({ withTagline = false, className = '' }: LogoProps) {
  return (
    <Link href="/" aria-label="BITnWIT home" className={`inline-flex flex-col ${className}`}>
      <div className="dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-xl transition-colors">
        <Image
          src="/bitnwit-logo-transparent.png"
          alt="BITnWIT"
          width={1919}
          height={820}
          priority
          unoptimized
          className="h-9 w-auto object-contain object-left"
        />
      </div>
      {withTagline && (
        <span className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-slate-500">
          Innovate <span className="text-navy">• Build</span>{' '}
          <span className="text-red">• Solve</span>
        </span>
      )}
    </Link>
  );
}

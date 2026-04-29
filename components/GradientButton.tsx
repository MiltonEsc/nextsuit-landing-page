import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function GradientButton({ children, href, onClick, className = "" }: Props) {
  const baseClasses = `inline-flex items-center justify-center px-8 py-3 rounded-full text-white font-semibold transition-all duration-300 bg-gradient-modern hover:shadow-[0_0_30px_rgba(138,43,226,0.4)] transform hover:-translate-y-1 ${className}`;
  
  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }
  
  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
}

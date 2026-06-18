'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({ className }: BreadcrumbsProps) {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const paths = pathname.split('/').filter(Boolean);

  const formatPath = (path: string) => {
    return path
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center space-x-2 text-sm text-white/70", className)}>
      <Link
        href="/"
        className="flex items-center gap-1 hover:text-white transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      {paths.map((path, index) => {
        const url = `/${paths.slice(0, index + 1).join('/')}`;
        const isLast = index === paths.length - 1;

        return (
          <div key={path} className="flex items-center space-x-2">
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            {isLast ? (
              <span className="text-secondary font-medium" aria-current="page">
                {formatPath(path)}
              </span>
            ) : (
              <Link
                href={url}
                className="hover:text-white transition-colors"
              >
                {formatPath(path)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

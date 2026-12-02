import { Loader2, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CandyLock({ className }: { className?: string }) {
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <Lock className="absolute h-full w-full" strokeWidth={1.5} />
      <Loader2 className="absolute h-1/2 w-1/2 animate-spin-slow text-primary/70" />
    </div>
  );
}

import { Card, CardContent } from '@/common/components/ui/card';
import { cn } from '@/common/lib/utils';

type StatCardProps = {
  label: string;
  value: string;
  emphasize?: boolean;
};

export function StatCard({ label, value, emphasize = false }: StatCardProps) {
  return (
    <Card className={cn('py-0', emphasize && 'bg-primary text-white ring-primary/50')}>
      <CardContent className="p-4">
        <span
          className={cn(
            'mb-2 block text-xs font-semibold text-muted-foreground',
            emphasize && 'text-white/70',
          )}
        >
          {label}
        </span>
        <strong className="block text-xl leading-tight font-semibold">{value}</strong>
      </CardContent>
    </Card>
  );
}

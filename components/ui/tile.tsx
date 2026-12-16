import { cn } from "@/lib/utils";

type TileProps = React.HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'li' | 'section';
};

export function Tile({
  as: Comp = 'div',
  className,
  ...props
}: TileProps) {
  return <Comp className={cn('rounded-xl bg-card text-card-foreground', className)} {...props} />
}
import { cn } from "@/lib/utils";
import { CLINIC } from "@/lib/clinic-data";

export function ToothIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 5.5c-1.6-1.2-3.4-1.9-5-1.5C4.6 4.6 3.5 7 4 9.8c.3 1.8 1 3.2 1.4 5 .4 1.9.6 5.2 2.3 5.2 1.6 0 1.5-2.4 2-4.2.3-1.1.9-1.8 2.3-1.8s2 .7 2.3 1.8c.5 1.8.4 4.2 2 4.2 1.7 0 1.9-3.3 2.3-5.2.4-1.8 1.1-3.2 1.4-5 .5-2.8-.6-5.2-3-5.8-1.6-.4-3.4.3-5 1.5z" />
    </svg>
  );
}

export function ClinicLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <ToothIcon className="size-5" />
      </span>
      <span className="truncate font-display text-lg font-semibold text-foreground">
        {CLINIC.name}
      </span>
    </span>
  );
}

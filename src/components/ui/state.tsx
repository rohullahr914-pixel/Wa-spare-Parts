import { AlertTriangle, PackageSearch } from "lucide-react";

export function LoadingSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: cards }).map((_, index) => (
        <div
          className="h-[360px] animate-pulse rounded-[26px] border border-white/10 bg-white/[0.045] p-4"
          key={index}
        >
          <div className="h-44 rounded-2xl bg-white/10" />
          <div className="mt-6 h-4 w-2/3 rounded bg-white/10" />
          <div className="mt-4 h-3 w-full rounded bg-white/8" />
          <div className="mt-3 h-3 w-4/5 rounded bg-white/8" />
          <div className="mt-8 h-10 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title = "No results found",
  description = "Adjust the filters or search term to find matching inventory.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.045] px-6 py-12 text-center">
      <PackageSearch className="mx-auto h-10 w-10 text-[#c9a14a]" />
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-300">{description}</p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#d4212d]/30 bg-[#d4212d]/10 p-4 text-sm text-red-100">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff8b92]" />
      <p>{message}</p>
    </div>
  );
}

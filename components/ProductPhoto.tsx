import Image from "next/image";

type Props = { label: string; priority?: boolean; testId?: string };

/** The 4:3 frame holds its space before the image loads. */
export function ProductPhoto({ label, priority = false, testId }: Props) {
  return (
    <div className="relative aspect-photo w-full bg-neutral-100">
      <Image
        src="/photo-placeholder.svg"
        alt={label}
        data-testid={testId}
        fill
        unoptimized
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}

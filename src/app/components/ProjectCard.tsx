import Image from "next/image";

interface ProjectCardProps {
  title: string;
  image: string;
  tag: string;
  description: string;
  tech: string[];
  onClick?: () => void;
}

export default function ProjectCard({
  title,
  image,
  tag,
  description,
  tech,
  onClick,
}: ProjectCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-xl border border-[var(--color-card-border)] bg-[var(--color-card)] overflow-hidden transition-all duration-300 hover:border-[var(--color-accent)] hover:shadow-[0_0_24px_-4px_rgba(30,64,175,0.25)] hover:scale-[1.02]"
    >
      <div className="relative w-full overflow-hidden bg-black/40 transition-[padding] duration-500 ease-out p-0 group-hover:p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden transition-[border-radius] duration-500 ease-out rounded-none group-hover:rounded-lg">
          {/* Cover layer: fills card, fades out on hover */}
          <Image
            src={image}
            alt={`${title} screenshot`}
            fill
            className="object-cover transition-opacity duration-500 ease-out opacity-100 group-hover:opacity-0"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Contain layer: shows full image, fades in on hover */}
          <Image
            src={image}
            alt=""
            fill
            aria-hidden
            className="object-contain transition-opacity duration-500 ease-out opacity-0 group-hover:opacity-100"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <p className="mb-2 text-xs font-medium tracking-wide uppercase text-[var(--color-muted)]">
          {tag}
        </p>
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-[var(--color-muted)]">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--color-card-border)] bg-transparent px-3 py-1 text-xs text-[var(--color-muted)] transition-colors duration-200 group-hover:border-[var(--color-accent)]/40 group-hover:text-[var(--color-accent-light)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

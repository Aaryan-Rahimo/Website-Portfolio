interface SocialIconProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export default function SocialIcon({
  href,
  label,
  children,
}: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-white/70 transition-all duration-200 hover:text-[#1e40af] hover:scale-110"
    >
      {children}
    </a>
  );
}

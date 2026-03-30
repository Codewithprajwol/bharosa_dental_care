import { LucideIcon } from "lucide-react";

interface IconWrapperProps {
  Icon: LucideIcon;
  variant?: "default" | "service" | "why" | "value";
  className?: string;
}

export default function IconWrapper({
  Icon,
  variant = "default",
  className = "",
}: IconWrapperProps) {
  const variants = {
    // For "why choose us" section - subtle, professional
    default:
      "w-10 h-10 text-primary-light flex-shrink-0 stroke-[1.5]",

    // For service cards - larger, prominent
    service:
      "w-12 h-12 text-primary mb-4 stroke-[1.5] group-hover:text-primary-light transition-colors duration-300",

    // For why choose us - compact, clean
    why: "w-8 h-8 text-primary flex-shrink-0 stroke-[1.5]",

    // For core values section - circular background with icon
    value:
      "w-10 h-10 text-white stroke-[1.5]",
  };

  const baseClass = variants[variant];

  if (variant === "value") {
    return (
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-light shadow-lg shadow-primary/30">
        <Icon className={`${baseClass} ${className}`} />
      </div>
    );
  }

  return (
    <Icon className={`${baseClass} ${className}`} />
  );
}

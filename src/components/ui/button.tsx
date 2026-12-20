import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

type Props = ComponentProps<"button"> & {
  variant?: "primary" | "plain" | "outline" | "soft" | "danger";
  cta?: boolean;
  pending?: boolean;
};

export function Button({
  variant = "primary", cta, pending, className = "", type = "button", disabled, children, ...attrs
}: Props) {
  return (
    <button
      {...attrs}
      type={type}
      className={`control ${variant} ${className}`}
      data-critical=""
      data-cta={cta || undefined}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
    >
      {pending && <LoaderCircle aria-hidden className="spin" size={20} />}
      {children}
    </button>
  );
}

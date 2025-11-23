"use client";

import { Button as GluestackButton, ButtonText } from "../components/ui/button";

export interface ButtonProps extends Omit<React.ComponentProps<typeof GluestackButton>, "children"> {
  variant?: "solid" | "outline" | "link" | "ghost";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
}

export function Button({
  variant = "solid",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <GluestackButton variant={variant} size={size} {...props}>
      <ButtonText>{children}</ButtonText>
    </GluestackButton>
  );
}

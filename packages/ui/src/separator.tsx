"use client";

import { Divider } from "../components/ui/divider";

export interface SeparatorProps extends React.ComponentProps<typeof Divider> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({ orientation = "horizontal", ...props }: SeparatorProps) {
  return <Divider orientation={orientation} {...props} />;
}

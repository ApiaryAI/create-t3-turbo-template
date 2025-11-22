"use client";

import { FormControlLabel, FormControlLabelText } from "@gluestack-ui/themed";

export interface LabelProps extends React.ComponentProps<typeof FormControlLabel> {
  children: React.ReactNode;
}

export function Label({ children, ...props }: LabelProps) {
  return (
    <FormControlLabel {...props}>
      <FormControlLabelText>{children}</FormControlLabelText>
    </FormControlLabel>
  );
}

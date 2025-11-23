"use client";

import { Input as GluestackInput, InputField } from "../components/ui/input";

export interface InputProps extends Omit<React.ComponentProps<typeof GluestackInput>, "children"> {
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export function Input({ type, value, onChange, placeholder, ...props }: InputProps) {
  return (
    <GluestackInput {...props}>
      <InputField 
        type={type} 
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </GluestackInput>
  );
}

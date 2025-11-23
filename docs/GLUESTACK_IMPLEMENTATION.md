# Gluestack UI Implementation Guide

## Overview

This guide explains how Gluestack UI is implemented in this project, following the same pattern as the original shadcn/ui setup. The goal is to have a unified component library that works for both Next.js (web) and Expo (mobile).

## Current State

### ✅ Already Set Up

1. **GluestackProvider** - Wraps the app in `apps/nextjs/src/app/layout.tsx`
2. **Next.js Adapter** - `@gluestack/ui-next-adapter` configured in `next.config.js`
3. **Transpilation** - Gluestack packages are transpiled in `next.config.js`
4. **Base Components** - Button, Input, Label already implemented
5. **Package Structure** - Components exported via `packages/ui/package.json`

### 📦 Package Structure

```
packages/ui/
├── src/
│   ├── index.ts              # Main exports (cn utility, GluestackProvider)
│   ├── button.tsx            # ✅ Gluestack Button wrapper
│   ├── input.tsx             # ✅ Gluestack Input wrapper
│   ├── label.tsx             # ✅ Gluestack Label wrapper
│   ├── gluestack-provider.tsx # ✅ GluestackProvider component
│   ├── dropdown-menu.tsx    # ⚠️ Still uses Radix UI (needs migration)
│   ├── field.tsx             # ⚠️ Uses Tailwind (needs Gluestack version)
│   └── ...
├── package.json              # Exports configuration
└── components.json           # shadcn config (legacy, can be removed)
```

## Original Shadcn Pattern (Commit 3204fbe)

### How Shadcn Was Originally Implemented

The original boilerplate used pure shadcn/ui with Radix UI primitives and Tailwind CSS:

**Original Button Component:**
```typescript
// packages/ui/src/button.tsx (original)
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@acme/ui";

export const buttonVariants = cva(
  "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs",
        destructive: "bg-destructive hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 text-white shadow-xs",
        outline: "bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border shadow-xs",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-xs",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? SlotPrimitive.Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
```

**Original Input Component:**
```typescript
// packages/ui/src/input.tsx (original)
import { cn } from "@acme/ui";

export function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}
```

**Original Label Component:**
```typescript
// packages/ui/src/label.tsx (original)
"use client";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "@acme/ui";

export function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
```

**Key Characteristics of Original Pattern:**
- ✅ Used Radix UI primitives (`radix-ui` package)
- ✅ Tailwind CSS classes for styling
- ✅ `class-variance-authority` (cva) for variant management
- ✅ `tailwind-merge` for className merging
- ✅ `cn()` utility function for combining classes
- ✅ No Gluestack dependencies
- ✅ Web-only (no mobile support)

## Implementation Pattern (Current Gluestack Approach)

### Pattern 1: Wrapper Components (Recommended)

This is the pattern used for Button and Input. It wraps Gluestack components with custom props and TypeScript types, following the same architectural structure as the original shadcn pattern.

**Example: Button Component (Current Gluestack Version)**

```typescript
// packages/ui/src/button.tsx
"use client";

import { Button as GluestackButton, ButtonText } from "@gluestack-ui/themed";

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
```

**Usage:**
```typescript
import { Button } from "@hive-media/ui/button";

<Button variant="solid" size="lg">Click me</Button>
```

**Key Differences from Original:**
- ❌ No `cva` (variants handled by Gluestack)
- ❌ No Tailwind classes (styling handled by Gluestack Style System)
- ✅ Uses Gluestack primitives instead of Radix UI
- ✅ Works on both web and mobile (React Native)
- ✅ Same file structure and export pattern

### Pattern 2: Direct Re-exports

For simple components that don't need customization, you can re-export directly.

**Example: Layout Components**

```typescript
// packages/ui/src/index.ts
export {
  Box,
  Text,
  VStack,
  HStack,
  Center,
  Heading,
} from "@gluestack-ui/themed";
```

**Usage:**
```typescript
import { Box, VStack, Text } from "@hive-media/ui";

<VStack>
  <Text>Hello</Text>
</VStack>
```

## Step-by-Step: Adding a New Gluestack Component

### Step 1: Install the Component Package

```bash
cd packages/ui
pnpm add @gluestack-ui/[component-name]
```

For example:
```bash
pnpm add @gluestack-ui/checkbox
pnpm add @gluestack-ui/select
pnpm add @gluestack-ui/switch
```

### Step 2: Create the Wrapper Component

Create a new file in `packages/ui/src/[component-name].tsx`:

```typescript
// packages/ui/src/checkbox.tsx
"use client";

import { 
  Checkbox as GluestackCheckbox, 
  CheckboxIndicator,
  CheckboxIcon,
  CheckboxLabel 
} from "@gluestack-ui/themed";
import { CheckIcon } from "@gluestack-ui/themed";

export interface CheckboxProps extends Omit<React.ComponentProps<typeof GluestackCheckbox>, "children"> {
  label?: string;
  children?: React.ReactNode;
}

export function Checkbox({
  label,
  children,
  ...props
}: CheckboxProps) {
  return (
    <GluestackCheckbox {...props}>
      <CheckboxIndicator>
        <CheckboxIcon as={CheckIcon} />
      </CheckboxIndicator>
      {label && <CheckboxLabel>{label}</CheckboxLabel>}
      {children}
    </GluestackCheckbox>
  );
}
```

### Step 3: Add Export to package.json

Add the export path to `packages/ui/package.json`:

```json
{
  "exports": {
    ".": "./src/index.ts",
    "./button": "./src/button.tsx",
    "./input": "./src/input.tsx",
    "./checkbox": "./src/checkbox.tsx",  // ← Add this
    // ... other exports
  }
}
```

### Step 4: Add to TranspilePackages (if needed)

If the component package contains JSX/TSX that needs transpiling, add it to `apps/nextjs/next.config.js`:

```javascript
transpilePackages: [
  // ... existing packages
  "@gluestack-ui/checkbox",  // ← Add if needed
],
```

### Step 5: Use in Your App

```typescript
import { Checkbox } from "@hive-media/ui/checkbox";

<Checkbox label="Accept terms" />
```

## Migration Path: Converting Existing Components

### Current Mixed State

- ✅ **Button, Input, Label** - Already using Gluestack
- ⚠️ **Dropdown Menu** - Still uses Radix UI
- ⚠️ **Field** - Uses Tailwind classes, not Gluestack

### Migration Strategy

1. **Identify Gluestack equivalent** - Check if Gluestack has a similar component
2. **Create new wrapper** - Follow Pattern 1 above
3. **Update imports** - Replace old imports with new ones
4. **Test** - Ensure functionality matches
5. **Remove old component** - Delete or deprecate the old file

### Example: Migrating Dropdown Menu

**Current (Radix UI):**
```typescript
import { DropdownMenu } from "@hive-media/ui/dropdown-menu";
```

**Target (Gluestack):**
```typescript
// 1. Install Gluestack Actionsheet or Menu
pnpm add @gluestack-ui/actionsheet

// 2. Create wrapper
// packages/ui/src/actionsheet.tsx
"use client";
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ... } from "@gluestack-ui/themed";

// 3. Update imports in apps
import { Actionsheet } from "@hive-media/ui/actionsheet";
```

## Configuration Files

### next.config.js

Already configured with:
- `@gluestack/ui-next-adapter` - Enables Gluestack in Next.js
- `transpilePackages` - Transpiles Gluestack packages for Webpack
- Gluestack UI packages listed for transpilation

### packages/ui/package.json

Exports are configured for tree-shaking:
```json
{
  "exports": {
    ".": "./src/index.ts",
    "./button": "./src/button.tsx",
    // ... individual component exports
  }
}
```

This allows:
- Tree-shaking (only import what you use)
- Type safety (TypeScript knows about each export)
- Clear import paths (`@hive-media/ui/button`)

## Best Practices

### 1. Always Use "use client" for Interactive Components

```typescript
"use client";  // ← Add this for components with interactivity
```

### 2. Extend Gluestack Props

```typescript
export interface MyComponentProps 
  extends Omit<React.ComponentProps<typeof GluestackComponent>, "children"> {
  // Add custom props here
}
```

### 3. Provide Sensible Defaults

```typescript
export function Button({
  variant = "solid",  // ← Default value
  size = "md",        // ← Default value
  ...props
}: ButtonProps) {
  // ...
}
```

### 4. Use TypeScript Strictly

- Define proper interfaces
- Use `Omit` to exclude conflicting props
- Export types for consumers

### 5. Keep Components Simple

- One component per file
- Focus on wrapping, not complex logic
- Let Gluestack handle the heavy lifting

## Available Gluestack Components

### Already Installed
- ✅ `@gluestack-ui/button`
- ✅ `@gluestack-ui/input`
- ✅ `@gluestack-ui/form-control`
- ✅ `@gluestack-ui/divider`
- ✅ `@gluestack-ui/spinner`
- ✅ `@gluestack-ui/toast`
- ✅ `@gluestack-ui/accordion`
- ✅ `@gluestack-ui/actionsheet`
- ✅ `@gluestack-ui/themed` (main package)

### To Install (as needed)
- `@gluestack-ui/checkbox`
- `@gluestack-ui/radio`
- `@gluestack-ui/switch`
- `@gluestack-ui/select`
- `@gluestack-ui/modal`
- `@gluestack-ui/alert-dialog`
- `@gluestack-ui/popover`
- `@gluestack-ui/tooltip`
- `@gluestack-ui/slider`
- `@gluestack-ui/progress`
- `@gluestack-ui/tabs`
- `@gluestack-ui/card`
- And more... (see [Gluestack UI docs](https://gluestack.io/ui/docs))

## Testing Your Implementation

### 1. Check TypeScript

```bash
cd packages/ui
pnpm typecheck
```

### 2. Test in Next.js

```bash
cd apps/nextjs
pnpm dev
```

Import and use the component:
```typescript
import { YourComponent } from "@hive-media/ui/your-component";
```

### 3. Test in Expo (if applicable)

```bash
cd apps/expo
pnpm dev
```

## Troubleshooting

### Issue: "Module parse failed: Unexpected token"

**Solution:** Add the package to `transpilePackages` in `next.config.js`:

```javascript
transpilePackages: [
  "@gluestack-ui/your-package",
],
```

### Issue: Component not rendering on web

**Solution:** Make sure you're using `@gluestack-ui/themed` (not unstyled packages) and have `@gluestack/ui-next-adapter` configured.

### Issue: TypeScript errors

**Solution:** 
1. Check that the export is in `package.json`
2. Restart TypeScript server
3. Run `pnpm typecheck` to see full errors

## Next Steps

1. **Migrate existing components** - Convert dropdown-menu and field to Gluestack
2. **Add missing components** - Install and wrap commonly used components
3. **Document component APIs** - Add JSDoc comments to each component
4. **Create Storybook** - Document components visually (optional)
5. **Remove shadcn dependencies** - Clean up Radix UI packages once migrated

## Resources

- [Gluestack UI Docs](https://gluestack.io/ui/docs)
- [Gluestack UI Components](https://gluestack.io/ui/docs/components)
- [Next.js Integration](https://gluestack.io/ui/docs/guides/guides/install-nextjs)
- [Expo Integration](https://gluestack.io/ui/docs/guides/guides/install-rn)

---

**Last Updated:** January 2025
**Status:** In Progress - Button, Input, Label migrated. Dropdown Menu and Field pending.


# Gluestack UI Quick Reference

## Shadcn Pattern → Gluestack Pattern

### Component Structure Comparison

#### Shadcn Pattern (Original - Commit 3204fbe)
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

#### Gluestack Pattern (Current)
```typescript
// packages/ui/src/button.tsx
"use client";
import { Button as GluestackButton, ButtonText } from "@gluestack-ui/themed";

export interface ButtonProps 
  extends Omit<React.ComponentProps<typeof GluestackButton>, "children"> {
  variant?: "solid" | "outline" | "link" | "ghost";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
}

export function Button({ variant = "solid", size = "md", children, ...props }: ButtonProps) {
  return (
    <GluestackButton variant={variant} size={size} {...props}>
      <ButtonText>{children}</ButtonText>
    </GluestackButton>
  );
}
```

## Key Differences

| Aspect | Shadcn (Original) | Gluestack (Current) |
|--------|------------------|---------------------|
| **Styling** | Tailwind CSS classes | Gluestack Style System |
| **Base Library** | Radix UI (`radix-ui` package) | Gluestack UI (`@gluestack-ui/themed`) |
| **Variants** | `cva` (class-variance-authority) | Built-in variant system |
| **Composition** | Single element or Radix Slot | Compound components (Button + ButtonText) |
| **Platform** | Web only | Web + React Native |
| **Dependencies** | `radix-ui`, `class-variance-authority`, `tailwind-merge` | `@gluestack-ui/*` packages |
| **Provider** | None (just ThemeProvider) | GluestackProvider required |

## Import Patterns

### Shadcn Style
```typescript
import { Button } from "@hive-media/ui/button";
import { cn } from "@hive-media/ui";
```

### Gluestack Style (Same!)
```typescript
import { Button } from "@hive-media/ui/button";
import { Box, VStack } from "@hive-media/ui";  // Direct re-exports
```

## Component Mapping

| Shadcn Component | Gluestack Equivalent | Status |
|-----------------|---------------------|--------|
| Button | `@gluestack-ui/button` | ✅ Migrated |
| Input | `@gluestack-ui/input` | ✅ Migrated |
| Label | `@gluestack-ui/form-control` | ✅ Migrated |
| Dropdown Menu | `@gluestack-ui/actionsheet` or `@gluestack-ui/menu` | ⚠️ Pending |
| Dialog | `@gluestack-ui/modal` | ⚠️ Not migrated |
| Toast | `@gluestack-ui/toast` | ✅ Available |
| Checkbox | `@gluestack-ui/checkbox` | ⚠️ Not migrated |
| Radio | `@gluestack-ui/radio` | ⚠️ Not migrated |
| Switch | `@gluestack-ui/switch` | ⚠️ Not migrated |
| Select | `@gluestack-ui/select` | ⚠️ Not migrated |
| Card | `@gluestack-ui/card` | ⚠️ Not migrated |

## Common Patterns

### Pattern 1: Simple Wrapper
```typescript
"use client";
import { Component as GluestackComponent } from "@gluestack-ui/themed";

export function Component(props) {
  return <GluestackComponent {...props} />;
}
```

### Pattern 2: Compound Component
```typescript
"use client";
import { 
  Parent as GluestackParent,
  Child as GluestackChild 
} from "@gluestack-ui/themed";

export function Component({ children, ...props }) {
  return (
    <GluestackParent {...props}>
      <GluestackChild>{children}</GluestackChild>
    </GluestackParent>
  );
}
```

### Pattern 3: With Custom Props
```typescript
"use client";
import { Component as GluestackComponent } from "@gluestack-ui/themed";

export interface ComponentProps 
  extends Omit<React.ComponentProps<typeof GluestackComponent>, "children"> {
  customProp?: string;
  children: React.ReactNode;
}

export function Component({ customProp, children, ...props }: ComponentProps) {
  return (
    <GluestackComponent {...props} data-custom={customProp}>
      {children}
    </GluestackComponent>
  );
}
```

## File Checklist

When creating a new Gluestack component:

- [ ] Install package: `pnpm add @gluestack-ui/[component]`
- [ ] Create file: `packages/ui/src/[component].tsx`
- [ ] Add `"use client"` directive
- [ ] Import from `@gluestack-ui/themed`
- [ ] Define TypeScript interface
- [ ] Export component
- [ ] Add to `package.json` exports
- [ ] Add to `transpilePackages` if needed (in `next.config.js`)
- [ ] Test in Next.js app
- [ ] Test in Expo app (if applicable)

## Quick Commands

```bash
# Install a Gluestack component
cd packages/ui
pnpm add @gluestack-ui/[component-name]

# Check TypeScript
pnpm typecheck

# Test in Next.js
cd ../../apps/nextjs
pnpm dev

# Test in Expo
cd ../../apps/expo
pnpm dev
```

## Common Issues & Fixes

### "Module parse failed"
→ Add to `transpilePackages` in `next.config.js`

### "Component not found"
→ Check `package.json` exports

### "Type errors"
→ Restart TypeScript server, run `pnpm typecheck`

### "Not rendering on web"
→ Use `@gluestack-ui/themed`, not unstyled packages

---

**See full guide:** [GLUESTACK_IMPLEMENTATION.md](./GLUESTACK_IMPLEMENTATION.md)


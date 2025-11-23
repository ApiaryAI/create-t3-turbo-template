# Gluestack UI Implementation Path

## Executive Summary

This document outlines the path from the original shadcn/ui setup to a fully Gluestack UI implementation, following the same architectural patterns.

## Current State Analysis

### ✅ What's Already Done

1. **Infrastructure**
   - ✅ GluestackProvider configured in Next.js layout
   - ✅ `@gluestack/ui-next-adapter` in `next.config.js`
   - ✅ Transpilation configured for Gluestack packages
   - ✅ Package exports structure in place

2. **Components Migrated**
   - ✅ Button (`@gluestack-ui/button`)
   - ✅ Input (`@gluestack-ui/input`)
   - ✅ Label (`@gluestack-ui/form-control`)
   - ✅ Toast (`@gluestack-ui/toast`)
   - ✅ GluestackProvider wrapper

3. **Pattern Established**
   - ✅ Wrapper component pattern
   - ✅ TypeScript interfaces
   - ✅ Export structure
   - ✅ Usage examples in codebase

### ⚠️ What Needs Migration

1. **Components Still Using Radix/Tailwind**
   - ⚠️ Dropdown Menu (uses Radix UI)
   - ⚠️ Field (uses Tailwind classes)
   - ⚠️ Separator (may need Gluestack version)
   - ⚠️ Theme (custom implementation, may be fine)

2. **Missing Components**
   - ⚠️ Checkbox
   - ⚠️ Radio
   - ⚠️ Switch
   - ⚠️ Select
   - ⚠️ Modal/Dialog
   - ⚠️ Card
   - ⚠️ Tabs
   - ⚠️ Accordion (installed but not wrapped)
   - ⚠️ Actionsheet (installed but not wrapped)

## Implementation Roadmap

### Phase 1: Complete Core Components (Priority: High)

**Goal:** Migrate all components currently in use

1. **Dropdown Menu → Actionsheet/Menu**
   - [ ] Install `@gluestack-ui/menu` or use existing `@gluestack-ui/actionsheet`
   - [ ] Create wrapper component
   - [ ] Update imports in `auth-showcase.tsx` and other files
   - [ ] Test functionality
   - [ ] Remove Radix UI dependency

2. **Field → Form Control**
   - [ ] Review `@gluestack-ui/form-control` capabilities
   - [ ] Create wrapper matching current API
   - [ ] Update imports in `posts.tsx`
   - [ ] Test form functionality
   - [ ] Remove Tailwind-only field implementation

**Estimated Time:** 2-4 hours

### Phase 2: Add Missing Common Components (Priority: Medium)

**Goal:** Add components that will likely be needed

1. **Checkbox**
   - [ ] Install `@gluestack-ui/checkbox`
   - [ ] Create wrapper
   - [ ] Add to exports

2. **Select**
   - [ ] Install `@gluestack-ui/select`
   - [ ] Create wrapper
   - [ ] Add to exports

3. **Modal/Dialog**
   - [ ] Install `@gluestack-ui/modal`
   - [ ] Create wrapper
   - [ ] Add to exports

4. **Card**
   - [ ] Install `@gluestack-ui/card`
   - [ ] Create wrapper
   - [ ] Add to exports

**Estimated Time:** 3-5 hours

### Phase 3: Wrap Installed Components (Priority: Low)

**Goal:** Create wrappers for already-installed packages

1. **Accordion**
   - [ ] Already installed
   - [ ] Create wrapper component
   - [ ] Add to exports

2. **Actionsheet**
   - [ ] Already installed
   - [ ] Create wrapper component
   - [ ] Add to exports

**Estimated Time:** 1-2 hours

### Phase 4: Cleanup (Priority: Low)

**Goal:** Remove legacy dependencies and files

1. **Remove Radix UI**
   - [ ] Remove `radix-ui` package
   - [ ] Remove `@radix-ui/react-icons` (or keep if used elsewhere)
   - [ ] Update `package.json`

2. **Remove shadcn Config**
   - [ ] Remove or update `components.json`
   - [ ] Remove unused shadcn utilities

3. **Documentation**
   - [ ] Update README
   - [ ] Add component examples
   - [ ] Create Storybook (optional)

**Estimated Time:** 1-2 hours

## Step-by-Step: Migrating a Component

### Example: Migrating Dropdown Menu

#### Step 1: Research Gluestack Alternative

Check Gluestack docs for equivalent:
- Actionsheet: https://gluestack.io/ui/docs/components/actionsheet
- Menu: https://gluestack.io/ui/docs/components/menu

**Decision:** Use Actionsheet for mobile-first, Menu for web-first, or both.

#### Step 2: Install Package

```bash
cd packages/ui
pnpm add @gluestack-ui/actionsheet
# or
pnpm add @gluestack-ui/menu
```

#### Step 3: Check Current Usage

```bash
grep -r "dropdown-menu" apps/nextjs
```

Find all places using the component to understand the API.

#### Step 4: Create Wrapper

```typescript
// packages/ui/src/actionsheet.tsx
"use client";

import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicatorWrapper,
  ActionsheetDragIndicator,
  ActionsheetItem,
  ActionsheetItemText,
  ActionsheetFlatList,
  ActionsheetScrollView,
  ActionsheetSectionList,
  ActionsheetSectionHeaderText,
  ActionsheetIcon,
  ActionsheetIndicatorWrapper,
} from "@gluestack-ui/themed";

// Match the API of the old dropdown-menu
export function ActionsheetMenu({ children, ...props }) {
  // Implementation
}
```

#### Step 5: Update Exports

```json
// packages/ui/package.json
{
  "exports": {
    "./actionsheet": "./src/actionsheet.tsx"
  }
}
```

#### Step 6: Update Imports

```typescript
// Before
import { DropdownMenu } from "@hive-media/ui/dropdown-menu";

// After
import { ActionsheetMenu } from "@hive-media/ui/actionsheet";
```

#### Step 7: Test

- [ ] Test in Next.js app
- [ ] Test in Expo app (if applicable)
- [ ] Verify TypeScript types
- [ ] Check accessibility
- [ ] Test responsive behavior

#### Step 8: Remove Old Component

```bash
rm packages/ui/src/dropdown-menu.tsx
# Update package.json exports
```

## Quick Start: Adding a New Component

### Template

```typescript
// packages/ui/src/[component-name].tsx
"use client";

import { 
  Component as GluestackComponent,
  ComponentChild as GluestackChild 
} from "@gluestack-ui/themed";

export interface ComponentProps 
  extends Omit<React.ComponentProps<typeof GluestackComponent>, "children"> {
  // Custom props
  children?: React.ReactNode;
}

export function Component({ 
  children,
  ...props 
}: ComponentProps) {
  return (
    <GluestackComponent {...props}>
      {children && <GluestackChild>{children}</GluestackChild>}
    </GluestackComponent>
  );
}
```

### Checklist

- [ ] Install package: `pnpm add @gluestack-ui/[component]`
- [ ] Create wrapper file
- [ ] Add TypeScript interface
- [ ] Export component
- [ ] Add to `package.json` exports
- [ ] Add to `transpilePackages` if needed
- [ ] Test in Next.js
- [ ] Test in Expo (if applicable)
- [ ] Update documentation

## Testing Strategy

### Unit Testing (Future)

```typescript
// packages/ui/src/__tests__/button.test.tsx
import { render } from "@testing-library/react";
import { Button } from "../button";

test("renders button", () => {
  const { getByText } = render(<Button>Click me</Button>);
  expect(getByText("Click me")).toBeInTheDocument();
});
```

### Integration Testing

1. **Next.js App**
   - Import component
   - Use in a page
   - Check browser console for errors
   - Verify styling

2. **Expo App**
   - Import component
   - Use in a screen
   - Check Metro bundler
   - Test on device/simulator

### Manual Testing Checklist

- [ ] Component renders
- [ ] Props work correctly
- [ ] Styling looks correct
- [ ] Responsive behavior
- [ ] Accessibility (keyboard navigation, screen readers)
- [ ] TypeScript types are correct
- [ ] No console errors

## Success Criteria

### Phase 1 Complete When:
- ✅ All components in use are migrated
- ✅ No Radix UI dependencies in active components
- ✅ All imports updated
- ✅ App works in Next.js
- ✅ App works in Expo

### Full Migration Complete When:
- ✅ All common components available
- ✅ Radix UI removed
- ✅ Documentation complete
- ✅ TypeScript strict mode passes
- ✅ No console warnings

## Timeline Estimate

- **Phase 1:** 2-4 hours (Core migration)
- **Phase 2:** 3-5 hours (Common components)
- **Phase 3:** 1-2 hours (Wrap existing)
- **Phase 4:** 1-2 hours (Cleanup)

**Total:** 7-13 hours for complete migration

## Resources

- [Full Implementation Guide](./GLUESTACK_IMPLEMENTATION.md)
- [Quick Reference](./GLUESTACK_QUICK_REFERENCE.md)
- [Gluestack UI Docs](https://gluestack.io/ui/docs)
- [Component Library](https://gluestack.io/ui/docs/components)

---

**Status:** Phase 1 - In Progress
**Last Updated:** January 2025


# Complete Migration Guide: Shadcn → Gluestack UI

## 🎯 Migration Status

**Overall Progress: 3/8 Core Components (37.5% Complete)**

| Component | Status | Notes |
|-----------|--------|-------|
| ✅ Button | **COMPLETE** | Fully migrated to Gluestack |
| ✅ Input | **COMPLETE** | Fully migrated to Gluestack |
| ✅ Label | **COMPLETE** | Fully migrated to Gluestack |
| ⚠️ Dropdown Menu | **PENDING** | Still uses Radix UI |
| ⚠️ Field | **PENDING** | Still uses Tailwind classes |
| ❓ Separator | **UNKNOWN** | Need to verify usage |
| ❓ Toast | **UNKNOWN** | Need to verify implementation |
| ❓ Theme | **UNKNOWN** | May need updates |

## Overview

This guide provides step-by-step instructions to migrate from shadcn/ui (Radix UI + Tailwind) to Gluestack UI v3, following the same architectural patterns.

**Current Status:** 
- ✅ **Setup Complete** - All infrastructure configured
- ✅ **Core Components Complete** - Button, Input, Label migrated
- ⚠️ **Form Components Pending** - Dropdown Menu and Field need migration

---

## Prerequisites

- ✅ Next.js 16+ (App Router)
- ✅ TypeScript
- ✅ pnpm (or npm/yarn)
- ✅ Existing shadcn/ui setup

---

## Step 1: Install Gluestack UI Core Dependencies ✅ COMPLETE

> **Status:** ✅ This step is already complete. All packages are installed.

### 1.1 Install Core Packages ✅

```bash
cd packages/ui
pnpm add @gluestack-ui/themed@latest @gluestack-ui/config@latest
pnpm add @gluestack-style/react@latest react-native-web@latest react-native-svg@13.4.0
```

### 1.2 Install Next.js Adapter ✅ COMPLETE

> **Status:** ✅ Already installed. `@gluestack/ui-next-adapter` is in `apps/nextjs/package.json`

```bash
cd ../../apps/nextjs
pnpm add @gluestack/ui-next-adapter@latest
```

### 1.3 Install Component Packages (as needed)

**⚠️ IMPORTANT: Initialize Gluestack UI First!**

Before adding components, you need to initialize Gluestack UI in your project:

```bash
cd packages/ui
# Initialize Gluestack UI (required before adding components)
npx gluestack-ui@latest init --use-pnpm
```

This will:
- Set up the Gluestack UI configuration
- Create necessary config files
- Prepare your project for components

**Option A: Use Gluestack UI CLI to Add All Components** ⭐ **RECOMMENDED**

**Step 1: Initialize (if not done already)**
```bash
cd packages/ui
npx gluestack-ui@latest init --use-pnpm
```

**Step 2: Add All Components**
```bash
# After initialization, add all components
npx gluestack-ui@latest add --all --use-pnpm
```

This is the **official Gluestack UI way** to add all components. It will:
- Add all available component files to your project
- Install necessary npm packages automatically using pnpm
- Set up components in the correct directory structure

**Important:** By default, the CLI uses **npm**. To use **pnpm** (which your project uses), you **must** add the `--use-pnpm` flag.

**Note:** The CLI will add components to the directory where your `GluestackUIProvider` is located (usually `components/ui` or similar). You can specify a custom path with `--path`:

```bash
# Full command with pnpm and custom path
npx gluestack-ui@latest add --all --use-pnpm --path src/components/ui
```

**Option B: Install All Packages Manually** (Alternative)

If you prefer to install packages directly without using the CLI:

```bash
cd ../../packages/ui
# Install all common Gluestack UI component packages in one command
pnpm add @gluestack-ui/button@latest @gluestack-ui/input@latest @gluestack-ui/form-control@latest @gluestack-ui/checkbox@latest @gluestack-ui/select@latest @gluestack-ui/modal@latest @gluestack-ui/actionsheet@latest @gluestack-ui/menu@latest @gluestack-ui/radio@latest @gluestack-ui/switch@latest @gluestack-ui/card@latest @gluestack-ui/tabs@latest @gluestack-ui/accordion@latest @gluestack-ui/toast@latest
```

**Option C: Install Only What You Need** (Minimal)

**Step 1: Initialize (if not done already)**
```bash
cd packages/ui
npx gluestack-ui@latest init --use-pnpm
```

**Step 2: Add Specific Components**
```bash
# Install only the components you actually use
# For example, if you only need dropdown and field:
npx gluestack-ui@latest add actionsheet menu form-control --use-pnpm
# OR manually install packages:
pnpm add @gluestack-ui/actionsheet@latest @gluestack-ui/menu@latest @gluestack-ui/form-control@latest
```

**Option D: Add Multiple Specific Components via CLI**

**Step 1: Initialize (if not done already)**
```bash
cd packages/ui
npx gluestack-ui@latest init --use-pnpm
```

**Step 2: Add Specific Components**
```bash
# Add specific components using CLI
npx gluestack-ui@latest add button input checkbox select modal --use-pnpm
```

**CLI Options:**
- `--all` - Adds all available components
- `--path <path>` - Custom directory for components (defaults to where GluestackUIProvider is located)
- `--use-pnpm` - Use pnpm as package manager (recommended for your project)
- `--template-only` - Add component files without installing npm packages

**Example with pnpm (for your project):**
```bash
cd packages/ui
npx gluestack-ui@latest add --all --use-pnpm --path src
```

**⚠️ Important:** Without the `--use-pnpm` flag, the CLI will use **npm** by default, which may cause issues in your pnpm workspace.

**Note:** Many packages are already installed. The CLI will update existing ones and add missing ones.

---

## Step 2: Configure Next.js ✅ COMPLETE

> **Status:** ✅ Configuration is complete. `withGluestackUI` is configured and transpilation is set up.

### 2.1 Update `next.config.js` ✅

> **Status:** ✅ Already configured correctly. Your `next.config.js` already has `withGluestackUI` and proper transpilation.

Your config should already have `withGluestackUI`. Verify it looks like this:

```javascript
// apps/nextjs/next.config.js
import { createJiti } from "jiti";
import { withGluestackUI } from "@gluestack/ui-next-adapter";

const jiti = createJiti(import.meta.url);
await jiti.import("./src/env");

/** @type {import("next").NextConfig} */
const config = {
  transpilePackages: [
    "@hive-media/api",
    "@hive-media/auth",
    "@hive-media/db",
    "@hive-media/ui",
    "@hive-media/validators",
    "@expo/html-elements",
    "nativewind",
    "react-native-css-interop",
    // Add Gluestack packages that need transpiling
    "@gluestack-ui/accordion",
    "@gluestack-ui/actionsheet",
    "@gluestack-ui/themed",
    // Add more as you install them
  ],
  typescript: { ignoreBuildErrors: true },
};

export default withGluestackUI(config);
```

### 2.2 Verify GluestackProvider in Layout ✅

> **Status:** ✅ **COMPLETE** - Using the new Gluestack UI provider created by CLI init (Option A)

The project is now using the **new Gluestack UI provider** created by the CLI initialization. This provider:
- ✅ Automatically handles Next.js 15 SSR compatibility
- ✅ Includes built-in theme support (light/dark/system)
- ✅ Wraps components with OverlayProvider and ToastProvider
- ✅ Uses the theme configuration from `components/ui/gluestack-ui-provider/config.ts`

**Current Setup:**
- Provider location: `packages/ui/components/ui/gluestack-ui-provider/index.next15.tsx` (Next.js)
- Provider location: `packages/ui/components/ui/gluestack-ui-provider/index.tsx` (Expo/React Native)
- Exported from: `packages/ui/src/index.ts` as `GluestackProvider`
- Used in: `apps/nextjs/src/app/layout.tsx`

```typescript
// apps/nextjs/src/app/layout.tsx
import { GluestackProvider } from "@hive-media/ui";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GluestackProvider mode="system"> {/* Optional: 'light' | 'dark' | 'system' */}
          {/* Your app */}
        </GluestackProvider>
      </body>
    </html>
  );
}
```

**Note:** The old provider (`packages/ui/src/gluestack-provider.tsx`) is no longer used. The new provider from the CLI is the active one.

---

## Step 3: Migrate Components One by One

### Component Migration Checklist

#### ✅ COMPLETED COMPONENTS

- [x] ✅ **Button** - ✅ **COMPLETE** - Fully migrated to `@gluestack-ui/button`
  - Location: `packages/ui/src/button.tsx`
  - Uses: `@gluestack-ui/themed` Button and ButtonText
  - Status: Working in production

- [x] ✅ **Input** - ✅ **COMPLETE** - Fully migrated to `@gluestack-ui/input`
  - Location: `packages/ui/src/input.tsx`
  - Uses: `@gluestack-ui/themed` Input and InputField
  - Status: Working in production

- [x] ✅ **Label** - ✅ **COMPLETE** - Fully migrated to `@gluestack-ui/form-control`
  - Location: `packages/ui/src/label.tsx`
  - Uses: Gluestack Label component
  - Status: Working in production

#### ⚠️ PENDING COMPONENTS

- [ ] ⚠️ **Dropdown Menu** - ⚠️ **NEEDS MIGRATION** - Still uses Radix UI
  - Current: `packages/ui/src/dropdown-menu.tsx` (Radix UI)
  - Target: `@gluestack-ui/actionsheet` or `@gluestack-ui/menu`
  - Used in: `apps/nextjs/src/app/_components/auth-showcase.tsx` (if used)
  - Priority: **HIGH** - Used in forms

- [ ] ⚠️ **Field** - ⚠️ **NEEDS MIGRATION** - Still uses Tailwind classes
  - Current: `packages/ui/src/field.tsx` (Tailwind + custom)
  - Target: `@gluestack-ui/form-control` (already installed)
  - Used in: `apps/nextjs/src/app/_components/posts.tsx`
  - Priority: **HIGH** - Used in forms

#### ❓ NEEDS VERIFICATION

- [ ] ❓ **Separator** - ❓ **VERIFY** - Check if still needed
  - Location: `packages/ui/src/separator.tsx`
  - Action: Verify usage, migrate if needed

- [ ] ❓ **Toast** - ❓ **VERIFY** - Check implementation
  - Location: `packages/ui/src/toast.tsx`
  - Action: Verify if using Gluestack toast or custom

- [ ] ❓ **Theme** - ❓ **VERIFY** - May need updates
  - Location: `packages/ui/src/theme.tsx`
  - Action: Verify compatibility with Gluestack theming

---

## Step 4: Migrate Dropdown Menu ⚠️ PENDING

> **Status:** ⚠️ **NOT STARTED** - This is the next priority task.

### 4.1 Install Required Packages ⚠️ TODO

```bash
cd packages/ui
pnpm add @gluestack-ui/actionsheet@latest
# OR for menu-style dropdown
pnpm add @gluestack-ui/menu@latest
```

### 4.2 Create New Dropdown Component

**Option A: Using Actionsheet (Mobile-first)**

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
} from "@gluestack-ui/themed";

export interface ActionsheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function ActionsheetMenu({ isOpen, onClose, children }: ActionsheetProps) {
  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop />
      <ActionsheetContent>
        <ActionsheetDragIndicatorWrapper>
          <ActionsheetDragIndicator />
        </ActionsheetDragIndicatorWrapper>
        {children}
      </ActionsheetContent>
    </Actionsheet>
  );
}

export function ActionsheetMenuItem({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  return (
    <ActionsheetItem onPress={onPress}>
      <ActionsheetItemText>{children}</ActionsheetItemText>
    </ActionsheetItem>
  );
}
```

**Option B: Using Menu (Web-first, more similar to shadcn)**

```typescript
// packages/ui/src/menu.tsx
"use client";

import {
  Menu,
  MenuBackdrop,
  MenuContent,
  MenuItem,
  MenuItemLabel,
  MenuTrigger,
} from "@gluestack-ui/themed";

export interface MenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

export function MenuDropdown({ trigger, children }: MenuProps) {
  return (
    <Menu>
      <MenuTrigger>{trigger}</MenuTrigger>
      <MenuBackdrop />
      <MenuContent>
        {children}
      </MenuContent>
    </Menu>
  );
}

export function MenuItem({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  return (
    <MenuItem onPress={onPress}>
      <MenuItemLabel>{children}</MenuItemLabel>
    </MenuItem>
  );
}
```

### 4.3 Add to Exports

```json
// packages/ui/package.json
{
  "exports": {
    "./actionsheet": "./src/actionsheet.tsx",
    // OR
    "./menu": "./src/menu.tsx"
  }
}
```

### 4.4 Update Imports in App

```typescript
// Before (shadcn)
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@hive-media/ui/dropdown-menu";

// After (Gluestack)
import { ActionsheetMenu, ActionsheetMenuItem } from "@hive-media/ui/actionsheet";
// OR
import { MenuDropdown, MenuItem } from "@hive-media/ui/menu";
```

### 4.5 Update Usage

```typescript
// Example migration
// Before
<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item 1</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

// After (Actionsheet)
const [isOpen, setIsOpen] = useState(false);
<ActionsheetMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
  <ActionsheetMenuItem onPress={() => {}}>Item 1</ActionsheetMenuItem>
</ActionsheetMenu>

// After (Menu)
<MenuDropdown trigger={<button>Open</button>}>
  <MenuItem onPress={() => {}}>Item 1</MenuItem>
</MenuDropdown>
```

---

## Step 5: Migrate Field Component ⚠️ PENDING

> **Status:** ⚠️ **NOT STARTED** - High priority, used in forms.

### 5.1 Install Form Control Package ✅

> **Status:** ✅ Package already installed. `@gluestack-ui/form-control` is in `packages/ui/package.json`

```bash
# Already installed, but if you need to reinstall:
cd packages/ui
pnpm add @gluestack-ui/form-control@latest
```

### 5.2 Create Gluestack Field Wrapper

```typescript
// packages/ui/src/field-gluestack.tsx
"use client";

import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  FormControlHelper,
  FormControlHelperText,
  FormControlError,
  FormControlErrorText,
  FormControlErrorIcon,
} from "@gluestack-ui/themed";

export interface FieldProps {
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  children: React.ReactNode;
}

export function Field({ isInvalid, isRequired, isDisabled, children }: FieldProps) {
  return (
    <FormControl
      isInvalid={isInvalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
    >
      {children}
    </FormControl>
  );
}

export function FieldLabel({ children, ...props }: { children: React.ReactNode }) {
  return (
    <FormControlLabel>
      <FormControlLabelText {...props}>{children}</FormControlLabelText>
    </FormControlLabel>
  );
}

export function FieldDescription({ children }: { children: React.ReactNode }) {
  return (
    <FormControlHelper>
      <FormControlHelperText>{children}</FormControlHelperText>
    </FormControlHelper>
  );
}

export function FieldError({ children, errors }: { children?: React.ReactNode; errors?: Array<{ message?: string }> }) {
  const errorMessage = children || errors?.[0]?.message;
  
  if (!errorMessage) return null;
  
  return (
    <FormControlError>
      <FormControlErrorIcon />
      <FormControlErrorText>{errorMessage}</FormControlErrorText>
    </FormControlError>
  );
}

export function FieldContent({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function FieldGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
```

### 5.3 Update Exports

```json
// packages/ui/package.json
{
  "exports": {
    "./field": "./src/field-gluestack.tsx"
  }
}
```

### 5.4 Update Usage

The API should be similar, but verify:

```typescript
// Should work the same way
<Field isInvalid={isInvalid}>
  <FieldContent>
    <FieldLabel>Title</FieldLabel>
  </FieldContent>
  <Input {...props} />
  {isInvalid && <FieldError errors={errors} />}
</Field>
```

---

## Step 6: Remove Shadcn/Radix Dependencies ⚠️ PENDING

> **Status:** ⚠️ **NOT STARTED** - Do this after all components are migrated.

### 6.1 Remove Unused Packages ⚠️ TODO

```bash
cd packages/ui
pnpm remove radix-ui
pnpm remove class-variance-authority  # Only if not used elsewhere
# Keep tailwind-merge if you still use cn() utility
```

### 6.2 Update package.json Scripts

```json
// packages/ui/package.json
{
  "scripts": {
    "ui-add": "npx gluestack-ui@latest add"  // Changed from shadcn
  }
}
```

### 6.3 Remove/Update components.json

You can either:
- Delete `components.json` (no longer needed)
- Or update it for reference (won't be used)

---

## Step 7: Update Component Imports Across App ⚠️ PENDING

> **Status:** ⚠️ **NOT STARTED** - Do this after migrating Dropdown Menu and Field.

### 7.1 Find All Shadcn Imports ⚠️ TODO

```bash
# Search for old imports
grep -r "from \"@hive-media/ui/dropdown-menu\"" apps/nextjs
grep -r "from \"@hive-media/ui/field\"" apps/nextjs
```

### 7.2 Update Files

Update each file that uses the old components:

**Files to update:**
- `apps/nextjs/src/app/_components/auth-showcase.tsx`
- `apps/nextjs/src/app/_components/posts.tsx`
- Any other files using dropdown-menu or field

---

## Step 8: Testing ⚠️ PARTIAL

> **Status:** ⚠️ **PARTIAL** - Core components tested, form components need testing after migration.

### 8.1 Type Check ✅

```bash
cd packages/ui
pnpm typecheck

cd ../../apps/nextjs
pnpm typecheck
```

### 8.2 Run Dev Server

```bash
cd apps/nextjs
pnpm dev
```

### 8.3 Test Each Component

#### ✅ Tested & Working
- [x] ✅ Button works correctly
- [x] ✅ Input works correctly
- [x] ✅ Label works correctly

#### ⚠️ Needs Testing (After Migration)
- [ ] ⚠️ Dropdown/Actionsheet opens and closes
- [ ] ⚠️ Field validation displays errors
- [ ] ⚠️ Forms submit correctly

#### ❓ Needs Verification
- [ ] ❓ Toast notifications work
- [ ] ❓ Theme toggle works

### 8.4 Test in Expo (if applicable)

```bash
cd apps/expo
pnpm dev
```

---

## Step 9: Clean Up ⚠️ PENDING

> **Status:** ⚠️ **NOT STARTED** - Do this after all migrations are complete and tested.

### 9.1 Remove Old Component Files ⚠️ TODO

```bash
cd packages/ui/src
# Remove old shadcn components (after migration)
# rm dropdown-menu.tsx  # Only after migration complete
```

### 9.2 Update Documentation

- Update README.md
- Update component examples
- Document new component APIs

### 9.3 Commit Changes

```bash
git add .
git commit -m "feat: migrate from shadcn/ui to Gluestack UI v3"
```

---

## Common Issues & Solutions

### Issue 1: "Module parse failed: Unexpected token"

**Solution:** Add the package to `transpilePackages` in `next.config.js`:

```javascript
transpilePackages: [
  "@gluestack-ui/your-package",
],
```

### Issue 2: Component not rendering

**Solution:** 
- Ensure `GluestackProvider` wraps your app
- Check that you're using `@gluestack-ui/themed` (not unstyled packages)
- Verify `withGluestackUI` is in `next.config.js`

### Issue 3: Styling not working

**Solution:**
- Ensure `nativewind` is installed and configured
- Check that Tailwind CSS is properly set up
- Verify `react-native-web` is installed

### Issue 4: TypeScript errors

**Solution:**
- Restart TypeScript server
- Run `pnpm typecheck` to see full errors
- Ensure exports are in `package.json`
- Check that types are properly exported

### Issue 5: "Cannot find module @gluestack-ui/..."

**Solution:**
- Install the missing package: `pnpm add @gluestack-ui/package-name`
- Add to `transpilePackages` if needed
- Restart dev server

---

## Component Mapping Reference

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
| Tabs | `@gluestack-ui/tabs` | ⚠️ Not migrated |
| Accordion | `@gluestack-ui/accordion` | ⚠️ Installed, not wrapped |

---

## Migration Checklist

### Phase 1: Setup ✅ **100% COMPLETE**

> **Status:** ✅ All setup tasks are complete. Infrastructure is ready.

- [x] ✅ Install Gluestack UI core packages
- [x] ✅ Configure Next.js adapter
- [x] ✅ Set up GluestackProvider
- [x] ✅ Configure transpilation

**Result:** ✅ All infrastructure configured and working.

---

### Phase 2: Core Components ✅ **100% COMPLETE**

> **Status:** ✅ All core components migrated and working.

- [x] ✅ Migrate Button → `packages/ui/src/button.tsx` (Gluestack)
- [x] ✅ Migrate Input → `packages/ui/src/input.tsx` (Gluestack)
- [x] ✅ Migrate Label → `packages/ui/src/label.tsx` (Gluestack)

**Result:** ✅ Button, Input, and Label are fully migrated and in use.

---

### Phase 3: Form Components ⚠️ **0% COMPLETE - NEXT PRIORITY**

> **Status:** ⚠️ **NOT STARTED** - These are the next components to migrate.

- [ ] ⚠️ Migrate Dropdown Menu → Need to create `packages/ui/src/actionsheet.tsx` or `menu.tsx`
- [ ] ⚠️ Migrate Field → Need to create `packages/ui/src/field-gluestack.tsx`
- [ ] ⚠️ Test form functionality → After migration

**Action Required:** 
1. Start with Dropdown Menu (Step 4)
2. Then migrate Field (Step 5)
3. Test thoroughly

---

### Phase 4: Additional Components ❓ **NOT STARTED**

> **Status:** ❓ Verify which components are actually used before migrating.

- [ ] ❓ Migrate Dialog/Modal (if used) → Check usage first
- [ ] ❓ Migrate Checkbox (if used) → Check usage first
- [ ] ❓ Migrate Select (if used) → Check usage first
- [ ] ❓ Migrate other components as needed → Check usage first

**Action Required:** Search codebase for component usage before migrating.

---

### Phase 5: Cleanup ⚠️ **NOT STARTED**

> **Status:** ⚠️ **PENDING** - Do this after all migrations are complete.

- [ ] ⚠️ Remove Radix UI dependencies → After all migrations
- [ ] ⚠️ Remove unused shadcn packages → After all migrations
- [ ] ⚠️ Update documentation → After all migrations
- [ ] ⚠️ Test all functionality → Final testing
- [ ] ⚠️ Commit changes → Final commit

**Action Required:** Complete Phases 3 and 4 first.

---

## Resources

- [Gluestack UI Docs](https://gluestack.io/ui/docs)
- [Next.js Integration Guide](https://gluestack.io/ui/docs/guides/guides/install-nextjs)
- [Component Library](https://gluestack.io/ui/docs/components)
- [Migration from v2 to v3](https://gluestack.io/ui/docs/guides/more/upgrade-to-v3)

---

## Next Steps - What To Do Now

### 🎯 Immediate Priority (Do These Next)

1. **⚠️ Migrate Dropdown Menu** (Step 4)
   - This is the highest priority component
   - Choose between Actionsheet (mobile-first) or Menu (web-first)
   - Follow Step 4 instructions above

2. **⚠️ Migrate Field Component** (Step 5)
   - Used in `posts.tsx` for form validation
   - Package already installed, just need to create wrapper
   - Follow Step 5 instructions above

3. **✅ Test Form Functionality**
   - After migrating Dropdown and Field
   - Test all forms in the app
   - Verify validation works

### 📋 After Form Components

4. **❓ Verify Other Components**
   - Check if Separator, Toast, Theme need updates
   - Search codebase for usage
   - Migrate only what's actually used

5. **🧹 Clean Up** (Step 6-9)
   - Remove Radix UI dependencies
   - Remove old component files
   - Update documentation

---

## 📊 Progress Summary

```
✅ Setup:            ████████████████████ 100% (4/4)
✅ Core Components:  ████████████████████ 100% (3/3)
⚠️ Form Components: ░░░░░░░░░░░░░░░░░░░░   0% (0/2)
❓ Other Components: ░░░░░░░░░░░░░░░░░░░░   0% (0/3)
⚠️ Cleanup:          ░░░░░░░░░░░░░░░░░░░░   0% (0/5)

Overall:             ████████░░░░░░░░░░░░  40% (7/17)
```

**Last Updated:** January 2025  
**Current Status:** ✅ Setup Complete | ✅ Core Components Complete | ⚠️ Form Components Pending


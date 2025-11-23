# Shadcn → Gluestack Migration Checklist

Quick reference checklist for migrating from shadcn/ui to Gluestack UI.

---

## ✅ Already Complete

- [x] GluestackProvider configured in layout
- [x] Next.js adapter (`@gluestack/ui-next-adapter`) installed
- [x] `withGluestackUI` in `next.config.js`
- [x] Transpilation configured
- [x] Button component migrated
- [x] Input component migrated
- [x] Label component migrated
- [x] Core Gluestack packages installed

---

## ⚠️ Needs Migration

### Priority 1: Critical Components

- [ ] **Dropdown Menu** → Actionsheet or Menu
  - [ ] Install `@gluestack-ui/actionsheet` or `@gluestack-ui/menu`
  - [ ] Create wrapper component
  - [ ] Add to exports
  - [ ] Update imports in `auth-showcase.tsx`
  - [ ] Update imports in `posts.tsx`
  - [ ] Test functionality
  - [ ] Remove old `dropdown-menu.tsx`

- [ ] **Field Component** → Form Control
  - [ ] Install `@gluestack-ui/form-control` (already installed)
  - [ ] Create Gluestack wrapper
  - [ ] Update exports
  - [ ] Update imports in `posts.tsx`
  - [ ] Test form validation
  - [ ] Remove old `field.tsx` (or keep both temporarily)

### Priority 2: Verify Existing

- [ ] **Toast** - Verify implementation
  - [ ] Check if using Gluestack toast
  - [ ] Update if needed

- [ ] **Separator** - Check if needed
  - [ ] Verify usage
  - [ ] Migrate if necessary

- [ ] **Theme** - Verify compatibility
  - [ ] Check theme toggle
  - [ ] Ensure Gluestack theme works

### Priority 3: Additional Components (If Needed)

- [ ] Checkbox
- [ ] Select
- [ ] Modal/Dialog
- [ ] Card
- [ ] Tabs
- [ ] Accordion (already installed, needs wrapper)

---

## 🧹 Cleanup Tasks

- [ ] Remove `radix-ui` package
- [ ] Remove `class-variance-authority` (if not used elsewhere)
- [ ] Update `components.json` or remove it
- [ ] Update `ui-add` script in package.json
- [ ] Remove old component files after migration
- [ ] Update documentation

---

## 🧪 Testing Checklist

- [ ] TypeScript compiles without errors
- [ ] Next.js dev server runs
- [ ] All components render correctly
- [ ] Forms work (validation, submission)
- [ ] Dropdown/Actionsheet opens/closes
- [ ] Toast notifications work
- [ ] Theme toggle works
- [ ] No console errors
- [ ] Expo app works (if applicable)

---

## 📝 Quick Commands

```bash
# Install a Gluestack component
cd packages/ui
pnpm add @gluestack-ui/[component-name]

# Type check
pnpm typecheck

# Test Next.js
cd ../../apps/nextjs
pnpm dev

# Test Expo
cd ../../apps/expo
pnpm dev
```

---

## 📚 Documentation

- [Full Migration Guide](./MIGRATION_GUIDE_SHADCN_TO_GLUESTACK.md)
- [Implementation Guide](./GLUESTACK_IMPLEMENTATION.md)
- [Quick Reference](./GLUESTACK_QUICK_REFERENCE.md)
- [Implementation Path](./IMPLEMENTATION_PATH.md)

---

**Current Status:** 3/8 core components migrated (Button, Input, Label)  
**Next Step:** Migrate Dropdown Menu


"use client";

import React, { useState, useMemo } from "react";
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuSeparator,
} from "../components/ui/menu";
import { Button } from "./button";
import { cn } from "./index";

// Context to share menu state
const DropdownMenuContext = React.createContext<{
  setTrigger: (trigger: React.ReactNode) => void;
  setContent: (content: React.ReactNode) => void;
} | null>(null);

// DropdownMenu - main wrapper
export function DropdownMenu({
  children,
  ...props
}: Omit<React.ComponentProps<typeof Menu>, "trigger" | "children"> & {
  children: React.ReactNode;
}) {
  const [trigger, setTrigger] = useState<React.ReactNode>(null);
  const [content, setContent] = useState<React.ReactNode>(null);

  const menuContent = useMemo(() => {
    if (!content) return null;
    
    // Extract menu items from content
    if (React.isValidElement(content) && content.props.children) {
      return content.props.children;
    }
    return content;
  }, [content]);

  const triggerFn = useMemo(() => {
    if (!trigger) return () => null;
    
    return (_props: any, state: { open: boolean }) => {
      if (React.isValidElement(trigger)) {
        const triggerChild = trigger.props.children;
        if (React.isValidElement(triggerChild)) {
          return React.cloneElement(triggerChild, {
            ..._props,
            ...triggerChild.props,
          } as any);
        }
        return triggerChild;
      }
      return trigger;
    };
  }, [trigger]);

  if (!trigger || !content) {
    return (
      <DropdownMenuContext.Provider value={{ setTrigger, setContent }}>
        {children}
      </DropdownMenuContext.Provider>
    );
  }

  return (
    <Menu trigger={triggerFn} placement="bottom right" {...props}>
      {menuContent}
    </Menu>
  );
}

// DropdownMenuTrigger
export function DropdownMenuTrigger({
  asChild,
  children,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const context = React.useContext(DropdownMenuContext);
  
  React.useEffect(() => {
    if (context) {
      if (asChild && React.isValidElement(children)) {
        context.setTrigger(
          React.cloneElement(children, {
            ...props,
            ...children.props,
          } as any)
        );
      } else {
        context.setTrigger(
          <Button {...props}>{children}</Button>
        );
      }
    }
  }, [context, asChild, children, props]);

  // Render nothing - Menu handles the trigger
  return null;
}

// DropdownMenuContent
export function DropdownMenuContent({
  className,
  align = "end",
  sideOffset = 4,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end" | "center";
  sideOffset?: number;
}) {
  const context = React.useContext(DropdownMenuContext);
  
  React.useEffect(() => {
    if (context) {
      context.setContent(
        <div className={cn(className)} {...props}>
          {children}
        </div>
      );
    }
  }, [context, className, children, props]);

  // Render nothing - Menu handles the content
  return null;
}

// DropdownMenuItem
export function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof MenuItem> & {
  inset?: boolean;
  variant?: "default" | "destructive";
  onClick?: () => void;
}) {
  return (
    <MenuItem
      onPress={onClick}
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "data-[hover=true]:bg-accent data-[hover=true]:text-accent-foreground",
        variant === "destructive" && "text-destructive data-[hover=true]:bg-destructive/10",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      <MenuItemLabel>{children}</MenuItemLabel>
    </MenuItem>
  );
}

// DropdownMenuSeparator
export function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenuSeparator>) {
  return (
    <MenuSeparator
      className={cn("my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

// DropdownMenuLabel
export function DropdownMenuLabel({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<"div"> & { inset?: boolean }) {
  return (
    <div
      className={cn(
        "px-2 py-1.5 text-sm font-semibold",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// DropdownMenuGroup
export function DropdownMenuGroup({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props}>{children}</div>;
}

// DropdownMenuPortal
export function DropdownMenuPortal({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

// DropdownMenuCheckboxItem
export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenuItem> & {
  checked?: boolean;
}) {
  return (
    <MenuItem
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none transition-colors",
        "data-[hover=true]:bg-accent data-[hover=true]:text-accent-foreground",
        className
      )}
      {...props}
    >
      <MenuItemLabel>
        {checked && "✓ "}
        {children}
      </MenuItemLabel>
    </MenuItem>
  );
}

// DropdownMenuRadioGroup
export function DropdownMenuRadioGroup({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props}>{children}</div>;
}

// DropdownMenuRadioItem
export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenuItem>) {
  return (
    <MenuItem
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none transition-colors",
        "data-[hover=true]:bg-accent data-[hover=true]:text-accent-foreground",
        className
      )}
      {...props}
    >
      <MenuItemLabel>• {children}</MenuItemLabel>
    </MenuItem>
  );
}

// DropdownMenuShortcut
export function DropdownMenuShortcut({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    >
      {children}
    </span>
  );
}

// DropdownMenuSub
export function DropdownMenuSub({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props}>{children}</div>;
}

// DropdownMenuSubTrigger
export function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenuItem> & { inset?: boolean }) {
  return (
    <MenuItem
      className={cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "data-[hover=true]:bg-accent data-[hover=true]:text-accent-foreground",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      <MenuItemLabel>{children}</MenuItemLabel>
    </MenuItem>
  );
}

// DropdownMenuSubContent
export function DropdownMenuSubContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

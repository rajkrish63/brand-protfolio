"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface AvatarProps {
  children: React.ReactNode;
  className?: string;
  onHover?: (hovered: boolean) => void;
}

export function Avatar({ children, className, onHover }: AvatarProps) {
  return (
    <motion.div
      className={cn("relative flex h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/10 backdrop-blur-sm transition-colors duration-500", className)}
      whileHover={{ y: -8, scale: 1.1, zIndex: 50 }}
      onHoverStart={() => onHover?.(true)}
      onHoverEnd={() => onHover?.(false)}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

export function AvatarImage({ src, alt = "" }: { src: string; alt?: string }) {
  return <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />;
}

export function AvatarFallback({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex h-full w-full items-center justify-center bg-black/5 dark:bg-white/10 text-sm font-medium text-black/70 dark:text-white transition-colors duration-500", className)}>
      {children}
    </div>
  );
}

export function AvatarGroupTooltip({ children, isHovered = false }: { children: React.ReactNode; isHovered?: boolean }) {
  return (
    <AnimatePresence>
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: -4, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-white/80 dark:bg-black/80 backdrop-blur-md border border-black/10 dark:border-white/20 px-3 py-1.5 text-xs text-black dark:text-white shadow-xl z-50 transition-colors duration-500"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AvatarGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Clone children to inject hover state tracking
  const enhancedChildren = React.Children.map(children, (child, index) => {
    if (React.isValidElement(child)) {
      // Find the Tooltip child to pass hovered state
      const childProps = child.props as { children: React.ReactNode };
      
      let newAvatarChildren = childProps.children;
      if (Array.isArray(childProps.children)) {
        newAvatarChildren = childProps.children.map((subChild: any, subIndex: number) => {
          if (subChild?.type?.name === "AvatarGroupTooltip" || subChild?.type === AvatarGroupTooltip) {
            return React.cloneElement(subChild, { isHovered: hoveredIndex === index, key: subIndex });
          }
          return subChild;
        });
      }

      return React.cloneElement(child, {
        onHover: (isHovered: boolean) => setHoveredIndex(isHovered ? index : null),
        children: newAvatarChildren,
        style: {
          marginLeft: index === 0 ? 0 : "-16px",
          zIndex: hoveredIndex === index ? 50 : React.Children.count(children) - index,
        }
      } as any);
    }
    return child;
  });

  return (
    <div className={cn("flex items-center justify-center", className)}>
      {enhancedChildren}
    </div>
  );
}

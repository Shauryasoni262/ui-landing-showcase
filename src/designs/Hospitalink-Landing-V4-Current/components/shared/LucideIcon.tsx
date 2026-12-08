"use client";

import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface LucideIconProps extends LucideProps {
  name: string;
}

/**
 * LucideIcon — Helper to render icons by string name from landing data.
 */
export const LucideIcon = ({ name, ...props }: LucideIconProps) => {
  const IconComponent = Icons[name as keyof typeof Icons] as React.ComponentType<LucideProps>;

  if (!IconComponent) {
    // Fallback icon if the name doesn't match
    return <Icons.HelpCircle {...props} />;
  }

  return <IconComponent {...props} />;
};

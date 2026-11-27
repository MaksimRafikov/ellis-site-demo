"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useRequest } from "./RequestProvider";

type RequestButtonProps = {
  children: ReactNode;
  className?: string;
  service?: string;
  view?: "choice" | "messenger" | "form";
  icon?: boolean;
  "aria-label"?: string;
};

export function RequestButton({ children, className = "btn btn-main", service, view, icon = true, ...rest }: RequestButtonProps) {
  const { open } = useRequest();
  return (
    <button type="button" className={className} onClick={() => open({ service, view })} {...rest}>
      {children}
      {icon ? <Icon name="arrow-ne" /> : null}
    </button>
  );
}

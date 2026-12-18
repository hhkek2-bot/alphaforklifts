import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#525D6B]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.name}>
            {idx > 0 && (
              <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
            )}
            {item.path && !isLast ? (
              <Link href={item.path} className="hover:text-[#01456A] hover:underline">
                {item.name}
              </Link>
            ) : (
              <span className="font-semibold text-[#111418]">{item.name}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

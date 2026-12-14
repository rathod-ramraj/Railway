import Link from "next/link";
import type { ReactNode } from "react";
import type { TravelMode } from "@/data/travelData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PortalPageShellProps {
  activeMode?: TravelMode;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  headerRight?: ReactNode;
  children: ReactNode;
}

export function PortalPageShell({
  activeMode = "trains",
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  headerRight,
  children,
}: PortalPageShellProps) {
  return (
    <div className="min-h-dvh bg-[#f6f6f6] flex flex-col">
      <div className="print:hidden">
        <SiteHeader variant="results" activeMode={activeMode} />
      </div>

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1728px] flex-1 flex-col gap-6 sm:gap-8 px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px] pb-12 pt-2 sm:pt-4"
      >
        {(breadcrumbs || title) && (
          <div className="print:hidden flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1.5">
              {breadcrumbs && breadcrumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#8b8b8b]">
                  {breadcrumbs.map((crumb, idx) => (
                    <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      {crumb.href ? (
                        <Link href={crumb.href} className="hover:text-[#0072ed] transition-colors">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-[#171717]">{crumb.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              )}
              {eyebrow && (
                <p className="text-[14px] font-medium text-[#0072ed]">{eyebrow}</p>
              )}
              {title && (
                <h1 className="text-[28px] sm:text-[38px] lg:text-[44px] font-medium leading-[1.1] tracking-[-0.03em] text-[#171717]">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-[15px] sm:text-[17px] text-[#555555] max-w-[760px]">
                  {subtitle}
                </p>
              )}
            </div>
            {headerRight && <div className="shrink-0">{headerRight}</div>}
          </div>
        )}

        {children}
      </main>

      <div className="print:hidden">
        <SiteFooter />
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { SITE_URL } from "@/data/site";

export function LegacyRedirect({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  const targetUrl = to.startsWith("http") ? to : `${SITE_URL}${to}`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <link rel="canonical" href={targetUrl} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(to)});`,
        }}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-xl space-y-4 px-4 text-center">
          <h1 className="font-display text-2xl font-bold text-[#111418]">
            Redirecting to {label}
          </h1>
          <p className="text-sm text-[#525D6B]">
            If you are not redirected automatically, continue below.
          </p>
          <Link
            href={to}
            className="inline-flex min-h-[44px] items-center rounded bg-[#01456A] px-6 py-3 text-sm font-bold text-white"
          >
            Go to {label} →
          </Link>
        </div>
      </section>
    </>
  );
}

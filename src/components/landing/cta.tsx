import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Panel = {
  title: string;
  description: string;
  cta: string;
  href: string;
  className: string;
  buttonVariant: "light" | "default";
};

const panels: Panel[] = [
  {
    title: "For applicants",
    description: "Save your resume once and see your fit on every listing.",
    cta: "Create applicant account",
    href: "/signup?role=applicant",
    className: "bg-primary text-on-primary-muted",
    buttonVariant: "light",
  },
  {
    title: "For recruiters",
    description: "Post a listing and review applicants ranked by fit.",
    cta: "Create recruiter account",
    href: "/signup?role=recruiter",
    className: "bg-night text-on-night",
    buttonVariant: "default",
  },
];

export function Cta() {
  return (
    <section id="start" className="section-screen">
      <div className="site-container">
        <div className="mx-auto mb-8 max-w-[640px] text-center">
          <h2 className="text-section font-semibold">Create your account</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 min-[961px]:grid-cols-2 *:min-w-0">
          {panels.map((panel) => (
            <div
              key={panel.title}
              className={cn("flex flex-col rounded-2xl p-6 min-[641px]:p-10", panel.className)}
            >
              <h3 className="mb-3 text-2xl font-semibold text-white">{panel.title}</h3>
              <p>{panel.description}</p>
              <Link
                href={panel.href}
                className={cn(
                  buttonVariants({ variant: panel.buttonVariant, size: "lg" }),
                  "mt-8 self-start",
                )}
              >
                {panel.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

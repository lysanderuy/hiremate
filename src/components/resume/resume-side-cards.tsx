import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { RESUME_SOURCE_LABELS } from "@/lib/resume/client-file";
import type { ResumeResponse } from "@/validators/resume.validator";

import { SkillChips } from "./skill-chips";

export function SkillsFoundCard({ resume }: { resume: ResumeResponse | null | undefined }) {
  let body: React.ReactNode;
  if (!resume) {
    body = <p>No skills found.</p>;
  } else if (resume.state === "failed") {
    body = <p>Skills are unavailable until your resume is processed.</p>;
  } else {
    body = (
      <>
        <p className="mb-3">
          {resume.skills.length} found. Saved {formatDate(resume.updatedAt)} &middot;{" "}
          {RESUME_SOURCE_LABELS[resume.source]}.
        </p>
        {resume.skills.length > 0 ? (
          <SkillChips skills={resume.skills} />
        ) : (
          <span className="text-muted-foreground">None found</span>
        )}
        <p className="mt-3 text-xs text-muted-foreground">Skills are extracted from your resume.</p>
      </>
    );
  }

  return (
    <Card className="gap-0 p-5">
      <h2 className="mb-3 text-base font-semibold">Skills found</h2>
      <div aria-live="polite">{body}</div>
    </Card>
  );
}

import { ViewTransition } from "react";

/** Keyed per page by Next, so each navigation animates the old page out and the new one in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="bg-background">{children}</div>
    </ViewTransition>
  );
}

"use client";

import { Alert } from "@/components/base/alert/alert";
import { REPO } from "@/app/site/nav";

/** Product news above the site header: the Alert component's announcement variant. */
export function Announcement() {
  return (
    <Alert variant="announcement" tone="brand" link={{ label: "See what's new", href: `${REPO}/blob/main/CHANGELOG.md` }}>
      New: anatomy and usage for every component
    </Alert>
  );
}

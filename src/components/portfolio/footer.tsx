import Link from "next/link";

import { contactDetails } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="pb-8 pt-2 text-center text-sm text-[var(--muted)]">
      <p>
        Designed and developed by Altaf Raza. Reach out via{" "}
        <Link href={`mailto:${contactDetails.email}`} className="text-[var(--foreground)] transition-colors hover:text-[#78f9d1]">
          email
        </Link>{" "}
        or check the work on{" "}
        <Link
          href={contactDetails.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--foreground)] transition-colors hover:text-[#78f9d1]"
        >
          GitHub
        </Link>
        .
      </p>
    </footer>
  );
}

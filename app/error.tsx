"use client";

import { ErrorPage } from "@/components/error/ErrorPage";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  console.error(error);
  return <ErrorPage code={500} onRetry={reset} />;
}

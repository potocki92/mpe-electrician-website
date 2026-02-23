"use client";

import { Home, ArrowLeft, Smile, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ErrorPageSkeleton } from "./ErrorPageSkeleton";

type Message = {
  title: string;
  subtitle: string;
  text: string;
};

type ErrorPageProps = {
  code?: 404 | 500;
  redirectTo?: string;
  redirectDelay?: number; // seconds
  onRetry?: () => void;
};

const COPY: Record<404 | 500, Message[]> = {
  404: [
    {
      title: "Ups…",
      subtitle: "Tu nic nie ma 😅",
      text: "Wygląda na to, że ta strona nie istnieje albo została przeniesiona.",
    },
    {
      title: "Zgubiliśmy kabel",
      subtitle: "404",
      text: "Prąd jest, ale strony brak. Spokojnie — zaraz wrócimy.",
    },
    {
      title: "Hmm…",
      subtitle: "Nie znaleziono strony",
      text: "Ta ścieżka prowadzi donikąd, ale strona główna już nie.",
    },
  ],
  500: [
    {
      title: "Coś poszło nie tak",
      subtitle: "Błąd serwera",
      text: "To nie Twoja wina. Spróbuj za chwilę lub wróć na stronę główną.",
    },
    {
      title: "Awaria po naszej stronie",
      subtitle: "500",
      text: "Pracujemy nad rozwiązaniem. Dzięki za cierpliwość.",
    },
  ],
};

export const ErrorPage = ({
  code = 404,
  redirectTo = "/",
  redirectDelay = 10,
  onRetry,
}: ErrorPageProps) => {
  const router = useRouter();
  const messages = COPY[code];
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(Math.max(0, redirectDelay));
  const [mounted, setMounted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoRedirectEnabled, setIsAutoRedirectEnabled] = useState(true);
  const [isRetrying, setIsRetrying] = useState(false);

  const message = useMemo(() => messages[index], [messages, index]);
  const showRetry = code === 500 && Boolean(onRetry);
  const countdownActive = isAutoRedirectEnabled && !isPaused;

  /* skeleton mount */
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 250);
    return () => clearTimeout(t);
  }, []);

  /* countdown */
  useEffect(() => {
    if (!countdownActive) return;

    if (seconds <= 0) {
      router.replace(redirectTo);
      return;
    }

    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [countdownActive, redirectTo, router, seconds]);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push(redirectTo);
  };

  const handleRetry = async () => {
    if (!onRetry || isRetrying) return;

    setIsRetrying(true);

    try {
      await Promise.resolve(onRetry());
    } finally {
      setIsRetrying(false);
    }
  };

  if (!mounted) return <ErrorPageSkeleton />;

  return (
    <main className="relative min-h-screen bg-background flex items-center justify-center px-6">
      <section
        className="relative w-full max-w-xl"
        role="alert"
        aria-live="assertive"
        aria-describedby="error-description"
      >
        <div
          className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onMouseEnter={() => {
            setIsPaused(true);
            setIndex(Math.floor(Math.random() * messages.length));
          }}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex flex-col items-center text-center px-10 py-12 gap-8">
            {/* Icon */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-105">
              <Smile className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
              <Zap
                className="absolute -right-2 -top-2 h-4 w-4 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>

            {/* Text */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
                <span className="block text-sm font-medium text-muted-foreground">
                  Błąd {code}
                </span>
                {message.title}
              </h1>

              <p className="text-lg font-medium text-foreground/80">
                {message.subtitle}
              </p>

              <p
                id="error-description"
                className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground"
              >
                {message.text}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={redirectTo}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                <Home className="h-4 w-4" />
                Strona główna
              </Link>

              <button
                onClick={() => (showRetry ? handleRetry() : handleGoBack())}
                disabled={isRetrying}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" />
                {showRetry ? (isRetrying ? "Ponawianie..." : "Spróbuj ponownie") : "Cofnij"}
              </button>
            </div>

            {/* Countdown */}
            {isAutoRedirectEnabled ? (
              <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground" aria-live="polite">
                <p>
                  {isPaused ? "Auto-powrót wstrzymany" : "Automatyczny powrót za "}
                  {!isPaused && <span className="font-medium">{seconds}s</span>}
                </p>
                <button
                  type="button"
                  onClick={() => setIsAutoRedirectEnabled(false)}
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Anuluj automatyczny powrót
                </button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">Automatyczny powrót wyłączony</p>
            )}
          </div>

          {/* inner ring */}
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 dark:ring-black/30" />
        </div>

        {/* DARK MODE ONLY GLOW */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-xl blur-3xl
                     hidden dark:block
                     bg-linear-to-br from-accent/30 via-primary/20 to-transparent"
        />
      </section>
    </main>
  );
};

"use client";

import { Suspense } from "react";
import Editor from "@/components/Editor";
import { ErrorBoundary } from "@/components/ErrorBoundary";

function LoadingFallback(): JSX.Element {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="text-gray-500 dark:text-gray-400">Loading editor...</div>
    </div>
  );
}

export default function Home(): JSX.Element {
  return (
    <ErrorBoundary>
      <main className="min-h-screen p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900 dark:text-gray-100">
              Best Canvas Ever
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              A simple, fast notes app for non-designers and fast movers
            </p>
          </header>
          <Suspense fallback={<LoadingFallback />}>
            <Editor />
          </Suspense>
        </div>
      </main>
    </ErrorBoundary>
  );
}

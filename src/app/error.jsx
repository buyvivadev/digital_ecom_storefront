"use client"; // Error components must be Client Components

import { useEffect } from "react";

const Error = ({ error, reset }) => {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("error", error.message);
  }, [error]);

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-24 sm:px-10 lg:py-36">
      <h2 className="text-3xl font-semibold tracking-tight text-white">Something went wrong</h2>
      <p className="mt-4 max-w-xl break-words text-sm leading-7 text-red-300">{error.message}</p>
      <button
        type="button"
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
        className="mt-8 inline-flex h-12 items-center rounded-xl border border-white/15 px-6 text-sm font-medium text-gray-200 transition-colors hover:border-white/30 hover:text-white active:translate-y-px"
      >
        Try again
      </button>
    </div>
  );
};

export default Error;

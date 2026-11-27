"use client";

import Link from "next/link";

const NotFound = () => {
  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-24 sm:px-10 lg:py-36">
      <p className="text-7xl font-semibold leading-none tracking-tighter text-[#8BBB92] sm:text-8xl">
        404
      </p>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-gray-400">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-xl bg-[#2A835F] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#238058] active:translate-y-px"
        >
          Go back home
        </Link>
        <Link
          href="/contact-us"
          className="text-sm font-medium text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          Contact support <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </main>
  );
};

export default NotFound;

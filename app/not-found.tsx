import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { TileLine } from "@/components/ui/TileLine";

export const metadata = { title: "Page not found" };

/** Branded "page not found" screen for visitors who follow an old or mistyped link. */
export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col bg-kadai text-coco">
      <div className="mx-auto flex w-full max-w-[1400px] items-center px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="text-coco">
          <Wordmark className="text-[1.3rem]" />
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-24 sm:px-8 lg:px-12">
        <p className="text-brass">Page not found</p>
        <h1 className="display mt-4 max-w-[14ch] text-[clamp(2.75rem,8vw,7rem)]">This page has drifted off the coast.</h1>
        <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-coco/80">
          The link may be old or mistyped. The menu, our story and where to find the truck are all on the home page.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to the home page
          </Link>
          <Link href="/#menu" className="btn btn-outline">
            See the menu
          </Link>
        </div>
      </div>
      <TileLine className="text-brass/40" />
    </main>
  );
}

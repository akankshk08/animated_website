"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

type Props = {
  embedUrl: string;
  /** Accessible name for the map, e.g. "Map showing Bangalore, Karnataka". */
  title: string;
  place: string;
  note: string;
};

/**
 * A light stand-in for Google Maps: the real map (about a megabyte of Google code)
 * loads only when the visitor asks for it, which keeps the page fast and private.
 */
export default function MapFacade({ embedUrl, title, place, note }: Props) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative min-h-[22rem] overflow-hidden rounded-[10px] bg-leaf text-coco lg:h-full">
      {show ? (
        <iframe
          title={title}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full [filter:saturate(0.75)_sepia(0.08)]"
        />
      ) : (
        <>
          {/* Quiet street-grid pattern, so the panel reads as a map before it loads. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgb(243 237 225 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(243 237 225 / 0.07) 1px, transparent 1px), linear-gradient(32deg, transparent 47%, rgb(194 160 102 / 0.22) 48%, rgb(194 160 102 / 0.22) 49%, transparent 50%), linear-gradient(-58deg, transparent 58%, rgb(243 237 225 / 0.1) 59%, rgb(243 237 225 / 0.1) 60%, transparent 61%)",
              backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
            }}
          />
          <div className="relative flex h-full min-h-[22rem] flex-col items-center justify-center gap-5 p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-coco text-chilli shadow-[0_0_0_8px_rgb(243_237_225/0.12)]">
              <MapPin size={24} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="font-serif text-2xl">{place}</p>
            <button type="button" onClick={() => setShow(true)} className="btn btn-primary">
              Show map
            </button>
            <p className="max-w-xs text-sm text-coco/70">{note}</p>
          </div>
        </>
      )}
    </div>
  );
}

import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";
import { EMAIL } from "@/features/home/data/data";
import MagicButton from "@/shared/components/MagicButton";
import { BURST_COUNT } from "../constant/constant";
import { useCopyEmail } from "../hooks/useCopyEmail";
import Tile from "./Tile";
import { ContactTileProps } from "../types/type";

const ContactTile = ({ playCopyAnimation }: ContactTileProps) => {
  const { copied, copyEmail } = useCopyEmail(playCopyAnimation);

  return (
    <Tile className="flex flex-col items-center justify-center gap-3 p-6 text-center md:col-span-2">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          data-grid="blob"
          className="absolute -top-16 -left-10 size-64 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.35),transparent_65%)]"
        />

        <div
          data-grid="blob"
          className="absolute -right-12 -bottom-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,.3),transparent_65%)]"
        />

        <div
          data-grid="blob"
          className="absolute top-1/3 left-1/3 size-40 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,.18),transparent_65%)]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3">
        <p className="font-heading text-xl font-bold text-white md:text-2xl">
          Have a project in mind?
          <br />
          <span className="text-white/60">Let&apos;s make it happen.</span>
        </p>

        <div className="relative">
          <div className="pointer-events-none absolute top-1/2 left-1/2">
            {Array.from({ length: BURST_COUNT }, (_, i) => (
              <span
                key={i}
                data-grid="burst"
                className={cn(
                  "invisible absolute size-1.5 -translate-1/2 rounded-full",
                  i % 3 === 0
                    ? "bg-violet-300"
                    : i % 3 === 1
                      ? "bg-sky-300"
                      : "bg-pink-300",
                )}
              />
            ))}
          </div>

          <div data-grid="copy-btn">
            <MagicButton
              title={copied ? "Email copied!" : "Copy my email address"}
              icon={
                copied ? (
                  <Check className="h-4 w-4 text-emerald-300" />
                ) : (
                  <Copy className="h-4 w-4" />
                )
              }
              position="left"
              className="gap-2"
              handleClick={copyEmail}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="font-mono text-xs break-all text-white/50 transition-colors hover:text-white"
        >
          {EMAIL}
        </button>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>
    </Tile>
  );
};

export default ContactTile;

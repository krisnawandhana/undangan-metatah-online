import Image from "next/image";
import type { CSSProperties } from "react";
import { PatraFlourish } from "@/components/ornaments/Patra";
import { cn, getInitials, toOrdinal } from "@/lib/utils";
import type { Participant } from "@/types/invitation";

type Props = {
  participant: Participant;
  /** Position in the grid, used to stagger the reveal within a row. */
  index?: number;
};

export function ParticipantCard({ participant, index = 0 }: Props) {
  const { name, gender, birthOrder, parents, photo, photoPosition, photoBackground, photoFocus, message } = participant;
  const label = gender === "putra" ? "Putra" : gender === "putri" ? "Putri" : "Anak";
  const { father, mother } = parents;
  const zoom = photoFocus?.zoom ?? 1;
  // Below sm the photo is re-placed so the head sits at the circle's centre:
  // width = zoom x circle, and the head point is translated onto the middle.
  const focusClass = photoFocus
    ? "max-sm:top-[42%]! max-sm:right-auto! max-sm:bottom-auto! max-sm:left-1/2! max-sm:h-auto! max-sm:w-(--photo-w)! max-sm:max-w-none! max-sm:[translate:var(--photo-tx)_var(--photo-ty)]!"
    : "";
  const focusStyle = photoFocus
    ? ({
        "--photo-w": `${zoom * 100}%`,
        "--photo-tx": `${-photoFocus.x * 100}%`,
        "--photo-ty": `${-photoFocus.y * 100}%`,
      } as CSSProperties)
    : undefined;

  return (
    <article
      data-reveal-sequence
      data-reveal-delay={String((index % 3) * 0.15)}
      className="flex flex-col items-center text-center"
    >
      {/* Portrait. Phones (3 per row): a small circle with a double gold ring and a
          diamond finial. From sm up: notched frame with an offset gold outline. */}
      <div data-reveal-step className="relative w-full max-w-[5.75rem] sm:max-w-[20rem]">
        <div aria-hidden="true" className="absolute -inset-1 rounded-full border border-gold/70 sm:hidden" />
        <div aria-hidden="true" className="absolute -inset-2.5 rounded-full border border-dashed border-gold/40 sm:hidden" />
        <div aria-hidden="true" className="absolute -top-[15px] left-1/2 size-1.5 -translate-x-1/2 rotate-45 bg-gold sm:hidden" />
        <div
          aria-hidden="true"
          className="frame-notched absolute inset-0 hidden translate-x-2.5 translate-y-2.5 bg-gold/35 sm:block"
        />
        <div
          className="relative aspect-square overflow-hidden rounded-full bg-cream-deep bg-cover bg-center sm:frame-notched sm:aspect-[4/5] sm:rounded-none"
          style={photoBackground ? { backgroundImage: `url(${photoBackground})` } : undefined}
        >
          {photo ? (
            <Image
              src={photo}
              alt={`Potret ${name}`}
              fill
              sizes={`(max-width: 640px) ${Math.ceil(zoom * 32)}vw, 320px`}
              className={cn("object-cover", focusClass)}
              style={{ objectPosition: photoPosition, ...focusStyle }}
            />
          ) : (
            <PortraitPlaceholder name={name} />
          )}
        </div>
      </div>

      <h3 data-reveal-step className="mt-5 text-[0.9375rem] leading-tight font-medium sm:mt-10 sm:text-[2.25rem]">
        {name}
      </h3>

      {(father || mother) && (
        <div data-reveal-step>
          <p className="mt-4 hidden text-[0.9375rem] text-brown-soft sm:block">
            {label}{birthOrder ? ` ${toOrdinal(birthOrder)}` : ""} dari
          </p>
          <p className="mt-1.5 font-serif text-xs leading-snug text-brown-soft sm:mt-1 sm:text-xl sm:text-brown">
            {father && `Bapak ${father}`}
            {father && mother && (
              <>
                <br />
                <span className="text-gold-ink">&amp;</span>{" "}
              </>
            )}
            {mother && `Ibu ${mother}`}
          </p>
        </div>
      )}

      {message && (
        <blockquote
          data-reveal-step
          className="mt-6 hidden max-w-[19rem] border-t border-line pt-5 font-serif text-lg leading-relaxed text-brown-soft italic sm:block"
        >
          “{message}”
        </blockquote>
      )}
    </article>
  );
}

function PortraitPlaceholder({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={`Foto ${name} belum tersedia`}
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-4 text-gold-ink",
        "bg-[radial-gradient(ellipse_at_50%_40%,var(--color-cream)_0%,var(--color-cream-deep)_75%)]",
      )}
    >
      <PatraFlourish className="hidden h-12 w-24 opacity-60 sm:block" />
      <span className="font-serif text-3xl leading-none sm:text-6xl tracking-wide italic opacity-70">
        {getInitials(name)}
      </span>
    </div>
  );
}

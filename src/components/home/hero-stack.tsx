// Sechs Bilder aus verschiedenen Spielen, angeordnet wie auf dem Galerie-Poster.
// Die Box hat ein festes Seitenverhältnis, damit die Bilder sich auf jeder
// Bildschirmgröße gleich überdecken. Das Mittelbild liegt oben.
const shots = [
  { src: "stack-team", alt: "Frisch Auf! Göppingen jubelt mit dem Trainer nach dem Spiel", pos: "left-[0%] top-[14.3%] w-[33.3%] h-[31.8%] -rotate-[6deg]" },
  { src: "stack-spielerin8", alt: "Spielerin mit der Nummer 8 holt mit ausgebreiteten Armen zum Wurf aus", pos: "left-[66.4%] top-[0%] w-[33.6%] h-[43.5%] rotate-[3deg]" },
  { src: "stack-torhueterin", alt: "Torhüterin vom ESV Regensburg streckt sich nach einem Wurf", pos: "left-[1.1%] top-[44%] w-[31.9%] h-[43.5%] rotate-[3deg]" },
  { src: "stack-allach43", alt: "Spieler von TSV München-Allach mit der Nummer 43 im Sprungwurf", pos: "left-[66.4%] top-[43.5%] w-[33.6%] h-[43.5%] rotate-[4deg]" },
  { src: "fag-5", alt: "Göppinger Spieler mit der Nummer 11 springt mit dem Ball durch die Abwehr", pos: "left-[33.1%] top-[68.8%] w-[35%] h-[30.7%] -rotate-[3deg] object-[50%_35%]" },
  { src: "stack-main", alt: "Spieler von Frisch Auf! Göppingen mit der Nummer 9 im Sprungwurf unter dem Hallendach", pos: "left-[28%] top-[17.6%] w-[42.9%] h-[55.1%] rotate-[1deg]" },
];

const frame = "absolute object-cover bg-cover bg-center border-[3px] border-paper shadow-[0_14px_32px_rgba(0,0,0,.55)] desktop:border-[5px]";

export function HeroStack() {
  return (
    <figure className="motion-hero-photo relative m-0 flex items-center justify-center overflow-hidden bg-court-deep px-2 py-4 desktop:min-h-[740px] desktop:p-3">
      <div className="relative aspect-[714/672] w-full max-w-[640px] desktop:max-w-[min(100%,820px)]">
        <div className="absolute inset-[3%]">
          {shots.map(({ src, alt, pos }) => (
            <img key={src} className={`${frame} lqip-${src} ${pos}`} src={`/img/${src}-800.jpg`} srcSet={`/img/${src}-480.jpg 480w, /img/${src}-800.jpg 800w, /img/${src}-1600.jpg 1600w`} sizes="(min-width: 900px) 22vw, 42vw" width="800" height="1000" alt={alt} fetchPriority="high" decoding="async" />
          ))}
        </div>
      </div>
    </figure>
  );
}

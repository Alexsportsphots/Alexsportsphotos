// Fünf Bilder aus verschiedenen Spielen, überlappend mit Schatten.
// Die Box hat ein festes Seitenverhältnis, damit die Bilder sich auf jeder
// Bildschirmgröße gleich wenig überdecken.
const shots = [
  { src: "stack-team", alt: "Frisch Auf! Göppingen jubelt mit dem Trainer nach dem Spiel", pos: "left-[2%] top-[2%] -rotate-[4deg] z-[2]" },
  { src: "stack-spielerin8", alt: "Spielerin mit der Nummer 8 holt mit ausgebreiteten Armen zum Wurf aus", pos: "right-[2%] top-[4%] rotate-[3deg] z-[1]" },
  { src: "stack-torhueterin", alt: "Torhüterin vom ESV Regensburg streckt sich nach einem Wurf", pos: "left-[3%] bottom-[2%] rotate-[3deg] z-[3]" },
  { src: "stack-allach43", alt: "Spieler von TSV München-Allach mit der Nummer 43 im Sprungwurf", pos: "right-[2%] bottom-[4%] -rotate-[3deg] z-[3]" },
];

const frame = "absolute aspect-[4/5] object-cover bg-cover bg-center border-[4px] border-paper shadow-[0_16px_36px_rgba(0,0,0,.55)] desktop:border-[6px]";

export function HeroStack() {
  return (
    <figure className="motion-hero-photo relative m-0 flex items-center justify-center overflow-hidden bg-court-deep px-2 py-4 desktop:min-h-[740px] desktop:p-3">
      <div className="relative aspect-[10/11] w-full max-w-[600px] desktop:h-full desktop:max-h-[900px] desktop:w-auto desktop:max-w-full">
        {shots.map(({ src, alt, pos }) => (
          <img key={src} className={`${frame} lqip-${src} w-[42%] ${pos}`} src={`/img/${src}-800.jpg`} srcSet={`/img/${src}-480.jpg 480w, /img/${src}-800.jpg 800w, /img/${src}-1600.jpg 1600w`} sizes="(min-width: 900px) 22vw, 42vw" width="800" height="1000" alt={alt} fetchPriority="high" decoding="async" />
        ))}
        <img className={`${frame} lqip-stack-main left-1/2 top-1/2 z-[5] w-[45%] -translate-x-1/2 -translate-y-1/2 -rotate-[1.5deg]`} src="/img/stack-main-800.jpg" srcSet="/img/stack-main-480.jpg 480w, /img/stack-main-800.jpg 800w, /img/stack-main-1600.jpg 1600w" sizes="(min-width: 900px) 24vw, 45vw" width="800" height="1000" alt="Spieler von Frisch Auf! Göppingen mit der Nummer 9 im Sprungwurf unter dem Hallendach" fetchPriority="high" decoding="async" />
      </div>
    </figure>
  );
}

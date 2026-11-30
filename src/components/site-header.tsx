import Link from "next/link";
import { navigation } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-court text-paper">
      <div className="mx-auto flex min-h-20 w-[calc(100%-40px)] max-w-[1440px] items-center justify-between gap-3 py-[18px] desktop:min-h-24 desktop:w-[calc(100%-112px)] desktop:gap-7">
        <Link href="/" className="shrink-0 font-display text-2xl font-extrabold no-underline desktop:text-[1.9rem]">Alexsportsphotos</Link>
        <nav aria-label="Hauptnavigation" className="mr-5 ml-auto hidden items-center gap-8 desktop:flex">
          {navigation.map(({ label, href }) => <Link key={href} href={href} className="text-base font-medium no-underline hover:text-accent">{label}</Link>)}
        </nav>
        <ButtonLink href="/#kontakt" compact>Spiel anfragen</ButtonLink>
      </div>
    </header>
  );
}

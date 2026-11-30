# Alexsportsphotos

Next.js App Router, React, TypeScript und Tailwind CSS 4. Unsere bisherige Landingpage ist die Startseite `/`.

## Lokal starten

Unter Windows im VS-Code-Terminal:

```powershell
.\dev.cmd
```

Der Starter verwendet eine installierte Node-Version oder die vorhandene Codex-Laufzeit. Anschliessend im integrierten VS-Code-Browser `http://localhost:3000` oeffnen. Aenderungen werden automatisch uebernommen. Live Server wird fuer die Next.js-Quellen nicht mehr verwendet.

Mit Node.js ab 20.9 und pnpm geht es auch klassisch:

```sh
pnpm install
pnpm dev
```

## Struktur

```text
src/app/                     Seiten und gemeinsames Layout
  page.tsx                   Startseite (Landingpage)
  impressum/page.tsx          /impressum
  datenschutz/page.tsx        /datenschutz
  karte/page.tsx              /karte (NFC-Kontaktkarte)
  galerien/page.tsx           Weiterleitung zur bestehenden Galerie
  insta/page.tsx              Weiterleitung zu Instagram
  landingpage/page.tsx        Weiterleitung auf die Startseite
  not-found.tsx              Fehlerseite
  globals.css                Tailwind, Designfarben, lokale Schriften
src/components/              Gemeinsamer Header, Footer, Buttons und Spielfeldlinien
src/components/home/         Hero und Inhaltsabschnitte der Startseite
src/lib/site.ts              Kontaktdaten und Navigation
public/                     Fotos, Schriften, Kontaktdatei und Hosting-Konfiguration
legacy/                     Unveraenderte HTML/CSS-Vorlagen vor der Migration
```

Neue Seite: `src/app/kontakt/page.tsx` anlegen und eine React-Komponente als `default` exportieren. Header und Footer kommen automatisch aus `layout.tsx`. Navigationslinks werden zentral in `src/lib/site.ts` gepflegt. Layout und Abstaende werden mit Tailwind-Klassen direkt in den Komponenten bearbeitet.

## Pruefen und exportieren

```sh
pnpm typecheck
pnpm build
pnpm start
```

`pnpm build` erzeugt eine statische Website in `out/`. `pnpm start` zeigt diesen Export lokal an. Fuer Cloudflare Pages den Build-Befehl `pnpm build` und das Ausgabeverzeichnis `out` einstellen. Nur der Inhalt von `out/` wird veroeffentlicht.

Die bisherigen Galerie-Weiterleitungen, Header und Cache-Regeln liegen in `public/_redirects` und `public/_headers`. Die Content Security Policy erlaubt jetzt die fuer Next.js benoetigten Skripte einschliesslich der eingebetteten Hydrierungsdaten. Die bisherigen Rechtstexte wurden inhaltlich uebernommen. Keine externen Schriftarten, Tracking-Dienste oder Bildanbieter wurden hinzugefuegt.

import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export const metadata: Metadata = { title: "Datenschutz", description: "Datenschutzerklärung von Alexsportsphotos", alternates: { canonical: "/datenschutz" }, robots: { index: false, follow: true }, openGraph: { title: "Datenschutz | Alexsportsphotos", description: "Datenschutzerklärung von Alexsportsphotos", url: "/datenschutz" }, twitter: { title: "Datenschutz | Alexsportsphotos", description: "Datenschutzerklärung von Alexsportsphotos" } };

export default function Page() {
  return (
<main id="inhalt" className="flex-1 legal-copy py-14 pb-[90px] mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
  <h1>Datenschutz</h1>
  <h2>Verantwortlicher</h2>
  <p>Alexandru Petru Grosu, Alexsportsphotos, Offinger Straße 1, 86156 Augsburg<br />E-Mail: <a href="mailto:kontakt@alexsportsphotos.de">kontakt@alexsportsphotos.de</a></p>
  <h2>Kurz gesagt</h2>
  <p>Diese Website setzt keine Cookies, nutzt kein Tracking und keine Analyse-Tools. Schriften und Bilder liegen auf dem eigenen Server. Es werden keine Inhalte von Google, Instagram oder anderen Anbietern nachgeladen.</p>
  <h2>Hosting</h2>
  <p>Die Website liegt bei Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Seite, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und schnellen Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert.</p>
  <h2>Kontakt per E-Mail, Telefon, WhatsApp oder Instagram</h2>
  <p>Wenn ihr mir schreibt oder mich anruft, verarbeite ich eure Angaben (zum Beispiel Name, Verein, Termin, Telefonnummer), um die Anfrage zu beantworten und den Auftrag durchzuführen (Art. 6 Abs. 1 lit. b DSGVO). E-Mails an kontakt@alexsportsphotos.de werden über meinen Domain-Anbieter an mein Postfach bei Google (Google Ireland Limited, Dublin) weitergeleitet. Anfragen lösche ich, wenn sie erledigt sind und keine Aufbewahrungspflicht besteht. Rechnungen und Geschäftsbriefe bewahre ich so lange auf, wie es das Steuerrecht verlangt.</p>
  <h3>WhatsApp</h3>
  <p>Ihr könnt mir auch über WhatsApp schreiben. Anbieter ist WhatsApp Ireland Limited, Merrion Road, Dublin 4, Irland, ein Unternehmen von Meta. Dabei verarbeitet WhatsApp eure Telefonnummer, euren Profilnamen und Metadaten der Nachricht; die Inhalte sind Ende-zu-Ende-verschlüsselt. Meta kann Daten auch in die USA übermitteln; Meta ist nach dem EU-US Data Privacy Framework zertifiziert. Wer das nicht möchte, schreibt mir bitte per E-Mail.</p>
  <h3>Instagram</h3>
  <p>Für Nachrichten über Instagram gelten zusätzlich die Datenschutzbestimmungen von Meta Platforms Ireland Limited. Links zu Instagram und WhatsApp auf dieser Website sind einfache Links. Es werden keine Daten an Meta übertragen, solange ihr sie nicht anklickt.</p>
  <h2>Galerien</h2>
  <p>Die Spielgalerien, auf die diese Website verlinkt, betreibe ich selbst. Sie laufen über Cloudflare (Workers und R2-Speicher). Beim Öffnen einer Galerie oder beim Herunterladen von Bildern verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Bilder (Art. 6 Abs. 1 lit. f DSGVO). Die Galerien nutzen kein Tracking. Nach etwa 60 Tagen verkleinere ich die Bilder einer Galerie auf Webgröße; die Originale bekommt ihr auf Anfrage.</p>
  <p>Manche Galerien sind mit Passwort geschützt, verlangen zum Herunterladen einen Download-Code oder fragen vor dem Ansehen oder Herunterladen eure E-Mail-Adresse ab. Die E-Mail-Adresse speichere ich zusammen mit Galerie und Zeitpunkt, um zu sehen, wer die Galerie nutzt (Art. 6 Abs. 1 lit. f DSGVO). Ich nutze sie nicht für Werbung und gebe sie nicht weiter. Ich lösche sie mit der Galerie, spätestens nach 12 Monaten. Damit ihr Passwort, Code oder E-Mail nicht bei jedem Besuch neu eingeben müsst, setzt die Galerie dafür ein technisch notwendiges Cookie (bis zu 12 Monate, § 25 Abs. 2 TDDDG). Andere Cookies gibt es nicht.</p>
  <p>Einzelne Galerien mit Bildverkauf laufen über Pixieset Media Inc., Vancouver, Kanada. Wenn ihr dort eine Galerie öffnet, Bilder herunterladet oder kauft, verarbeitet Pixieset die dafür nötigen Daten in meinem Auftrag. Für Kanada gibt es einen Angemessenheitsbeschluss der EU-Kommission.</p>
  <h2>Fotos bei Spielen</h2>
  <p>Bei Spielen und Turnieren fotografiere ich im Auftrag von Vereinen und Veranstaltern. Die Bilder stelle ich in Galerien für die Teams bereit. Rechtsgrundlage ist der Auftrag (Art. 6 Abs. 1 lit. b DSGVO) und das berechtigte Interesse von Verein, Veranstalter und mir, Spiele zu dokumentieren und die Bilder bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO).</p>
  <p>Einzelne Bilder zeige ich als Beispiele meiner Arbeit auf dieser Website und auf Instagram (Art. 6 Abs. 1 lit. f DSGVO).</p>
  <p>Wer nicht auf veröffentlichten Bildern erscheinen möchte, kann sich jederzeit bei mir melden, bei Minderjährigen auch die Eltern. Ich entferne die betreffenden Bilder dann umgehend.</p>
  <h2>Eure Rechte</h2>
  <p>Ihr habt das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem könnt ihr euch bei einer Datenschutz-Aufsichtsbehörde beschweren, in Bayern beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.</p>
  <p>Stand: Dezember 2026</p>
</main>
  );
}

# Haarstudio 1 Mölln – Website-Neuentwicklung

Komplett neue Website für das **Haarstudio 1, Bergstraße 1A, 23879 Mölln** – als Pitch-/Verkaufsgrundlage. Der Salon hat aktuell **gar keine eigene Website**. Statisches HTML/CSS/JS ohne Framework, ohne Cookies.

## Ausgangslage (Argumente fürs Verkaufsgespräch)

1. **Keine Website vorhanden.** Die frühere Google-„business.site"-Seite wurde von Google abgeschaltet – der Link kursiert aber noch in Branchenverzeichnissen und führt auf eine **404-Fehlerseite**. Das kostet täglich Kundschaft und wirkt unprofessionell.
2. **Null Kontrolle über den eigenen Auftritt:** Alle Infos (Öffnungszeiten, Leistungen) stammen aus fremden Verzeichnissen – teils widersprüchlich, teils veraltet.
3. **Keine Preise, keine Fotos, keine Geschichte online** – Neukund:innen können sich kein Bild machen und gehen zum Wettbewerber (der eine Website hat).
4. **Verschenktes lokales Google-Ranking:** Ohne eigene Domain + strukturierte Daten überlässt der Salon die Suchergebnisse Portalen wie 11880 & Co.

## Das Konzept: „Einfach 1A."

Die Adresse **Bergstraße 1A** wird zur Marke: Die „1" ist Signatur-Element (riesige konturierte Ziffer mit Parallax), „1A" zieht sich als Gütesiegel durch alle Sektionen. Frisches Editorial-Design in Rot-Grau (Warmgrau, Anthrazit, sattes Rot) – bewusst eine Klasse über dem üblichen Kleinstadt-Friseur-Auftritt.

- **Typografie:** Bricolage Grotesque (Display) + Instrument Serif kursiv (Akzente) + Hanken Grotesk (Text) – alle lokal gehostet.
- **Split-Hero Damen/Herren** mit Hover-/Tap-Interaktion, Ticker, Leistungs-Liste mit Bild-Reveal.
- **„Herren ohne Termin"** als prominentes Alleinstellungsmerkmal (Walk-in-Band).
- **Montag = Ruhetag** überall klar kommuniziert, inkl. Live-Öffnungsstatus im Hero.
- **4 Seiten + Rechtliches + 404:** Start, Leistungen & Preise, Der Salon, Kontakt, Impressum, Datenschutz.
- **SEO komplett:** Titles/Descriptions, `HairSalon`-JSON-LD, BreadcrumbList, Open Graph, sitemap.xml, robots.txt, sprechende Dateinamen + Alt-Texte.
- **DSGVO-freundlich:** keine Cookies, kein Tracking, lokale Fonts, Google Maps per Zwei-Klick.
- Echte Google-Rezensions-Fragmente (ohne Namen) als „Stimmen".

## Platzhalter – vor dem Launch ersetzen

- [ ] **Fotos:** Alle Bilder in `assets/img/` sind lizenzfreie **Unsplash-Platzhalter** (Unsplash-Lizenz, siehe unten) und sollten durch echte Salonfotos ersetzt werden (Fototermin einplanen – stärkstes Verkaufsargument!).
- [ ] **Preise:** Die Preisliste enthält **Beispielpreise** (im Frontend als solche gekennzeichnet) – mit dem Salon final festlegen.
- [ ] **Impressum/Datenschutz:** Inhaber:in, E-Mail und Hosting-Anbieter eintragen, rechtlich prüfen lassen; Platzhalter `[…]` ersetzen.
- [ ] **Domain:** Vorschlag `haarstudio1-moelln.de` registrieren (Canonicals/Sitemap sind darauf vorbereitet) und Google Unternehmensprofil verknüpfen; toten business.site-Link in Verzeichnissen korrigieren lassen.
- [ ] Geo-Koordinaten im JSON-LD (53.6240, 10.6870) gegen Google Maps verifizieren.
- [ ] Öffnungszeiten bestätigen (Stand: Branchenverzeichnisse – Mo Ruhetag, Di–Fr 9–19, Sa 9–16).

## Bildnachweis (Platzhalter)

Fotos von Unsplash (Unsplash-Lizenz, kostenfrei nutzbar): unsplash.com – Motive: Saloninterieur, Styling, Haarwäsche, Herrenschnitt. Vor Launch durch eigene Fotos ersetzen.

## Struktur

```
index.html            Startseite (Split-Hero, Leistungen, Walk-in, Salon, Stimmen, Kontakt)
leistungen.html       Preislisten Damen/Herren/Farbe/Kinder (Beispielpreise)
salon.html            Über den Salon
kontakt.html          Kontakt, Öffnungszeiten (Mo Ruhetag), 2-Klick-Maps
impressum.html        Impressum (Platzhalter)
datenschutz.html      Datenschutzerklärung (Platzhalter)
404.html              Fehlerseite
assets/css|js|img|fonts
sitemap.xml, robots.txt
```

Deployment: beliebiger statischer Hoster (auch GitHub Pages). Keine Build-Schritte nötig.

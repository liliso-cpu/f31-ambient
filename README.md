# F31 Ambient

Jeden sterownik oświetlenia wnętrza BMW F31: **deska** (listwa, Zengge) i **nogi** (lampki, Lotus Lantern). Cała aplikacja to jeden plik: `web/index.html`.

- Synchronizacja: jeden kolor na obu strefach albo każda osobno. Strefę można też wybrać, dotykając jej na rysunku.
- **Zgaś wszystko**: duży przycisk zawsze na dole ekranu. Komenda idzie trzy razy. Strefa bez połączenia zgaśnie zaraz po połączeniu.
- Koło barw, gotowe kolory, jasność, pamięć ustawień, powrót po zerwaniu połączenia.

**Sprawdzone na symulowanych sterownikach, jeszcze nie w aucie.** Pierwszy test: [docs/TEST-W-AUCIE.md](docs/TEST-W-AUCIE.md). Protokoły: [docs/PROTOKOLY.md](docs/PROTOKOLY.md).

## iPhone

Safari nie obsługuje Bluetooth dla stron, dlatego adres otwiera się w darmowej aplikacji **Bluefy** i tam zapisuje w zakładkach.

## Publikacja

Settings → Pages → Source: **GitHub Actions**. Każda zmiana w `main` publikuje katalog `web/`.

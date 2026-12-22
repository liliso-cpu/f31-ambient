# Protokoły BLE

Źródła (MIT): [8none1/lednetwf_ble](https://github.com/8none1/lednetwf_ble), [dave-code-ruiz/elkbledom](https://github.com/dave-code-ruiz/elkbledom).

## Deska: Zengge / LEDnetWF

Usługa `FFFF`, zapis `FF01`, odpowiedzi `FF02`. Nagłówek każdej komendy: `00 SEQ 80 00 LEN_HI LEN_LO LEN+1 CMDID`.
Zapytanie o stan `81 8A 8B 96` (dla `IOTB…`: `EA 81 8A 8B`) zwraca numer produktu, od którego zależy format koloru:

| Produkt | Kolor |
|---|---|
| `08 3C A1` | `31 R G B 00 00 0F cks` |
| `06 44 48 54` | `31 R G B 00 F0 0F cks` |
| `07 0E 1E 29 33 35` | `31 R G B 00 00 F0 0F cks` |
| `A2` | `46 R G B 00 00 cks` |
| `IOTB…` | `E0 01 00 A1 HS HS V …` |
| pozostałe | `3B A1 HS HS V 00×7 cks` |

`HS = (hue << 7) | saturation`, `cks` = suma bajtów & FF. Starsze firmware gasi tylko `71 24 0F A4`, nowsze `3B 24 … 91`, więc wysyłamy obie formy.

Sprawdzone w aucie: `IOTBT`, produkt `0xAD`, wersja 10. Włączanie, kolor i gaszenie działają w tej ramce. Siódmy bajt odpowiedzi `EA 81` to zasilanie: `23` świeci, `24` zgaszone.

Część urządzeń `IOTB…` używa innych komend (`E1 03`, `E2 0B`, `E0 01 00 C1`), których aplikacja jeszcze nie obsługuje.

Sterownik odpowiada swoim stanem także na zwykłe komendy, dlatego odpowiedź nie może wywoływać ponownego wysłania stanu.

## Nogi: ELK-BLEDOM

Usługa `FFF0`, zapis `FFF3`. Włącz `7E 04 04 F0 00 01 FF 00 EF`, zgaś `7E 04 04 00 00 00 FF 00 EF`, kolor `7E 07 05 03 R G B 10 EF`. Jasność to skalowanie RGB. Stan nie jest potwierdzany.

Wariant `BLEDDM`: kolor `7E 00 05 03 R G B 00 EF` i około 300 ms przerwy między komendami, bo zbyt szybkie gubi.

Klony `MELK…` wymagają po połączeniu `7E 07 83` i `7E 04 04`, a `LEDBLE`/`LED-` używają `FFE0`/`FFE1`. Aplikacja jeszcze ich nie obsługuje.

## Sceny i muzyka (z opisów protokołu, w aucie jeszcze niesprawdzone)

- Deska, scena: `E1 01 00 JASNOŚĆ WZÓR ODMIANA KIERUNEK 64 TEMPO 00 A1 00 00 00 N`, potem N razy `A1 HS HS V`. CMDID `0B`.
- Deska, własny mikrofon: `E1 05 01 JASNOŚĆ TRYB 00 00 CZUŁOŚĆ 00×17 A1 00 00 00 N`, potem paleta. CMDID `0A`.
- Nogi, własny mikrofon: `7E 04 07 01|00 FF FF FF 00 EF`, efekt `7E 05 03 80..87 04 FF FF 00 EF`, czułość `7E 04 06 V FF FF FF 00 EF`.
- Nogi w scenie dostają zwykłe kolory z telefonu, bo ich wbudowane programy mają stałe kolory.
- Deska, długość listwy: bajty 17–18 odpowiedzi `EA 81` to liczba punktów, bajt 23 to segmenty. Podgląd `E1 08 FF N_HI N_LO 00 64 3C 64 78 64 00 00 SEG`, zapis `E0 14 01 00 N_HI N_LO SEG 00`. Sam podgląd niczego nie zapisuje.

# Mgławica Oriona oczami Teleskopu Romana

Interaktywny pokaz dla nauczycieli (liceum, klasy 7–8) zbudowany na jednym z siedmiu pierwszych obrazów Kosmicznego Teleskopu Nancy Grace Roman: Mgławicy Oriona (NASA, 7 grudnia 2026 r.). Drugi pokaz z szablonu [Mgławica Carina oczami Teleskopu Romana](https://lucid-academy.github.io/roman-karina/). Przygotowała Lucid Academy.

Strona: https://lucid-academy.github.io/roman-orion/

## Części

- **Start i wstęp** – od pierwszej obserwacji mgławicy przez lunetę (1610) i pierwszego zdjęcia mgławicy w historii (1880) do obrazu Romana.
- **Spacer po zdjęciu** – 10 punktów: gromada Trapez, dysk protoplanetarny 114-426, wybuch w OMC-1 sprzed ok. 500 lat, M43, włókno z protogwiazdami, HOPS 99 i jej dżet, galaktyki za mgławicą, Biegnący Człowiek (NGC 1977), Iota Orionis i gwiazdy uciekinierki, skraj obłoku L1641. Położenia wyliczone z katalogowych współrzędnych obiektów i WCS zapisanego w pliku NASA.
- **Lot nad mgławicą** – kokpit nad prawdziwym zdjęciem: sterowanie strzałkami (na telefonie joystickiem), wskaźniki z prawdziwymi liczbami (prędkość w latach świetlnych na sekundę i jako wielokrotność prędkości światła, przebyta droga i czas lotu Voyagera 1, najbliższy punkt spaceru), minimapa, autopilot przez 10 punktów (także w pokazie automatycznym). Płaski lot nad płaszczyzną nieba, bez udawanego 3D (`js/lot.js`).
- **Skala** – rozmiar obrazu, tarcze Księżyca, pola widzenia teleskopów, 18 detektorów, mozaika z 8 ujęć, Układ Słoneczny w jednym pikselu (ok. 44 j.a.) i odjazd: niebo z Gai, Droga Mleczna, Grupa Lokalna, gromady galaktyk, sieć galaktyk (DESI), granica widzialnego Wszechświata (Planck), oś czasu.
- **Filtry i kolory** – kanały F062 / F106 / F213 oraz warstwa jasności F146.
- **Światło i widmo** – widmo, filtry, kolory oczami człowieka, skład gwiazd.
- **Jak to powstało** – materiały, narzędzia, pięć kroków do własnej lekcji.

## Technika

OpenSeadragon (kafelki DZI z libvips, WebP 510 px), czysty HTML/CSS/JS bez budowania. Strona działa też otwarta z pliku. Odległość przyjęta w wyliczeniach: ok. 1300 lat świetlnych (paralaksa VLBA, Kounkel i in. 2017); NASA podaje 1500.

## Źródła obrazów

Roman: NASA, STScI, Caltech/IPAC. Mapy nieba i Galaktyki: ESA/Gaia/DPAC (CC BY-SA 3.0 IGO). DESI: DESI Collaboration/NOIRLab, C. Lamman (CC BY 4.0). Planck: ESA/Planck Collaboration (standardowa licencja ESA – użycie edukacyjne). Pełna lista w oknie „O stronie”.

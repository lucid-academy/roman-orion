/* Treść pokazu „Mgławica Oriona oczami Teleskopu Romana”. Współrzędne w pikselach pełnego obrazu NASA (55 320 × 57 844), początek w lewym górnym rogu.
   view: x, y – środek tego, co ma być widoczne; w – szerokość widocznego fragmentu; h – wysokość (domyślnie 0,58 × w); rot – obrót widoku w stopniach.
   Pola tekstowe kroku: hak (zdanie otwierające), liczba [wartość, opis], sekcje [{p, t}], pytanie {p, odp[], ok, wyj},
   zobacz (id kroku, do którego prowadzi przycisk), linki [[adres, tekst]], dociekliwi (szczegóły dla liceum i nauczycieli).
   Krok kinowy: kino (panel się chowa), licznik (szerokość widoku), czas, opoznienie, ruch: "sinus", przenikanie (ms).
   Położenia punktów spaceru wyliczono z katalogowych współrzędnych obiektów i współrzędnych nieba zapisanych w pliku NASA (AVM/WCS). */
window.TRESC = {
  tytul: "Mgławica Oriona oczami Teleskopu Romana",
  adres: "https://lucid-academy.github.io/roman-orion/",
  karina: "https://lucid-academy.github.io/roman-karina/",

  // obiekt główny – używany w scenach „Skali” (js/teleskopy.js) i we wstępie
  obiekt: {
    nazwa: "Mgławica Oriona", lat: 1300, podpis: "1300 lat świetlnych od nas", widacZPolski: true,
    drugi: { nazwa: "Mgławica Carina", lb: [286.30, -0.07], lat: 7600, podpis: "7600 lat świetlnych", galaktyka: [1666.6, 2059.2] }
  },

  moduly: [
    { id: "start", nazwa: "Start", krotka: "Start" },
    { id: "spacer", nazwa: "Spacer po zdjęciu", krotka: "Spacer" },
    { id: "lot", nazwa: "Lot nad mgławicą", krotka: "Lot" },
    { id: "skala", nazwa: "Skala", krotka: "Skala" },
    { id: "kolory", nazwa: "Filtry i kolory", krotka: "Kolory" },
    { id: "widmo", nazwa: "Światło i widmo", krotka: "Widmo" },
    { id: "jak", nazwa: "Jak to powstało", krotka: "Jak powstało" },
    { id: "koniec", nazwa: "Koniec", ukryta: true }
  ],

  kroki: [
    /* ---------- START ---------- */
    {
      id: "start", modul: "start",
      tytul: "Mgławica Oriona oczami Teleskopu Romana",
      hak: "Tę mgławicę widać z Polski gołym okiem. Roman pokazał ją na obrazie, który ma ponad 3 miliardy pikseli.",
      lead: "To jeden z siedmiu pierwszych obrazów Kosmicznego Teleskopu Nancy Grace Roman, pokazanych przez NASA 7 grudnia 2026 r. Mgławica Oriona to najbliższe Ziemi miejsce, w którym rodzą się masywne gwiazdy.",
      fakty: [
        ["ponad 3 mld", "pikseli w jednym obrazie"],
        ["ok. 1300", "lat świetlnych od Ziemi"],
        ["ok. 40", "lat świetlnych na bok"],
        ["8 ujęć", "10–11 godzin pracy teleskopu"]
      ],
      sekcje: [
        { p: "Jak oglądać", t: "Strzałki, spacja lub pilot – następny i poprzedni krok. Obraz możesz w każdej chwili przybliżać i przesuwać myszką lub palcami. Po pierwszym kliknięciu włączy się spokojny dźwięk tła (klawisz M go wycisza)." }
      ],
      pytanie: {
        p: "Jak myślisz: jak długo leciało do nas światło, które sfotografował Roman?",
        odp: ["ok. 8 minut", "ok. 130 lat", "ok. 1300 lat"], ok: 2,
        wyj: "Ok. 1300 lat. Światło wyruszyło z mgławicy we wczesnym średniowieczu. 8 minut leci do nas światło Słońca."
      },
      dociekliwi: "Odległość do mgławicy długo szacowano na ok. 480 parseków (ok. 1560 lat świetlnych) – stąd liczba 1500 lat świetlnych, którą podaje też NASA. Pomiary paralaksy młodych gwiazd radioteleskopami VLBA z lat 2007–2017 dały 389–414 parseków, czyli ok. 1270–1350 lat świetlnych, a dane satelity Gaia są z nimi zgodne. Na tej stronie przyjmujemy ok. 1300 lat świetlnych.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },

    /* ---------- SPACER ---------- */
    {
      id: "trapez", modul: "spacer", nr: 1,
      tytul: "Gromada Trapez", podtytul: "serce mgławicy",
      punkt: [29120, 28747],
      hak: "Te jasne gwiazdy oświetlają całą mgławicę. Są młodsze niż pierwsi ludzie na Ziemi.",
      liczba: ["ok. 2000", "bardzo młodych gwiazd skupionych wokół Trapezu"],
      sekcje: [
        { p: "Co to jest?", t: "Gromada Trapez – kilka masywnych, gorących gwiazd w środku mgławicy. Przez lunetę cztery najjaśniejsze układają się w czworokąt, stąd nazwa. Najmasywniejsza, Theta-1 Orionis C, ma ok. 40 mas Słońca." },
        { p: "Dlaczego mgławica świeci?", t: "Gwiazdy Trapezu wysyłają tyle ultrafioletu, że rozbijają atomy wodoru w otaczającym gazie i gaz zaczyna świecić. Ich promieniowanie i wiatr wydrążyły w obłoku jaskinię, a my zaglądamy do niej od strony wejścia." }
      ],
      pytanie: {
        p: "Ile lat mają gwiazdy w tej gromadzie?",
        odp: ["ok. 4,6 mld lat – tyle co Słońce", "ok. 100 mln lat", "mniej niż 2 mln lat"], ok: 2,
        wyj: "Mniej niż 2 mln lat – są tysiące razy młodsze od Słońca. Gdy na Ziemi żyły dinozaury, tych gwiazd jeszcze nie było."
      },
      dociekliwi: "Na zdjęciu Romana najjaśniejsze gwiazdy Trapezu są prześwietlone, bo kamera musiała naraz zarejestrować też słabe gwiazdy i pył. Świecąca mgławica to cienka warstwa gazu na powierzchni wielkiego, ciemnego Obłoku Molekularnego Oriona, który leży za nią. Gwiazdy Trapezu powstały z tego obłoku i od tamtej pory go rozpraszają. Średni wiek gwiazd gromady szacuje się na mniej niż 1–2 mln lat.",
      view: { x: 29120, y: 28747, w: 6000 }
    },
    {
      id: "dysk", modul: "spacer", nr: 2,
      tytul: "Dysk 114-426", podtytul: "tu mogą powstać planety",
      punkt: [29430, 29587],
      hak: "Ta ciemna kreseczka to dysk gazu i pyłu wokół młodej gwiazdy, ok. 15 razy szerszy niż orbita Neptuna.",
      liczba: ["ok. 950 j.a.", "średnica dysku (1 j.a. to odległość Ziemi od Słońca)"],
      sekcje: [
        { p: "Co to jest?", t: "Dysk widziany prawie z boku. Gwiazda jest schowana w jego środku, a nad dyskiem i pod nim jej światło oświetla pył. Dlatego dysk ma jasne „czapeczki”." },
        { p: "Jak go widać?", t: "To największy taki dysk w Mgławicy Oriona. Odcina się od świecącego gazu jak ciemna sylwetka – trochę jak mucha na tle zapalonej lampy. Dyski wokół młodych gwiazd Oriona odkrył Teleskop Hubble'a ponad 30 lat temu." }
      ],
      pytanie: {
        p: "Co może kiedyś powstać z takiego dysku?",
        odp: ["Planety", "Czarna dziura", "Galaktyka"], ok: 0,
        wyj: "Planety. Z podobnego dysku ok. 4,6 mld lat temu powstały planety Układu Słonecznego, także Ziemia."
      },
      dociekliwi: "Na zdjęciu Romana dysk ma ok. 20 pikseli długości. Pomiary radioteleskopów ALMA pokazały, że gwiazda w jego środku ma mniej niż jedną masę Słońca. Dyski w Orionie powoli „wyparowują” pod wpływem ultrafioletu gwiazd Trapezu. Ten leży w cieniu i oświetla go głównie rozproszone światło mgławicy. W Mgławicy Oriona jest ponad tysiąc młodych gwiazd o małej masie, a wiele z nich ma dyski.",
      view: { x: 29430, y: 29587, w: 240 }
    },
    {
      id: "wybuch", modul: "spacer", nr: 3,
      tytul: "Wybuch sprzed 500 lat", podtytul: "fajerwerk przy narodzinach gwiazd",
      punkt: [29669, 28433],
      hak: "Za mgławicą kilka rodzących się, masywnych gwiazd zbliżyło się do siebie tak bardzo, że rozerwało to ich grupę. Gaz rozprysnął się na wszystkie strony.",
      liczba: ["ok. 500 lat", "tyle minęło od wybuchu w świetle, które do nas dociera"],
      sekcje: [
        { p: "Co widać?", t: "Różowe i czerwone smugi to tzw. palce Oriona: strumienie gazu wyrzucone przez wybuch. Świeci w nich rozgrzany wodór cząsteczkowy, m.in. na długości fali 2,12 µm, którą rejestruje najdłuższy filtr Romana." },
        { p: "Co się stało?", t: "Masywne gwiazdy rodzą się w ciasnych grupach. Gdy kilka z nich zbliży się do siebie, grawitacja może je rozrzucić. Dwie z tych gwiazd do dziś oddalają się od miejsca zdarzenia: jedna z prędkością ok. 29 km/s, druga ok. 13 km/s." }
      ],
      pytanie: {
        p: "Kiedy naprawdę doszło do tego wybuchu?",
        odp: ["ok. 500 lat temu", "ok. 1800 lat temu", "jeszcze się nie wydarzył"], ok: 1,
        wyj: "Ok. 1800 lat temu. Widzimy mgławicę tak, jak wyglądała 500 lat po wybuchu, ale jej światło leci do nas jeszcze ok. 1300 lat."
      },
      dociekliwi: "Obiekt BN i tzw. źródło I to dwie najbliższe nam rodzące się masywne gwiazdy. Ich ruch, zmierzony radioteleskopami, prowadzi do wspólnego miejsca sprzed ok. 500 lat. Radioteleskop ALMA pokazał ponad sto strumieni gazu rozchodzących się z tego miejsca – im dalej od środka, tym szybciej. Astronomowie przypuszczają, że podobne wybuchy mogą odpowiadać za część rozbłysków w podczerwieni obserwowanych w innych galaktykach.",
      view: { x: 30050, y: 28100, w: 1700 }
    },
    {
      id: "m43", modul: "spacer", nr: 4,
      tytul: "Mgławica de Mairana (M43)", podtytul: "mała siostra",
      punkt: [29078, 24065],
      hak: "Tę prawie okrągłą mgławicę rozświetla jedna gwiazda.",
      liczba: ["1", "gorąca gwiazda wystarcza, żeby rozświetlić całą M43"],
      sekcje: [
        { p: "Co to jest?", t: "Osobna bańka świecącego gazu tuż obok głównej mgławicy. W jej środku jest gorąca gwiazda NU Orionis i to jej ultrafiolet sprawia, że gaz świeci." },
        { p: "Dlaczego jest osobno?", t: "Obie mgławice rozdziela ciemny pas gęstego pyłu. Wygląda jak przerwa, ale to pył, który zasłania świecący gaz za nim." }
      ],
      pytanie: {
        p: "Ciemny pas między mgławicami to…",
        odp: ["pusta przestrzeń", "pył zasłaniający świecący gaz", "cień Ziemi"], ok: 1,
        wyj: "Pył. Podczerwień przechodzi przez pył łatwiej niż światło widzialne, dlatego Roman widzi w nim więcej gwiazd niż zwykły teleskop."
      },
      dociekliwi: "Mgławicę opisał francuski uczony Jean-Jacques d'Ortous de Mairan przed 1731 r., a Charles Messier wpisał ją w 1769 r. do swojego katalogu pod numerem 43. NU Orionis to gwiazda typu B, chłodniejsza od najgorętszych gwiazd Trapezu, dlatego jej mgławica jest mniejsza. Prawie kulisty obłok zjonizowany przez jedną gwiazdę to dla astronomów wygodny przypadek do sprawdzania modeli.",
      view: { x: 29078, y: 24300, w: 7000 }
    },
    {
      id: "wlokno", modul: "spacer", nr: 5,
      tytul: "Gwiezdna wytwórnia", podtytul: "włókno na północ od mgławicy",
      punkt: [33000, 19700],
      hak: "Na północ od mgławicy ciągnie się gęste włókno gazu i pyłu. Wciąż rodzą się w nim nowe gwiazdy.",
      liczba: ["330", "bardzo młodych gwiazd zbadał przegląd HOPS w obłokach Oriona"],
      sekcje: [
        { p: "Co to jest?", t: "Fragment długiego włókna gęstego gazu i pyłu. Astronomowie nazywają je włóknem w kształcie całki, bo wygina się jak znak ∫." },
        { p: "Co widać?", t: "Pomarańczowe i czerwone smugi to pył oświetlony przez rodzące się gwiazdy. Jasne, rozmyte wachlarze to wnęki wydrążone przez ich strumienie gazu. Same protogwiazdy są schowane głęboko w pyle." }
      ],
      pytanie: {
        p: "Dlaczego rodzące się gwiazdy trudno zobaczyć w zwykłym świetle?",
        odp: ["Bo jeszcze nie świecą", "Bo są schowane w gęstym pyle", "Bo są za małe"], ok: 1,
        wyj: "Są schowane w kokonach z pyłu. Podczerwień przechodzi przez pył łatwiej, dlatego Roman widzi więcej niż teleskop pracujący w świetle widzialnym."
      },
      dociekliwi: "Włókno tworzą obłoki OMC-1, OMC-2 i OMC-3 (OMC to skrót od Orion Molecular Cloud). Przegląd HOPS (Herschel Orion Protostar Survey) zbadał w obłokach Oriona 330 bardzo młodych gwiazd, głównie protogwiazd. To największa taka grupa zbadana w jednym kompleksie obłoków w pobliżu Słońca.",
      view: { x: 33300, y: 19600, w: 8000 }
    },
    {
      id: "hops99", modul: "spacer", nr: 6,
      tytul: "HOPS 99", podtytul: "protogwiazda i jej dżet",
      punkt: [42234, 18747],
      hak: "Tej gwiazdy jeszcze nie widać, ale widać strumień gazu, który z niej wylatuje.",
      liczba: ["kilkaset km/s", "z taką prędkością pędzą zwykle dżety młodych gwiazd"],
      sekcje: [
        { p: "Co to jest?", t: "HOPS 99 to protogwiazda, czyli gwiazda w trakcie narodzin. Jest w najmłodszym stadium i wciąż otula ją gruby kokon gazu i pyłu. NASA wyróżniła ją w opisie zdjęcia." },
        { p: "Co widać?", t: "Czerwona smuga to dżet: gaz wyrzucany wzdłuż osi obrotu młodej gwiazdy. Świeci tam, gdzie uderza w otaczający gaz i pył. Takie świecące ślady nazywa się obiektami Herbiga-Haro." }
      ],
      pytanie: {
        p: "Skąd bierze się dżet?",
        odp: ["Z wybuchu gwiazdy", "Z gazu opadającego na młodą gwiazdę – część jest wyrzucana wzdłuż osi obrotu", "Z komety"], ok: 1,
        wyj: "Gaz z dysku opada na młodą gwiazdę, a pole magnetyczne wyrzuca część z niego wzdłuż osi obrotu. Gwiazda pozbywa się w ten sposób nadmiaru ruchu obrotowego i może dalej rosnąć."
      },
      dociekliwi: "NASA zwraca uwagę na ten fragment w prawym górnym rogu zdjęcia: obok dżetu widać tu też odległe galaktyki (następny punkt). Protogwiazdy w najmłodszym stadium, nazywanym klasą 0, mają zwykle najwyżej kilkadziesiąt tysięcy lat. HOPS 99 należy do tej klasy.",
      view: { x: 41950, y: 18850, w: 2600 }
    },
    {
      id: "galaktyki", modul: "spacer", nr: 7,
      tytul: "Galaktyki za mgławicą", podtytul: "widać je przez obłok pyłu",
      punkt: [48840, 10480],
      hak: "Te rozmyte plamki to nie gwiazdy, tylko całe galaktyki – daleko za mgławicą.",
      liczba: ["miliardy gwiazd", "w każdej z tych plamek"],
      sekcje: [
        { p: "Jak odróżnić je od gwiazd?", t: "Gwiazdy są punktami, a jasne mają promienie. Galaktyki są rozmyte i mają kształt: wydłużony owal (dysk widziany z boku) albo okrągłą plamkę z jaśniejszym środkiem." },
        { p: "Dlaczego są czerwone?", t: "Ich światło przechodzi przez cały obłok Oriona, a pył zatrzymuje krótsze fale. Przechodzi głównie podczerwień, która na tym zdjęciu ma kolor czerwony i pomarańczowy." }
      ],
      pytanie: {
        p: "Te galaktyki leżą daleko za mgławicą. Dlaczego widać je przez pył?",
        odp: ["Bo pył ma dziury", "Bo Roman rejestruje podczerwień, która przechodzi przez pył", "Bo galaktyki świecą jaśniej niż gwiazdy"], ok: 1,
        wyj: "Podczerwień przechodzi przez pył dużo łatwiej niż światło widzialne. Dlatego Roman widzi galaktyki, które na zwykłych zdjęciach giną za obłokiem."
      },
      dociekliwi: "NASA zwraca uwagę na galaktykę spiralną, której wcześniej nie było w katalogach – widać ją przez pył. Inne galaktyki tła wyglądają na zdjęciu jak małe czerwone dyski, a w tym rogu jest ich wiele. Ich odległości nie zmierzono. Roman ma w przeglądach nieba mierzyć setki milionów galaktyk, żeby badać ciemną energię.",
      view: { x: 48850, y: 10490, w: 440 }
    },
    {
      id: "biegacz", modul: "spacer", nr: 8,
      tytul: "Biegnący Człowiek", podtytul: "mgławica, która odbija światło",
      punkt: [37324, 12649],
      hak: "Niebieska poświata to nie świecący gaz, tylko pył, który rozprasza światło gwiazd – jak mgła w świetle reflektorów.",
      liczba: ["ok. 15 lat świetlnych", "szerokość „biegnącego człowieka”"],
      sekcje: [
        { p: "Co to jest?", t: "Mgławica refleksyjna NGC 1977. Oświetla ją głównie gorąca gwiazda 42 Orionis. Pył rozprasza niebieskie światło łatwiej niż czerwone – z podobnego powodu niebo w dzień jest niebieskie." },
        { p: "Gdzie ten człowiek?", t: "Nazwa pochodzi od ciemnych pasm pyłu, które na zwykłych zdjęciach układają się w biegnącą postać. Na zdjęciu Romana, w podczerwieni, pył jest bardziej przezroczysty i ten kształt wygląda inaczej." }
      ],
      pytanie: {
        p: "Dlaczego niebo w dzień jest niebieskie?",
        odp: ["Bo odbija się w nim ocean", "Bo powietrze rozprasza niebieskie światło Słońca silniej niż czerwone", "Bo tlen jest niebieski"], ok: 1,
        wyj: "Cząsteczki powietrza rozpraszają krótsze fale (niebieskie) silniej niż dłuższe. W mgławicy refleksyjnej podobnie działają drobinki pyłu."
      },
      dociekliwi: "Kompleks tworzą trzy mgławice: NGC 1973, NGC 1975 i NGC 1977. Leży ok. 0,6° na północ od Mgławicy Oriona i jest północnym końcem Miecza Oriona. 42 Orionis (inaczej c Orionis) to gorąca gwiazda typu B. To jeden z ulubionych celów astrofotografów amatorów.",
      view: { x: 37200, y: 11800, w: 15000 }
    },
    {
      id: "iota", modul: "spacer", nr: 9,
      tytul: "Iota Orionis", podtytul: "gwiazda na końcu Miecza",
      punkt: [19515, 42865],
      hak: "Najjaśniejsza gwiazda na tym zdjęciu. Widać ją gołym okiem – to dolny koniec Miecza Oriona.",
      liczba: ["12", "promieni wokół jasnych gwiazd na zdjęciach Romana"],
      sekcje: [
        { p: "Skąd 12 promieni?", t: "Gwiazdy nie mają promieni. Te kreski powstają w teleskopie: światło ugina się na sześciu podporach małego lustra. Roman daje 12 promieni, Webb 8, a Hubble 4." },
        { p: "Kosmiczny bilard", t: "Ok. 2,5 mln lat temu, w młodej gromadzie Trapezu, ta para gwiazd zbliżyła się do innej pary. Dwie gwiazdy zostały wyrzucone w przeciwne strony z prędkością ponad 100 km/s. Dziś to AE Aurigae w Woźnicy i Mu Columbae w Gołębiu." }
      ],
      pytanie: {
        p: "Ile promieni miałyby te gwiazdy na zdjęciu Hubble'a?",
        odp: ["4", "8", "12"], ok: 0,
        wyj: "Cztery. Podpory lustra Hubble'a układają się w krzyż, więc promienie z przeciwległych podpór nakładają się na siebie."
      },
      dociekliwi: "Iota Orionis to para gorących, masywnych gwiazd krążących po bardzo wydłużonej orbicie. Ich drogę i drogi obu uciekinierów da się cofnąć w czasie – przecinają się w gromadzie Trapezu sprzed ok. 2,5 mln lat. Wokół Iota Orionis leży gromada NGC 1980: ma ok. 4–5 mln lat i znajduje się przed obłokiem Oriona, a nie w nim. Więcej o promieniach dyfrakcyjnych jest w pokazie o Mgławicy Carina.",
      view: { x: 19515, y: 42865, w: 8000 }
    },
    {
      id: "l1641", modul: "spacer", nr: 10,
      tytul: "Skraj obłoku L1641", podtytul: "kolejne gwiazdy w kokonach",
      punkt: [5784, 52358],
      hak: "Obłok, z którego powstała mgławica, ciągnie się daleko na południe, poza kadr. Tu rodzi się kolejna grupa gwiazd.",
      liczba: ["ok. 130 lat świetlnych", "tyle dalej od nas leży ta część obłoku niż gromada Trapez"],
      sekcje: [
        { p: "Co to jest?", t: "Skraj obłoku L1641, południowej części wielkiego Obłoku Molekularnego Oriona A. Czerwone smugi i jasne wachlarze to dżety i wnęki wydrążone przez młode gwiazdy, wciąż schowane w pyle." },
        { p: "Obłok jest pochylony", t: "Pomiary radioteleskopami pokazały, że ta część obłoku leży ok. 130 lat świetlnych dalej od nas niż gromada Trapez. Obłok nie stoi więc do nas bokiem, tylko jest pochylony." }
      ],
      pytanie: {
        p: "Jak astronomowie mierzą odległość do takich gwiazd?",
        odp: ["Taśmą mierniczą", "Z paralaksy: sprawdzają, jak gwiazda przesuwa się na niebie, gdy Ziemia obiega Słońce", "Z jasności Księżyca"], ok: 1,
        wyj: "Z paralaksy. Gdy Ziemia krąży wokół Słońca, bliska gwiazda pozornie przesuwa się na tle bardzo dalekich obiektów. Im mniejsze przesunięcie, tym gwiazda jest dalej."
      },
      dociekliwi: "Pomiary wykonano siecią radioteleskopów VLBA (przegląd GOBELINS, 2017): gromada Mgławicy Oriona – 388 ± 5 parseków, południowa część obłoku L1641 – 428 ± 10 parseków. Parsek to ok. 3,26 roku świetlnego. Litera L w nazwie pochodzi od katalogu ciemnych mgławic Beverly Lynds z 1962 r.",
      view: { x: 6000, y: 52000, w: 6000 }
    },

    /* ---------- LOT NAD MGŁAWICĄ (js/lot.js) ---------- */
    {
      id: "lot", modul: "lot", lot: true,
      tytul: "Lot nad mgławicą",
      hak: "Wsiądź do statku i przeleć nad zdjęciem Romana. Liczby na wskaźnikach są prawdziwe: tak daleko i tak szybko leciałbyś naprawdę.",
      liczba: ["ok. 31,6 mln ×", "szybciej niż światło leci statek, który pokonuje rok świetlny w sekundę"],
      sekcje: [
        { p: "Sterowanie", t: "Strzałka w górę dodaje gazu, w dół hamuje, w bok skręca. Klawisze + i − przybliżają i oddalają widok, spacja zatrzymuje statek, P włącza autopilota, Esc kończy lot. Na telefonie: joystick i przyciski na ekranie." },
        { p: "Wskaźniki", t: "Prędkość w latach świetlnych na sekundę i ile to razy szybciej niż światło. Przebyta droga i czas, jaki zajęłaby ona sondzie Voyager 1. Najbliższy punkt spaceru ze strzałką – kliknij jego numer na obrazie, a autopilot cię tam zabierze." },
        { p: "Uczciwie", t: "To lot nad zdjęciem, a nie w trójwymiarowej mgławicy. Zdjęcie jest płaskie i nie mówi, jak daleko od nas leży każdy obłok, więc przesuwamy się po płaszczyźnie nieba w odległości mgławicy. Żaden statek nie może lecieć szybciej niż światło – tu przyspieszamy czas." }
      ],
      pytanie: {
        p: "Statek pokonuje 1 rok świetlny w sekundę. Ile razy szybciej niż światło leci?",
        odp: ["ok. 1000 razy", "ok. 30 milionów razy", "ok. 30 miliardów razy"], ok: 1,
        wyj: "Ok. 31,6 mln razy. Światło potrzebuje na rok świetlny całego roku, a rok ma ok. 31,6 mln sekund."
      },
      dociekliwi: "Prędkość liczymy z tego, jak szybko przesuwa się obraz: piksel to 0,11 sekundy kątowej, czyli w odległości 1300 lat świetlnych ok. 44 j.a. Voyager 1 leci ok. 17 km/s, czyli ok. 3,6 j.a. na rok – na jeden rok świetlny potrzebowałby ok. 17 600 lat. Obraz obraca się przy skręcie, bo kierunek lotu jest zawsze u góry ekranu. Mapka w rogu pokazuje, gdzie jesteś na całym zdjęciu.",
      czasAuto: 240000,
      view: { x: 29120, y: 27800, w: 16000 }
    },

    /* ---------- SKALA ---------- */
    {
      id: "rozmiar", modul: "skala",
      tytul: "Jak duży jest ten obraz?",
      hak: "Światło potrzebuje ok. 40 lat, żeby przelecieć przez ten obraz od brzegu do brzegu.",
      liczba: ["ok. 40", "lat świetlnych na bok"],
      sekcje: [
        { p: "Na niebie i w przestrzeni", t: "Na niebie obraz ma ok. 1,7 × 1,8°. Mgławica jest ok. 1300 lat świetlnych od nas, więc w przestrzeni to ok. 38 × 40 lat świetlnych. Podziałka w prawym dolnym rogu zmienia się przy przybliżaniu." }
      ],
      pytanie: {
        p: "Ile lat leci do nas światło z tej mgławicy?",
        odp: ["8 minut", "ok. 40 lat", "ok. 1300 lat"], ok: 2,
        wyj: "Ok. 1300 lat. Światło, które zarejestrował Roman, wyruszyło we wczesnym średniowieczu. 8 minut leci do nas światło Słońca."
      },
      dociekliwi: "Rachunek: 1,69° to 0,0295 radiana, a 0,0295 × 1300 ≈ 38 lat świetlnych. NASA podaje ok. 1800 lat świetlnych kwadratowych powierzchni – liczy dla odległości 1500 lat świetlnych, więc wychodzi jej trochę więcej. Czarne, schodkowe brzegi to miejsca, których nie objęło żadne z ośmiu ujęć.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "ksiezyc", modul: "skala",
      tytul: "Księżyc dla porównania",
      hak: "Na niebie ten obraz zajmuje tyle, co ponad trzy tarcze Księżyca w pełni ustawione obok siebie.",
      liczba: ["ok. 0,5°", "średnica tarczy Księżyca"],
      sekcje: [
        { p: "Czy można to zobaczyć?", t: "Tak. Mgławica Oriona to środkowa „gwiazdka” Miecza Oriona, pod trzema gwiazdami Pasa. Z Polski najlepiej widać ją zimą wieczorem nad południowym horyzontem. Gołym okiem wygląda jak mglista gwiazda, a przez lornetkę jak mała mgiełka." }
      ],
      pytanie: {
        p: "Kiedy najlepiej szukać Oriona na wieczornym niebie w Polsce?",
        odp: ["Latem", "Zimą", "Nigdy – widać go tylko z półkuli południowej"], ok: 1,
        wyj: "Zimą. Od grudnia do lutego Orion wieczorem świeci nad południowym horyzontem. Latem jest na niebie razem ze Słońcem, więc go nie widać."
      },
      dociekliwi: "Tarcze są narysowane w skali obrazu: średnica 0,52° to ok. 17 tys. pikseli. Mgławica leży ok. 5,4° na południe od równika niebieskiego, dlatego widać ją z prawie całej Ziemi.",
      view: { x: 27660, y: 28922, w: 58000, h: 60000 }
    },
    {
      id: "pola", modul: "skala",
      tytul: "Pola widzenia teleskopów",
      hak: "Jedno ujęcie Romana obejmuje ok. 100 razy więcej nieba niż jedno ujęcie kamery Webba.",
      liczba: ["ok. 100 ×", "więcej nieba w jednym ujęciu niż u Webba"],
      sekcje: [
        { p: "Co pokazują ramki?", t: "Ile nieba widzi naraz kamera Hubble'a, kamera Webba i jeden z 18 detektorów Romana. Wszystko w tej samej skali, w miejscu gromady Trapez." },
        { p: "A szczegóły?", t: "Roman pokazuje szczegóły z ostrością podobną jak Hubble. Jego siła to zasięg: fotografuje ogromne obszary nieba naraz." }
      ],
      dociekliwi: "Liczyliśmy z rozmiarów pól widzenia: Roman WFI ok. 0,281 stopnia kwadratowego (ok. 1010 minut kątowych kwadratowych), Webb NIRCam dwa moduły po 2,2′ × 2,2′ (ok. 9,7), Hubble WFC3/IR 136″ × 123″ (ok. 4,6), Hubble ACS 202″ × 202″ (ok. 11,3). Całe ujęcie Romana to więc ok. 100 razy więcej nieba niż NIRCam i ok. 200 razy więcej niż WFC3/IR. Ramki ustawiono równolegle do krawędzi obrazu. Prawdziwe ujęcia mogą być obrócone.",
      view: { x: 29120, y: 28747, w: 8600 }
    },
    {
      id: "detektory", modul: "skala",
      tytul: "18 detektorów",
      hak: "Kamera Romana ma ok. 300 milionów pikseli. Jedno ujęcie wygląda jak kosmita z gry Space Invaders z 1978 r.",
      liczba: ["18 × 16 mln", "pikseli w kamerze Romana"],
      sekcje: [
        { p: "Tyle obejmuje jedno ujęcie", t: "Ramka pokazuje kształt i wielkość jednego ujęcia w skali tego obrazu. Ustawiliśmy ją w środku jako przykład – NASA nie podała, gdzie dokładnie wypadło każde z ośmiu ujęć." },
        { p: "Przerwy", t: "Między detektorami są przerwy. Teleskop robi więc kilka ujęć lekko przesuniętych względem siebie i w ten sposób wypełnia luki." }
      ],
      pytanie: {
        p: "Po co teleskop robi kilka lekko przesuniętych ujęć tego samego miejsca?",
        odp: ["Żeby wypełnić przerwy między detektorami", "Żeby zrobić zdjęcie 3D", "Żeby oszczędzić prąd"], ok: 0,
        wyj: "Żeby wypełnić przerwy między detektorami. Przy okazji poprawia to ostrość i pozwala usunąć wady pojedynczych pikseli."
      },
      dociekliwi: "Przesuwanie teleskopu o niewielkie odległości między ujęciami nazywa się po angielsku dithering. Kształt ujęcia pochodzi z wycieczki NASA po zdjęciu Mgławicy Carina – oba obrazy mają tę samą skalę (0,11 sekundy kątowej na piksel). Porównanie do Space Invaders pochodzi od NASA.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "mozaika", modul: "skala", etykiety: [[27660, 4200, "granica 8 ujęć"]],
      tytul: "Mozaika z ośmiu ujęć",
      hak: "Osiem ujęć, 10–11 godzin. Starszym teleskopom zajęłoby to kilka tygodni.",
      liczba: ["8", "ujęć złożonych w jeden obraz"],
      sekcje: [
        { p: "Jak powstał obraz?", t: "Złożono go z ośmiu ujęć ustawionych obok siebie, częściowo na zakładkę. Linia pokazuje granicę sfotografowanego obszaru, a schodkowe brzegi to kształt pola widzenia kamery." },
        { p: "Wykorzystana okazja", t: "Oriona nie było w pierwotnym planie uruchamiania teleskopu. Gdy w harmonogramie zwolniło się miejsce, zespół wykorzystał je, żeby sprawdzić kalibrację, poćwiczyć składanie mozaik i zbadać młodą gromadę w sercu mgławicy." }
      ],
      dociekliwi: "NASA podaje w różnych miejscach 10 i 11 godzin obserwacji. Roman to teleskop przeglądowy: ma szybko fotografować duże obszary nieba, a najciekawsze miejsca mogą potem dokładnie zbadać inne teleskopy, np. Hubble i Webb. Pełne obserwacje naukowe Roman ma rozpocząć na początku 2027 r.",
      view: { x: 27660, y: 28922, w: 57500, h: 60500 }
    },
    {
      id: "piksel", modul: "skala", uklad: [29470, 29587], slonce: [0.5, 0.5], kino: true, licznik: true, czas: 16000, ruch: "sinus", pion: { w: 2.1 },
      tytul: "Jeden piksel",
      hak: "Cały Układ Słoneczny, aż po Neptuna, miałby na tym zdjęciu ok. 1,4 piksela średnicy.",
      liczba: ["ok. 44 j.a.", "szerokość jednego piksela w odległości mgławicy"],
      sekcje: [
        { p: "Co to j.a.?", t: "Jednostka astronomiczna: średnia odległość Ziemi od Słońca, ok. 150 mln km." },
        { p: "Voyager 1", t: "Najdalszy obiekt wysłany przez ludzi leci od 1977 r. 18 listopada 2026 r. oddalił się od Ziemi na jedną dobę świetlną (ok. 173 j.a.). Na tym zdjęciu to ok. 4 piksele." }
      ],
      pytanie: {
        p: "Ile czasu leciałby Voyager 1 przez cały ten obraz?",
        odp: ["ok. 50 lat", "ok. 7 tysięcy lat", "ok. 700 tysięcy lat"], ok: 2,
        wyj: "Ok. 700 tysięcy lat – choć pędzi z prędkością ok. 17 km/s, czyli ponad 60 tys. km/h."
      },
      dociekliwi: "Rachunek: jeden piksel to na niebie 0,11 sekundy kątowej, czyli 0,11 / 206 265 radiana. Po pomnożeniu przez 1300 lat świetlnych i 63 241 j.a. w roku świetlnym wychodzi ok. 44 j.a. Na zdjęciu Mgławicy Carina, prawie 6 razy dalszej, piksel to ok. 256 j.a. Orbity planet są w skali, a same planety i Słońce są powiększone, żeby było je widać. To rysunek, nie zdjęcie.",
      view: { x: 29470.5, y: 29587.5, w: 3.6 }
    },
    {
      id: "odjazd", modul: "skala", uklad: [29470, 29587], slonce: [0.5, 0.5], kino: true, licznik: true,
      odWidoku: { x: 29470.5, y: 29587.5, w: 3.6 }, czas: 22000, opoznienie: 2500, ruch: "sinus",
      tytul: "Od Układu Słonecznego do całej mgławicy",
      hak: "Teraz w drugą stronę: oddalamy się od Układu Słonecznego, aż zobaczymy cały obraz Romana.",
      liczba: ["ok. 2,4 mln j.a.", "szerokość całego obrazu w odległości mgławicy"],
      sekcje: [
        { p: "Co pokazuje odjazd", t: "Zaczynamy od Układu Słonecznego narysowanego w skali zdjęcia i oddalamy się do całego obrazu. Kółko pokazuje, gdzie zmieściłby się Układ Słoneczny. Po drodze mijamy dysk 114-426 z punktu 2 spaceru – ok. 15 razy szerszy niż orbita Neptuna." },
        { p: "Licznik", t: "Duża liczba na ekranie to szerokość widoku: najpierw w jednostkach astronomicznych, potem w latach świetlnych." }
      ],
      pytanie: {
        p: "Ile jednostek astronomicznych ma jeden rok świetlny?",
        odp: ["ok. 365", "ok. 1000", "ok. 63 000"], ok: 2,
        wyj: "Ok. 63 000. Odległość Ziemia–Słońce światło pokonuje w ok. 8 minut, a w ciągu roku – ponad 63 tysiące takich odcinków."
      },
      dociekliwi: "Obraz ma 55 320 pikseli szerokości, a jeden piksel to w odległości mgławicy ok. 44 j.a. Razem: ok. 2,4 mln j.a., czyli ok. 38 lat świetlnych.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },

    /* ---------- SKALA MAKRO: od nieba do granicy widzialnego Wszechświata ---------- */
    {
      id: "m-niebo", modul: "skala", scena: "makro", widok: "niebo", krotki: "Na niebie",
      zdanie: "Przenieśliśmy się na mapę całego nieba – satelita Gaia złożył ją z pomiarów ponad 1,8 mld gwiazd.",
      tytul: "Gdzie to jest na niebie?",
      hak: "Tak wygląda całe niebo rozłożone jak mapa świata. Jasny pas to nasza Galaktyka widziana od środka.",
      liczba: ["7", "pierwszych zdjęć Romana zaznaczonych na mapie"],
      sekcje: [
        { p: "Gdzie jest mgławica", t: "Ok. 19° poniżej pasa Drogi Mlecznej, w gwiazdozbiorze Oriona. Pulsujące kółko pokazuje miejsce zdjęcia Romana – całe zdjęcie to na tej mapie maleńki prostokąt." },
        { p: "Siedem pierwszych zdjęć", t: "Małe kółka pokazują miejsca wszystkich siedmiu zdjęć, które NASA opublikowała 7 grudnia 2026 r. Z Polski dobrze widać tylko Mgławicę Oriona. Środek Drogi Mlecznej wschodzi latem bardzo nisko, a pozostałe cele leżą na niebie południowym." },
        { p: "Z Polski ją zobaczysz", t: "Zaciemniona część nieba nigdy nie wschodzi nad Polską – jest w niej m.in. Mgławica Carina. Orion leży poza nią, więc zimą widać go z całego kraju." },
        { p: "Dlaczego owal?", t: "Mapa świata pokazuje całą kulę ziemską, a ta mapa – całą sferę nieba wokół nas. Dlatego ma kształt owalu." }
      ],
      pytanie: {
        p: "Dlaczego Droga Mleczna wygląda na niebie jak pas?",
        odp: ["Bo Galaktyka jest płaska jak dysk, a my jesteśmy w jej środku", "Bo gwiazdy przypadkiem ułożyły się w linię", "Bo to smuga chmur w atmosferze"], ok: 0,
        wyj: "Patrzymy na płaski dysk od środka. W kierunku dysku widać mnóstwo gwiazd, które zlewają się w jasny pas."
      },
      uwaga: "Mapa: ESA/Gaia/DPAC (Gaia EDR3), podziękowania: A. Moitinho, licencja CC BY-SA 3.0 IGO. Zaciemnienie: niebo poniżej –38° deklinacji, którego nie widać z 52° szerokości północnej (środek Polski). Kółka: współrzędne obiektów z pierwszych zdjęć Romana.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-galaktyka", modul: "skala", scena: "makro", widok: "galaktyka", krotki: "W Galaktyce",
      zdanie: "Wznosimy się ponad Drogę Mleczną – to rysunek oparty na danych z Gai, bo z zewnątrz nikt jej nie sfotografował.",
      tytul: "Gdzie to jest w Drodze Mlecznej?",
      hak: "Mgławica Oriona to nasza sąsiadka: leży w tym samym ramieniu Galaktyki co Słońce.",
      liczba: ["ok. 100 000", "lat świetlnych średnicy ma Droga Mleczna"],
      sekcje: [
        { p: "Gdzie jesteśmy", t: "Słońce leży ok. 26 000 lat świetlnych od środka Galaktyki, w niewielkim Ramieniu Oriona. Ramię wzięło nazwę właśnie od tego gwiazdozbioru." },
        { p: "Gdzie jest mgławica", t: "Ok. 1300 lat świetlnych od nas, w tym samym ramieniu. W tej skali to prawie to samo miejsce co Słońce – na mapie dzieli je kilka milimetrów." },
        { p: "Inne cele Romana", t: "Mgławica Carina leży ok. 7600 lat świetlnych od nas, w sąsiednim ramieniu, bliżej środka Galaktyki. Gwiazda Beta Carinae ze zdjęcia koronografu jest tylko 113 lat świetlnych stąd. Środek Galaktyki Roman sfotografował jako mozaikę z ok. 300 mln gwiazd." },
        { p: "To nie jest zdjęcie", t: "Nikt nie sfotografował Galaktyki z zewnątrz – żaden statek nie wyleciał tak daleko. To rysunek artysty oparty na danych z satelity Gaia, który zbadał prawie 2 mld gwiazd naszej Galaktyki." }
      ],
      pytanie: {
        p: "Ile czasu leciało do nas światło z Mgławicy Oriona?",
        odp: ["ok. 8 minut", "ok. 1300 lat", "ok. 100 000 lat"], ok: 1,
        wyj: "Rok świetlny to odległość, którą światło pokonuje w rok. Mgławica jest ok. 1300 lat świetlnych od nas, więc jej światło leciało ok. 1300 lat. Przez 8 minut leci do nas światło Słońca."
      },
      uwaga: "Mapa: ESA/Gaia/DPAC, Stefan Payne-Wardenaar, licencja CC BY-SA 3.0 IGO. Środek Galaktyki: NASA, STScI, Caltech/IPAC (Roman). Położenia mgławic wyliczone z ich współrzędnych na niebie i odległości.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-grupa", modul: "skala", scena: "makro", widok: "andromeda", krotki: "Grupa Lokalna",
      zdanie: "Opuszczamy Drogę Mleczną – najbliższa duża galaktyka, Andromeda, jest 2,5 mln lat świetlnych stąd.",
      tytul: "Poza Drogą Mleczną",
      hak: "Światło Andromedy leciało do nas 2,5 mln lat – dłużej, niż istnieje nasz gatunek.",
      liczba: ["2,5 mln", "lat świetlnych do najbliższej dużej galaktyki"],
      sekcje: [
        { p: "Andromeda", t: "Najbliższa duża galaktyka, podobna do naszej. W ciemną noc widać ją gołym okiem jako mglistą plamkę – to jeden z najdalszych obiektów, jakie można zobaczyć bez teleskopu." },
        { p: "Zdjęcie Andromedy", t: "To największa mozaika w historii Hubble'a: ok. 600 ujęć zbieranych przez ponad 10 lat. Widać na niej ok. 200 mln gwiazd. W planach Romana są panoramy Andromedy i galaktyki Trójkąta." },
        { p: "Wielki Obłok Magellana", t: "Galaktyka-satelita Drogi Mlecznej, ok. 163 000 lat świetlnych od nas. Roman sfotografował jej gęstą „poprzeczkę” z gwiazd – zdjęcie jest w kółku." },
        { p: "To wizualizacja w skali", t: "Patrzymy z góry na płaszczyznę Drogi Mlecznej. Kierunki odpowiadają położeniu galaktyk na niebie, a odległości od nas są prawdziwe. Zdjęcia w kółkach i zdjęcie Andromedy są prawdziwe; Drogę Mleczną pokazuje rysunek oparty na danych z Gai." }
      ],
      pytanie: {
        p: "Ile razy dalej od nas jest Andromeda niż Mgławica Oriona?",
        odp: ["ok. 20 razy", "ok. 200 razy", "ok. 2000 razy"], ok: 2,
        wyj: "2 500 000 : 1300 ≈ 1900. Gdyby mgławica była 1 m od nas, Andromeda byłaby prawie 2 km od nas."
      },
      uwaga: "Droga Mleczna: ESA/Gaia/DPAC, Stefan Payne-Wardenaar (CC BY-SA 3.0 IGO). Andromeda: NASA, ESA, Benjamin F. Williams, Zhuo Chen (University of Washington), L. Clifton Johnson (Northwestern); opracowanie: Joseph DePasquale (STScI). Wielki Obłok Magellana: NASA, STScI, Caltech/IPAC (Roman). Galaktyka Trójkąta i Mały Obłok Magellana – rysunek w skali.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-dalej", modul: "skala", scena: "makro", widok: "dalej", krotki: "Gromady",
      zdanie: "Dalej są gromady galaktyk. Dwie z nich sfotografował Roman: Fornax A i gromadę Abell 3128.",
      tytul: "Sąsiednie gromady galaktyk",
      hak: "Światło z Fornax A wyruszyło do nas mniej więcej wtedy, gdy na Ziemi wyginęły dinozaury.",
      liczba: ["ok. 800 mln", "lat świetlnych do gromady Abell 3128"],
      sekcje: [
        { p: "Fornax A", t: "Galaktyka ok. 65 mln lat świetlnych od nas, na skraju gromady galaktyk w gwiazdozbiorze Pieca. Rozmyte „muszle” z gwiazd wokół niej to ślady dawnych zderzeń z mniejszymi galaktykami." },
        { p: "Gromada w Pannie", t: "Najbliższa duża gromada galaktyk, ok. 54 mln lat świetlnych od nas. Należy do niej ponad tysiąc galaktyk." },
        { p: "Laniakea", t: "Supergromada, do której należy nasza Grupa Lokalna. Ma ok. 520 mln lat świetlnych średnicy, a my jesteśmy na jej obrzeżu. Linia pokazuje jej przybliżony zasięg." },
        { p: "Abell 3128", t: "Gromada kilkuset galaktyk ok. 800 mln lat świetlnych od nas. Na zdjęciu Romana widać też tysiące galaktyk położonych jeszcze dalej." },
        { p: "To wizualizacja w skali", t: "Kierunki odpowiadają położeniu na niebie, a odległości są prawdziwe. Zdjęcia w kółkach to prawdziwe zdjęcia Romana." }
      ],
      pytanie: {
        p: "Kiedy wyruszyło światło, które Roman złapał z Fornax A?",
        odp: ["ok. 6500 lat temu", "ok. 65 mln lat temu", "ok. 6,5 mld lat temu"], ok: 1,
        wyj: "Ok. 65 mln lat temu – mniej więcej wtedy, gdy na Ziemi wyginęły dinozaury (66 mln lat temu)."
      },
      uwaga: "Fornax A i NGC 1317, Abell 3128: NASA, STScI, Caltech/IPAC (Roman). Odległość Fornax A: NASA podaje 60–65 mln lat świetlnych. Zasięg Laniakei: R. B. Tully i in., Nature 513 (2014), w przybliżeniu.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-siec", modul: "skala", scena: "makro", widok: "siec", krotki: "Sieć galaktyk",
      zdanie: "Tak rozkładają się galaktyki w największej skali. To prawdziwa mapa z przeglądu DESI, z Ziemią w środku.",
      tytul: "Kosmiczna sieć",
      hak: "Każdy punkt na tej mapie to galaktyka. Razem tworzą sieć nitek i pustek.",
      liczba: ["ponad 47 mln", "galaktyk i kwazarów zmierzył przegląd DESI"],
      sekcje: [
        { p: "Skąd ta mapa", t: "Przegląd DESI przez pięć lat mierzył odległości do galaktyk i kwazarów teleskopem w Arizonie. Ilustracja pokazuje cienki wycinek jego trójwymiarowej mapy." },
        { p: "Nitki i pustki", t: "Galaktyki skupiają się w gromadach i długich nitkach, a między nimi są ogromne pustki. Ten wzór zaczął się od drobnych nierówności tuż po Wielkim Wybuchu, a grawitacja przez miliardy lat go wzmacniała." },
        { p: "Czarne kliny", t: "W tych kierunkach patrzymy przez dysk naszej Galaktyki. Jej pył i gwiazdy zasłaniają dalekie obiekty." },
        { p: "Najdalsze punkty", t: "Światło najdalszych obiektów na tej mapie leciało do nas ok. 11 mld lat." }
      ],
      pytanie: {
        p: "Dlaczego na mapie są czarne kliny bez galaktyk?",
        odp: ["Bo tam nie ma galaktyk", "Bo zasłania je pył i gwiazdy naszej Galaktyki", "Bo tam kończy się Wszechświat"], ok: 1,
        wyj: "W tych kierunkach patrzymy przez dysk Drogi Mlecznej. Pył i gwiazdy zasłaniają dalekie galaktyki, więc przegląd ich tam nie mierzył."
      },
      uwaga: "Mapa: DESI Collaboration/NOIRLab, C. Lamman (CC BY 4.0). Usunęliśmy z niej powiększenie środka, które zasłaniało prawą część wycinka. Skala przybliżona: najdalsze punkty są dziś ok. 19 mld lat świetlnych od nas, a ich światło leciało ok. 11 mld lat.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-krawedz", modul: "skala", scena: "makro", widok: "krawedz", krotki: "Granica",
      zdanie: "Jeszcze dalej leżą najdalsze znane galaktyki, a za nimi granica tego, co w ogóle możemy zobaczyć.",
      zdanie2: "To najstarsze światło we Wszechświecie. Wyruszyło ok. 380 000 lat po Wielkim Wybuchu, a satelita Planck zmierzył je na całym niebie.",
      tytul: "Granica widzialnego Wszechświata",
      hak: "Dalej już nie zajrzymy: światło spoza tej granicy nie zdążyło do nas dolecieć.",
      liczba: ["ok. 93 mld", "lat świetlnych średnicy ma obserwowalny Wszechświat"],
      sekcje: [
        { p: "Najdalsze galaktyki", t: "Pierwsze głębokie pole Teleskopu Webba (2022) to skrawek nieba wielkości ziarenka piasku trzymanego na wyciągnięcie ręki. Światło wielu galaktyk na tym zdjęciu leciało do nas ponad 13 mld lat." },
        { p: "Promieniowanie tła", t: "Najstarsze światło, jakie możemy zobaczyć, wyruszyło, gdy Wszechświat miał ok. 380 000 lat. Drobne różnice temperatury na mapie z satelity Planck to zalążki przyszłych gromad galaktyk." },
        { p: "Dlaczego 93, a nie 27,6 mld?", t: "Najstarsze światło leciało do nas ok. 13,8 mld lat, ale Wszechświat w tym czasie się rozszerzał. Miejsca, z których wyruszyło, są dziś znacznie dalej." },
        { p: "To wizualizacja w skali", t: "Granica i położenie zdjęcia Webba są w skali. Mapa Plancka to prawdziwe pomiary całego nieba." }
      ],
      pytanie: {
        p: "Jak daleko w przeszłość widzimy, patrząc na najdalsze galaktyki?",
        odp: ["ok. 13 mln lat", "ok. 13 mld lat", "ok. 13 bln lat"], ok: 1,
        wyj: "Światło najdalszych galaktyk wyruszyło ponad 13 mld lat temu, niedługo po powstaniu Wszechświata (ok. 13,8 mld lat temu)."
      },
      uwaga: "Głębokie pole: NASA, ESA, CSA, STScI (gromada SMACS 0723). Mapa promieniowania tła: ESA/Planck Collaboration (2018).",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "m-czas", modul: "skala", scena: "makro", widok: "czas", krotki: "W czasie",
      tytul: "Patrząc dalej, patrzymy wstecz",
      hak: "Im dalej coś jest, tym starsze światło od tego do nas dociera.",
      liczba: ["ok. 13,8 mld lat", "leciało najstarsze światło, jakie widzimy"],
      sekcje: [
        { p: "Jak czytać oś", t: "Każda kreska oznacza 10 razy dalej w przeszłość. Przy obiektach z tej podróży widać, co działo się na Ziemi, gdy wyruszało ich światło." },
        { p: "Mgławica Oriona", t: "Widzimy ją taką, jaka była ok. 1300 lat temu, we wczesnym średniowieczu. Jak wygląda dziś, zobaczą ludzie za 1300 lat." }
      ],
      os: [
        ["13,8 mld lat temu", "Promieniowanie tła: Wszechświat ma ok. 380 000 lat."],
        ["ok. 4,6 mld lat temu", "Gromada z głębokiego pola Webba: powstaje Układ Słoneczny."],
        ["ok. 800 mln lat temu", "Abell 3128: na Ziemi żyją głównie organizmy jednokomórkowe."],
        ["ok. 65 mln lat temu", "Fornax A: tuż po wyginięciu dinozaurów."],
        ["ok. 2,5 mln lat temu", "Andromeda: pierwsi przedstawiciele rodzaju Homo."],
        ["ok. 163 tys. lat temu", "Wielki Obłok Magellana: Homo sapiens żyje tylko w Afryce."],
        ["ok. 26 tys. lat temu", "Środek Galaktyki: szczyt ostatniego zlodowacenia."],
        ["ok. 7600 lat temu", "Mgławica Carina: pierwsze wioski rolników w Europie Środkowej."],
        ["ok. 1300 lat temu", "Mgławica Oriona: wczesne średniowiecze."],
        ["ok. 113 lat temu", "Beta Carinae: tuż przed I wojną światową."]
      ],
      pytanie: {
        p: "Gdyby w Mgławicy Oriona dziś wybuchła gwiazda, kiedy zobaczylibyśmy to na Ziemi?",
        odp: ["Od razu", "Za ok. 1300 lat", "Nigdy"], ok: 1,
        wyj: "Światło z wybuchu potrzebowałoby ok. 1300 lat, żeby do nas dolecieć."
      },
      dociekliwi: "Wybuch z punktu 3 spaceru widzimy tak, jak wyglądał ok. 500 lat po zdarzeniu – a naprawdę doszło do niego ok. 1800 lat temu. Dla dalekich galaktyk oś pokazuje, jak długo leciało światło, a nie dzisiejszą odległość.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },

    /* ---------- FILTRY I KOLORY (przełącznik kanałów na obrazie) ---------- */
    {
      id: "k-kanaly", modul: "kolory", kanaly: { start: { r: 1, g: 1, b: 1 } }, widmo: "roman",
      tytul: "Skąd biorą się kolory?",
      hak: "Kamera Romana nie widzi kolorów. Każde jej zdjęcie jest czarno-białe.",
      liczba: ["4", "filtry, przez które sfotografowano ten obraz"],
      sekcje: [
        { p: "Filtr", t: "Przed kamerą obraca się koło z filtrami. Każdy przepuszcza tylko jeden zakres fal. Liczba w nazwie to długość fali w setnych częściach mikrometra: F062 to 0,62 µm, F213 to 2,13 µm." },
        { p: "Kolory umowne", t: "Zdjęcia z trzech filtrów dostały kolory: najkrótsze fale (F062) niebieski, średnie (F106) zielony, najdłuższe (F213) czerwony. Kolejność jest jak w tęczy, tylko przesunięta w podczerwień." },
        { p: "Czwarty filtr", t: "F146 jest najszerszy: przepuszcza fale od ok. 0,93 do 2,0 µm. Jego zdjęcie posłużyło jako warstwa jasności dla całego obrazu – tak opisano je w danych zapisanych w pliku NASA." },
        { p: "Spróbuj", t: "Włączaj i wyłączaj kanały przyciskami powyżej – także wszystkie naraz. Przycisk „czarno-biało” pokazuje kanał tak, jak widzi go kamera." }
      ],
      pytanie: {
        p: "Jakiego koloru jest podczerwień?",
        odp: ["Czerwonego", "Żadnego – nie widzimy jej, więc kolor nadaje się umownie", "Niebieskiego"], ok: 1,
        wyj: "Kolor to wrażenie, które powstaje w oku i mózgu tylko dla fal od ok. 0,4 do 0,7 µm. Podczerwieni nie widzimy, więc na zdjęciach dostaje kolory umowne."
      },
      dociekliwi: "Kanały tego obrazu: niebieski = F062, zielony = F106, czerwony = F213, jasność = F146. NASA nie opublikowała osobnych zdjęć z poszczególnych filtrów, dlatego przełącznik rozdziela gotowy kolorowy obraz na trzy kanały. To przybliżenie surowych danych, a nie same dane.",
      view: { x: 30500, y: 24500, w: 22000 }
    },
    {
      id: "k-niebieski", modul: "kolory", kanaly: { start: { b: 1, szary: 1 } },
      tytul: "Najkrótsze fale",
      hak: "Na zwykłych zdjęciach Mgławica Oriona jest różowo-czerwona. Na zdjęciu Romana jest niebieska.",
      liczba: ["0,48–0,76 µm", "zakres filtra F062 – prawie całe światło widzialne"],
      sekcje: [
        { p: "Dlaczego niebieska?", t: "Wodór oświetlony przez gorące gwiazdy świeci czerwonym światłem o długości 0,656 µm. U Romana to jedna z najkrótszych fal, więc trafia do kanału niebieskiego. Kolory przesunęły się razem z całą skalą." },
        { p: "Co widać w tym kanale", t: "Jasno świeci gaz ogrzany przez gwiazdy Trapezu. Gęsty pył zatrzymuje te fale najmocniej, dlatego obłoki wyglądają jak ciemne sylwetki – np. pas między mgławicą a M43." }
      ],
      pytanie: {
        p: "Dlaczego obłoki pyłu są w tym kanale ciemne?",
        odp: ["Bo pył jest czarny jak sadza", "Bo pył zatrzymuje krótkie fale, a gwiazdy za nim są zasłonięte", "Bo w obłokach nie ma gwiazd"], ok: 1,
        wyj: "W obłokach i za nimi są gwiazdy, ale krótkie fale nie przechodzą przez pył. Sprawdź kanał czerwony w następnym kroku."
      },
      view: { x: 30500, y: 24500, w: 22000 }
    },
    {
      id: "k-czerwony", modul: "kolory", kanaly: { start: { r: 1, szary: 1 } },
      tytul: "Najdłuższe fale",
      hak: "W kanale czerwonym pył prawie znika, a w obłokach pojawiają się gwiazdy.",
      liczba: ["2,13 µm", "środek najdłuższego filtra (F213)"],
      sekcje: [
        { p: "Co widać", t: "Ciemne pasma pyłu są tu dużo jaśniejsze, a w miejscach, które w kanale niebieskim były ciemne, widać gwiazdy. Przełącz kanały i porównaj, np. włókno nad mgławicą." },
        { p: "Ile przechodzi", t: "Weźmy obłok, przez który przechodzi tylko 1 na 10 000 fotonów światła widzialnego. Z fotonów o długości 2,1 µm przejdzie mniej więcej co trzeci." },
        { p: "Ślady wybuchu", t: "Rozgrzany wodór cząsteczkowy świeci m.in. na długości 2,12 µm, w zakresie filtra F213. Dlatego smugi wybuchu sprzed 500 lat (punkt 3 spaceru) są w tym kanale wyraźne." }
      ],
      pytanie: {
        p: "Ta sama zasada działa na Ziemi. Dlaczego zachodzące Słońce jest czerwone?",
        odp: ["Bo wieczorem Słońce stygnie", "Bo powietrze rozprasza krótsze fale, a dłuższe, czerwone przechodzą", "Bo odbija się w morzu"], ok: 1,
        wyj: "Wieczorem światło idzie przez grubą warstwę powietrza. Krótsze fale (niebieskie) rozpraszają się po drodze, dłuższe (czerwone) docierają do nas. W pyle kosmicznym dzieje się to samo, tylko silniej."
      },
      view: { x: 30500, y: 24500, w: 22000 }
    },

    /* ---------- ŚWIATŁO I WIDMO (sceny js/widmo.js) ---------- */
    {
      id: "k-widmo", modul: "widmo", scena: "widmo", widok: "widmo", krotki: "Widmo",
      tytul: "Światło, którego nie widzimy",
      hak: "Oko widzi tylko wąski pasek światła. Roman i Webb patrzą dalej – w podczerwień.",
      liczba: ["0,38–0,75 µm", "tyle z widma światła widzi ludzkie oko"],
      sekcje: [
        { p: "Fala i kolor", t: "Światło to fala. Krótsze fale widzimy jako fiolet i niebieski, dłuższe jako czerwień. Fal dłuższych niż ok. 0,75 µm (podczerwień) ani krótszych niż 0,38 µm (ultrafiolet) oko nie widzi." },
        { p: "Dlaczego podczerwień?", t: "Podczerwień łatwiej przechodzi przez pył, który w świetle widzialnym zasłania gwiazdy. Dlatego Roman i Webb widzą gwiazdy ukryte w obłokach." },
        { p: "Kto co widzi", t: "Hubble: od ultrafioletu do ok. 1,7 µm. Roman: od 0,48 do 2,3 µm – ten obraz powstał przez 4 filtry. Webb: od 0,6 do ok. 28 µm." },
        { p: "Spróbuj", t: "Przesuwaj suwak albo przeciągnij po widmie: fala zmienia długość i kolor, a pod spodem widać, kto ją widzi." }
      ],
      pytanie: {
        p: "Dlaczego Roman i Webb widzą gwiazdy ukryte w pyle?",
        odp: ["Bo mają większe lustra", "Bo podczerwień łatwiej przechodzi przez pył niż światło widzialne", "Bo pył sam świeci na niebiesko"], ok: 1,
        wyj: "Ziarenka pyłu rozpraszają i pochłaniają głównie krótsze fale. Dłuższe fale – podczerwień – przechodzą przez obłok łatwiej."
      },
      view: { x: 30500, y: 24500, w: 22000 }
    },
    {
      id: "k-filtry", modul: "widmo", scena: "widmo", widok: "filtry", krotki: "Filtry",
      tytul: "Po co tyle filtrów?",
      hak: "Jeden kolorowy obraz to wiele czarno-białych zdjęć zrobionych przez różne filtry.",
      liczba: ["4 × 8 × 18", "filtry × ujęcia × detektory – to już 576 czarno-białych obrazów"],
      sekcje: [
        { p: "Kamera liczy światło, nie kolory", t: "Detektor zlicza fotony, ale nie wie, jakiej były barwy. Dlatego przed kamerą stawia się filtry – każdy przepuszcza jeden zakres fal." },
        { p: "Trzy to minimum", t: "Do kolorowego obrazu potrzeba co najmniej trzech zdjęć przez różne filtry – tak jak ekran telefonu miesza kolory z czerwonego, zielonego i niebieskiego." },
        { p: "Więcej filtrów, więcej wiedzy", t: "Każdy zakres fal pokazuje coś innego: gorący gaz, pył, chłodne gwiazdy. Czwarty, najszerszy filtr zbiera dużo światła naraz i daje jasność oraz szczegóły." },
        { p: "A potem mozaika", t: "Roman zrobił osiem ujęć obok siebie, każde przez 18 detektorów – i tak dla każdego filtra. Z tych kawałków składa się cały obraz." }
      ],
      pytanie: {
        p: "Co zobaczylibyśmy, gdyby kamera Romana nie miała żadnego filtra?",
        odp: ["Kolorowy obraz", "Czarno-biały obraz całego światła naraz", "Nic"], ok: 1,
        wyj: "Detektor zarejestrowałby całe światło naraz, ale bez informacji o kolorze. Możesz to sprawdzić w zakładce „Kolory”, wyłączając wszystkie kanały."
      },
      dociekliwi: "Animacja pokazuje trzy kanały wydzielone z gotowego obrazu, bo NASA nie opublikowała osobnych zdjęć z filtrów. Rachunek 4 × 8 × 18 zakłada jedno naświetlenie na filtr i ujęcie – w praktyce zwykle jest ich więcej.",
      view: { x: 30500, y: 24500, w: 22000 }
    },
    {
      id: "k-oko", modul: "widmo", scena: "widmo", widok: "oko", krotki: "Oko",
      tytul: "Z bliska byłaby szara",
      hak: "Gdybyśmy polecieli do mgławicy, zobaczylibyśmy raczej szarawą poświatę niż te kolory.",
      liczba: ["ok. 120 mln", "pręcików w oku – widzą słabe światło, ale bez kolorów"],
      sekcje: [
        { p: "Nie jaśniej, tylko większa", t: "Im bliżej mgławicy, tym więcej nieba zajmuje, ale każdy jej kawałek świeci tak samo słabo. Jasność powierzchni nie zależy od odległości." },
        { p: "Oko w ciemności", t: "Kolory widzą czopki, ale potrzebują dużo światła. W ciemności pracują pręciki – bardzo czułe, ale ślepe na barwy. Dlatego nocą wszystko wydaje się szare." },
        { p: "Podczerwień", t: "Roman łapie głównie podczerwień, której oko w ogóle nie widzi. Kolory na zdjęciu to tłumaczenie tych fal na barwy, które znamy." },
        { p: "Skąd tak jasne zdjęcie?", t: "Teleskop zbiera światło przez długie minuty lustrem o średnicy 2,4 m. Oko – przez ułamek sekundy przez źrenicę szeroką na kilka milimetrów." }
      ],
      pytanie: {
        p: "Co się stanie, gdy zbliżymy się do mgławicy?",
        odp: ["Będzie jaśniejsza i bardziej kolorowa", "Będzie większa, ale każdy jej kawałek tak samo słabo świecący", "Zniknie"], ok: 1,
        wyj: "Z bliska mgławica zajmuje więcej nieba, ale jasność każdego jej fragmentu się nie zmienia. Dla oka to wciąż za mało światła, żeby zobaczyć kolory."
      },
      dociekliwi: "Suwak to symulacja: zdjęcie jest przyciemniane i odbarwiane, a w słabym świetle dostaje lekko niebieskawy odcień, bo pręciki są najczulsze na niebiesko-zielone światło.",
      view: { x: 30500, y: 24500, w: 22000 }
    },
    {
      id: "k-gwiazdy", modul: "widmo", scena: "widmo", widok: "gwiazdy", krotki: "Skład gwiazd",
      tytul: "Z czego są gwiazdy?",
      hak: "Światło gwiazdy niesie jej „kod kreskowy”: ciemne linie w widmie zdradzają, z czego jest zbudowana.",
      liczba: ["1868", "w widmie Słońca odkryto hel – 27 lat przed znalezieniem go na Ziemi"],
      sekcje: [
        { p: "Jak to działa", t: "Pryzmat rozszczepia światło gwiazdy na tęczę. Gazy w atmosferze gwiazdy pochłaniają fale o ściśle określonych długościach – w widmie zostają ciemne linie. Każdy pierwiastek ma własny zestaw linii, zmierzony w laboratorium." },
        { p: "Spróbuj", t: "Wybierz gwiazdę i klikaj pierwiastki. Jeśli ich linie z laboratorium trafiają w ciemne linie widma, ten pierwiastek jest w gwieździe." },
        { p: "Roman też to potrafi", t: "Kamera Romana ma pryzmat i siatkę dyfrakcyjną. Rozszczepia nimi światło tysięcy galaktyk i gwiazd naraz – tak mierzy się ich skład, ruch i odległość." }
      ],
      pytanie: {
        p: "Dlaczego w widmie gorącej gwiazdy widać linie helu, a w widmie Słońca nie?",
        odp: ["Bo w Słońcu nie ma helu", "Bo linie helu pojawiają się dopiero w bardzo gorących gwiazdach", "Bo hel jest tylko w mgławicach"], ok: 1,
        wyj: "Hel stanowi ok. jednej czwartej masy Słońca, ale jego powierzchnia jest za chłodna, żeby hel zostawił wyraźne linie w świetle widzialnym. W gwiazdach gorętszych niż ok. 10 000–20 000 °C linie helu są dobrze widoczne."
      },
      dociekliwi: "Widma są uproszczone: pokazujemy najsilniejsze linie wodoru, helu, sodu, wapnia, żelaza i magnezu. Długości fal pochodzą z pomiarów laboratoryjnych, a jasność tła z prawa promieniowania ciała doskonale czarnego dla danej temperatury.",
      view: { x: 30500, y: 24500, w: 22000 }
    },

    /* ---------- JAK TO POWSTAŁO ---------- */
    {
      id: "j-os", modul: "jak",
      tytul: "Drugi pokaz z tego samego szablonu",
      hak: "Ta strona powstała z szablonu pokazu o Mgławicy Carina w jedną noc.",
      liczba: ["1 noc", "od pobrania zdjęcia do gotowej strony"],
      sekcje: [
        { p: "Co zrobił człowiek", t: "Decyzja o drugim pokazie i jego częściach (spacer, lot nad mgławicą, skala z odjazdem aż do granicy Wszechświata, kolory), pobranie plików NASA i ocena gotowej wersji." },
        { p: "Co zrobiła AI", t: "Pocięcie obrazu na kafelki, wybór punktów spaceru z opisu NASA i prac naukowych, teksty, sprawdzanie faktów w źródłach, przeróbka kodu i testy na różnych ekranach." },
        { p: "Szablon", t: "Pierwszy pokaz, o Mgławicy Carina, powstawał 3 dni. Drugi z tego samego szablonu idzie dużo szybciej, bo zmienia się głównie treść, a nie kod." }
      ],
      linki: [["https://lucid-academy.github.io/roman-karina/", "Pokaz o Mgławicy Carina"]],
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "j-narzedzia", modul: "jak",
      tytul: "Z czego to jest zrobione",
      hak: "Obraz pochodzi z oficjalnej strony NASA. Narzędzia są bezpłatne, poza samą AI.",
      liczba: ["16 669", "kafelków, z których przeglądarka składa obraz Romana"],
      sekcje: [
        { p: "Materiały", t: "Obraz Romana w pełnej rozdzielczości (55 320 × 57 844 pikseli, 197 MB). W pliku NASA zapisano współrzędne nieba, dlatego punkty spaceru ustawiono według katalogowych współrzędnych obiektów. Do tego mapy nieba i Drogi Mlecznej z satelity Gaia (ESA) oraz zdjęcia z innych teleskopów w części „Skala”." },
        { p: "Narzędzia", t: "Claude (Anthropic) – propozycje rozwiązań, kod, teksty i sprawdzanie faktów. libvips – pocięcie obrazu na kafelki. astropy – przeliczenie współrzędnych nieba na piksele. OpenSeadragon – płynne przybliżanie. GitHub Pages – publikacja strony." }
      ],
      dociekliwi: "Dźwięk tła nie jest plikiem: przeglądarka składa go na bieżąco z prostych tonów. Strona działa bez instalowania czegokolwiek, także na telefonie, a skopiowana na pendrive – bez internetu.",
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },
    {
      id: "j-sam", modul: "jak",
      tytul: "Jak zrobić coś takiego na swoją lekcję",
      hak: "Pięć kroków, przez które przeszła ta strona.",
      kroki: [
        "Znajdź materiał. Duże obrazy z opisami publikują m.in. NASA (science.nasa.gov), STScI (webbtelescope.org), ESA (esawebb.org) i ESO (eso.org).",
        "Sprawdź licencję i zapisz źródło. Materiały NASA można zwykle wykorzystywać w edukacji; obrazy ESA i ESO mają licencję CC BY 4.0, więc trzeba podać autora.",
        "Opisz cel: dla której klasy, na ile minut lekcji i co uczniowie mają zrozumieć. Najpierw poproś AI o koncepcję, a kod dopiero po jej akceptacji.",
        "Sprawdź fakty. Każdą liczbę i datę porównaj ze źródłem – model AI też się myli. Tu np. NASA podaje odległość 1500 lat świetlnych, a nowsze pomiary dają ok. 1300.",
        "Opublikuj stronę (np. bezpłatnie na GitHub Pages) i daj uczniom link albo kod QR."
      ],
      sekcje: [
        { p: "Drugi raz jest szybciej", t: "Gdy jeden pokaz już działa, kolejny z tego samego szablonu to głównie nowa treść: zdjęcie, punkty spaceru i teksty." }
      ],
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    },

    /* ---------- KONIEC ---------- */
    {
      id: "koniec", modul: "koniec", koniec: true,
      tytul: "Koniec pokazu",
      hak: "Obraz Romana NASA pokazała 7 grudnia 2026 r. Ta strona powstała 6 dni później.",
      sekcje: [
        { p: "Samodzielnie", t: "Stronę można przejść samodzielnie na komputerze lub telefonie. Przycisk „Udostępnij” daje link i kod QR do dowolnego widoku." },
        { p: "Drugi pokaz", t: "Mgławica Carina oczami Teleskopu Romana – ten sam szablon, inne zdjęcie, a do tego porównanie z Hubble'em i Webbem, modele 3D teleskopów i animowane życie gwiazd." },
        { p: "Lot", t: "W części „Lot nad mgławicą” można samodzielnie przelecieć nad całym zdjęciem albo włączyć autopilota, który odwiedzi wszystkie punkty spaceru." },
        { p: "Źródła", t: "Obraz Mgławicy Oriona: NASA, STScI, Caltech/IPAC. Pełne podpisy wszystkich obrazów są w „O stronie”." }
      ],
      linki: [["https://lucid-academy.github.io/roman-karina/", "Pokaz o Mgławicy Carina"]],
      view: { x: 27660, y: 28922, w: 55320, h: 57844 }
    }
  ]
};

/* Lot nad mgławicą – kokpit nad prawdziwym zdjęciem (część „Lot”). Lucid Academy, 2026.
   Uczciwy, płaski lot: patrzymy z góry na zdjęcie i przesuwamy się po płaszczyźnie nieba w odległości mgławicy.
   „Bliżej / dalej” zmienia szerokość widoku. Wszystkie liczby na wskaźnikach są liczone z prawdziwej skali zdjęcia
   (piksel = 0,11″, odległość z dane/geometria.js). Kierunek lotu jest zawsze u góry ekranu, więc obraz obraca się przy skręcie.
   Sterowanie z js/app.js: LOT.init(kontekst), LOT.wejdz(krok), LOT.wyjdz(), LOT.start(autopilot), LOT.stop(),
   LOT.leciDo(nr), LOT.klawisz(zdarzenie, wcisniety) → true, gdy klawisz obsłużony, LOT.aktywny(). */
(function () {
  "use strict";
  const kont = document.getElementById("lot"), cv = document.getElementById("lot-plotno");
  if (!kont || !cv || !cv.getContext) { window.LOT = { init() {}, wejdz() {}, wyjdz() {}, start() {}, stop() {}, leciDo() {}, klawisz() { return false; }, aktywny() { return false; } }; return; }
  const g = cv.getContext("2d");
  const malyRuch = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const AU_NA_LY = 63241.08, SEK_NA_ROK = 31557600, VOYAGER_LAT_NA_LY = 17635;   // Voyager 1: ok. 17 km/s ≈ 3,59 j.a. na rok
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeSinus = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
  const rozn = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };   // różnica kątów

  let C = null;                                    // kontekst z app.js
  const S = {
    krok: null, aktywny: false, x: 0, y: 0, th: 0, w: 9000, gaz: 0, skret: 0, dW: 0, droga: 0, v: 0,
    raf: 0, t: 0, klaw: {}, joy: null, pilot: null, baner: null, banerDo: 0, minX: 330, maxW: 72000
  };
  const mini = new Image();

  /* ---------- liczby po polsku ---------- */
  const przec = (v, d) => v.toFixed(d).replace(".", ",");
  function lyForma(n) {
    if (!Number.isInteger(n)) return "roku świetlnego";
    if (n === 1) return "rok świetlny";
    const d = n % 10, s = n % 100;
    return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? "lata świetlne" : "lat świetlnych";
  }
  // odległość w latach świetlnych (poniżej 0,05 – w jednostkach astronomicznych)
  function odleglosc(ly) {
    if (ly < 0.05) { const au = ly * AU_NA_LY; return au < 10 ? `${przec(au, 1)} j.a.` : `${Math.round(au).toLocaleString("pl-PL")} j.a.`; }
    if (ly < 10) return `${przec(ly, 1)} roku świetlnego`;
    const n = Math.round(ly); return `${n} ${lyForma(n)}`;
  }
  function duza(n) {                               // 12 300 000 → „12 mln”
    if (n >= 1e9) return `${przec(n / 1e9, n >= 1e10 ? 0 : 1)} mld`;
    if (n >= 1e6) return `${przec(n / 1e6, n >= 1e7 ? 0 : 1)} mln`;
    if (n >= 1e4) return `${Math.round(n / 1e3)} tys.`;
    return Math.round(n).toLocaleString("pl-PL");
  }
  function lat(n) {                                // „ok. 56 tys. lat”
    if (n < 1) return "mniej niż rok";
    const r = Math.round(n);
    if (n < 1e4) return `ok. ${r.toLocaleString("pl-PL")} ${r === 1 ? "roku" : "lat"}`;
    return `ok. ${duza(n)} lat`;
  }

  /* ---------- płynna trasa (van Wijk i Nuij, jak w app.js), w pikselach obrazu ---------- */
  function trasa(p0, p1) {
    const rho = Math.SQRT2, rho2 = 2, rho4 = 4;
    const [ux0, uy0, w0] = p0, [ux1, uy1, w1] = p1, dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
    if (d2 < 1e-6) { const s = Math.log(w1 / w0) / rho; return { S: Math.abs(s), f: (t) => [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * s)] }; }
    const d1 = Math.sqrt(d2);
    const b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), s = (r1 - r0) / rho;
    return { S: Math.abs(s), f: (t) => { const u = t * s, c0 = Math.cosh(r0), q = w0 / (rho2 * d1) * (c0 * Math.tanh(rho * u + r0) - Math.sinh(r0)); return [ux0 + q * dx, uy0 + q * dy, w0 * c0 / Math.cosh(rho * u + r0)]; } };
  }

  /* ---------- kamera: statek zawsze w środku ekranu, dziobem do góry ---------- */
  function kamera() { C.ustaw(S.x / C.FW, S.y / C.FW, S.w / C.FW, -S.th / RAD); }
  function zWidoku() {                             // stan statku z bieżącego widoku (bez skoku przy starcie)
    const v = C.viewer.viewport, c = v.getCenter(true);
    S.x = clamp(c.x * C.FW, 0, C.FW); S.y = clamp(c.y * C.FW, 0, C.FH);
    S.w = clamp(C.FW / v.getZoom(true), S.minX, S.maxW);
    S.th = -v.getRotation(true) * RAD;
  }
  function naZdjeciu(x, y) {                       // czy punkt leży w obszarze sfotografowanym przez Romana
    const p = C.G.coverage; let w = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) w = !w;
    }
    return w;
  }

  /* ---------- autopilot: płynne przeloty między punktami spaceru ---------- */
  function autopilot(cele, opis) {
    S.pilot = { cele: cele.slice(), i: 0, odcinek: null, postoj: 0, opis };
    S.gaz = 0; S.skret = 0;
    przyciskPilota();
  }
  function stopPilot() { if (!S.pilot) return; S.pilot = null; przyciskPilota(); }
  function przyciskPilota() { const b = document.getElementById("lot-pilot"); if (b) b.setAttribute("aria-pressed", String(!!S.pilot)); }
  function krokPilota(dt) {
    const P = S.pilot;
    if (!P.odcinek) {
      if (P.postoj > 0) { P.postoj -= dt; S.v = 0; return; }
      if (P.i >= P.cele.length) {                  // koniec trasy
        const caly = P.cele.length > 1;
        S.pilot = null; przyciskPilota();
        pokazBaner(caly ? "Koniec trasy. Teraz poleć sam – strzałkami albo joystickiem." : "Jesteś na miejscu.", 5);
        if (caly && C.poKoncuTrasy) C.poKoncuTrasy();
        return;
      }
      const cel = P.cele[P.i], tr = trasa([S.x, S.y, S.w], [cel.x, cel.y, Math.max(cel.w, S.minX)]);
      P.odcinek = { cel, tr, t0: S.t, dur: malyRuch ? 0 : clamp(tr.S * 3200, 4500, 15000) };
      pokazBaner(`Autopilot · cel: punkt ${cel.nr} – ${cel.tytul}`, P.odcinek.dur / 1000 + 0.2);
    }
    const O = P.odcinek, u = O.dur ? clamp((S.t - O.t0) * 1000 / O.dur, 0, 1) : 1, e = easeSinus(u);
    const [nx, ny, nw] = O.tr.f(e), dx = nx - S.x, dy = ny - S.y, d = Math.hypot(dx, dy);
    if (d > S.w * 0.0015) {                       // dziób w kierunku ruchu (z ograniczoną szybkością obrotu)
      const cel = Math.atan2(dx, -dy), r = rozn(cel, S.th), max = 1.6 * dt;
      S.th += clamp(r * Math.min(1, dt * 3), -max, max);
    }
    S.v = dt > 0 ? d / dt : 0; S.droga += d;
    S.x = nx; S.y = ny; S.w = nw;
    if (u >= 1) {
      P.odcinek = null; P.i++; P.postoj = 3.2;
      const c = O.cel;
      pokazBaner(`Punkt ${c.nr} · ${c.tytul}${c.podtytul ? " – " + c.podtytul : ""}`, 3.6);
    }
  }

  /* ---------- sterowanie ręczne ---------- */
  function krokReczny(dt) {
    const k = S.klaw, j = S.joy;
    if (j) {                                       // joystick: w górę – gaz, na boki – skręt
      S.gaz += (clamp(-j.y, 0, 1) - S.gaz) * Math.min(1, dt * 4);
      S.skret = clamp(j.x, -1, 1);
    } else {
      if (k.przod) S.gaz = Math.min(1, S.gaz + 0.8 * dt);
      if (k.tyl) S.gaz = Math.max(0, S.gaz - 1.5 * dt);
      S.skret = (k.prawo ? 1 : 0) - (k.lewo ? 1 : 0);
    }
    S.th += S.skret * 105 * RAD * dt;
    const dW = S.dW || (k.blizej ? -1 : 0) + (k.dalej ? 1 : 0);
    if (dW) S.w = clamp(S.w * Math.exp(dW * 1.1 * dt), S.minX, S.maxW);
    const v = S.gaz * 0.3 * S.w;                   // pełny gaz: 0,3 szerokości widoku na sekundę – przy każdej wysokości
    const nx = clamp(S.x + Math.sin(S.th) * v * dt, 0, C.FW), ny = clamp(S.y - Math.cos(S.th) * v * dt, 0, C.FH);
    const d = Math.hypot(nx - S.x, ny - S.y);
    S.v = dt > 0 ? d / dt : 0; S.droga += d; S.x = nx; S.y = ny;
    if (d < v * dt * 0.5 && S.gaz > 0.05) pokazBaner("Krawędź zdjęcia – dalej Roman nie fotografował. Zawróć.", 2.5);
  }

  /* ---------- pętla ---------- */
  function petla(now) {
    const t = now / 1000, dt = clamp(t - (S.tOst || t), 0, 0.05); S.tOst = t; S.t += dt;
    if (S.aktywny) {
      if (S.pilot) krokPilota(dt); else krokReczny(dt);
      kamera();
      if (C.dzwiekNatezenie) {
        const f = clamp(S.v / (0.3 * S.w), 0, 1);
        if (Math.abs(f - (S.dzw || 0)) > 0.05) { S.dzw = f; C.dzwiekNatezenie(0.4 + 0.5 * f, 1.2); }
      }
    }
    rysuj();
    S.raf = S.krok ? requestAnimationFrame(petla) : 0;
  }
  function pokazBaner(tekst, sek) { S.baner = tekst; S.banerDo = S.t + sek; }
  // numer punktu, przy którym stoi statek, przygasa – nie zasłania tego, co jest do zobaczenia
  function ukryjZnacznik(nr) {
    if (nr === S.ukryty) return; S.ukryty = nr;
    document.querySelectorAll("#etykiety .znacznik").forEach((b) => b.classList.toggle("przygaszony", nr !== null && b.textContent === String(nr)));
  }

  /* ---------- rysowanie kokpitu i wskaźników ---------- */
  const KOL = { cyjan: "#3DE3F0", fiolet: "#C9A6FF", jasny: "#F4F0FF", zolty: "#FFD27A", czerw: "#FF8A7A" };
  const MONO = '"JetBrains Mono", ui-monospace, monospace', GLOW = '"Bricolage Grotesque", "Archivo", system-ui, sans-serif';
  function tekst(t, x, y, o = {}) {
    g.font = `${o.waga || 500} ${o.fs || 12}px ${o.font || MONO}`;
    g.textAlign = o.align || "left"; g.textBaseline = o.baza || "alphabetic";
    g.fillStyle = o.kolor || KOL.jasny; g.fillText(t, x, y);
    return g.measureText(t).width;
  }
  function pudelko(x, y, w, h, r = 10) {
    g.fillStyle = "rgba(8,5,24,.72)"; g.strokeStyle = "rgba(61,227,240,.35)"; g.lineWidth = 1;
    g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); g.stroke();
  }
  function strzalka(x, y, kat, r, kolor) {
    g.save(); g.translate(x, y); g.rotate(kat);
    g.fillStyle = kolor; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.62, r * 0.7); g.lineTo(0, r * 0.32); g.lineTo(-r * 0.62, r * 0.7); g.closePath(); g.fill();
    g.restore();
  }
  function rysuj() {
    const dpr = window.devicePixelRatio || 1, W = window.innerWidth, H = window.innerHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (!S.aktywny) return;
    const waski = W < 700, m = waski ? 8 : 14, r = waski ? 18 : 28;
    // rama kokpitu: ciemne brzegi, okno w środku
    g.beginPath(); g.rect(0, 0, W, H);
    if (g.roundRect) g.roundRect(m, m, W - 2 * m, H - 2 * m, r); else g.rect(m, m, W - 2 * m, H - 2 * m);
    g.fillStyle = "rgba(4,2,14,.92)"; g.fill("evenodd");
    const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.6);
    gr.addColorStop(0, "rgba(4,2,14,0)"); gr.addColorStop(1, "rgba(4,2,14,.55)");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(61,227,240,.4)"; g.lineWidth = 1.5;
    g.beginPath(); if (g.roundRect) g.roundRect(m, m, W - 2 * m, H - 2 * m, r); else g.rect(m, m, W - 2 * m, H - 2 * m); g.stroke();
    // narożniki
    g.strokeStyle = KOL.cyjan; g.lineWidth = 2.5; const L = waski ? 20 : 34, q = m + 6;
    [[q, q, 1, 1], [W - q, q, -1, 1], [q, H - q, 1, -1], [W - q, H - q, -1, -1]].forEach(([x, y, sx, sy]) => { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); });
    // celownik: dziób statku zawsze w górę
    const cx = W / 2, cy = H / 2;
    g.strokeStyle = "rgba(244,240,255,.55)"; g.lineWidth = 1.2;
    g.beginPath(); g.arc(cx, cy, 24, 0, TAU); g.stroke();
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { g.beginPath(); g.moveTo(cx + a * 30, cy + b * 30); g.lineTo(cx + a * 40, cy + b * 40); g.stroke(); });
    strzalka(cx, cy - 8, 0, 9, "rgba(61,227,240,.9)");

    const lyPx = C.LY_PER_PX, vLy = S.v * lyPx, drogaLy = S.droga * lyPx;
    // u góry: prędkość
    const szerG = waski ? Math.min(W - 2 * m - 16, 340) : 380, xg = W / 2 - szerG / 2, yg = m + 10;
    pudelko(xg, yg, szerG, waski ? 74 : 86);
    tekst("PRĘDKOŚĆ", W / 2, yg + 17, { align: "center", fs: 10.5, kolor: KOL.fiolet, waga: 600 });
    let wart, jedn, pod;
    if (vLy < 1e-6) { wart = "0"; jedn = "statek stoi"; pod = S.pilot ? "autopilot: postój przy punkcie" : "↑ albo joystick – naprzód"; }
    else if (vLy < 0.05) { const au = vLy * AU_NA_LY; wart = au < 10 ? przec(au, 1) : Math.round(au).toLocaleString("pl-PL"); jedn = "j.a. na sekundę"; pod = `ok. ${duza(vLy * SEK_NA_ROK)} × szybciej niż światło`; }
    else { wart = vLy < 10 ? przec(vLy, 2) : przec(vLy, 1); jedn = `${vLy < 10 ? "roku świetlnego" : "lat świetlnych"} na sekundę`; pod = `ok. ${duza(vLy * SEK_NA_ROK)} × szybciej niż światło`; }
    tekst(wart, W / 2, yg + (waski ? 44 : 50), { align: "center", fs: waski ? 24 : 30, font: GLOW, waga: 800, kolor: KOL.cyjan });
    tekst(jedn, W / 2, yg + (waski ? 58 : 66), { align: "center", fs: 11 });
    tekst(pod, W / 2, yg + (waski ? 70 : 80), { align: "center", fs: 10, kolor: KOL.fiolet });

    // przebyta droga i najbliższy punkt
    const bw = waski ? (W - 2 * m - 24) / 2 : 250, bh = waski ? 80 : 92, by = waski ? yg + 82 : yg;
    const xl = waski ? m + 8 : m + 14, xp = waski ? W - m - 8 - bw : W - m - 14 - bw;
    pudelko(xl, by, bw, bh);
    tekst("PRZELECIAŁEŚ", xl + 12, by + 18, { fs: 10.5, kolor: KOL.fiolet, waga: 600 });
    tekst(drogaLy > 0 ? odleglosc(drogaLy) : "0", xl + 12, by + 40, { fs: waski ? 13 : 16, waga: 700, kolor: KOL.jasny });
    tekst(`Voyager 1: ${drogaLy > 0 ? lat(drogaLy * VOYAGER_LAT_NA_LY) : "–"}`, xl + 12, by + 58, { fs: waski ? 10 : 11, kolor: KOL.zolty });
    tekst(`światło: ${drogaLy > 0 ? lat(drogaLy) : "–"}`, xl + 12, by + 74, { fs: waski ? 10 : 11 });
    const pk = C.punkty(); let naj = null, dMin = Infinity;
    pk.forEach((p) => { const d = Math.hypot(p.x - S.x, p.y - S.y); if (d < dMin) { dMin = d; naj = p; } });
    pudelko(xp, by, bw, bh);
    tekst("NAJBLIŻSZY PUNKT", xp + 12, by + 18, { fs: 10.5, kolor: KOL.fiolet, waga: 600 });
    if (naj) {
      const maks = bw - 50;
      let nazwa = `${naj.nr} · ${naj.tytul}`;
      g.font = `700 ${waski ? 12 : 14}px ${MONO}`;
      while (g.measureText(nazwa).width > maks && nazwa.length > 4) nazwa = nazwa.slice(0, -2) + "…";
      tekst(nazwa, xp + 12, by + 40, { fs: waski ? 12 : 14, waga: 700 });
      const blisko = dMin < naj.w * 0.35;
      ukryjZnacznik(blisko ? naj.nr : null);
      tekst(blisko ? "jesteś na miejscu" : odleglosc(dMin * lyPx), xp + 12, by + 58, { fs: waski ? 10 : 11, kolor: blisko ? KOL.cyjan : KOL.jasny });
      tekst(waski ? "kliknij numer: leć tam" : "kliknij numer na obrazie: autopilot", xp + 12, by + 74, { fs: waski ? 9.5 : 10.5, kolor: KOL.fiolet });
      if (!blisko) strzalka(xp + bw - 22, by + 46, Math.atan2(naj.x - S.x, -(naj.y - S.y)) - S.th, 11, KOL.cyjan);
    }

    // na dole: szerokość widoku, podpowiedź, minimapa
    const szerLy = S.w * lyPx;                    // szerokość całego okna w odległości mgławicy
    const yd = H - m - (waski ? 160 : 16);
    tekst(`SZEROKOŚĆ WIDOKU  ${odleglosc(szerLy)}`, W / 2, yd - (waski ? 0 : 22), { align: "center", fs: waski ? 10.5 : 12, waga: 600, kolor: KOL.cyjan });
    if (!waski) tekst("↑ ↓ gaz · ← → skręt · + − bliżej / dalej · P autopilot · spacja stop · Esc wyjście", W / 2, yd, { align: "center", fs: 11, kolor: "rgba(244,240,255,.75)" });
    if (mini.complete && mini.naturalWidth) {
      const mw = waski ? 92 : 170, mh = mw * C.FH / C.FW, mx = W - m - 12 - mw, my = waski ? by + bh + 10 : H - m - 12 - mh - 40;
      g.globalAlpha = 0.92; g.drawImage(mini, mx, my, mw, mh); g.globalAlpha = 1;
      g.strokeStyle = "rgba(61,227,240,.45)"; g.lineWidth = 1; g.strokeRect(mx - 0.5, my - 0.5, mw + 1, mh + 1);
      const sx = mx + S.x / C.FW * mw, sy = my + S.y / C.FH * mh, rw = Math.max(3, S.w / C.FW * mw / 2);
      g.strokeStyle = "rgba(244,240,255,.7)"; g.beginPath(); g.arc(sx, sy, rw, 0, TAU); g.stroke();
      strzalka(sx, sy, S.th, 6, KOL.cyjan);
      if (!waski) tekst("cały obraz Romana", mx + mw / 2, my + mh + 14, { align: "center", fs: 10, kolor: KOL.fiolet });
    }
    // komunikaty
    const poza = !naZdjeciu(S.x, S.y);
    const kom = poza ? "Poza zdjęciem: tego miejsca Roman nie sfotografował." : (S.baner && S.t < S.banerDo ? S.baner : null);
    if (kom) {
      g.font = `600 ${waski ? 12 : 14}px ${MONO}`;
      const tw = Math.min(W - 2 * m - 20, g.measureText(kom).width + 28), ky = waski ? H / 2 + 70 : H - m - 140;
      g.fillStyle = poza ? "rgba(60,12,20,.82)" : "rgba(8,5,24,.82)"; g.strokeStyle = poza ? KOL.czerw : KOL.cyjan; g.lineWidth = 1.2;
      g.beginPath(); if (g.roundRect) g.roundRect(W / 2 - tw / 2, ky - 20, tw, 32, 9); else g.rect(W / 2 - tw / 2, ky - 20, tw, 32); g.fill(); g.stroke();
      let k2 = kom; while (g.measureText(k2).width > tw - 24 && k2.length > 4) k2 = k2.slice(0, -2) + "…";
      tekst(k2, W / 2, ky + 1, { align: "center", fs: waski ? 12 : 14, waga: 600, kolor: poza ? KOL.czerw : KOL.jasny });
    }
  }

  /* ---------- wejście i wyjście ---------- */
  function wejdz(k) {
    S.krok = k; S.aktywny = false; S.pilot = null; S.klaw = {}; S.joy = null;
    const v = k.view; S.x = v.x; S.y = v.y; S.w = v.w; S.th = 0; S.gaz = 0; S.v = 0;
    if (!mini.src) mini.src = "kafle/miniatura.jpg";
    if (!S.raf) { S.tOst = 0; S.raf = requestAnimationFrame(petla); }
  }
  function start(zAutopilotem, cele) {
    if (!S.krok) return;
    if (!S.aktywny) {
      zWidoku(); S.aktywny = true; S.droga = 0; S.gaz = 0; S.v = 0; S.dzw = 0;
      kont.hidden = false; document.body.classList.add("lot-aktywny");
      C.viewer.setMouseNavEnabled(false);
      if (C.zmiana) C.zmiana(true);
      pokazBaner(zAutopilotem ? "Autopilot przeleci przez 10 punktów spaceru." : "Strzałka w górę – naprzód. Strzałki w bok – skręt.", 4);
    }
    if (zAutopilotem) autopilot(cele || C.punkty(), "trasa"); else stopPilot();
  }
  function stop(bezPowrotu) {                       // wyjście z kokpitu, krok zostaje
    if (!S.aktywny) return;
    ukryjZnacznik(null);
    S.aktywny = false; S.pilot = null; S.klaw = {}; S.joy = null; S.gaz = 0; S.v = 0;
    document.body.classList.remove("lot-aktywny"); kont.hidden = true;
    C.viewer.setMouseNavEnabled(true);
    przyciskPilota();
    if (C.zmiana) C.zmiana(false);
    if (!bezPowrotu && C.lec) C.lec({ x: S.x, y: S.y, w: S.w * 0.8, rot: 0 }, 1400);
    rysuj();
  }
  function wyjdz() { stop(true); S.krok = null; cancelAnimationFrame(S.raf); S.raf = 0; }
  function leciDo(nr) {
    const p = C.punkty().find((q) => q.nr === nr); if (!p) return;
    start(false); autopilot([p], "punkt");
  }

  /* ---------- klawiatura ---------- */
  const KLAW = { ArrowUp: "przod", w: "przod", W: "przod", ArrowDown: "tyl", s: "tyl", S: "tyl", ArrowLeft: "lewo", a: "lewo", A: "lewo", ArrowRight: "prawo", d: "prawo", D: "prawo",
    "+": "blizej", "=": "blizej", "-": "dalej", "_": "dalej" };
  function klawisz(e, wcisniety) {
    if (!S.aktywny) return false;
    let nazwa = KLAW[e.key];
    if (e.code === "NumpadAdd") nazwa = "blizej"; else if (e.code === "NumpadSubtract") nazwa = "dalej";
    if (nazwa) {
      e.preventDefault(); e.stopPropagation();
      if (wcisniety && S.pilot && ["przod", "tyl", "lewo", "prawo"].includes(nazwa)) stopPilot();
      S.klaw[nazwa] = wcisniety;
      if (wcisniety && C.przerwijAuto) C.przerwijAuto();
      return true;
    }
    if (!wcisniety) return false;
    if (e.key === "Escape") { e.preventDefault(); stop(); return true; }
    if (e.key === " ") { e.preventDefault(); stopPilot(); S.gaz = 0; return true; }
    if (e.key === "p" || e.key === "P") { e.preventDefault(); if (S.pilot) stopPilot(); else autopilot(C.punkty(), "trasa"); return true; }
    if (e.key === "PageUp" || e.key === "PageDown") { stop(true); return false; }   // pilot do prezentacji wychodzi z kokpitu i przełącza krok
    if (e.key === "Enter" || e.key === "Backspace" || e.key === "Home" || e.key === "End") { e.preventDefault(); return true; }
    return false;
  }

  /* ---------- przyciski i joystick (telefon) ---------- */
  const $ = (s) => document.getElementById(s);
  $("lot-pilot").addEventListener("click", () => { if (S.pilot) stopPilot(); else autopilot(C.punkty(), "trasa"); });
  $("lot-stop").addEventListener("click", () => { stopPilot(); S.gaz = 0; });
  $("lot-wyjdz").addEventListener("click", () => stop());
  [["lot-blizej", -1], ["lot-dalej", 1]].forEach(([id, kier]) => {
    const b = $(id);
    const puść = () => { S.dW = 0; };
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); S.dW = kier; b.setPointerCapture && b.setPointerCapture(e.pointerId); });
    ["pointerup", "pointercancel", "pointerleave"].forEach((t) => b.addEventListener(t, puść));
  });
  const joy = $("lot-joy"), galka = joy.querySelector("span");
  function ustawJoy(e) {
    const r = joy.getBoundingClientRect(), R = r.width / 2;
    let x = (e.clientX - (r.left + R)) / R, y = (e.clientY - (r.top + R)) / R; const d = Math.hypot(x, y);
    if (d > 1) { x /= d; y /= d; }
    S.joy = { x, y }; galka.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`;
  }
  joy.addEventListener("pointerdown", (e) => { e.preventDefault(); stopPilot(); joy.setPointerCapture(e.pointerId); ustawJoy(e); if (C.przerwijAuto) C.przerwijAuto(); });
  joy.addEventListener("pointermove", (e) => { if (S.joy) ustawJoy(e); });
  ["pointerup", "pointercancel"].forEach((t) => joy.addEventListener(t, () => { S.joy = null; S.gaz = 0; galka.style.transform = ""; }));
  // kółko myszy: bliżej / dalej
  document.getElementById("osd").addEventListener("wheel", (e) => {
    if (!S.aktywny) return;
    e.preventDefault(); stopPilot();
    S.w = clamp(S.w * Math.pow(1.0018, e.deltaY), S.minX, S.maxW);
  }, { passive: false });

  window.LOT = {
    init(kontekst) { C = kontekst; S.minX = Math.max(330, (window.innerWidth || 1280) / 6); },
    wejdz, wyjdz, start, stop, leciDo, klawisz,
    aktywny: () => S.aktywny
  };
})();

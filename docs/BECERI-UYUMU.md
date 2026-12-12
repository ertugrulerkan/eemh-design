# Patronun 13 tasarım becerisi ve kurallarımız

Kaynak: patron 12.12 17:2x listesi ("bu repoları alalım"). Depolar ve sabit commit'leri Steilneset `beceriler/arayuz-zevki.md`
dosyasındadır. Her depo o commit'te okundu (siza, 12.12; bulut oturumunda klonlandı, sonra silindi; depoya kopya girmedi).
Satır numaraları her deponun o commit'ine aittir.

Kurallarımız her zaman önce gelir. Beceri bu kuralların içinde bir araçtır. Kurallar eemh-ronchamp `docs/ui-rules.md`'den
(b5de35c3) ve `docs/DESIGN.md`'den gelir:

- **R1 bileşen:** shadcn taban. Önce beUI, beUI'de yoksa shadcn, gösteri parçası için Magic UI (K1). Başka bileşen kitaplığı yok.
- **R2 yazı:** tek yazı tipi Inter (`--font-sans`). Eşaralıklı yazı yalnız `--font-mono` (T3).
- **R3 renk:** her renk bir token. Marka turuncusu `--brand`, veri renkleri `--viz-1…6`. Beceri kendi paletini getiremez (C1).
- **R4 hareket:** yalnız `motion` (^13.4). İkinci animasyon kitaplığı (GSAP vb.) yok (K5). Süreler `--duration-*`, eğri
  `--ease-standard`.
- **R5 ölçü:** yazı 11/12.5/13.5/15/17 (rakam için 26/40), boşluk 4…32, köşe 7/12/999.

Karar sözcükleri:

- **kullanılır:** kurallarla çatışmaz.
- **uyarlanarak:** çatışan kısmı bizim kuralımızla değiştirilir.
- **yalnız fikir:** çekirdeği kurallarla çatışır. Kod ya da kurulum olarak alınmaz, yalnız fikir verir.

| Depo | Ne | Çatışma (kanıt) | Nerede | Lisans | Karar |
|---|---|---|---|---|---|
| nextlevelbuilder/ui-ux-pro-max-skill | UI/UX arama aracı ve veri bankası: palet, font eşleşmesi, stil, UX kontrol listeleri | R4: `--motion` seçeneği GSAP parçası ekler (`.claude/skills/ui-ux-pro-max/SKILL.md:153`). R2/R3: design-system adımı kendi palet ve fontunu seçer (SKILL.md:76-83, :118-126). Python 3 ile çalışır (:42-45). | panel, kokpit | MIT (ui-styling alt klasörü Apache-2.0) | uyarlanarak: UX, erişilebilirlik ve grafik denetim listeleri alınır; palet, font ve GSAP kısmı alınmaz |
| VoltAgent/awesome-design-md | Tanınmış sitelerin 134 DESIGN.md dosyası | R2/R3: her dosya başka bir markanın rengi ve fontu (ör. `design-md/airbnb/DESIGN.md:7,33`). README:40 bir markayı kopyalamaya yönlendirir. | (yalnız biçim örneği) | MIT | yalnız fikir: başka markanın dili kopyalanmaz (arayuz-zevki) |
| nexu-io/open-design | Yerelde çalışan yapay zekâ tasarım çalışma alanı (daemon + uygulama) | Şablonlar etkin DESIGN.md'ye uyar ("Do not invent new tokens", `design-templates/dashboard/SKILL.md:36,59`). R4: GSAP becerileri pakette (`skills/gsap-react/SKILL.md:50-58`). R3: hazır design-system paketleri başka markaların kimliği. Çıktı gömülü CSS'li tek HTML dosyası (dashboard/SKILL.md:49-50). | tanıtım, site (prototip) | Apache-2.0 | uyarlanarak: yalnız bizim DESIGN.md ile; GSAP ve hazır paketler kapalı. Ayrı bir uygulama olduğu için kurulumu patron onayı ister (KURALLAR 11) |
| Leonxlnx/taste-skill | Şirket ve landing sitesi kuran beceri, tarayıcıda denetim kapısıyla | R2/R3/R5: "three palettes … take the first", `--radius soft` (`skills/taste-skill/SKILL.md:200-201,222-224`). R1: kendi starter.html'i (:230). R4: kaldırılamayan CSS hareket katmanı (`references/motion.md:5,17`), GSAP ScrollTrigger'a izin verir (:202). | site | MIT | yalnız fikir: palet, font, köşe ve iskelet çekirdeğindedir. Sanat yönetimi ve tarayıcı denetimi fikri olarak okunur |
| pbakaus/impeccable | Tasarım ve denetim becerisi: critique, audit, polish ve 63 kurallı "slop" dedektörü | Brief önce gelir ("Honor pinned … fonts, and palettes", `.claude/skills/impeccable/SKILL.md:15`). Ancak dedektör Inter'i `overused-font` diye işaretler (README:27, `reference/hooks.md:57-64`). | panel, kokpit, site (denetim ve cila) | Apache-2.0 | uyarlanarak: `overused-font` kuralı Inter için kapatılır (`ignore-value overused-font Inter`); "bolder" ve "colorize" yalnız tokenlarla çalışır |
| DavidHDev/react-bits | 215'ten fazla hareketli React bileşeni | R1: shadcn/beUI/Magic UI değil. R4: 18 bileşen `gsap` kullanır (ör. `src/content/Animations/AnimatedContent/AnimatedContent.jsx:4`). Bağımlılıkları gsap, three, ogl, matter-js (package.json:47-70). | tanıtım (fikir) | MIT + Commons Clause (SPDX yok): bileşenler satılamaz, yeniden dağıtılamaz (LICENSE.md:12-15) | yalnız fikir |
| emilkowalski/skills | Animasyon ve tasarım mühendisliği becerileri (animate, review-animations…) | R4 uyumlu: genel animasyon için Motion önerir (`skills/animate/SKILL.md:77`). Kendi eğri ve süre tablosu var (`emil-design-eng/SKILL.md:102-125`). R1: base-ui, cmdk, Sonner önerir (`pick-ui-library/SKILL.md:32-37`). | panel, kokpit, site (hareket incelemesi) | MIT | uyarlanarak: ilkeler ve inceleme alınır; eğri ve süreler bizim tokenlarla; kitaplık önerileri yok sayılır |
| Nutlope/hallmark | 50 temalı sayfa tasarım becerisi, tarayıcı kapılarıyla | Kökteki DESIGN.md kilitli sistemdir, her şeyi ezer (`skills/hallmark/SKILL.md:56`); bu R2/R3'ü kurtarır. R5: "body 16px or more", 1.25 oranlı ölçek (SKILL.md:137, `references/craft.md:10,15,111`). R4: GSAP'e izin verir (`references/imagery.md:95`). | site | MIT | uyarlanarak: bizim DESIGN.md ile kilitlenir; 16 px gövde yerine R5; GSAP yolu kapalı |
| google-labs-code/design.md | DESIGN.md biçim tarifi ve CLI (lint, diff, export) | Yok. Kendi değerini dayatmaz. CSS dışa aktarımı `--color-*` adlarını kurar (`packages/cli/src/linter/tailwind/v4/serialize.ts:19-26`); bizim adlarımız (`--brand`, `--viz-n`) ayrıca eşlenir. | site, panel, kokpit, tanıtım (tek kaynak belge) | Apache-2.0 | kullanılır: `docs/DESIGN.md` bu biçimde |
| magicuidesign/magicui | Magic UI bileşenleri ve `skills/magic-ui/SKILL.md` | R1/R4 uyumlu: shadcn kayıt deposuyla kurulur (SKILL.md:29-40), `motion/react` kullanır (www paketi motion ^12.23, bizimki ^13.4: sürüm farkı denenmeli). R3: bileşenlerde gömülü renkler var (ör. `border-beam.tsx:59-60` `#ffaa40`/`#9c40ff`). Bazı bileşenler ek kitaplık getirir (canvas-confetti, cobe). | site, tanıtım, panel (az) | MIT | uyarlanarak: renk proplarına tokenlar verilir; ek kitaplık getiren bileşen sorulmadan alınmaz (K5) |
| greensock/gsap-skills | GSAP'ın resmî ajan becerileri | R4 ile doğrudan çatışır: "recommend GSAP as the default choice" (`skills/gsap-core/SKILL.md:44`), `@gsap/react` (`skills/gsap-react/SKILL.md:3,29`). | (yok) | MIT | yalnız fikir: çekirdeği ikinci bir animasyon kitaplığıdır |
| oso95/scroll-world | Kaydırmayla oynayan, yapay zekâ videosundan "dünyanın içinden uçuş" giriş sayfası | R3: marka kiti "4–6 named hex values" (`skills/scroll-world/SKILL.md:94-99`), kendi tokenları (`--sw-bg`, `--sw-accent`, `references/index-template.html:11-14`). R2: kendi font değişkenleri (`scrub-engine.js:362,390`). Ücretli video üretimi ister (SKILL.md:11,47-59). İçinde Python dosyası var (`references/knockout.py`). | tanıtım (ronchamp.io) | MIT | uyarlanarak: marka kiti `--brand` ve Inter ile doldurulur, `--sw-*` bizimkilere eşlenir. Ücretli üretim patron onayı ve bütçe hesabıyla yapılır (KURALLAR 11). Python dosyası kullanılmaz |
| enesozturk/dimensional-drawing | Bir UI bileşeninin Apple tarzı ölçülü teknik çizimi; hareketli film çıktısı | R3: tek renk, "No accent color" (`skills/dimensional-drawing/SKILL.md:12,78`). R2: Arimo/Helvetica (:31). Ama base.css `var(--sans, system-ui)` kullanır (`templates/base.css:1,5`). Film video olarak dışa çıkar, sitede hareket kitaplığı değildir. | tanıtım (bileşen sayfaları) | MIT | uyarlanarak: `--sans` → `--font-sans` (Inter); tek renk çizim dili olarak kabul edilir ya da nötr tokenlar kullanılır |

Özet:

- **Kullanılır (1):** design.md.
- **Uyarlanarak (8):** ui-ux-pro-max, open-design, impeccable, emilkowalski/skills, hallmark, magicui, scroll-world,
  dimensional-drawing.
- **Yalnız fikir (4):** awesome-design-md, taste-skill, react-bits, gsap-skills.

Not: Steilneset `beceriler/arayuz-zevki.md` taste-skill'i "sanat yönetimi + tarayıcı denetimi" diye anar. Bu taramada çekirdeği
(palet, font, köşe ve hazır iskelet) R2/R3/R5 ile çatıştığı için "yalnız fikir" çıktı. Beceri metninin buna göre güncellenmesi
ana'nındır.

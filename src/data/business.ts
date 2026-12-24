// Eén bron voor de bedrijfsgegevens: openingsuren, schema.org, llms.txt.
// Pas hier aan, dan volgt de rest van de site vanzelf.

export const business = {
  name: "Bronckaers Meat and More",
  description:
    "Ambachtelijke slagerij, bakkerij en traiteur in Gingelom, sinds 1962. Drie generaties vakmanschap: vers vlees, vers brood, huisbereide traiteurgerechten en catering op maat.",
  foundingDate: "1962",
  phone: "+3211881185",
  phoneDisplay: "011 88 11 85",
  email: "slagerij@frankbronckaers.net",
  vatId: "BE0791.521.681",
  address: {
    street: "Steenweg 147",
    postalCode: "3890",
    locality: "Gingelom",
    region: "Limburg",
    country: "BE",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100039448939399",
    "https://www.instagram.com/bronckaersmeatandmore/",
  ],
  logo: "/images/logo.png",
  // Toog en voorgevel in 16x9, 4x3 en 1x1; de eerste dient ook als og:image
  images: [
    "/images/winkel-toog-16x9.webp",
    "/images/winkel-toog-4x3.webp",
    "/images/winkel-toog-1x1.webp",
    "/images/voorgevel-16x9.webp",
    "/images/voorgevel-4x3.webp",
    "/images/voorgevel-1x1.webp",
  ],
};

type Range = [open: string, close: string];

// Maandag = 0 ... Zondag = 6
export const openingHours: { day: string; schemaDay: string; ranges: Range[] }[] = [
  { day: "Maandag", schemaDay: "Monday", ranges: [] },
  { day: "Dinsdag", schemaDay: "Tuesday", ranges: [["08:00", "12:30"], ["13:30", "18:00"]] },
  { day: "Woensdag", schemaDay: "Wednesday", ranges: [["08:00", "12:30"], ["13:30", "18:00"]] },
  { day: "Donderdag", schemaDay: "Thursday", ranges: [["08:00", "12:30"], ["13:30", "18:00"]] },
  { day: "Vrijdag", schemaDay: "Friday", ranges: [["08:00", "12:30"], ["13:30", "18:00"]] },
  { day: "Zaterdag", schemaDay: "Saturday", ranges: [["08:00", "17:30"]] },
  { day: "Zondag", schemaDay: "Sunday", ranges: [["08:00", "12:00"]] },
];

// Verlof, sluitingen en afwijkende uren (bv. tijdens de feestdagen).
// `from` en `until` zijn exacte tijdstippen; na `until` verdwijnt alles
// vanzelf van de site en gelden weer de gewone openingsuren.
// - Zonder `days`: de winkel is de hele periode gesloten (verlof).
// - Met `days`: enkel die datums wijken af; `ranges: []` = gesloten.
//   Andere dagen binnen de periode volgen de gewone uren.
export type SpecialDay = { date: string; label: string; ranges: Range[]; note?: string };
export type Closure = {
  from: string;
  until: string;
  title: string;
  text: string;
  notice?: string;
  days?: SpecialDay[];
};

export const closures: Closure[] = [
  {
    from: "2026-12-20T00:00:00+01:00",
    until: "2027-01-03T23:59:59+01:00",
    title: "Openingsuren tijdens de feestdagen",
    text: "Op 24 en 31 december zijn we open van 8u30 tot 14u, op Kerstdag enkel voor het afhalen van bestellingen tussen 10u en 11u. Van 1 tot en met 3 januari is de winkel gesloten.",
    notice: "Geef bij het afhalen van uw bestelling de juiste familienaam op waarop de bestelling werd geplaatst. Bedankt voor uw begrip.",
    days: [
      { date: "2026-12-24", label: "Donderdag 24 december", ranges: [["08:30", "14:00"]], note: "Bestellingen afhalen tussen 11u en 14u" },
      { date: "2026-12-25", label: "Vrijdag 25 december (Kerstmis)", ranges: [["10:00", "11:00"]], note: "Enkel bestellingen afhalen" },
      { date: "2026-12-26", label: "Zaterdag 26 december", ranges: [["08:00", "16:00"]] },
      { date: "2026-12-27", label: "Zondag 27 december", ranges: [["08:00", "12:00"]] },
      { date: "2026-12-31", label: "Donderdag 31 december", ranges: [["08:30", "14:00"]], note: "Bestellingen afhalen tussen 11u en 14u" },
      { date: "2027-01-01", label: "Vrijdag 1 januari (Nieuwjaar)", ranges: [] },
      { date: "2027-01-02", label: "Zaterdag 2 januari", ranges: [] },
      { date: "2027-01-03", label: "Zondag 3 januari", ranges: [] },
    ],
  },
];

export const activeClosures = (now = Date.now()) =>
  closures.filter((c) => now <= Date.parse(c.until));

// Afwijkende uren voor schema.org (opens/closes "00:00" = de hele dag gesloten).
export const closureSchema = (c: Closure) =>
  c.days
    ? c.days.flatMap((d) =>
        d.ranges.length
          ? d.ranges.map(([opens, closes]) => ({ validFrom: d.date, validThrough: d.date, opens, closes }))
          : [{ validFrom: d.date, validThrough: d.date, opens: "00:00", closes: "00:00" }]
      )
    : [{ validFrom: c.from.slice(0, 10), validThrough: c.until.slice(0, 10), opens: "00:00", closes: "00:00" }];

export const formatRanges = (ranges: Range[]) =>
  ranges.length ? ranges.map(([o, c]) => `${o}-${c}`).join(" & ") : "Gesloten";

export const pages = [
  { path: "/", name: "Home" },
  { path: "/assortiment/", name: "Assortiment" },
  { path: "/traiteur/", name: "Traiteur & Catering" },
  { path: "/over-ons/", name: "Over ons" },
  { path: "/contact/", name: "Contact" },
  { path: "/privacy/", name: "Privacyverklaring" },
];

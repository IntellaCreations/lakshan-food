export type Motif =
  | "chicken" | "curry" | "prawn" | "fish" | "mutton" | "polos" | "currychicken"
  | "dadamas" | "kalukum" | "noodles" | "ginger" | "chai" | "meatcurry" | "thunapaha"
  | "salt" | "wicks" | "asamodagam" | "stringhopper" | "peanuts";

export type Product = {
  id: string;
  name: string;
  si: string;
  brand: string;
  group: "soya" | "noodles-tea" | "spices" | "other";
  sizes: string[];
  note?: string;
  motif: Motif;
  form: "sachet" | "box" | "bag";
  bg: string;
  sun: string;
  /** Put a photo in /public/products and set e.g. "/products/chicken.png" to replace the drawn pack. */
  image?: string;
};

const Y = "#f8b400", G = "#0b3d2e", R = "#c1201b", B = "#1b4f9c", W = "#ffffff";
const P = "#f3a29b", L = "#3f7d27", M = "#7a2e16", T = "#0f7f78";

const soya = (
  id: Motif, name: string, si: string, sizes: string[], bg: string, sun: string
): Product => ({
  id, name, si, sizes, bg, sun, motif: id, brand: "Lak Soya", group: "soya", form: "sachet",
});

const item = (
  id: Motif, name: string, si: string, group: Product["group"], form: Product["form"],
  bg: string, sun: string, sizes: string[] = [], note?: string
): Product => ({ id, name, si, group, form, bg, sun, sizes, note, motif: id, brand: "Lakshan" });

export const products: Product[] = [
  soya("chicken", "Chicken", "චිකන්", ["50 g", "90 g"], R, Y),
  soya("curry", "Curry", "කරි", ["50 g", "90 g"], G, Y),
  soya("prawn", "Prawn", "ඉස්සෝ", ["50 g"], B, P),
  soya("fish", "Fish", "මාළු", ["50 g"], T, W),
  soya("mutton", "Mutton", "මටන්", ["50 g", "90 g"], M, Y),
  soya("polos", "Polos", "පොළොස්", ["50 g"], L, W),
  soya("currychicken", "Curry Chicken", "කරි චිකන්", ["50 g", "90 g"], P, W),
  soya("dadamas", "Dadamas", "දඩමස්", ["70 g", "90 g"], G, P),
  soya("kalukum", "Kalukum", "කළුකුම්", ["70 g"], B, Y),

  item("noodles", "Noodles", "නූඩ්ල්ස්", "noodles-tea", "bag", R, Y, ["500 g"]),
  item("ginger", "Ginger Tea", "ඉඟුරු තේ", "noodles-tea", "box", L, Y),
  item("chai", "Masala Chai", "මසාලා චායි", "noodles-tea", "box", M, P),

  item("meatcurry", "Meat Curry Powder", "මස් කරි කුඩු", "spices", "sachet", Y, R, [],
    "New. An all-in-one blend for meat dishes, with nothing else to measure or add."),
  item("thunapaha", "Curry Mix", "තුනපහ", "spices", "sachet", M, Y, [], "Also known as thunapaha."),

  item("salt", "Salt", "ලුණු", "other", "bag", B, W),
  item("wicks", "Lamp Wicks", "පහන් තිර", "other", "box", R, Y),
  item("asamodagam", "Asamodagam", "අසමෝදගම්", "other", "sachet", T, Y),
  item("stringhopper", "String Hopper Flour", "ඉඳිආප්ප පිටි", "other", "bag", G, W),
  item("peanuts", "Peanuts", "රටකජු", "other", "sachet", Y, W),
];

export const groups: { id: Product["group"]; title: string; text: string }[] = [
  { id: "soya", title: "Lak Soya", text: "Soya meat in nine flavours and three pack sizes." },
  { id: "noodles-tea", title: "Noodles and tea", text: "Noodles in 500 g packs, and two spiced teas." },
  { id: "spices", title: "Spices and seasonings", text: "Blends that are ready to go into the pot." },
  { id: "other", title: "For the rest of the shelf", text: "Everyday goods to order alongside our food range." },
];

export const byId = (id: string) => products.find((p) => p.id === id);

export const company = {
  name: "Lakshan Food Products (Pvt) Ltd",
  slogan: "ලක් වැසි සැමට ලක් සෝයා",
  address: "104E, Manikkawa, Babaragahaela, Sri Lanka",
  phones: ["076 814 0714", "077 672 6760", "077 771 3750"],
  whatsapp: "94768140714",
  email: "lakproduct.info@gmail.com",
  mapQuery: "Manikkawa, Babaragahaela, Sri Lanka",
};

/** Text colour that stays readable on a pack colour. */
export const inkOn = (c: string) => (["#f8b400", "#f3a29b", "#ffffff"].includes(c) ? "#0b3d2e" : "#ffffff");

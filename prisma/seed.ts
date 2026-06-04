import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "node:path";

const dbPath = path.resolve(process.cwd(), "prisma/dev.db");
const adapter = new PrismaBetterSqlite3({ url: dbPath });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter } as any);

const categories = [
  { id: "cat_pokemon", name: "Pokémon", slug: "pokemon", icon: "⚡" },
  { id: "cat_sports", name: "Sports", slug: "sports", icon: "🏆" },
  { id: "cat_mtg", name: "Magic: The Gathering", slug: "magic-the-gathering", icon: "🔮" },
  { id: "cat_anime", name: "Anime", slug: "anime", icon: "✨" },
];

const products = [
  // Pokémon
  {
    name: "Charizard Base Set Holo",
    description: "The iconic 1999 Base Set Charizard holographic card. One of the most sought-after cards in Pokémon history. Near Mint condition.",
    price: 8500,
    images: JSON.stringify([
      "https://images.pokemontcg.io/base1/4_hires.png",
      "https://images.pokemontcg.io/base1/4.png",
    ]),
    stock: 2,
    featured: true,
    tags: JSON.stringify(["holo", "rare", "vintage", "base-set"]),
    categoryId: "cat_pokemon",
  },
  {
    name: "Pikachu Illustrator Promo",
    description: "The rarest Pokémon card ever printed. Originally awarded only to winners of the 1997-1998 CoroCoro comic illustration contest in Japan.",
    price: 125000,
    images: JSON.stringify([
      "https://images.pokemontcg.io/ecard1/117_hires.png",
    ]),
    stock: 1,
    featured: true,
    tags: JSON.stringify(["promo", "ultra-rare", "graded"]),
    categoryId: "cat_pokemon",
  },
  {
    name: "Mewtwo Ex Full Art",
    description: "Stunning full-art illustration of Mewtwo EX from the BW Black Star Promos series. PSA 10 graded.",
    price: 950,
    images: JSON.stringify([
      "https://images.pokemontcg.io/bwp/BW45_hires.png",
    ]),
    stock: 5,
    featured: false,
    tags: JSON.stringify(["full-art", "ex", "graded"]),
    categoryId: "cat_pokemon",
  },
  // Sports
  {
    name: "Michael Jordan 1986 Fleer RC",
    description: "Michael Jordan 1986-87 Fleer #57 Rookie Card. The Holy Grail of basketball cards. Graded BGS 8.5.",
    price: 32000,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/A855F7?text=Jordan+RC",
    ]),
    stock: 1,
    featured: true,
    tags: JSON.stringify(["rookie", "basketball", "graded", "vintage"]),
    categoryId: "cat_sports",
  },
  {
    name: "Lionel Messi 2004 Panini RC",
    description: "Lionel Messi 2004-05 Panini Megacracks #71 Rookie Card. One of the rarest soccer cards in existence. Raw NM.",
    price: 18500,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/A855F7?text=Messi+RC",
    ]),
    stock: 1,
    featured: false,
    tags: JSON.stringify(["rookie", "soccer", "rare"]),
    categoryId: "cat_sports",
  },
  {
    name: "LeBron James 2003 Topps Chrome RC",
    description: "LeBron James 2003-04 Topps Chrome Refractor #111 Rookie Card. Graded PSA 9.",
    price: 12500,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/A855F7?text=LeBron+RC",
    ]),
    stock: 2,
    featured: false,
    tags: JSON.stringify(["rookie", "basketball", "refractor", "chrome"]),
    categoryId: "cat_sports",
  },
  // Magic: The Gathering
  {
    name: "Black Lotus (Alpha)",
    description: "The most powerful and iconic card in Magic: The Gathering history. Alpha edition from 1993. BGS 8 graded. The absolute pinnacle of collectible card games.",
    price: 250000,
    images: JSON.stringify([
      "https://cards.scryfall.io/large/front/b/d/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd.jpg",
    ]),
    stock: 1,
    featured: true,
    tags: JSON.stringify(["power-nine", "alpha", "graded", "ultra-rare"]),
    categoryId: "cat_mtg",
  },
  {
    name: "Mox Sapphire (Beta)",
    description: "Beta edition Mox Sapphire, one of the original Power Nine. Heavily played condition. A true piece of Magic history.",
    price: 35000,
    images: JSON.stringify([
      "https://cards.scryfall.io/large/front/8/2/82da0972-b17b-4600-9efd-e9430a0db04b.jpg",
    ]),
    stock: 1,
    featured: false,
    tags: JSON.stringify(["power-nine", "beta", "vintage"]),
    categoryId: "cat_mtg",
  },
  {
    name: "Liliana of the Veil (INN)",
    description: "Innistrad edition Liliana of the Veil. One of the most powerful planeswalkers ever printed. NM condition.",
    price: 450,
    images: JSON.stringify([
      "https://cards.scryfall.io/large/front/a/c/ac506c17-adc8-49c6-9d8d-43db7cb1ec9d.jpg",
    ]),
    stock: 8,
    featured: false,
    tags: JSON.stringify(["planeswalker", "modern-legal"]),
    categoryId: "cat_mtg",
  },
  // Anime
  {
    name: "Luffy Gear 5 OP-09 Secret Rare",
    description: "Monkey D. Luffy Gear 5 Secret Rare from One Piece Card Game Booster Pack OP-09. CGC 10 pristine grade.",
    price: 2800,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/06B6D4?text=Luffy+OP09",
    ]),
    stock: 3,
    featured: true,
    tags: JSON.stringify(["one-piece", "secret-rare", "graded"]),
    categoryId: "cat_anime",
  },
  {
    name: "Goku Super Saiyan Dragon Ball Z Prism",
    description: "Goku Super Saiyan foil prism card from the 1999 Amada DBZ collection. Extremely rare original Japanese printing.",
    price: 1200,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/06B6D4?text=Goku+DBZ",
    ]),
    stock: 2,
    featured: false,
    tags: JSON.stringify(["dragon-ball", "prism", "vintage-anime"]),
    categoryId: "cat_anime",
  },
  {
    name: "Naruto Uzumaki Sage Mode SR",
    description: "Naruto Uzumaki in Sage Mode Super Rare from the Naruto Card Game. PSA 9 graded. Vibrant art by Masashi Kishimoto.",
    price: 680,
    images: JSON.stringify([
      "https://placehold.co/400x560/0A0A0F/06B6D4?text=Naruto+SR",
    ]),
    stock: 4,
    featured: false,
    tags: JSON.stringify(["naruto", "super-rare", "graded"]),
    categoryId: "cat_anime",
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Create categories
  for (const cat of categories) {
    await prisma.category.create({ data: cat });
  }
  console.log(`✅ Created ${categories.length} categories`);

  // Create products
  for (const product of products) {
    await prisma.product.create({ data: product });
  }
  console.log(`✅ Created ${products.length} products`);

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

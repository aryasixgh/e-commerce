/**
 * seed.js — Product data seeder
 * Uses better-sqlite3 directly (bypasses TypeORM).
 * Run: node seed.js
 *
 * Assumes migrations have already been run and database.db exists
 * in the project root (or adjust DB_PATH below).
 */

const Database = require("better-sqlite3");
const path = require("path");

const DB_PATH = path.resolve(__dirname, "database.db");
const db = new Database(DB_PATH);

// ─── Enable FK enforcement (SQLite disables it by default) ───────────────────
db.pragma("foreign_keys = ON");

// ─── Wrap everything in a transaction ────────────────────────────────────────
const seed = db.transaction(() => {
  // ── 1. TYPES ──────────────────────────────────────────────────────────────
  const insertType = db.prepare(
    `INSERT INTO type (name, description) VALUES (?, ?)`,
  );

  const typeElectronics = insertType.run(
    "Electronics",
    "Electronic devices and accessories",
  ).lastInsertRowid;
  const typeClothing = insertType.run(
    "Clothing",
    "Apparel and fashion items",
  ).lastInsertRowid;
  const typeHomeGarden = insertType.run(
    "Home & Garden",
    "Furniture, decor, and garden supplies",
  ).lastInsertRowid;

  // ── 2. CATEGORIES ─────────────────────────────────────────────────────────
  const insertCategory = db.prepare(
    `INSERT INTO category (name, description, type_id) VALUES (?, ?, ?)`,
  );

  // Electronics categories
  const catPhones = insertCategory.run(
    "Phones & Tablets",
    "Smartphones, tablets, and accessories",
    typeElectronics,
  ).lastInsertRowid;
  const catComputers = insertCategory.run(
    "Computers",
    "Laptops, desktops, and peripherals",
    typeElectronics,
  ).lastInsertRowid;
  const catAudio = insertCategory.run(
    "Audio",
    "Headphones, speakers, and earbuds",
    typeElectronics,
  ).lastInsertRowid;

  // Clothing categories
  const catMens = insertCategory.run(
    "Men's Wear",
    "Clothing and accessories for men",
    typeClothing,
  ).lastInsertRowid;
  const catWomens = insertCategory.run(
    "Women's Wear",
    "Clothing and accessories for women",
    typeClothing,
  ).lastInsertRowid;

  // Home & Garden categories
  const catFurniture = insertCategory.run(
    "Furniture",
    "Indoor and outdoor furniture",
    typeHomeGarden,
  ).lastInsertRowid;
  const catGarden = insertCategory.run(
    "Gardening",
    "Plants, tools, and garden accessories",
    typeHomeGarden,
  ).lastInsertRowid;

  // ── 3. SUB-CATEGORIES ─────────────────────────────────────────────────────
  const insertSubCat = db.prepare(
    `INSERT INTO sub_category (name, description, category_id) VALUES (?, ?, ?)`,
  );

  const subSmartphones = insertSubCat.run(
    "Smartphones",
    "Android and iOS smartphones",
    catPhones,
  ).lastInsertRowid;
  const subTablets = insertSubCat.run(
    "Tablets",
    "Android, iOS, and Windows tablets",
    catPhones,
  ).lastInsertRowid;
  const subLaptops = insertSubCat.run(
    "Laptops",
    "Ultrabooks and gaming laptops",
    catComputers,
  ).lastInsertRowid;
  const subHeadphones = insertSubCat.run(
    "Headphones",
    "Over-ear and on-ear headphones",
    catAudio,
  ).lastInsertRowid;
  const subEarbuds = insertSubCat.run(
    "Earbuds",
    "Wireless and wired earbuds",
    catAudio,
  ).lastInsertRowid;
  const subMensTshirts = insertSubCat.run(
    "T-Shirts",
    "Casual and formal tees for men",
    catMens,
  ).lastInsertRowid;
  const subMensJackets = insertSubCat.run(
    "Jackets & Coats",
    "Outerwear for men",
    catMens,
  ).lastInsertRowid;
  const subWomensDresses = insertSubCat.run(
    "Dresses",
    "Casual and formal dresses",
    catWomens,
  ).lastInsertRowid;
  const subSofas = insertSubCat.run(
    "Sofas & Couches",
    "Living room seating",
    catFurniture,
  ).lastInsertRowid;
  const subGardenTools = insertSubCat.run(
    "Garden Tools",
    "Shovels, rakes, and hand tools",
    catGarden,
  ).lastInsertRowid;

  // ── 4. ATTRIBUTES & OPTIONS ───────────────────────────────────────────────
  const insertAttr = db.prepare(`INSERT INTO attribute (name) VALUES (?)`);
  const insertOpt = db.prepare(
    `INSERT INTO attribute_options (value, attribute_options) VALUES (?, ?)`,
  );

  // Color attribute
  const attrColor = insertAttr.run("Color").lastInsertRowid;
  const optBlack = insertOpt.run("Black", attrColor).lastInsertRowid;
  const optWhite = insertOpt.run("White", attrColor).lastInsertRowid;
  const optBlue = insertOpt.run("Blue", attrColor).lastInsertRowid;
  const optRed = insertOpt.run("Red", attrColor).lastInsertRowid;
  const optGreen = insertOpt.run("Green", attrColor).lastInsertRowid;

  // Size attribute
  const attrSize = insertAttr.run("Size").lastInsertRowid;
  const optS = insertOpt.run("S", attrSize).lastInsertRowid;
  const optM = insertOpt.run("M", attrSize).lastInsertRowid;
  const optL = insertOpt.run("L", attrSize).lastInsertRowid;
  const optXL = insertOpt.run("XL", attrSize).lastInsertRowid;

  // Storage attribute (electronics)
  const attrStorage = insertAttr.run("Storage").lastInsertRowid;
  const opt128GB = insertOpt.run("128GB", attrStorage).lastInsertRowid;
  const opt256GB = insertOpt.run("256GB", attrStorage).lastInsertRowid;
  const opt512GB = insertOpt.run("512GB", attrStorage).lastInsertRowid;

  // ── 5. PRODUCTS ───────────────────────────────────────────────────────────
  // NOTE: deleted_at is nullable (soft-delete), so we pass NULL.
  // created_at has a DEFAULT so we omit it.
  const insertProduct = db.prepare(`
    INSERT INTO product
      (price, name, description, image_url, stock_quantity, deleted_at, sub_category)
    VALUES
      (?, ?, ?, ?, ?, NULL, ?)
  `);

  const insertProductAttr = db.prepare(`
    INSERT INTO product_attributes (product_id, attribute_option_id) VALUES (?, ?)
  `);

  // Helper to create a product and attach attribute options in one call
  const makeProduct = (
    price: number,
    name: string,
    description: string,
    imageUrl: string,
    stock: number,
    subCatId: any,
    optionIds: any[],
  ) => {
    const id = insertProduct.run(
      price,
      name,
      description,
      imageUrl,
      stock,
      subCatId,
    ).lastInsertRowid;
    for (const optId of optionIds) {
      insertProductAttr.run(id, optId);
    }
    return id;
  };

  // ── Smartphones (typeOne) ──────────────────────────────────────────────────
  makeProduct(
    799.99,
    "NovaPhone X1",
    "6.5-inch AMOLED, 48MP triple camera, 5G ready",
    "typeOne.jpg",
    50,
    subSmartphones,
    [optBlack, opt128GB],
  );
  makeProduct(
    999.99,
    "NovaPhone X1 Pro",
    "6.7-inch ProMotion display, 108MP quad camera, 5G",
    "typeOne.jpg",
    30,
    subSmartphones,
    [optBlue, opt256GB],
  );
  makeProduct(
    499.99,
    "NovaPhone Lite",
    "6.1-inch LCD, 32MP dual camera, long battery life",
    "typeOne.jpg",
    80,
    subSmartphones,
    [optWhite, opt128GB],
  );
  makeProduct(
    1199.99,
    "NovaPhone Ultra",
    "6.9-inch QHD+, 200MP camera system, titanium frame",
    "typeOne.jpg",
    15,
    subSmartphones,
    [optBlack, opt512GB],
  );

  // ── Tablets (typeTwo) ──────────────────────────────────────────────────────
  makeProduct(
    449.99,
    "SlateTab 10",
    "10.2-inch IPS display, 64GB, Wi-Fi 6",
    "typeTwo.jpg",
    40,
    subTablets,
    [optBlack, opt128GB],
  );
  makeProduct(
    699.99,
    "SlateTab Pro 12",
    "12.9-inch Liquid Retina, M-series chip, USB-C",
    "typeTwo.jpg",
    20,
    subTablets,
    [optWhite, opt256GB],
  );
  makeProduct(
    299.99,
    "SlateTab Go",
    "8-inch compact tablet, ideal for reading and browsing",
    "typeTwo.jpg",
    60,
    subTablets,
    [optBlue, opt128GB],
  );

  // ── Laptops (typeThree) ────────────────────────────────────────────────────
  makeProduct(
    1099.99,
    "SwiftBook Air 14",
    "14-inch IPS, Intel i5, 16GB RAM, 512GB NVMe SSD",
    "typeThree.jpg",
    25,
    subLaptops,
    [optBlack, opt512GB],
  );
  makeProduct(
    1499.99,
    "SwiftBook Pro 15",
    "15.6-inch 144Hz, Intel i7, 32GB RAM, RTX 4060",
    "typeThree.jpg",
    15,
    subLaptops,
    [optBlack, opt512GB],
  );
  makeProduct(
    799.99,
    "SwiftBook Essential",
    "13-inch FHD, Ryzen 5, 8GB RAM, 256GB SSD, slim design",
    "typeThree.jpg",
    35,
    subLaptops,
    [optWhite, opt256GB],
  );

  // ── Headphones (typeFour) ─────────────────────────────────────────────────
  makeProduct(
    249.99,
    "SoundMax Studio",
    "Over-ear, 40hr battery, active noise cancellation",
    "typeFour.jpg",
    45,
    subHeadphones,
    [optBlack],
  );
  makeProduct(
    179.99,
    "SoundMax Sport",
    "On-ear, sweat-resistant, 30hr battery, foldable",
    "typeFour.jpg",
    55,
    subHeadphones,
    [optBlue],
  );
  makeProduct(
    349.99,
    "SoundMax Elite",
    "Planar magnetic drivers, audiophile-grade sound",
    "typeFour.jpg",
    10,
    subHeadphones,
    [optBlack, optWhite],
  );

  // ── Earbuds (typeFive) ─────────────────────────────────────────────────────
  makeProduct(
    129.99,
    "BudsPro Max",
    "Hybrid ANC, 32hr total battery, wireless charging case",
    "typeFive.jpg",
    70,
    subEarbuds,
    [optBlack],
  );
  makeProduct(
    79.99,
    "BudsPro Lite",
    "6hr playback, IPX4 water resistance, touch controls",
    "typeFive.jpg",
    90,
    subEarbuds,
    [optWhite],
  );
  makeProduct(
    199.99,
    "BudsPro Elite",
    "LDAC hi-res audio, 40hr case, multipoint connection",
    "typeFive.jpg",
    30,
    subEarbuds,
    [optBlack, optBlue],
  );

  // ── Men's T-Shirts (typeSix) ───────────────────────────────────────────────
  makeProduct(
    29.99,
    "ClassicFit Tee",
    "100% organic cotton, relaxed fit, crew neck",
    "typeSix.jpg",
    120,
    subMensTshirts,
    [optBlack, optS],
  );
  makeProduct(
    29.99,
    "ClassicFit Tee",
    "100% organic cotton, relaxed fit, crew neck",
    "typeSix.jpg",
    110,
    subMensTshirts,
    [optWhite, optM],
  );
  makeProduct(
    34.99,
    "Performance Tee",
    "Moisture-wicking fabric, slim fit, UV protection",
    "typeSix.jpg",
    80,
    subMensTshirts,
    [optBlue, optL],
  );
  makeProduct(
    34.99,
    "Performance Tee",
    "Moisture-wicking fabric, slim fit, UV protection",
    "typeSix.jpg",
    70,
    subMensTshirts,
    [optBlack, optXL],
  );

  // ── Men's Jackets (typeSeven) ──────────────────────────────────────────────
  makeProduct(
    119.99,
    "UrbanShell Jacket",
    "Windproof, water-repellent, packable design",
    "typeSeven.jpg",
    30,
    subMensJackets,
    [optBlack, optM],
  );
  makeProduct(
    149.99,
    "UrbanShell Jacket",
    "Windproof, water-repellent, packable design",
    "typeSeven.jpg",
    25,
    subMensJackets,
    [optBlue, optL],
  );
  makeProduct(
    89.99,
    "Heritage Bomber",
    "Vintage-inspired bomber, ribbed cuffs, zip pockets",
    "typeSeven.jpg",
    20,
    subMensJackets,
    [optGreen, optM],
  );

  // ── Women's Dresses (typeEight) ───────────────────────────────────────────
  makeProduct(
    69.99,
    "Floral Midi Dress",
    "Lightweight chiffon, floral print, V-neck, midi length",
    "typeEight.jpg",
    40,
    subWomensDresses,
    [optRed, optS],
  );
  makeProduct(
    69.99,
    "Floral Midi Dress",
    "Lightweight chiffon, floral print, V-neck, midi length",
    "typeEight.jpg",
    45,
    subWomensDresses,
    [optBlue, optM],
  );
  makeProduct(
    89.99,
    "Evening Wrap Dress",
    "Satin finish, adjustable wrap silhouette, pockets",
    "typeEight.jpg",
    20,
    subWomensDresses,
    [optBlack, optM],
  );
  makeProduct(
    54.99,
    "Linen Shift Dress",
    "Breathable linen blend, relaxed fit, summer essential",
    "typeEight.jpg",
    55,
    subWomensDresses,
    [optWhite, optL],
  );

  // ── Sofas (typeNine) ──────────────────────────────────────────────────────
  makeProduct(
    599.99,
    "LoungeComfort 3-Seater",
    "High-resilience foam, removable covers, solid wood legs",
    "typeNine.jpg",
    8,
    subSofas,
    [optBlue],
  );
  makeProduct(
    899.99,
    "LoungeComfort L-Shape",
    "Corner sofa, chaise lounge, modular configuration",
    "typeNine.jpg",
    5,
    subSofas,
    [optBlack],
  );
  makeProduct(
    349.99,
    "Urban 2-Seater",
    "Compact loveseat, eco-fabric upholstery, metal legs",
    "typeNine.jpg",
    12,
    subSofas,
    [optGreen],
  );

  // ── Garden Tools (typeTen) ────────────────────────────────────────────────
  makeProduct(
    24.99,
    "ErgoPro Trowel",
    "Stainless steel blade, ergonomic rubber grip, depth marks",
    "typeTen.jpg",
    100,
    subGardenTools,
    [optGreen],
  );
  makeProduct(
    39.99,
    "ErgoPro Hand Rake",
    "5-tine stainless steel rake, non-slip handle, rust-proof",
    "typeTen.jpg",
    75,
    subGardenTools,
    [optGreen],
  );
  makeProduct(
    59.99,
    "ErgoPro Pruner Set",
    "3-piece pruning set, bypass shears, folding saw included",
    "typeTen.jpg",
    50,
    subGardenTools,
    [optBlack],
  );
  makeProduct(
    14.99,
    "Planting Dibber",
    "Hardwood dibber with centimetre markings, lanyard hole",
    "typeTen.jpg",
    150,
    subGardenTools,
    [optGreen],
  );

  console.log("✅ Seed complete.");
});

seed();
db.close();

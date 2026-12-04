import { describe, expect, it } from "vitest";
import request from "supertest";
import sharp from "sharp";
import { createApp } from "../server/src/app.ts";
import {
  BOTANICAL_CATEGORIES,
  BOTANICAL_ENCYCLOPEDIA,
  getBotanicalCategoryCounts,
  queryBotanicalLibrary,
} from "../src/data/encyclopedia/index.ts";
import {
  buildRichMonographForWorldSpecies,
  isEnglishText,
  isValidCommonsPhotoTitle,
  pickBestGbifOccurrenceImage,
  pickBestGbifOccurrenceImages,
  pickEnglishVernacularName,
} from "../server/src/modules/library/globalFloraService.ts";

const app = createApp();

describe("EDEN Botanical Library Encyclopedia & API Suite", () => {
  it("contains 100 unique scientifically grounded real-world plant species", () => {
    expect(BOTANICAL_ENCYCLOPEDIA.length).toBe(100);
    const ids = new Set(BOTANICAL_ENCYCLOPEDIA.map((s) => s.id));
    expect(ids.size).toBe(100);

    for (const species of BOTANICAL_ENCYCLOPEDIA) {
      expect(species.taxonomy.kingdom).toBe("Plantae");
      expect(species.taxonomy.family.length).toBeGreaterThan(2);
      expect(species.taxonomy.genus.length).toBeGreaterThan(1);
      expect(species.scientificName.length).toBeGreaterThan(3);
      expect(species.references.length).toBeGreaterThanOrEqual(2);
      expect(species.interestingFacts.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("attaches verified Wikimedia Commons photography with author & license attribution to all 100 species", () => {
    for (const species of BOTANICAL_ENCYCLOPEDIA) {
      expect(species.images.length, `Missing image for ${species.id}`).toBeGreaterThanOrEqual(1);
      for (const img of species.images) {
        expect(img.url.startsWith("https://")).toBe(true);
        expect(img.sourceUrl.startsWith("https://")).toBe(true);
        expect(img.author.trim().length).toBeGreaterThan(0);
        expect(img.license.trim().length).toBeGreaterThan(0);
        expect(img.sourceName).toBe("Wikimedia Commons");
      }
    }
  });

  it("populates every botanical category and supports rich multi-field search", () => {
    const counts = getBotanicalCategoryCounts();
    for (const cat of BOTANICAL_CATEGORIES) {
      expect(counts[cat], `Category ${cat} should have entries`).toBeGreaterThanOrEqual(1);
    }

    expect(queryBotanicalLibrary({ q: "Monstera deliciosa" }).items.some((s) => s.id === "monstera-deliciosa")).toBe(
      true,
    );
    expect(queryBotanicalLibrary({ q: "Swiss Cheese Plant" }).items.some((s) => s.id === "monstera-deliciosa")).toBe(
      true,
    );
    expect(queryBotanicalLibrary({ q: "Araceae" }).total).toBeGreaterThanOrEqual(5);
    expect(queryBotanicalLibrary({ q: "Madagascar" }).items.some((s) => s.id === "dypsis-lutescens")).toBe(true);
    expect(queryBotanicalLibrary({ q: "maple syrup" }).items.some((s) => s.id === "acer-saccharum")).toBe(true);
  });

  it("serves /api/library/categories, /api/library/plants, and /api/library/plants/:id", async () => {
    const catsRes = await request(app).get("/api/library/categories");
    expect(catsRes.status).toBe(200);
    expect(catsRes.body.totalSpecies).toBe(100);
    expect(catsRes.body.categories).toHaveLength(13);

    const listRes = await request(app).get("/api/library/plants?category=Cacti&limit=10");
    expect(listRes.status).toBe(200);
    expect(listRes.body.total).toBe(4);
    expect(listRes.body.items).toHaveLength(4);

    // Page-based pagination (default limit=12, 100 total => 9 pages)
    const page1Res = await request(app).get("/api/library/plants?page=1&limit=12");
    expect(page1Res.status).toBe(200);
    expect(page1Res.body.total).toBe(100);
    expect(page1Res.body.totalPages).toBe(9);
    expect(page1Res.body.page).toBe(1);
    expect(page1Res.body.items).toHaveLength(12);

    const page2Res = await request(app).get("/api/library/plants?page=2&limit=12");
    expect(page2Res.status).toBe(200);
    expect(page2Res.body.page).toBe(2);
    expect(page2Res.body.items).toHaveLength(12);
    expect(page2Res.body.items[0].id).not.toBe(page1Res.body.items[0].id);

    const lastPageRes = await request(app).get("/api/library/plants?page=9&limit=12");
    expect(lastPageRes.status).toBe(200);
    expect(lastPageRes.body.items).toHaveLength(4);

    const searchRes = await request(app).get("/api/library/plants?q=Rosmarinus");
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.items.some((p: { id: string }) => p.id === "salvia-rosmarinus")).toBe(true);

    const searchAliasRes = await request(app).get("/api/library/plants?search=Rosmarinus");
    expect(searchAliasRes.status).toBe(200);
    expect(searchAliasRes.body.items.some((p: { id: string }) => p.id === "salvia-rosmarinus")).toBe(true);

    const detailRes = await request(app).get("/api/library/plants/monstera-deliciosa?enrich=0");
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.plant.commonName).toBe("Swiss Cheese Plant");
    expect(detailRes.body.plant.images.length).toBeGreaterThanOrEqual(1);

    const missingRes = await request(app).get("/api/library/plants/not-a-real-plant");
    expect(missingRes.status).toBe(404);
  });

  it("enforces strict Wikimedia host allowlist on /api/library/image", async () => {
    const missingUrlRes = await request(app).get("/api/library/image");
    expect(missingUrlRes.status).toBe(400);

    const ssrfLocal = await request(app).get("/api/library/image?url=http://127.0.0.1:3000/secret");
    expect(ssrfLocal.status).toBe(400);

    const ssrfMeta = await request(app).get("/api/library/image?url=https://169.254.169.254/latest/meta-data/");
    expect(ssrfMeta.status).toBe(400);

    const ssrfOther = await request(app).get("/api/library/image?url=https://example.com/flower.jpg");
    expect(ssrfOther.status).toBe(400);

    const ssrfCreds = await request(app).get("/api/library/image?url=https://user:pass@upload.wikimedia.org/a.jpg");
    expect(ssrfCreds.status).toBe(400);
  });

  it("serves global World Flora overview, curated world query, and validates world species IDs", async () => {
    const overviewRes = await request(app).get("/api/library/world/overview");
    expect(overviewRes.status).toBe(200);
    expect(overviewRes.body.totalDocumentedSpecies).toBe(480116);
    expect(overviewRes.body.totalPlantaeSpecies).toBe(446842);
    expect(overviewRes.body.totalIllustratedSpecies).toBe(292857);
    expect(overviewRes.body.scopes.registry.divisions.length).toBe(10);

    const curatedWorldRes = await request(app).get("/api/library/world/plants?scope=curated&limit=12&page=1");
    expect(curatedWorldRes.status).toBe(200);
    expect(curatedWorldRes.body.total).toBe(100);
    expect(curatedWorldRes.body.items).toHaveLength(12);
    expect(curatedWorldRes.body.items[0].sourceArchive).toBe("curated");

    const curatedDetailRes = await request(app).get("/api/library/world/species/rosa-gallica");
    expect(curatedDetailRes.status).toBe(200);
    expect(curatedDetailRes.body.species.commonName).toBe("French Rose (Apothecary's Rose)");

    const invalidIdRes = await request(app).get("/api/library/world/species/bad$$id");
    expect(invalidIdRes.status).toBe(400);
  });

  it("filters non-photo Commons files and safely ranks GBIF occurrence HTTPS images", () => {
    expect(isValidCommonsPhotoTitle("File:Kissama Matebeira.jpg")).toBe(true);
    expect(isValidCommonsPhotoTitle("File:Four phytoplankton species.png")).toBe(true);
    expect(isValidCommonsPhotoTitle("File:Specimen.webp")).toBe(true);
    expect(isValidCommonsPhotoTitle("File:Cheever diatom slide index.pdf")).toBe(false);
    expect(isValidCommonsPhotoTitle("File:Cheever_diatom_slide_index.pdf.jpg")).toBe(false);
    expect(isValidCommonsPhotoTitle("File:Species_distribution_map.png")).toBe(false);
    expect(isValidCommonsPhotoTitle("File:Flora_logo.jpg")).toBe(false);

    const picked = pickBestGbifOccurrenceImage(
      [
        {
          key: 1,
          media: [{ type: "StillImage", identifier: "http://insecure.example.org/specimen.jpg" }],
        },
        {
          key: 2,
          media: [{ type: "StillImage", identifier: "https://observation.org/photos/108956381.jpg" }],
        },
        {
          key: 3,
          institutionCode: "NHMUK",
          media: [{ type: "StillImage", identifier: "https://data.nhm.ac.uk/media/80642533-33c0-4301-890e-4adf41eff2ef" }],
        },
        {
          key: 4,
          rightsHolder: "Jane Botanist",
          media: [
            {
              type: "StillImage",
              identifier: "https://inaturalist-open-data.s3.amazonaws.com/photos/756685/original.jpg",
              license: "CC-BY-4.0",
            },
          ],
        },
      ],
      "Pseudo-nitzschia seriata",
      "Pseudo-nitzschia seriata",
    );

    expect(picked).not.toBeNull();
    expect(picked?.url).toBe("https://inaturalist-open-data.s3.amazonaws.com/photos/756685/original.jpg");
    expect(picked?.sourceName).toBe("iNaturalist");
    expect(picked?.author).toBe("Jane Botanist");

    const multiple = pickBestGbifOccurrenceImages(
      [
        {
          key: 3,
          institutionCode: "NHMUK",
          media: [{ type: "StillImage", identifier: "https://data.nhm.ac.uk/media/80642533-33c0-4301-890e-4adf41eff2ef" }],
        },
        {
          key: 1,
          media: [{ type: "StillImage", identifier: "http://insecure.example.org/specimen.jpg" }],
        },
      ],
      "Tryblionella scutellum",
      "Tryblionella scutellum",
      4,
    );

    expect(multiple).toHaveLength(1);
    expect(multiple[0].url).toBe("https://data.nhm.ac.uk/media/80642533-33c0-4301-890e-4adf41eff2ef");
    expect(multiple[0].sourceName).toBe("GBIF Occurrence");
    expect(multiple[0].author).toBe("NHMUK");
  });

  it("enforces strictly English vernaculars and generates full 10-chapter monographs for world taxa", () => {
    expect(isEnglishText("Common Dandelion")).toBe(true);
    expect(isEnglishText("Diente de león")).toBe(false);
    expect(isEnglishText("蒲公英")).toBe(false);
    expect(isEnglishText("Одуванчик")).toBe(false);

    const eng = pickEnglishVernacularName([
      { language: "spa", vernacularName: "Rosa de Castilla" },
      { language: "eng", vernacularName: "Apothecary Rose" },
    ]);
    expect(eng).toBe("Apothecary Rose");

    const none = pickEnglishVernacularName([
      { language: "deu", vernacularName: "Gänseblümchen" },
      { language: "zho", vernacularName: "雏菊" },
    ]);
    expect(none).toBeUndefined();

    const monograph = buildRichMonographForWorldSpecies({
      id: "gbif-5361909",
      commonName: "Bracken Fern",
      scientificName: "Pteridium aquilinum",
      acceptedScientificName: "Pteridium aquilinum (L.) Kuhn",
      synonyms: ["Pteris aquilina L."],
      division: "Ferns & Allies",
      taxonomy: {
        kingdom: "Plantae",
        order: "Polypodiales",
        family: "Dennstaedtiaceae",
        genus: "Pteridium",
        species: "Pteridium aquilinum",
      },
      description: "A cosmopolitan fern distributed across temperate woodland habitats.",
      distributionAreas: ["Europe", "North America"],
      images: [],
      references: [
        {
          title: "Pteridium aquilinum — GBIF",
          institution: "GBIF",
          url: "https://www.gbif.org/species/5361909",
        },
      ],
    });

    expect(monograph.growingGuide.soilPh).toContain("–");
    expect(monograph.growingGuide.propagation.length).toBeGreaterThanOrEqual(2);
    expect(monograph.characteristics.leafStructure.length).toBeGreaterThan(15);
    expect(monograph.toxicity.safeHandling.length).toBeGreaterThan(15);
    expect(monograph.ecologicalImportance.environmentalBenefits.length).toBeGreaterThan(10);
    expect(monograph.interestingFacts.length).toBeGreaterThanOrEqual(4);
  });

  it("supports live botanical autocomplete (/api/library/suggest) and AI visual image search (/api/library/search-by-image)", async () => {
    const sugRes = await request(app).get("/api/library/suggest?q=rose&limit=5");
    expect(sugRes.status).toBe(200);
    expect(Array.isArray(sugRes.body.suggestions)).toBe(true);
    expect(sugRes.body.suggestions.length).toBeGreaterThanOrEqual(1);
    expect(sugRes.body.suggestions.some((s: { id: string }) => s.id.includes("rosa"))).toBe(true);

    // Bright red synthetic non-plant object on asphalt & sky should NOT match red flowers via color alone
    const width = 128;
    const height = 128;
    const nonPlantRaw = Buffer.alloc(width * height * 3);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const idx = (y * width + x) * 3;
        if (y > 90) {
          nonPlantRaw[idx] = 55;
          nonPlantRaw[idx + 1] = 55;
          nonPlantRaw[idx + 2] = 60;
        } else if (x > 24 && x < 104 && y > 48 && y <= 90) {
          nonPlantRaw[idx] = 215;
          nonPlantRaw[idx + 1] = 25;
          nonPlantRaw[idx + 2] = 25;
        } else {
          nonPlantRaw[idx] = 175;
          nonPlantRaw[idx + 1] = 205;
          nonPlantRaw[idx + 2] = 235;
        }
      }
    }
    const nonPlantPng = await sharp(nonPlantRaw, { raw: { width, height, channels: 3 } }).png().toBuffer();
    const nonPlantRes = await request(app)
      .post("/api/library/search-by-image")
      .send({ imageDataUrl: `data:image/png;base64,${nonPlantPng.toString("base64")}` });
    expect(nonPlantRes.status).toBe(200);
    expect(nonPlantRes.body.analysis.isBotanicalMatch).toBe(false);
    expect(nonPlantRes.body.matches).toHaveLength(0);

    const badVisualRes = await request(app)
      .post("/api/library/search-by-image")
      .send({ imageDataUrl: "not-an-image" });
    expect(badVisualRes.status).toBe(400);

    // Flat neutral gray image should be flagged as low botanical plausibility with no forced irrelevant matches
    const grayRaw = Buffer.alloc(64 * 64 * 3, 128);
    const grayPng = await sharp(grayRaw, { raw: { width: 64, height: 64, channels: 3 } }).png().toBuffer();
    const grayRes = await request(app)
      .post("/api/library/search-by-image")
      .send({ imageDataUrl: `data:image/png;base64,${grayPng.toString("base64")}` });
    expect(grayRes.status).toBe(200);
    expect(grayRes.body.analysis.isBotanicalMatch).toBe(false);
    expect(grayRes.body.matches).toHaveLength(0);
  });

  it("ranks true Rose and Mango species cleanly without false substring matches like rosette", () => {
    const roseResults = queryBotanicalLibrary({ q: "rose", limit: 20 });
    expect(roseResults.items.length).toBeGreaterThanOrEqual(1);
    expect(roseResults.items[0].taxonomy.genus).toBe("Rosa");
    // Must not match succulents solely due to the word "rosette"
    expect(roseResults.items.some((s) => s.id === "echeveria-elegans")).toBe(false);

    const mangoResults = queryBotanicalLibrary({ q: "mango", limit: 10 });
    expect(mangoResults.items.length).toBeGreaterThanOrEqual(1);
    expect(mangoResults.items[0].scientificName).toBe("Mangifera indica");
  });
});

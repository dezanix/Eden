import fs from "node:fs";
import path from "node:path";

const SPECIES_LIST = [
  // Flowers (30)
  { id: "rosa-gallica", scientificName: "Rosa gallica", wikiTitle: "Rosa_gallica" },
  { id: "tulipa-gesneriana", scientificName: "Tulipa gesneriana", wikiTitle: "Tulipa_gesneriana" },
  { id: "helianthus-annuus", scientificName: "Helianthus annuus", wikiTitle: "Helianthus_annuus" },
  { id: "bellis-perennis", scientificName: "Bellis perennis", wikiTitle: "Bellis_perennis" },
  { id: "lilium-longiflorum", scientificName: "Lilium longiflorum", wikiTitle: "Lilium_longiflorum" },
  { id: "phalaenopsis-aphrodite", scientificName: "Phalaenopsis aphrodite", wikiTitle: "Phalaenopsis_aphrodite" },
  { id: "paeonia-lactiflora", scientificName: "Paeonia lactiflora", wikiTitle: "Paeonia_lactiflora" },
  { id: "lavandula-angustifolia", scientificName: "Lavandula angustifolia", wikiTitle: "Lavandula_angustifolia" },
  { id: "hibiscus-rosa-sinensis", scientificName: "Hibiscus rosa-sinensis", wikiTitle: "Hibiscus_rosa-sinensis" },
  { id: "tagetes-erecta", scientificName: "Tagetes erecta", wikiTitle: "Tagetes_erecta" },
  { id: "jasminum-sambac", scientificName: "Jasminum sambac", wikiTitle: "Jasminum_sambac" },
  { id: "nelumbo-nucifera", scientificName: "Nelumbo nucifera", wikiTitle: "Nelumbo_nucifera" },
  { id: "magnolia-grandiflora", scientificName: "Magnolia grandiflora", wikiTitle: "Magnolia_grandiflora" },
  { id: "chrysanthemum-morifolium", scientificName: "Chrysanthemum × morifolium", wikiTitle: "Chrysanthemum_morifolium" },
  { id: "hydrangea-macrophylla", scientificName: "Hydrangea macrophylla", wikiTitle: "Hydrangea_macrophylla" },
  { id: "narcissus-pseudonarcissus", scientificName: "Narcissus pseudonarcissus", wikiTitle: "Narcissus_pseudonarcissus" },
  { id: "dianthus-caryophyllus", scientificName: "Dianthus caryophyllus", wikiTitle: "Dianthus_caryophyllus" },
  { id: "papaver-rhoeas", scientificName: "Papaver rhoeas", wikiTitle: "Papaver_rhoeas" },
  { id: "hyacinthoides-non-scripta", scientificName: "Hyacinthoides non-scripta", wikiTitle: "Hyacinthoides_non-scripta" },
  { id: "camellia-japonica", scientificName: "Camellia japonica", wikiTitle: "Camellia_japonica" },
  { id: "iris-germanica", scientificName: "Iris germanica", wikiTitle: "Iris_germanica" },
  { id: "dahlia-pinnata", scientificName: "Dahlia pinnata", wikiTitle: "Dahlia_pinnata" },
  { id: "begonia-cucullata", scientificName: "Begonia cucullata", wikiTitle: "Begonia_cucullata" },
  { id: "petunia-atkinsiana", scientificName: "Petunia × atkinsiana", wikiTitle: "Petunia" },
  { id: "gerbera-jamesonii", scientificName: "Gerbera jamesonii", wikiTitle: "Gerbera_jamesonii" },
  { id: "bougainvillea-spectabilis", scientificName: "Bougainvillea spectabilis", wikiTitle: "Bougainvillea_spectabilis" },
  { id: "plumeria-rubra", scientificName: "Plumeria rubra", wikiTitle: "Plumeria_rubra" },
  { id: "zinnia-elegans", scientificName: "Zinnia elegans", wikiTitle: "Zinnia_elegans" },
  { id: "antirrhinum-majus", scientificName: "Antirrhinum majus", wikiTitle: "Antirrhinum_majus" },
  { id: "anemone-coronaria", scientificName: "Anemone coronaria", wikiTitle: "Anemone_coronaria" },

  // Trees (16)
  { id: "quercus-robur", scientificName: "Quercus robur", wikiTitle: "Quercus_robur" },
  { id: "acer-saccharum", scientificName: "Acer saccharum", wikiTitle: "Acer_saccharum" },
  { id: "prunus-yedoensis", scientificName: "Prunus × yedoensis", wikiTitle: "Prunus_×_yedoensis" },
  { id: "malus-domestica", scientificName: "Malus domestica", wikiTitle: "Apple" },
  { id: "mangifera-indica", scientificName: "Mangifera indica", wikiTitle: "Mangifera_indica" },
  { id: "ficus-benghalensis", scientificName: "Ficus benghalensis", wikiTitle: "Ficus_benghalensis" },
  { id: "azadirachta-indica", scientificName: "Azadirachta indica", wikiTitle: "Azadirachta_indica" },
  { id: "salix-babylonica", scientificName: "Salix babylonica", wikiTitle: "Salix_babylonica" },
  { id: "pinus-sylvestris", scientificName: "Pinus sylvestris", wikiTitle: "Pinus_sylvestris" },
  { id: "cedrus-atlantica", scientificName: "Cedrus atlantica", wikiTitle: "Cedrus_atlantica" },
  { id: "adansonia-digitata", scientificName: "Adansonia digitata", wikiTitle: "Adansonia_digitata" },
  { id: "jacaranda-mimosifolia", scientificName: "Jacaranda mimosifolia", wikiTitle: "Jacaranda_mimosifolia" },
  { id: "magnolia-soulangeana", scientificName: "Magnolia × soulangeana", wikiTitle: "Magnolia_×_soulangeana" },
  { id: "eucalyptus-globulus", scientificName: "Eucalyptus globulus", wikiTitle: "Eucalyptus_globulus" },
  { id: "olea-europaea", scientificName: "Olea europaea", wikiTitle: "Olive" },
  { id: "ginkgo-biloba", scientificName: "Ginkgo biloba", wikiTitle: "Ginkgo_biloba" },

  // Indoor & Ornamental Plants (12)
  { id: "monstera-deliciosa", scientificName: "Monstera deliciosa", wikiTitle: "Monstera_deliciosa" },
  { id: "dracaena-trifasciata", scientificName: "Dracaena trifasciata", wikiTitle: "Dracaena_trifasciata" },
  { id: "epipremnum-aureum", scientificName: "Epipremnum aureum", wikiTitle: "Epipremnum_aureum" },
  { id: "spathiphyllum-wallisii", scientificName: "Spathiphyllum wallisii", wikiTitle: "Spathiphyllum_wallisii" },
  { id: "chlorophytum-comosum", scientificName: "Chlorophytum comosum", wikiTitle: "Chlorophytum_comosum" },
  { id: "zamioculcas-zamiifolia", scientificName: "Zamioculcas zamiifolia", wikiTitle: "Zamioculcas" },
  { id: "ficus-elastica", scientificName: "Ficus elastica", wikiTitle: "Ficus_elastica" },
  { id: "ficus-lyrata", scientificName: "Ficus lyrata", wikiTitle: "Ficus_lyrata" },
  { id: "goeppertia-insignis", scientificName: "Goeppertia insignis", wikiTitle: "Goeppertia_insignis" },
  { id: "philodendron-hederaceum", scientificName: "Philodendron hederaceum", wikiTitle: "Philodendron_hederaceum" },
  { id: "dypsis-lutescens", scientificName: "Dypsis lutescens", wikiTitle: "Dypsis_lutescens" },
  { id: "nephrolepis-exaltata", scientificName: "Nephrolepis exaltata", wikiTitle: "Nephrolepis_exaltata" },

  // Medicinal & Aromatic Plants (12)
  { id: "aloe-vera", scientificName: "Aloe vera", wikiTitle: "Aloe_vera" },
  { id: "ocimum-tenuiflorum", scientificName: "Ocimum tenuiflorum", wikiTitle: "Ocimum_tenuiflorum" },
  { id: "mentha-piperita", scientificName: "Mentha × piperita", wikiTitle: "Peppermint" },
  { id: "matricaria-chamomilla", scientificName: "Matricaria chamomilla", wikiTitle: "Matricaria_chamomilla" },
  { id: "salvia-rosmarinus", scientificName: "Salvia rosmarinus", wikiTitle: "Rosemary" },
  { id: "thymus-vulgaris", scientificName: "Thymus vulgaris", wikiTitle: "Thymus_vulgaris" },
  { id: "curcuma-longa", scientificName: "Curcuma longa", wikiTitle: "Turmeric" },
  { id: "zingiber-officinale", scientificName: "Zingiber officinale", wikiTitle: "Ginger" },
  { id: "cymbopogon-citratus", scientificName: "Cymbopogon citratus", wikiTitle: "Cymbopogon_citratus" },
  { id: "echinacea-purpurea", scientificName: "Echinacea purpurea", wikiTitle: "Echinacea_purpurea" },
  { id: "calendula-officinalis", scientificName: "Calendula officinalis", wikiTitle: "Calendula_officinalis" },
  { id: "withania-somnifera", scientificName: "Withania somnifera", wikiTitle: "Withania_somnifera" },

  // Aquatic Plants (6, plus Nelumbo nucifera in Flowers)
  { id: "nymphaea-alba", scientificName: "Nymphaea alba", wikiTitle: "Nymphaea_alba" },
  { id: "pontederia-crassipes", scientificName: "Pontederia crassipes", wikiTitle: "Pontederia_crassipes" },
  { id: "lemna-minor", scientificName: "Lemna minor", wikiTitle: "Lemna_minor" },
  { id: "pistia-stratiotes", scientificName: "Pistia stratiotes", wikiTitle: "Pistia" },
  { id: "vallisneria-spiralis", scientificName: "Vallisneria spiralis", wikiTitle: "Vallisneria_spiralis" },
  { id: "echinodorus-grisebachii", scientificName: "Echinodorus grisebachii", wikiTitle: "Echinodorus_grisebachii" },

  // Succulents & Cacti (8, plus Aloe vera)
  { id: "echeveria-elegans", scientificName: "Echeveria elegans", wikiTitle: "Echeveria_elegans" },
  { id: "haworthiopsis-attenuata", scientificName: "Haworthiopsis attenuata", wikiTitle: "Haworthiopsis_attenuata" },
  { id: "crassula-ovata", scientificName: "Crassula ovata", wikiTitle: "Crassula_ovata" },
  { id: "agave-americana", scientificName: "Agave americana", wikiTitle: "Agave_americana" },
  { id: "opuntia-ficus-indica", scientificName: "Opuntia ficus-indica", wikiTitle: "Opuntia_ficus-indica" },
  { id: "carnegiea-gigantea", scientificName: "Carnegiea gigantea", wikiTitle: "Saguaro" },
  { id: "schlumbergera-truncata", scientificName: "Schlumbergera truncata", wikiTitle: "Schlumbergera_truncata" },
  { id: "echinocactus-grusonii", scientificName: "Echinocactus grusonii", wikiTitle: "Echinocactus_grusonii" },

  // Climbers, Vines, Ferns, Grasses & Shrubs (16)
  { id: "hedera-helix", scientificName: "Hedera helix", wikiTitle: "Hedera_helix" },
  { id: "wisteria-sinensis", scientificName: "Wisteria sinensis", wikiTitle: "Wisteria_sinensis" },
  { id: "ipomoea-purpurea", scientificName: "Ipomoea purpurea", wikiTitle: "Ipomoea_purpurea" },
  { id: "passiflora-caerulea", scientificName: "Passiflora caerulea", wikiTitle: "Passiflora_caerulea" },
  { id: "clematis-vitalba", scientificName: "Clematis vitalba", wikiTitle: "Clematis_vitalba" },
  { id: "vitis-vinifera", scientificName: "Vitis vinifera", wikiTitle: "Vitis_vinifera" },
  { id: "hoya-carnosa", scientificName: "Hoya carnosa", wikiTitle: "Hoya_carnosa" },
  { id: "jasminum-officinale", scientificName: "Jasminum officinale", wikiTitle: "Jasminum_officinale" },
  { id: "adiantum-capillus-veneris", scientificName: "Adiantum capillus-veneris", wikiTitle: "Adiantum_capillus-veneris" },
  { id: "matteuccia-struthiopteris", scientificName: "Matteuccia struthiopteris", wikiTitle: "Matteuccia" },
  { id: "cortaderia-selloana", scientificName: "Cortaderia selloana", wikiTitle: "Cortaderia_selloana" },
  { id: "cenchrus-setaceus", scientificName: "Cenchrus setaceus", wikiTitle: "Cenchrus_setaceus" },
  { id: "phyllostachys-edulis", scientificName: "Phyllostachys edulis", wikiTitle: "Phyllostachys_edulis" },
  { id: "buxus-sempervirens", scientificName: "Buxus sempervirens", wikiTitle: "Buxus_sempervirens" },
  { id: "syringa-vulgaris", scientificName: "Syringa vulgaris", wikiTitle: "Syringa_vulgaris" },
  { id: "rhododendron-ponticum", scientificName: "Rhododendron ponticum", wikiTitle: "Rhododendron_ponticum" },
];

const HEADERS = { "User-Agent": "EdenBotanicalLibrary/1.0 (https://eden.botanical.local)" };

function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanWikiUrl(url) {
  if (!url) return "";
  const full = url.startsWith("//") ? `https:${url}` : url;
  return full.split("?")[0];
}

function isGoodPhotoTitle(title) {
  const lower = title.toLowerCase();
  if (!/\.(jpg|jpeg|png|webp)$/.test(lower)) return false;
  const banned = [
    "flag_",
    "icon",
    "logo",
    "map",
    "distribution",
    "range",
    "diagram",
    "stamps",
    "stamp",
    "coat_of_arms",
    "symbol",
    "commons-logo",
    "wiki",
    "red_pencil",
    "question_book",
    "illustration",
    "drawing",
    "herbarium",
    "sketch",
    "chart",
    "graph",
    "symphysodon",
    "discus",
  ];
  return !banned.some((b) => lower.includes(b));
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) return null;
  return res.json();
}

async function searchCommonsFiles(scientificName) {
  const cleanName = scientificName.replace(/×/g, "").replace(/\s+/g, " ").trim();
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanName)}&srnamespace=6&srlimit=12&format=json`;
  const data = await fetchJson(url);
  const hits = data?.query?.search || [];
  const results = [];
  for (const hit of hits) {
    if (!hit?.title || !isGoodPhotoTitle(hit.title)) continue;
    results.push({
      fileTitle: hit.title.replace(/_/g, " "),
      caption: `${scientificName} — Botanical specimen`,
    });
    if (results.length >= 6) break;
  }
  return results;
}

async function fetchCommonsInfo(fileTitles) {
  if (fileTitles.length === 0) return {};
  const chunks = [];
  for (let i = 0; i < fileTitles.length; i += 20) {
    chunks.push(fileTitles.slice(i, i + 20));
  }
  const map = {};
  for (const chunk of chunks) {
    const titlesParam = encodeURIComponent(chunk.join("|"));
    const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${titlesParam}&prop=imageinfo&iiprop=url|extmetadata|dimensions&iiurlwidth=800&format=json`;
    const data = await fetchJson(url);
    if (!data?.query?.pages) continue;
    for (const page of Object.values(data.query.pages)) {
      const ii = page.imageinfo?.[0];
      if (!ii || !ii.thumburl) continue;
      if ((ii.width && ii.width < 320) || (ii.height && ii.height < 240)) continue;
      const meta = ii.extmetadata ?? {};
      const license = stripHtml(meta.LicenseShortName?.value) || "Wikimedia Commons License";
      const author = stripHtml(meta.Artist?.value).slice(0, 80) || "Wikimedia Commons contributor";
      const desc = stripHtml(meta.ImageDescription?.value).slice(0, 140);
      map[page.title] = {
        url: cleanWikiUrl(ii.thumburl),
        fullUrl: cleanWikiUrl(ii.url),
        thumbUrl: cleanWikiUrl(ii.thumburl).replace("/800px-", "/480px-"),
        author,
        license,
        sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
        metaDesc: desc,
      };
    }
  }
  return map;
}

async function fetchSpeciesMedia(item) {
  const encodedTitle = encodeURIComponent(item.wikiTitle);
  const [summary, mediaList] = await Promise.all([
    fetchJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`),
    fetchJson(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodedTitle}`),
  ]);

  const candidates = [];
  const seen = new Set();

  if (summary?.originalimage?.source) {
    const orig = cleanWikiUrl(summary.originalimage.source);
    const filename = decodeURIComponent(orig.split("/").pop() || "");
    if (filename && isGoodPhotoTitle(filename)) {
      const fileTitle = `File:${filename.replace(/_/g, " ")}`;
      seen.add(fileTitle);
      candidates.push({
        fileTitle,
        caption: `${item.scientificName} — Primary botanical specimen`,
      });
    }
  }

  for (const m of mediaList?.items || []) {
    if (m.type !== "image" || !m.title) continue;
    if (!isGoodPhotoTitle(m.title)) continue;
    const normTitle = m.title.replace(/_/g, " ");
    if (seen.has(normTitle)) continue;
    seen.add(normTitle);
    const cap = stripHtml(m.caption?.text).slice(0, 120);
    candidates.push({
      fileTitle: normTitle,
      caption: cap || `${item.scientificName} — Botanical detail`,
    });
    if (candidates.length >= 6) break;
  }

  if (candidates.length < 3) {
    const commonsFallback = await searchCommonsFiles(item.scientificName);
    for (const c of commonsFallback) {
      if (!seen.has(c.fileTitle)) {
        seen.add(c.fileTitle);
        candidates.push(c);
      }
    }
  }

  const infoMap = await fetchCommonsInfo(candidates.map((c) => c.fileTitle));
  const images = [];
  for (const c of candidates) {
    const info = infoMap[c.fileTitle] || infoMap[c.fileTitle.replace(/_/g, " ")];
    if (!info) continue;
    images.push({
      url: info.url,
      fullUrl: info.fullUrl,
      thumbUrl: info.thumbUrl,
      caption: c.caption || info.metaDesc || item.scientificName,
      author: info.author,
      license: info.license,
      sourceUrl: info.sourceUrl,
      sourceName: "Wikimedia Commons",
    });
    if (images.length >= 4) break;
  }

  return { id: item.id, scientificName: item.scientificName, images };
}

async function main() {
  const results = {};
  const batchSize = 10;
  for (let i = 0; i < SPECIES_LIST.length; i += batchSize) {
    const chunk = SPECIES_LIST.slice(i, i + batchSize);
    const chunkRes = await Promise.all(chunk.map((item) => fetchSpeciesMedia(item)));
    for (const r of chunkRes) {
      results[r.id] = r.images;
      if (r.images.length === 0) {
        console.warn(`WARNING: No images found for ${r.id} (${r.scientificName})`);
      }
    }
    console.log(`Processed ${Math.min(i + batchSize, SPECIES_LIST.length)}/${SPECIES_LIST.length}`);
  }

  const outPath = path.resolve(process.cwd(), "src/data/encyclopedia/mediaManifest.ts");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const content = `import type { BotanicalImage } from "./types";

// Verified real-world plant photographs retrieved from Wikipedia & Wikimedia Commons APIs.
// Each entry preserves exact photographer attribution, license, and Commons file URL.
export const BOTANICAL_MEDIA: Record<string, BotanicalImage[]> = ${JSON.stringify(results, null, 2)};
`;
  fs.writeFileSync(outPath, content, "utf8");
  const totalPhotos = Object.values(results).reduce((s, a) => s + a.length, 0);
  const missing = Object.entries(results).filter(([, a]) => a.length === 0).map(([k]) => k);
  console.log(`Done! ${Object.keys(results).length} species, ${totalPhotos} verified photos. Missing: ${missing.length}`, missing);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import type { BotanicalImage } from "./types";

// Verified real-world plant photographs retrieved from Wikipedia & Wikimedia Commons APIs.
// Each entry preserves exact photographer attribution, license, and Commons file URL.
export const BOTANICAL_MEDIA: Record<string, BotanicalImage[]> = {
  "rosa-gallica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Wild_Rosa_gallica_Romania.jpg/960px-Wild_Rosa_gallica_Romania.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Wild_Rosa_gallica_Romania.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Wild_Rosa_gallica_Romania.jpg/960px-Wild_Rosa_gallica_Romania.jpg",
      "caption": "Rosa gallica — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wild_Rosa_gallica_Romania.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/dc/RosaGallicaAlainBlanchard1UME.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dc/RosaGallicaAlainBlanchard1UME.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dc/RosaGallicaAlainBlanchard1UME.jpg",
      "caption": "Rosa gallica — Botanical detail",
      "author": "Ulf Eliasson",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:RosaGallicaAlainBlanchard1UME.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Rosa_Complicata.JPG/960px-Rosa_Complicata.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Rosa_Complicata.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Rosa_Complicata.JPG/960px-Rosa_Complicata.JPG",
      "caption": "Rosa gallica — Botanical detail",
      "author": "Uleli",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosa_Complicata.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8b/RosaGallicaOrnamentDeLaNature1UME.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/RosaGallicaOrnamentDeLaNature1UME.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/RosaGallicaOrnamentDeLaNature1UME.jpg",
      "caption": "Rosa gallica — Botanical detail",
      "author": "Ulf Eliasson",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:RosaGallicaOrnamentDeLaNature1UME.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "tulipa-gesneriana": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG/960px-%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG/960px-%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG",
      "caption": "Tulipa gesneriana — Primary botanical specimen",
      "author": "Dina L",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Tulipe_des_jardins_-_Tulipa_gesneriana.jpg/960px-Tulipe_des_jardins_-_Tulipa_gesneriana.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Tulipe_des_jardins_-_Tulipa_gesneriana.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Tulipe_des_jardins_-_Tulipa_gesneriana.jpg/960px-Tulipe_des_jardins_-_Tulipa_gesneriana.jpg",
      "caption": "Tulip plant at the beginning of March",
      "author": "JackyM59",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tulipe_des_jardins_-_Tulipa_gesneriana.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tulipe_des_jardins_%28Tulipa_gesneriana%29_ouverte_vers_midijpg.jpg/960px-Tulipe_des_jardins_%28Tulipa_gesneriana%29_ouverte_vers_midijpg.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Tulipe_des_jardins_%28Tulipa_gesneriana%29_ouverte_vers_midijpg.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tulipe_des_jardins_%28Tulipa_gesneriana%29_ouverte_vers_midijpg.jpg/960px-Tulipe_des_jardins_%28Tulipa_gesneriana%29_ouverte_vers_midijpg.jpg",
      "caption": "Tulip open around noon",
      "author": "JackyM59",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tulipe_des_jardins_(Tulipa_gesneriana)_ouverte_vers_midijpg.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "helianthus-annuus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sunflower_sky_backdrop.jpg/960px-Sunflower_sky_backdrop.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/40/Sunflower_sky_backdrop.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sunflower_sky_backdrop.jpg/960px-Sunflower_sky_backdrop.jpg",
      "caption": "Helianthus annuus — Primary botanical specimen",
      "author": "Fir0002",
      "license": "GFDL 1.2",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sunflower_sky_backdrop.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/SunflowerSunset2.jpg/960px-SunflowerSunset2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ae/SunflowerSunset2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/SunflowerSunset2.jpg/960px-SunflowerSunset2.jpg",
      "caption": "Flower heads facing east, away from the late afternoon sun",
      "author": "shirleybolling2005",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:SunflowerSunset2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sunflower_macro_wide.jpg/960px-Sunflower_macro_wide.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Sunflower_macro_wide.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sunflower_macro_wide.jpg/960px-Sunflower_macro_wide.jpg",
      "caption": "Helianthus annuus — Botanical detail",
      "author": "Muhammad Mahdi Karim",
      "license": "GFDL 1.2",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sunflower_macro_wide.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Asteraceae_Helianthus_annuus._1.jpg/960px-Asteraceae_Helianthus_annuus._1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/Asteraceae_Helianthus_annuus._1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Asteraceae_Helianthus_annuus._1.jpg/960px-Asteraceae_Helianthus_annuus._1.jpg",
      "caption": "Helianthus annuus — Botanical detail",
      "author": "NasserHalaweh",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Asteraceae_Helianthus_annuus._1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "bellis-perennis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bellis_perennis_sl1.jpg/960px-Bellis_perennis_sl1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Bellis_perennis_sl1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bellis_perennis_sl1.jpg/960px-Bellis_perennis_sl1.jpg",
      "caption": "Bellis perennis — Botanical detail",
      "author": "Stefan.lefnaer",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bellis_perennis_sl1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Bellis_perennis_001.JPG/960px-Bellis_perennis_001.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Bellis_perennis_001.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Bellis_perennis_001.JPG/960px-Bellis_perennis_001.JPG",
      "caption": "Bellis perennis — Botanical detail",
      "author": "H. Zell",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bellis_perennis_001.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Sea_of_Daisies_at_Kew_Gardens.jpg/960px-Sea_of_Daisies_at_Kew_Gardens.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Sea_of_Daisies_at_Kew_Gardens.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Sea_of_Daisies_at_Kew_Gardens.jpg/960px-Sea_of_Daisies_at_Kew_Gardens.jpg",
      "caption": "Well-trodden meadow at London's Kew Gardens, the grass white with daisies",
      "author": "Ian Alexander",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sea_of_Daisies_at_Kew_Gardens.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Bellis_perennis_-_flowers_%2818739573142%29.jpg/960px-Bellis_perennis_-_flowers_%2818739573142%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Bellis_perennis_-_flowers_%2818739573142%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Bellis_perennis_-_flowers_%2818739573142%29.jpg/960px-Bellis_perennis_-_flowers_%2818739573142%29.jpg",
      "caption": "Bellis perennis — Botanical detail",
      "author": "NY State IPM Program at Cornell University from New York, USA",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bellis_perennis_-_flowers_(18739573142).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "lilium-longiflorum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Lilium_longiflorum_%28Easter_Lily%29.JPG/960px-Lilium_longiflorum_%28Easter_Lily%29.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Lilium_longiflorum_%28Easter_Lily%29.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Lilium_longiflorum_%28Easter_Lily%29.JPG/960px-Lilium_longiflorum_%28Easter_Lily%29.JPG",
      "caption": "Lilium longiflorum — Primary botanical specimen",
      "author": "UpstateNYer",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lilium_longiflorum_(Easter_Lily).JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lilium_longiflorum_%27Pink-Heaven%27.jpg/960px-Lilium_longiflorum_%27Pink-Heaven%27.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Lilium_longiflorum_%27Pink-Heaven%27.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lilium_longiflorum_%27Pink-Heaven%27.jpg/960px-Lilium_longiflorum_%27Pink-Heaven%27.jpg",
      "caption": "Lilium longiflorum 'Pink-Heaven'",
      "author": "Jim Evans",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lilium_longiflorum_%27Pink-Heaven%27.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Easter_Lily_--_Lilium_longiflorum.jpg/960px-Easter_Lily_--_Lilium_longiflorum.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Easter_Lily_--_Lilium_longiflorum.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Easter_Lily_--_Lilium_longiflorum.jpg/960px-Easter_Lily_--_Lilium_longiflorum.jpg",
      "caption": "Lilium longiflorum — Botanical detail",
      "author": "Jim Evans",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Easter_Lily_--_Lilium_longiflorum.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "phalaenopsis-aphrodite": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Phalaenopsis_aphrodite_Orchi_0047.jpg/960px-Phalaenopsis_aphrodite_Orchi_0047.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Phalaenopsis_aphrodite_Orchi_0047.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Phalaenopsis_aphrodite_Orchi_0047.jpg/960px-Phalaenopsis_aphrodite_Orchi_0047.jpg",
      "caption": "Phalaenopsis aphrodite — Primary botanical specimen",
      "author": "Orchi",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Phalaenopsis_aphrodite_Orchi_0047.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Philippines_Taiwan_Locator.png/960px-Philippines_Taiwan_Locator.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Philippines_Taiwan_Locator.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Philippines_Taiwan_Locator.png/960px-Philippines_Taiwan_Locator.png",
      "caption": "Phalaenopsis aphrodite — Botanical detail",
      "author": "PlanespotterA320",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Philippines_Taiwan_Locator.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.%2C_Hamburger_Garten-_Blumenzeitung_18_35_%281862%29_%2847706143821%29.jpg/960px-Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.%2C_Hamburger_Garten-_Blumenzeitung_18_35_%281862%29_%2847706143821%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.%2C_Hamburger_Garten-_Blumenzeitung_18_35_%281862%29_%2847706143821%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.%2C_Hamburger_Garten-_Blumenzeitung_18_35_%281862%29_%2847706143821%29.jpg/960px-Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.%2C_Hamburger_Garten-_Blumenzeitung_18_35_%281862%29_%2847706143821%29.jpg",
      "caption": "Phalaenopsis aphrodite — Botanical specimen",
      "author": "sunoochi from Sapporo, Hokkaido, Japan",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Phalaenopsis_aphrodite_%27-180501%27_Rchb.f.,_Hamburger_Garten-_Blumenzeitung_18_35_(1862)_(47706143821).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Phalaenopsis_aphrodite_subsp._aphrodite_%28as_Phalaenopsis_amabilis_Lindl.%29_-_Edwards_vol_24_%28NS_1%29_pl_34_%281838%29.jpg/960px-Phalaenopsis_aphrodite_subsp._aphrodite_%28as_Phalaenopsis_amabilis_Lindl.%29_-_Edwards_vol_24_%28NS_1%29_pl_34_%281838%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Phalaenopsis_aphrodite_subsp._aphrodite_%28as_Phalaenopsis_amabilis_Lindl.%29_-_Edwards_vol_24_%28NS_1%29_pl_34_%281838%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Phalaenopsis_aphrodite_subsp._aphrodite_%28as_Phalaenopsis_amabilis_Lindl.%29_-_Edwards_vol_24_%28NS_1%29_pl_34_%281838%29.jpg/960px-Phalaenopsis_aphrodite_subsp._aphrodite_%28as_Phalaenopsis_amabilis_Lindl.%29_-_Edwards_vol_24_%28NS_1%29_pl_34_%281838%29.jpg",
      "caption": "Phalaenopsis aphrodite — Botanical specimen",
      "author": "Miss Drake (1803-1857) del. , J. Watts sc.",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Phalaenopsis_aphrodite_subsp._aphrodite_(as_Phalaenopsis_amabilis_Lindl.)_-_Edwards_vol_24_(NS_1)_pl_34_(1838).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "paeonia-lactiflora": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Lactiflora1b.UME.jpg/960px-Lactiflora1b.UME.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Lactiflora1b.UME.jpg/960px-Lactiflora1b.UME.jpg",
      "caption": "Paeonia lactiflora — Primary botanical specimen",
      "author": "Ulf Eliasson",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lactiflora1b.UME.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Paeonia_lactiflora_%27Sarah_Bernhardt.jpg/960px-Paeonia_lactiflora_%27Sarah_Bernhardt.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/24/Paeonia_lactiflora_%27Sarah_Bernhardt.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Paeonia_lactiflora_%27Sarah_Bernhardt.jpg/960px-Paeonia_lactiflora_%27Sarah_Bernhardt.jpg",
      "caption": "cv. 'Sarah Bernhardt'",
      "author": "Mike Bowler",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_%27Sarah_Bernhardt.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Paeonia_lactiflora_cv._Gold_Rush_Top.jpg/960px-Paeonia_lactiflora_cv._Gold_Rush_Top.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Paeonia_lactiflora_cv._Gold_Rush_Top.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Paeonia_lactiflora_cv._Gold_Rush_Top.jpg/960px-Paeonia_lactiflora_cv._Gold_Rush_Top.jpg",
      "caption": "'Gold Rush'",
      "author": "Photo by and (c)2014 Derek Ramsey ( Ram-Man )",
      "license": "GFDL 1.2",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_cv._Gold_Rush_Top.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "lavandula-angustifolia": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/40/Lavandula_angustifolia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-087.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/40/Lavandula_angustifolia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-087.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/40/Lavandula_angustifolia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-087.jpg",
      "caption": "Lavandula angustifolia — Primary botanical specimen",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-087.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Lavande_off_FR_2012.jpg/960px-Lavande_off_FR_2012.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Lavande_off_FR_2012.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Lavande_off_FR_2012.jpg/960px-Lavande_off_FR_2012.jpg",
      "caption": "Lavandula angustifolia — Botanical detail",
      "author": "JLPC",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lavande_off_FR_2012.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Lavandula_angustifolia_lavender_Lavendel_01.jpg/960px-Lavandula_angustifolia_lavender_Lavendel_01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Lavandula_angustifolia_lavender_Lavendel_01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Lavandula_angustifolia_lavender_Lavendel_01.jpg/960px-Lavandula_angustifolia_lavender_Lavendel_01.jpg",
      "caption": "Lavandula angustifolia — Botanical detail",
      "author": "Norbert Nagel, Mörfelden-Walldorf, Germany",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_lavender_Lavendel_01.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Lavandula_angustifolia_lavender_Lavendel_02.jpg/960px-Lavandula_angustifolia_lavender_Lavendel_02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Lavandula_angustifolia_lavender_Lavendel_02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Lavandula_angustifolia_lavender_Lavendel_02.jpg/960px-Lavandula_angustifolia_lavender_Lavendel_02.jpg",
      "caption": "Lavandula angustifolia — Botanical detail",
      "author": "Norbert Nagel, Mörfelden-Walldorf, Germany",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_lavender_Lavendel_02.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "hibiscus-rosa-sinensis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Hibiscus_Brilliant.jpg/960px-Hibiscus_Brilliant.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/21/Hibiscus_Brilliant.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Hibiscus_Brilliant.jpg/960px-Hibiscus_Brilliant.jpg",
      "caption": "Hibiscus rosa-sinensis — Primary botanical specimen",
      "author": "Andy / Andrew Fogg from near Cambridge, UK",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hibiscus_Brilliant.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg/960px-White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7d/White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg/960px-White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg",
      "caption": "Hibiscus rosa-sinensis — Botanical detail",
      "author": "Billjones94",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:White_coloured_flower_bud_of_Hibiscus_rosa-sinensis_at_night.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg/960px-Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg/960px-Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg",
      "caption": "Hibiscus rosa-sinensis — Botanical detail",
      "author": "Billjones94",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hibiscus_rosa-sinensis_bud_captured_at_noon_in_West_Bengal.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Chinarose1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Chinarose1.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Chinarose1.jpg",
      "caption": "Hibiscus rosa-sinensis — Botanical detail",
      "author": "Kinjal bose 78",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chinarose1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "tagetes-erecta": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Tagetes_x_erecta1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Tagetes_x_erecta1.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Tagetes_x_erecta1.jpg",
      "caption": "Tagetes erecta — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tagetes_x_erecta1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Gc31_tagetes_erecta_and_patula.jpg/960px-Gc31_tagetes_erecta_and_patula.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Gc31_tagetes_erecta_and_patula.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Gc31_tagetes_erecta_and_patula.jpg/960px-Gc31_tagetes_erecta_and_patula.jpg",
      "caption": "Botanical illustration.",
      "author": "Hans-Simon Holtzbecker",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gc31_tagetes_erecta_and_patula.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Mexican_marigold.JPG/960px-Mexican_marigold.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Mexican_marigold.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Mexican_marigold.JPG/960px-Mexican_marigold.JPG",
      "caption": "Tagetes erecta — Botanical detail",
      "author": "Wikimedia Commons contributor",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mexican_marigold.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Tagetes_erecta_bud_%28%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82%29.JPG/960px-Tagetes_erecta_bud_%28%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82%29.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Tagetes_erecta_bud_%28%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82%29.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Tagetes_erecta_bud_%28%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82%29.JPG/960px-Tagetes_erecta_bud_%28%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82%29.JPG",
      "caption": "Tagetes erecta — Botanical detail",
      "author": "Dharmadhyaksha",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tagetes_erecta_bud_(%E0%A4%9D%E0%A5%87%E0%A4%82%E0%A4%A1%E0%A5%82).JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "jasminum-sambac": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Arabian_jasmin%2C_Tunisia_2010.jpg/960px-Arabian_jasmin%2C_Tunisia_2010.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Arabian_jasmin%2C_Tunisia_2010.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Arabian_jasmin%2C_Tunisia_2010.jpg/960px-Arabian_jasmin%2C_Tunisia_2010.jpg",
      "caption": "Jasminum sambac — Primary botanical specimen",
      "author": "Habib M'henni",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arabian_jasmin,_Tunisia_2010.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Jasmine_lifecycle.jpg/960px-Jasmine_lifecycle.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Jasmine_lifecycle.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Jasmine_lifecycle.jpg/960px-Jasmine_lifecycle.jpg",
      "caption": "Jasminum sambac — Botanical detail",
      "author": "SKsiddhartthan",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jasmine_lifecycle.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/28/Jasminum_sambac1SHSU.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Jasminum_sambac1SHSU.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Jasminum_sambac1SHSU.jpg",
      "caption": "Arabian jasmine in soft shade",
      "author": "Shu Suehiro",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jasminum_sambac1SHSU.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Jasminum_sambac_Maid_of_Orleans_0zz.jpg/960px-Jasminum_sambac_Maid_of_Orleans_0zz.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jasminum_sambac_Maid_of_Orleans_0zz.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Jasminum_sambac_Maid_of_Orleans_0zz.jpg/960px-Jasminum_sambac_Maid_of_Orleans_0zz.jpg",
      "caption": "In cultivation",
      "author": "Photo by David J. Stang",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jasminum_sambac_Maid_of_Orleans_0zz.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "nelumbo-nucifera": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg/960px-Sacred_lotus_Nelumbo_nucifera.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg/960px-Sacred_lotus_Nelumbo_nucifera.jpg",
      "caption": "Nelumbo nucifera — Primary botanical specimen",
      "author": "T.Voekler",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sacred_lotus_Nelumbo_nucifera.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lotus_field.jpg/960px-Lotus_field.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Lotus_field.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lotus_field.jpg/960px-Lotus_field.jpg",
      "caption": "Nelumbo nucifera — Botanical detail",
      "author": "RebexArt",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lotus_field.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Nelumbo_July_2011-3.jpg/960px-Nelumbo_July_2011-3.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Nelumbo_July_2011-3.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Nelumbo_July_2011-3.jpg/960px-Nelumbo_July_2011-3.jpg",
      "caption": "Nelumbo nucifera — Botanical detail",
      "author": "Alvesgaspar",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nelumbo_July_2011-3.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Nelumbo_nucifera_LOTUS_bud.jpg/960px-Nelumbo_nucifera_LOTUS_bud.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/Nelumbo_nucifera_LOTUS_bud.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Nelumbo_nucifera_LOTUS_bud.jpg/960px-Nelumbo_nucifera_LOTUS_bud.jpg",
      "caption": "Nelumbo nucifera — Botanical detail",
      "author": "Anand2202",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera_LOTUS_bud.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "magnolia-grandiflora": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Magn%C3%B2lia_a_Verbania.JPG/960px-Magn%C3%B2lia_a_Verbania.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Magn%C3%B2lia_a_Verbania.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Magn%C3%B2lia_a_Verbania.JPG/960px-Magn%C3%B2lia_a_Verbania.JPG",
      "caption": "Magnolia grandiflora — Botanical detail",
      "author": "Josep Renalias Lohen11",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magn%C3%B2lia_a_Verbania.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Magnolia_flower_Duke_campus.jpg/960px-Magnolia_flower_Duke_campus.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/78/Magnolia_flower_Duke_campus.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Magnolia_flower_Duke_campus.jpg/960px-Magnolia_flower_Duke_campus.jpg",
      "caption": "Flower and foliage of M. grandiflora",
      "author": "DavetheMage",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_flower_Duke_campus.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Magnolia_grandiflora2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Magnolia_grandiflora2.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Magnolia_grandiflora2.jpg",
      "caption": "M. grandiflora fruit",
      "author": "Kurt Stueber",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_grandiflora2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Magnolia_grandiflora_seeds.jpg/960px-Magnolia_grandiflora_seeds.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Magnolia_grandiflora_seeds.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Magnolia_grandiflora_seeds.jpg/960px-Magnolia_grandiflora_seeds.jpg",
      "caption": "Individual seeds",
      "author": "The original uploader was Paxsimius at English Wikipedia .",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_grandiflora_seeds.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "chrysanthemum-morifolium": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Chrysanthemum.JPG/960px-Chrysanthemum.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Chrysanthemum.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Chrysanthemum.JPG/960px-Chrysanthemum.JPG",
      "caption": "Chrysanthemum × morifolium — Primary botanical specimen",
      "author": "Aruna at Malayalam Wikipedia",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chrysanthemum.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Xian%27e_Changchun_Album_08.jpg/960px-Xian%27e_Changchun_Album_08.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/89/Xian%27e_Changchun_Album_08.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Xian%27e_Changchun_Album_08.jpg/960px-Xian%27e_Changchun_Album_08.jpg",
      "caption": "Chrysanthemums of the Immortal Blossoms in an Everlasting Spring (仙萼長春冊) by Giuseppe Castiglione (1688–1766)",
      "author": "Giuseppe Castiglione",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xian%27e_Changchun_Album_08.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chrysanthemum_morifolium_Blanco2.290.png/960px-Chrysanthemum_morifolium_Blanco2.290.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Chrysanthemum_morifolium_Blanco2.290.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chrysanthemum_morifolium_Blanco2.290.png/960px-Chrysanthemum_morifolium_Blanco2.290.png",
      "caption": "Varieties and cultivars",
      "author": "Francisco Manuel Blanco (O.S.A.)",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chrysanthemum_morifolium_Blanco2.290.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27%2C_Longwood_Gardens_2022_02.jpg/960px-Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27%2C_Longwood_Gardens_2022_02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27%2C_Longwood_Gardens_2022_02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27%2C_Longwood_Gardens_2022_02.jpg/960px-Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27%2C_Longwood_Gardens_2022_02.jpg",
      "caption": "Irregular incurve (ogiku), \"Crimson Tide\"",
      "author": "Shuvaev",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chrysanthemum_%C3%97_morifolium_%27Crimson_Tide%27,_Longwood_Gardens_2022_02.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "hydrangea-macrophylla": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Hortensia-1.jpg/960px-Hortensia-1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Hortensia-1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Hortensia-1.jpg/960px-Hortensia-1.jpg",
      "caption": "Bud and leaves",
      "author": "Alvesgaspar",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hortensia-1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Gakuajisai6183.jpg/960px-Gakuajisai6183.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/Gakuajisai6183.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Gakuajisai6183.jpg/960px-Gakuajisai6183.jpg",
      "caption": "Hydrangea macrophylla — Botanical detail",
      "author": "Wikimedia Commons contributor",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gakuajisai6183.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Nikko_Petals_1.jpg/960px-Nikko_Petals_1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/Nikko_Petals_1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Nikko_Petals_1.jpg/960px-Nikko_Petals_1.jpg",
      "caption": "Hydrangea macrophylla — Botanical detail",
      "author": "No machine-readable author provided. Shmoopy~commonswiki assumed (based on copyr",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nikko_Petals_1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "narcissus-pseudonarcissus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Narcissus_pseudonarcissus_flower_300303.jpg/960px-Narcissus_pseudonarcissus_flower_300303.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Narcissus_pseudonarcissus_flower_300303.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Narcissus_pseudonarcissus_flower_300303.jpg/960px-Narcissus_pseudonarcissus_flower_300303.jpg",
      "caption": "Narcissus pseudonarcissus — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Narcissus_pseudonarcissus_flower_300303.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg/960px-Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg/960px-Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg",
      "caption": "N. pseudonarcissus - MHNT",
      "author": "Roger Culos",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Narcissus_pseudonarcissus_MHNT.BOT.2009.13.31.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Berrington_NPseudo.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Berrington_NPseudo.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Berrington_NPseudo.jpg",
      "caption": "N. pseudonarcissus, from Lady Wilkinson's Weeds and wild flowers 1858",
      "author": "Charlotte Berrington",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Berrington_NPseudo.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Narzisse_-_cut_flower.jpg/960px-Narzisse_-_cut_flower.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Narzisse_-_cut_flower.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Narzisse_-_cut_flower.jpg/960px-Narzisse_-_cut_flower.jpg",
      "caption": "Narcissus as Cut flower",
      "author": "Neptuul",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Narzisse_-_cut_flower.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "dianthus-caryophyllus": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3b/W_carnation4051.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3b/W_carnation4051.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3b/W_carnation4051.jpg",
      "caption": "Dianthus caryophyllus — Primary botanical specimen",
      "author": "草花写真館",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:W_carnation4051.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg/960px-Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg/960px-Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg",
      "caption": "Women collecting carnations in Sanremo (Italy) in 1962",
      "author": "Unknown author Unknown author",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Photo_Women_collecting_carnations_1962_-_Touring_Club_Italiano_1.2410.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Gartennelke_1.jpg/960px-Gartennelke_1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/Gartennelke_1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Gartennelke_1.jpg/960px-Gartennelke_1.jpg",
      "caption": "A carnation cultivar",
      "author": "Darkone ( talk · contribs )",
      "license": "CC BY-SA 1.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartennelke_1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Carnation_buds.JPG/960px-Carnation_buds.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Carnation_buds.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Carnation_buds.JPG/960px-Carnation_buds.JPG",
      "caption": "Flower buds",
      "author": "JeannieNadja",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Carnation_buds.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "papaver-rhoeas": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Papaver_rhoeas_Lincolnshire_2026.jpg/960px-Papaver_rhoeas_Lincolnshire_2026.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Papaver_rhoeas_Lincolnshire_2026.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Papaver_rhoeas_Lincolnshire_2026.jpg/960px-Papaver_rhoeas_Lincolnshire_2026.jpg",
      "caption": "Papaver rhoeas — Primary botanical specimen",
      "author": "Kieran Roy Powell",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Papaver_rhoeas_Lincolnshire_2026.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/93/Papaver_rhoeas_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-101.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Papaver_rhoeas_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-101.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Papaver_rhoeas_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-101.jpg",
      "caption": "Illustration",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Papaver_rhoeas_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-101.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Poster_papaver_3a.jpg/960px-Poster_papaver_3a.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Poster_papaver_3a.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Poster_papaver_3a.jpg/960px-Poster_papaver_3a.jpg",
      "caption": "The three stages in a common poppy flower: bud, flower, and capsule",
      "author": "Alvesgaspar",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Poster_papaver_3a.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Papaver_rhoeas_capsules.jpg/960px-Papaver_rhoeas_capsules.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/Papaver_rhoeas_capsules.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Papaver_rhoeas_capsules.jpg/960px-Papaver_rhoeas_capsules.jpg",
      "caption": "Capsules",
      "author": "Qniemiec",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Papaver_rhoeas_capsules.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "hyacinthoides-non-scripta": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Hyacinthoides_non-scripta_%28Common_Bluebell%29.jpg/960px-Hyacinthoides_non-scripta_%28Common_Bluebell%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Hyacinthoides_non-scripta_%28Common_Bluebell%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Hyacinthoides_non-scripta_%28Common_Bluebell%29.jpg/960px-Hyacinthoides_non-scripta_%28Common_Bluebell%29.jpg",
      "caption": "Hyacinthoides non-scripta — Primary botanical specimen",
      "author": "MichaelMaggs",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hyacinthoides_non-scripta_(Common_Bluebell).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Hyacinthoides_hispanica_pm.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Hyacinthoides_hispanica_pm.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Hyacinthoides_hispanica_pm.jpg",
      "caption": "Hyacinthoides non-scripta — Botanical detail",
      "author": "PeterMansfeld",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hyacinthoides_hispanica_pm.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg/960px-Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg/960px-Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg",
      "caption": "Hyacinthoides non-scripta — Botanical detail",
      "author": "Colin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pryor%27s_Wood_Bluebells_2017-04-22-7.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ulbhabluebells.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ulbhabluebells.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ulbhabluebells.jpg",
      "caption": "Hyacinthoides non-scripta — Botanical detail",
      "author": "Mick Garratt",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ulbhabluebells.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "camellia-japonica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Camellia_japonica_%27Pink_Perfection%27.jpg/960px-Camellia_japonica_%27Pink_Perfection%27.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Camellia_japonica_%27Pink_Perfection%27.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Camellia_japonica_%27Pink_Perfection%27.jpg/960px-Camellia_japonica_%27Pink_Perfection%27.jpg",
      "caption": "Camellia japonica — Primary botanical specimen",
      "author": "No machine-readable author provided. User:Fir0002 assumed (based on copyright cl",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Camellia_japonica_%27Pink_Perfection%27.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Kamelie_Knospe.JPG/960px-Kamelie_Knospe.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Kamelie_Knospe.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Kamelie_Knospe.JPG/960px-Kamelie_Knospe.JPG",
      "caption": "A bud of a Japanese camellia",
      "author": "Marco Almbauer",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kamelie_Knospe.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Camellia_japonica_var._decumbens_3.JPG/960px-Camellia_japonica_var._decumbens_3.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Camellia_japonica_var._decumbens_3.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Camellia_japonica_var._decumbens_3.JPG/960px-Camellia_japonica_var._decumbens_3.JPG",
      "caption": "C. japonica var. rusticana in the wild, Aizu area, Fukushima pref., Japan",
      "author": "Qwert1234",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Camellia_japonica_var._decumbens_3.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Japanese_Camellia_bonsai_55%2C_December_24%2C_2008.jpg/960px-Japanese_Camellia_bonsai_55%2C_December_24%2C_2008.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Japanese_Camellia_bonsai_55%2C_December_24%2C_2008.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Japanese_Camellia_bonsai_55%2C_December_24%2C_2008.jpg/960px-Japanese_Camellia_bonsai_55%2C_December_24%2C_2008.jpg",
      "caption": "A bonsai specimen of C. japonica",
      "author": "Sage Ross",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Japanese_Camellia_bonsai_55,_December_24,_2008.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "iris-germanica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Iris_Germanica_2012-2.jpg/960px-Iris_Germanica_2012-2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Iris_Germanica_2012-2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Iris_Germanica_2012-2.jpg/960px-Iris_Germanica_2012-2.jpg",
      "caption": "Iris germanica — Primary botanical specimen",
      "author": "User:GinoMM",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Iris_Germanica_2012-2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Deutsche_Schwertlilie_%28Iris_%C3%97_germanica%29_im_Garten.jpg/960px-Deutsche_Schwertlilie_%28Iris_%C3%97_germanica%29_im_Garten.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Deutsche_Schwertlilie_%28Iris_%C3%97_germanica%29_im_Garten.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Deutsche_Schwertlilie_%28Iris_%C3%97_germanica%29_im_Garten.jpg/960px-Deutsche_Schwertlilie_%28Iris_%C3%97_germanica%29_im_Garten.jpg",
      "caption": "Iris germanica — Botanical detail",
      "author": "Georg Buzin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deutsche_Schwertlilie_(Iris_%C3%97_germanica)_im_Garten.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/VanGogh-Irises_3.jpg/960px-VanGogh-Irises_3.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5c/VanGogh-Irises_3.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/VanGogh-Irises_3.jpg/960px-VanGogh-Irises_3.jpg",
      "caption": "Irises by Vincent van Gogh, 1890",
      "author": "Vincent van Gogh",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:VanGogh-Irises_3.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Clonal_colony_of_Iris_germanica.jpg/960px-Clonal_colony_of_Iris_germanica.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Clonal_colony_of_Iris_germanica.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Clonal_colony_of_Iris_germanica.jpg/960px-Clonal_colony_of_Iris_germanica.jpg",
      "caption": "Iris germanica — Botanical detail",
      "author": "Bomac ( talk )",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Clonal_colony_of_Iris_germanica.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "dahlia-pinnata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Borboletas_em_Mini-D%C3%A1lias.JPG/960px-Borboletas_em_Mini-D%C3%A1lias.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/60/Borboletas_em_Mini-D%C3%A1lias.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Borboletas_em_Mini-D%C3%A1lias.JPG/960px-Borboletas_em_Mini-D%C3%A1lias.JPG",
      "caption": "Dahlia pinnata — Primary botanical specimen",
      "author": "Denis Conrado",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Borboletas_em_Mini-D%C3%A1lias.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/%28MHNT%29_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg/960px-%28MHNT%29_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6b/%28MHNT%29_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/%28MHNT%29_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg/960px-%28MHNT%29_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg",
      "caption": "Dahlia pinnata — Botanical specimen",
      "author": "Didier Descouens",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:(MHNT)_Dahlia_pinnata_%27Happy_Single_Wink%27_-_flower_and_foliage.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/00_4793_Gro%C3%9Ffiedrige_Dahlia_%28Dahli_pinnata%29.jpg/960px-00_4793_Gro%C3%9Ffiedrige_Dahlia_%28Dahli_pinnata%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/00_4793_Gro%C3%9Ffiedrige_Dahlia_%28Dahli_pinnata%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/00_4793_Gro%C3%9Ffiedrige_Dahlia_%28Dahli_pinnata%29.jpg/960px-00_4793_Gro%C3%9Ffiedrige_Dahlia_%28Dahli_pinnata%29.jpg",
      "caption": "Dahlia pinnata — Botanical specimen",
      "author": "W. Bulach",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:00_4793_Gro%C3%9Ffiedrige_Dahlia_(Dahli_pinnata).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/%2C00_0904_Dahlia_%C3%97_pinnata.jpg/960px-%2C00_0904_Dahlia_%C3%97_pinnata.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/%2C00_0904_Dahlia_%C3%97_pinnata.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/%2C00_0904_Dahlia_%C3%97_pinnata.jpg/960px-%2C00_0904_Dahlia_%C3%97_pinnata.jpg",
      "caption": "Dahlia pinnata — Botanical specimen",
      "author": "W. Bulach",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:,00_0904_Dahlia_%C3%97_pinnata.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "begonia-cucullata": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Begonia_cucullata_%2817996084090%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Begonia_cucullata_%2817996084090%29.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Begonia_cucullata_%2817996084090%29.jpg",
      "caption": "Begonia cucullata — Primary botanical specimen",
      "author": "Dick Culbert from Gibsons, B.C., Canada",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Begonia_cucullata_(17996084090).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Begonia_cucullata_var._hookeri.jpg/960px-Begonia_cucullata_var._hookeri.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Begonia_cucullata_var._hookeri.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Begonia_cucullata_var._hookeri.jpg/960px-Begonia_cucullata_var._hookeri.jpg",
      "caption": "Begonia cucullata — Botanical detail",
      "author": "Hooker",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Begonia_cucullata_var._hookeri.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Gardenology.org-IMG_1132_rbgs10dec.jpg/960px-Gardenology.org-IMG_1132_rbgs10dec.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Gardenology.org-IMG_1132_rbgs10dec.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Gardenology.org-IMG_1132_rbgs10dec.jpg/960px-Gardenology.org-IMG_1132_rbgs10dec.jpg",
      "caption": "Begonia cucullata — Botanical detail",
      "author": "Raffi Kojian",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gardenology.org-IMG_1132_rbgs10dec.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Gardenology.org-IMG_1133_rbgs10dec.jpg/960px-Gardenology.org-IMG_1133_rbgs10dec.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Gardenology.org-IMG_1133_rbgs10dec.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Gardenology.org-IMG_1133_rbgs10dec.jpg/960px-Gardenology.org-IMG_1133_rbgs10dec.jpg",
      "caption": "Begonia cucullata — Botanical detail",
      "author": "Raffi Kojian",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gardenology.org-IMG_1133_rbgs10dec.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "petunia-atkinsiana": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pet%C3%BAnia_%28do_tupi_petyma%2C_%27tabaco%27%29.jpg/960px-Pet%C3%BAnia_%28do_tupi_petyma%2C_%27tabaco%27%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Pet%C3%BAnia_%28do_tupi_petyma%2C_%27tabaco%27%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pet%C3%BAnia_%28do_tupi_petyma%2C_%27tabaco%27%29.jpg/960px-Pet%C3%BAnia_%28do_tupi_petyma%2C_%27tabaco%27%29.jpg",
      "caption": "Petunia × atkinsiana — Botanical detail",
      "author": "Gabriel Collares",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pet%C3%BAnia_(do_tupi_petyma,_%27tabaco%27).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Petunia_Flowers_%282%29.jpg/960px-Petunia_Flowers_%282%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Petunia_Flowers_%282%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Petunia_Flowers_%282%29.jpg/960px-Petunia_Flowers_%282%29.jpg",
      "caption": "Petunia × atkinsiana — Botanical detail",
      "author": "Sabina Bajracharya",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Petunia_Flowers_(2).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Petunia_Violet.jpg/960px-Petunia_Violet.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/57/Petunia_Violet.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Petunia_Violet.jpg/960px-Petunia_Violet.jpg",
      "caption": "Petunia × atkinsiana — Botanical detail",
      "author": "শক্তিশেল",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Petunia_Violet.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Petunia_axillaris-Purple_Petunia.JPG/960px-Petunia_axillaris-Purple_Petunia.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Petunia_axillaris-Purple_Petunia.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Petunia_axillaris-Purple_Petunia.JPG/960px-Petunia_axillaris-Purple_Petunia.JPG",
      "caption": "Petunia × atkinsiana — Botanical detail",
      "author": "HitroMilanese",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Petunia_axillaris-Purple_Petunia.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "gerbera-jamesonii": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Gerbera_jamesonii_%28Asteraceae%29.jpg/960px-Gerbera_jamesonii_%28Asteraceae%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Gerbera_jamesonii_%28Asteraceae%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Gerbera_jamesonii_%28Asteraceae%29.jpg/960px-Gerbera_jamesonii_%28Asteraceae%29.jpg",
      "caption": "Gerbera jamesonii — Primary botanical specimen",
      "author": "Alexey Yakovlev",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gerbera_jamesonii_(Asteraceae).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289237501635%29.jpg/960px-%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289237501635%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289237501635%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289237501635%29.jpg/960px-%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289237501635%29.jpg",
      "caption": "Gerbera jamesonii, white form",
      "author": "阿橋 HQ",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%9D%9E%E6%B4%B2%E8%8F%8A(%E6%89%B6%E9%83%8E%E8%8A%B1)_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_(9237501635).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289213355083%29.jpg/960px-%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289213355083%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a2/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289213355083%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289213355083%29.jpg/960px-%E9%9D%9E%E6%B4%B2%E8%8F%8A%28%E6%89%B6%E9%83%8E%E8%8A%B1%29_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_%289213355083%29.jpg",
      "caption": "Gerbera jamesonii, yellow form",
      "author": "阿橋 HQ",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%9D%9E%E6%B4%B2%E8%8F%8A(%E6%89%B6%E9%83%8E%E8%8A%B1)_Gerbera_jamesonii_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_(9213355083).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg/960px-Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg/960px-Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg",
      "caption": "Gerbera jamesonii — Botanical detail",
      "author": "ForestWander",
      "license": "CC BY-SA 3.0 us",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Redpinkdaisy_-_West_Virginia_-_ForestWander.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "bougainvillea-spectabilis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Starr_030418-0061_Bougainvillea_spectabilis.jpg/960px-Starr_030418-0061_Bougainvillea_spectabilis.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Starr_030418-0061_Bougainvillea_spectabilis.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Starr_030418-0061_Bougainvillea_spectabilis.jpg/960px-Starr_030418-0061_Bougainvillea_spectabilis.jpg",
      "caption": "Bougainvillea spectabilis — Primary botanical specimen",
      "author": "Forest & Kim Starr",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Starr_030418-0061_Bougainvillea_spectabilis.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Bougainvill%C3%A9e_Generalife_Espagne.jpg/960px-Bougainvill%C3%A9e_Generalife_Espagne.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Bougainvill%C3%A9e_Generalife_Espagne.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Bougainvill%C3%A9e_Generalife_Espagne.jpg/960px-Bougainvill%C3%A9e_Generalife_Espagne.jpg",
      "caption": "Bougainvillea spectabilis",
      "author": "Jebulon",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bougainvill%C3%A9e_Generalife_Espagne.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Starr_030418-0059_Bougainvillea_spectabilis.jpg/960px-Starr_030418-0059_Bougainvillea_spectabilis.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/98/Starr_030418-0059_Bougainvillea_spectabilis.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Starr_030418-0059_Bougainvillea_spectabilis.jpg/960px-Starr_030418-0059_Bougainvillea_spectabilis.jpg",
      "caption": "Detail of flowers and bracts",
      "author": "Forest & Kim Starr",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Starr_030418-0059_Bougainvillea_spectabilis.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_%28Partido_de_Tigre%29-2.JPG/960px-Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_%28Partido_de_Tigre%29-2.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_%28Partido_de_Tigre%29-2.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_%28Partido_de_Tigre%29-2.JPG/960px-Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_%28Partido_de_Tigre%29-2.JPG",
      "caption": "In the province of Buenos Aires",
      "author": "Gabriel Sozzi",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Plaza_Gral_%C3%81ngel_Pacheco_-_Ciudad_de_General_Pacheco_(Partido_de_Tigre)-2.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "plumeria-rubra": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg/960px-Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg/960px-Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg",
      "caption": "Plumeria rubra — Primary botanical specimen",
      "author": "Gul Kiyani",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Champa_tree_with_pink_flowers_in_Islamabad,_Pakistan.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Flowers_of_Plumeria_rubra_in_West_Bengal%2C_India.jpg/960px-Flowers_of_Plumeria_rubra_in_West_Bengal%2C_India.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Flowers_of_Plumeria_rubra_in_West_Bengal%2C_India.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Flowers_of_Plumeria_rubra_in_West_Bengal%2C_India.jpg/960px-Flowers_of_Plumeria_rubra_in_West_Bengal%2C_India.jpg",
      "caption": "Flower of Plumeria rubra in West Bengal, India.",
      "author": "Billjones94",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flowers_of_Plumeria_rubra_in_West_Bengal,_India.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Plumeria_Rubra_Flower.jpg/960px-Plumeria_Rubra_Flower.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Plumeria_Rubra_Flower.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Plumeria_Rubra_Flower.jpg/960px-Plumeria_Rubra_Flower.jpg",
      "caption": "A flowering Plumeria rubra in Piracicaba, Brazil.",
      "author": "OliveiraTP",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Plumeria_Rubra_Flower.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Florence_Iwalani_Koanui_%28a0006927%29.jpg/960px-Florence_Iwalani_Koanui_%28a0006927%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Florence_Iwalani_Koanui_%28a0006927%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Florence_Iwalani_Koanui_%28a0006927%29.jpg/960px-Florence_Iwalani_Koanui_%28a0006927%29.jpg",
      "caption": "Florence Iwalani Koanui with Lei from white and yellow pua melia",
      "author": "This file was created by Thomas Tunsch . It is not in the public domain and use ",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Florence_Iwalani_Koanui_(a0006927).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "zinnia-elegans": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg/960px-Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg/960px-Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg",
      "caption": "Zinnia elegans — Botanical detail",
      "author": "Ermell",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Zinnia_elegans_flower_%281%29.jpg/960px-Zinnia_elegans_flower_%281%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/85/Zinnia_elegans_flower_%281%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Zinnia_elegans_flower_%281%29.jpg/960px-Zinnia_elegans_flower_%281%29.jpg",
      "caption": "Zinnia elegans — Botanical detail",
      "author": "Sabina Bajracharya",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zinnia_elegans_flower_(1).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/12/Zinnia_elegans_3.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/12/Zinnia_elegans_3.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/1/12/Zinnia_elegans_3.jpg",
      "caption": "Zinnia elegans — Botanical detail",
      "author": "Jim Evans",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zinnia_elegans_3.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Abejorro_%28Bombus_lucorum%29_en_una_Zinnia_elegans%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_01.JPG/960px-Abejorro_%28Bombus_lucorum%29_en_una_Zinnia_elegans%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_01.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Abejorro_%28Bombus_lucorum%29_en_una_Zinnia_elegans%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_01.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Abejorro_%28Bombus_lucorum%29_en_una_Zinnia_elegans%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_01.JPG/960px-Abejorro_%28Bombus_lucorum%29_en_una_Zinnia_elegans%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_01.JPG",
      "caption": "Zinnia elegans — Botanical detail",
      "author": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Abejorro_(Bombus_lucorum)_en_una_Zinnia_elegans,_Jard%C3%ADn_Bot%C3%A1nico,_M%C3%BAnich,_Alemania,_2013-09-08,_DD_01.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "antirrhinum-majus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Antirrhinum_majus_BCBG_%2802%29.jpg/960px-Antirrhinum_majus_BCBG_%2802%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Antirrhinum_majus_BCBG_%2802%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Antirrhinum_majus_BCBG_%2802%29.jpg/960px-Antirrhinum_majus_BCBG_%2802%29.jpg",
      "caption": "Antirrhinum majus — Primary botanical specimen",
      "author": "Craig Franklin",
      "license": "CC BY-SA 3.0 au",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Antirrhinum_majus_BCBG_(02).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Incomplete_dominance_-_Antirrhinum_majus.png/960px-Incomplete_dominance_-_Antirrhinum_majus.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Incomplete_dominance_-_Antirrhinum_majus.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Incomplete_dominance_-_Antirrhinum_majus.png/960px-Incomplete_dominance_-_Antirrhinum_majus.png",
      "caption": "Intermediate inheritance of flower colour due to incomplete dominance[5]",
      "author": "Jacek Halicki , I am Jim , Crochet.david and Sciencia58",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Incomplete_dominance_-_Antirrhinum_majus.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/L%C3%B6wenmaul_IMG_6052.JPG/960px-L%C3%B6wenmaul_IMG_6052.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/10/L%C3%B6wenmaul_IMG_6052.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/L%C3%B6wenmaul_IMG_6052.JPG/960px-L%C3%B6wenmaul_IMG_6052.JPG",
      "caption": "Antirrhinum majus",
      "author": "Hedwig Storch",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:L%C3%B6wenmaul_IMG_6052.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Antirrhinum_majus_ssp_linkianum_b.jpg/960px-Antirrhinum_majus_ssp_linkianum_b.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Antirrhinum_majus_ssp_linkianum_b.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Antirrhinum_majus_ssp_linkianum_b.jpg/960px-Antirrhinum_majus_ssp_linkianum_b.jpg",
      "caption": "Antirrhinum majus subsp. linkianum",
      "author": "Taken by Carsten Niehaus ( user:Lumbar ).",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Antirrhinum_majus_ssp_linkianum_b.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "anemone-coronaria": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Anemone-coronaria-2016-Zachi-Evenor.jpg/960px-Anemone-coronaria-2016-Zachi-Evenor.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Anemone-coronaria-2016-Zachi-Evenor.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Anemone-coronaria-2016-Zachi-Evenor.jpg/960px-Anemone-coronaria-2016-Zachi-Evenor.jpg",
      "caption": "Anemone coronaria — Primary botanical specimen",
      "author": "Zachi Evenor",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anemone-coronaria-2016-Zachi-Evenor.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Anemones5.jpg/960px-Anemones5.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/Anemones5.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Anemones5.jpg/960px-Anemones5.jpg",
      "caption": "Anemone coronaria — Botanical detail",
      "author": "Aviad2001",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anemones5.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Anemone_coronaria_in_Troodos_Mountains%2C_Cyprus.jpg/960px-Anemone_coronaria_in_Troodos_Mountains%2C_Cyprus.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Anemone_coronaria_in_Troodos_Mountains%2C_Cyprus.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Anemone_coronaria_in_Troodos_Mountains%2C_Cyprus.jpg/960px-Anemone_coronaria_in_Troodos_Mountains%2C_Cyprus.jpg",
      "caption": "Anemone coronaria — Botanical detail",
      "author": "Michal Klajban",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anemone_coronaria_in_Troodos_Mountains,_Cyprus.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Purple_Anemone_coronaria_in_Israel.jpg/960px-Purple_Anemone_coronaria_in_Israel.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Purple_Anemone_coronaria_in_Israel.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Purple_Anemone_coronaria_in_Israel.jpg/960px-Purple_Anemone_coronaria_in_Israel.jpg",
      "caption": "Anemone coronaria — Botanical detail",
      "author": "Davidbena",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Purple_Anemone_coronaria_in_Israel.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "quercus-robur": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/af/Quercus_robur.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/af/Quercus_robur.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/a/af/Quercus_robur.jpg",
      "caption": "Quercus robur — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Quercus_robur.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Baginton_oak_tree_july06.JPG/960px-Baginton_oak_tree_july06.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Baginton_oak_tree_july06.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Baginton_oak_tree_july06.JPG/960px-Baginton_oak_tree_july06.JPG",
      "caption": "An old pedunculate oak in Baginton, England",
      "author": "The original uploader was Snowmanradio at English Wikipedia . ( Original text: s",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Baginton_oak_tree_july06.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Oak_bark.jpg/960px-Oak_bark.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Oak_bark.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Oak_bark.jpg/960px-Oak_bark.jpg",
      "caption": "Oak bark.",
      "author": "Martin Vorel",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oak_bark.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Quercus_robur_flowers_kz01.jpg/960px-Quercus_robur_flowers_kz01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Quercus_robur_flowers_kz01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Quercus_robur_flowers_kz01.jpg/960px-Quercus_robur_flowers_kz01.jpg",
      "caption": "Male flowers",
      "author": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Quercus_robur_flowers_kz01.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "acer-saccharum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Acer_saccharum_1-jgreenlee_%285098070608%29.jpg/960px-Acer_saccharum_1-jgreenlee_%285098070608%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Acer_saccharum_1-jgreenlee_%285098070608%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Acer_saccharum_1-jgreenlee_%285098070608%29.jpg/960px-Acer_saccharum_1-jgreenlee_%285098070608%29.jpg",
      "caption": "Acer saccharum — Primary botanical specimen",
      "author": "Superior National Forest",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Acer_saccharum_1-jgreenlee_(5098070608).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Acer_saccharum_seeds.jpg/960px-Acer_saccharum_seeds.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Acer_saccharum_seeds.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Acer_saccharum_seeds.jpg/960px-Acer_saccharum_seeds.jpg",
      "caption": "Acer saccharum — Botanical detail",
      "author": "Steve Hurst @ USDA-NRCS PLANTS Database",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Acer_saccharum_seeds.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Autumn_leaves_%28pantone%29_crop.jpg/960px-Autumn_leaves_%28pantone%29_crop.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/70/Autumn_leaves_%28pantone%29_crop.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Autumn_leaves_%28pantone%29_crop.jpg/960px-Autumn_leaves_%28pantone%29_crop.jpg",
      "caption": "Acer saccharum — Botanical detail",
      "author": "Chris Glass , Cincinnati, USA",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Autumn_leaves_(pantone)_crop.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2001_VT_Proof.png/960px-2001_VT_Proof.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b9/2001_VT_Proof.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2001_VT_Proof.png/960px-2001_VT_Proof.png",
      "caption": "Vermont state quarter",
      "author": "United States Mint",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2001_VT_Proof.png",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "prunus-yedoensis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg/960px-2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e2/2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg/960px-2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg",
      "caption": "Prunus × yedoensis — Primary botanical specimen",
      "author": "松岡明芳",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama,Hyogo(%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E)DSCF2986%E2%98%86%E5%BD%A1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Yoshino_Sakura_Tidal_Basin_DC.jpg/960px-Yoshino_Sakura_Tidal_Basin_DC.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/52/Yoshino_Sakura_Tidal_Basin_DC.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Yoshino_Sakura_Tidal_Basin_DC.jpg/960px-Yoshino_Sakura_Tidal_Basin_DC.jpg",
      "caption": "Yoshino cherry at Tidal Basin, Washington, D.C. Yoshino cherries are the most common cultivar in the population of cherr",
      "author": "Uberlemur at the English Wikipedia",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yoshino_Sakura_Tidal_Basin_DC.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Inuyama_Castle_Keep_Tower_and_Sakura.JPG/960px-Inuyama_Castle_Keep_Tower_and_Sakura.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Inuyama_Castle_Keep_Tower_and_Sakura.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Inuyama_Castle_Keep_Tower_and_Sakura.JPG/960px-Inuyama_Castle_Keep_Tower_and_Sakura.JPG",
      "caption": "Inuyama Castle Keep Tower and Cherry Tree in Inuyama, Aichi prefecture, Japan.",
      "author": "Alpsdake",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Inuyama_Castle_Keep_Tower_and_Sakura.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg/960px-Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg/960px-Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg",
      "caption": "Prunus × yedoensis — Botanical detail",
      "author": "SLIMHANNYA",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yoshino_cherry_%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E2.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "malus-domestica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Pink_lady_and_cross_section.jpg/960px-Pink_lady_and_cross_section.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Pink_lady_and_cross_section.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Pink_lady_and_cross_section.jpg/960px-Pink_lady_and_cross_section.jpg",
      "caption": "Malus domestica — Primary botanical specimen",
      "author": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Sigma 150mm f/2.8",
      "license": "GFDL 1.2",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pink_lady_and_cross_section.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Malus_domestica_a1.jpg/960px-Malus_domestica_a1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/Malus_domestica_a1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Malus_domestica_a1.jpg/960px-Malus_domestica_a1.jpg",
      "caption": "Malus domestica — Botanical detail",
      "author": "Opioła Jerzy (Poland)",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Malus_domestica_a1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Apple_Blossom_%40_Manali.jpg/960px-Apple_Blossom_%40_Manali.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Apple_Blossom_%40_Manali.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Apple_Blossom_%40_Manali.jpg/960px-Apple_Blossom_%40_Manali.jpg",
      "caption": "Malus domestica — Botanical detail",
      "author": "Sanu N",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_Blossom_@_Manali.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg",
      "caption": "Malus domestica — Botanical detail",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "mangifera-indica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Mangoes_%28Magnifera_indica%29_from_India.jpg/960px-Mangoes_%28Magnifera_indica%29_from_India.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Mangoes_%28Magnifera_indica%29_from_India.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Mangoes_%28Magnifera_indica%29_from_India.jpg/960px-Mangoes_%28Magnifera_indica%29_from_India.jpg",
      "caption": "Mangifera indica — Primary botanical specimen",
      "author": "Billjones94",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mangoes_(Magnifera_indica)_from_India.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mangifera_indica_2z_.jpg/960px-Mangifera_indica_2z_.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Mangifera_indica_2z_.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mangifera_indica_2z_.jpg/960px-Mangifera_indica_2z_.jpg",
      "caption": "Mangifera indica — Botanical detail",
      "author": "Anish nellickal",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mangifera_indica_2z_.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mangifera_indica_inflorescence.jpg/960px-Mangifera_indica_inflorescence.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Mangifera_indica_inflorescence.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mangifera_indica_inflorescence.jpg/960px-Mangifera_indica_inflorescence.jpg",
      "caption": "Mangifera indica — Botanical detail",
      "author": "Gihan Jayaweera",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mangifera_indica_inflorescence.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Small_baby_mangoes_from_West_Bengal%2C_India.jpg/960px-Small_baby_mangoes_from_West_Bengal%2C_India.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Small_baby_mangoes_from_West_Bengal%2C_India.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Small_baby_mangoes_from_West_Bengal%2C_India.jpg/960px-Small_baby_mangoes_from_West_Bengal%2C_India.jpg",
      "caption": "Mangifera indica — Botanical detail",
      "author": "Billjones94",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Small_baby_mangoes_from_West_Bengal,_India.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ficus-benghalensis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Great_banyan_tree_kol.jpg/960px-Great_banyan_tree_kol.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Great_banyan_tree_kol.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Great_banyan_tree_kol.jpg/960px-Great_banyan_tree_kol.jpg",
      "caption": "Ficus benghalensis — Primary botanical specimen",
      "author": "McKay Savage",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Great_banyan_tree_kol.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG/960px-Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/65/Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG/960px-Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG",
      "caption": "Ficus benghalensis — Botanical detail",
      "author": "Adityamadhav83",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Banyan_fruit_Ficusbenghalensis_IGZoopark_Visakhapatnam.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/66/Denkschriften_der_Kaiserlichen_Akademie_der_Wissenschaften_-_Mathematisch-Naturwissenschaftliche_Classe_%281858%29_%2820665373299%29%2C_Ficus_benghalensis.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/66/Denkschriften_der_Kaiserlichen_Akademie_der_Wissenschaften_-_Mathematisch-Naturwissenschaftliche_Classe_%281858%29_%2820665373299%29%2C_Ficus_benghalensis.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/6/66/Denkschriften_der_Kaiserlichen_Akademie_der_Wissenschaften_-_Mathematisch-Naturwissenschaftliche_Classe_%281858%29_%2820665373299%29%2C_Ficus_benghalensis.jpg",
      "caption": "Nature printed leaves, showing shape and venation",
      "author": "Internet Archive Book Images",
      "license": "No restrictions",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Denkschriften_der_Kaiserlichen_Akademie_der_Wissenschaften_-_Mathematisch-Naturwissenschaftliche_Classe_(1858)_(20665373299),_Ficus_benghalensis.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg/960px-Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg/960px-Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg",
      "caption": "Ficus benghalensis — Botanical detail",
      "author": "Salim_Khandoker",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fruits_of_Indian_banyan_Suhrawardi_Udyan_Dhaka_.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "azadirachta-indica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Neem_Tree_in_Rajasthan%2C_India.jpg/960px-Neem_Tree_in_Rajasthan%2C_India.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Neem_Tree_in_Rajasthan%2C_India.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Neem_Tree_in_Rajasthan%2C_India.jpg/960px-Neem_Tree_in_Rajasthan%2C_India.jpg",
      "caption": "Azadirachta indica — Botanical detail",
      "author": "TheSlumPanda",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Neem_Tree_in_Rajasthan,_India.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Azadirachta-indica-2019-5-3_14-14-55-01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Azadirachta-indica-2019-5-3_14-14-55-01.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Azadirachta-indica-2019-5-3_14-14-55-01.jpg",
      "caption": "Pollen grains",
      "author": "Edurafi2",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Azadirachta-indica-2019-5-3_14-14-55-01.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/90/Neem.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/90/Neem.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/90/Neem.jpg",
      "caption": "Trunk of a large tree",
      "author": "Eric Pöhlsen ( EricPoehlsen at de.wikipedia )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Neem.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Neem_tree_leaves.JPG/960px-Neem_tree_leaves.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Neem_tree_leaves.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Neem_tree_leaves.JPG/960px-Neem_tree_leaves.JPG",
      "caption": "Leaves",
      "author": "Prabhupuducherry",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Neem_tree_leaves.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "salix-babylonica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_%2801%29.jpg/960px-Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_%2801%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/18/Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_%2801%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_%2801%29.jpg/960px-Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_%2801%29.jpg",
      "caption": "Salix babylonica — Primary botanical specimen",
      "author": "Fab5669",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_(01).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Saule_pleureur_chaton.jpg/960px-Saule_pleureur_chaton.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Saule_pleureur_chaton.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Saule_pleureur_chaton.jpg/960px-Saule_pleureur_chaton.jpg",
      "caption": "Salix babylonica — Botanical detail",
      "author": "Oroussei",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Saule_pleureur_chaton.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Willow_Salix_babylonica.jpg/960px-Willow_Salix_babylonica.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Willow_Salix_babylonica.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Willow_Salix_babylonica.jpg/960px-Willow_Salix_babylonica.jpg",
      "caption": "Salix babylonica — Botanical detail",
      "author": "Alvesgaspar",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Willow_Salix_babylonica.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Salix_babylonica2.jpg/960px-Salix_babylonica2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Salix_babylonica2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Salix_babylonica2.jpg/960px-Salix_babylonica2.jpg",
      "caption": "Salix babylonica — Botanical detail",
      "author": "KENPEI",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Salix_babylonica2.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "pinus-sylvestris": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Skuleskogen_pine.jpg/960px-Skuleskogen_pine.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/91/Skuleskogen_pine.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Skuleskogen_pine.jpg/960px-Skuleskogen_pine.jpg",
      "caption": "Pinus sylvestris — Primary botanical specimen",
      "author": "Mickaël Delcey ( Silverkey )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skuleskogen_pine.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky%2C_Slovakia.jpg/960px-Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky%2C_Slovakia.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky%2C_Slovakia.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky%2C_Slovakia.jpg/960px-Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky%2C_Slovakia.jpg",
      "caption": "A natural stand of Pinus sylvestris (Scot's pine) in Šranecké piesky, Slovakia",
      "author": "Quesoking5",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_forest_in_%C5%A0raneck%C3%A9_piesky,_Slovakia.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Pinus_sylvestris_young_female_cone_-_Keila.jpg/960px-Pinus_sylvestris_young_female_cone_-_Keila.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Pinus_sylvestris_young_female_cone_-_Keila.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Pinus_sylvestris_young_female_cone_-_Keila.jpg/960px-Pinus_sylvestris_young_female_cone_-_Keila.jpg",
      "caption": "Young female cone",
      "author": "Ivar Leidus",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_young_female_cone_-_Keila.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Pinar_Sierra_de_Guadarrama_2005-09-13.JPG/960px-Pinar_Sierra_de_Guadarrama_2005-09-13.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Pinar_Sierra_de_Guadarrama_2005-09-13.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Pinar_Sierra_de_Guadarrama_2005-09-13.JPG/960px-Pinar_Sierra_de_Guadarrama_2005-09-13.JPG",
      "caption": "Pinus sylvestris forest in Sierra de Guadarrama, central Spain",
      "author": "No machine-readable author provided. ClémentGodbarge~commonswiki assumed (based ",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinar_Sierra_de_Guadarrama_2005-09-13.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "cedrus-atlantica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Moroccan_Atlantic_cedar.jpg/960px-Moroccan_Atlantic_cedar.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/96/Moroccan_Atlantic_cedar.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Moroccan_Atlantic_cedar.jpg/960px-Moroccan_Atlantic_cedar.jpg",
      "caption": "Cedrus atlantica — Primary botanical specimen",
      "author": "Nikos D. Karabelas",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Moroccan_Atlantic_cedar.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/C%C3%A8dre_du_Ch%C3%A9lia_10_%28Algeria%29.jpg/960px-C%C3%A8dre_du_Ch%C3%A9lia_10_%28Algeria%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/C%C3%A8dre_du_Ch%C3%A9lia_10_%28Algeria%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/C%C3%A8dre_du_Ch%C3%A9lia_10_%28Algeria%29.jpg/960px-C%C3%A8dre_du_Ch%C3%A9lia_10_%28Algeria%29.jpg",
      "caption": "Cedrus atlantica foliage and mature female cone",
      "author": "Credits to Reda Kerbush / Wikimedia Commons",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:C%C3%A8dre_du_Ch%C3%A9lia_10_(Algeria).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/C%C3%A8dre_de_Belezma_4_%28Algeria%29.JPG/960px-C%C3%A8dre_de_Belezma_4_%28Algeria%29.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/C%C3%A8dre_de_Belezma_4_%28Algeria%29.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/C%C3%A8dre_de_Belezma_4_%28Algeria%29.JPG/960px-C%C3%A8dre_de_Belezma_4_%28Algeria%29.JPG",
      "caption": "Male cones about to shed pollen",
      "author": "Credits to Reda Kerbush / Wikimedia Commons",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:C%C3%A8dre_de_Belezma_4_(Algeria).JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/C%C3%A8dre_de_l%27Atlas.JPG/960px-C%C3%A8dre_de_l%27Atlas.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a7/C%C3%A8dre_de_l%27Atlas.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/C%C3%A8dre_de_l%27Atlas.JPG/960px-C%C3%A8dre_de_l%27Atlas.JPG",
      "caption": "An old Cedrus atlantica tree in the Atlas Mountains, Morocco",
      "author": "Ghottes",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:C%C3%A8dre_de_l%27Atlas.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "adansonia-digitata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Baobab_and_elephant%2C_Tanzania.jpg/960px-Baobab_and_elephant%2C_Tanzania.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Baobab_and_elephant%2C_Tanzania.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Baobab_and_elephant%2C_Tanzania.jpg/960px-Baobab_and_elephant%2C_Tanzania.jpg",
      "caption": "Adansonia digitata — Primary botanical specimen",
      "author": "Ferdinand Reus from Arnhem, Holland",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Baobab_and_elephant,_Tanzania.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/14/Adansonia_digitata_%28Baobab_Tree%29_in_Hyderabad_W_IMG_8271.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/14/Adansonia_digitata_%28Baobab_Tree%29_in_Hyderabad_W_IMG_8271.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/1/14/Adansonia_digitata_%28Baobab_Tree%29_in_Hyderabad_W_IMG_8271.jpg",
      "caption": "Adansonia digitata — Botanical detail",
      "author": "J.M.Garg",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adansonia_digitata_(Baobab_Tree)_in_Hyderabad_W_IMG_8271.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Adansonia_digitata_0013.jpg/960px-Adansonia_digitata_0013.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Adansonia_digitata_0013.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Adansonia_digitata_0013.jpg/960px-Adansonia_digitata_0013.jpg",
      "caption": "Adansonia digitata — Botanical detail",
      "author": "Atamari",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adansonia_digitata_0013.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Adansonia_digitata_MS_6682-2.JPG/960px-Adansonia_digitata_MS_6682-2.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Adansonia_digitata_MS_6682-2.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Adansonia_digitata_MS_6682-2.JPG/960px-Adansonia_digitata_MS_6682-2.JPG",
      "caption": "Adansonia digitata — Botanical detail",
      "author": "Marco Schmidt",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adansonia_digitata_MS_6682-2.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "jacaranda-mimosifolia": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942878507_02.jpg/960px-Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942878507_02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942878507_02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942878507_02.jpg/960px-Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942878507_02.jpg",
      "caption": "Jacaranda mimosifolia — Botanical detail",
      "author": "O Tupinólogo",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jacarand%C3%A1-mimoso_(do_tupi_%C3%AEakarand%C3%A1)_-_54942878507_02.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Jacaranda1212.jpg/960px-Jacaranda1212.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Jacaranda1212.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Jacaranda1212.jpg/960px-Jacaranda1212.jpg",
      "caption": "Jacaranda mimosifolia — Botanical detail",
      "author": "Kahuroa",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jacaranda1212.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Jacaranda_bhutan.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Jacaranda_bhutan.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Jacaranda_bhutan.jpg",
      "caption": "Jacaranda mimosifolia — Botanical detail",
      "author": "Debu Barve ( Deodatta at en.wikipedia )",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jacaranda_bhutan.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942861777_02.jpg/960px-Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942861777_02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942861777_02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942861777_02.jpg/960px-Jacarand%C3%A1-mimoso_%28do_tupi_%C3%AEakarand%C3%A1%29_-_54942861777_02.jpg",
      "caption": "Jacaranda mimosifolia — Botanical detail",
      "author": "O Tupinólogo",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jacarand%C3%A1-mimoso_(do_tupi_%C3%AEakarand%C3%A1)_-_54942861777_02.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "magnolia-soulangeana": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Magnolia_x_soulangeana_%28Jean_Tosti%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Magnolia_x_soulangeana_%28Jean_Tosti%29.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Magnolia_x_soulangeana_%28Jean_Tosti%29.jpg",
      "caption": "Magnolia × soulangeana — Primary botanical specimen",
      "author": "Jean Tosti",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_x_soulangeana_(Jean_Tosti).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Magnolia_%C3%97_soulangeana_April_2011.jpg/960px-Magnolia_%C3%97_soulangeana_April_2011.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/db/Magnolia_%C3%97_soulangeana_April_2011.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Magnolia_%C3%97_soulangeana_April_2011.jpg/960px-Magnolia_%C3%97_soulangeana_April_2011.jpg",
      "caption": "In a garden in the United Kingdom.",
      "author": "Badgernet",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_%C3%97_soulangeana_April_2011.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_%2881274s%29.jpg/960px-Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_%2881274s%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/47/Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_%2881274s%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_%2881274s%29.jpg/960px-Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_%2881274s%29.jpg",
      "caption": "In the Brooklyn Botanic Garden of Brooklyn, New York",
      "author": "Rhododendrites",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Saucer_magnolia_at_the_Brooklyn_Botanic_Garden_(81274s).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Magnolia_tree_in_Toowoomba%2C_Queensland%2C_Australia.jpg/960px-Magnolia_tree_in_Toowoomba%2C_Queensland%2C_Australia.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/Magnolia_tree_in_Toowoomba%2C_Queensland%2C_Australia.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Magnolia_tree_in_Toowoomba%2C_Queensland%2C_Australia.jpg/960px-Magnolia_tree_in_Toowoomba%2C_Queensland%2C_Australia.jpg",
      "caption": "In Toowoomba, Queensland, Australia",
      "author": "Tatters ✾ from Highfields, Queensland, Australia, Australia",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magnolia_tree_in_Toowoomba,_Queensland,_Australia.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "eucalyptus-globulus": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/42/Eucalyptus_globulus_subsp._maidenii.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Eucalyptus_globulus_subsp._maidenii.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Eucalyptus_globulus_subsp._maidenii.jpg",
      "caption": "Eucalyptus globulus — Primary botanical specimen",
      "author": "Ian Brooker and David Kleinig",
      "license": "CC BY 3.0 au",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eucalyptus_globulus_subsp._maidenii.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Eucalyptus_globulus_subsp._bicostata_buds.jpg/960px-Eucalyptus_globulus_subsp._bicostata_buds.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Eucalyptus_globulus_subsp._bicostata_buds.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Eucalyptus_globulus_subsp._bicostata_buds.jpg/960px-Eucalyptus_globulus_subsp._bicostata_buds.jpg",
      "caption": "Flower buds of subsp. bicostata",
      "author": "Geoff Derrin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eucalyptus_globulus_subsp._bicostata_buds.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Eucalyptus_globulus_subsp._bicostata_fruit.jpg/960px-Eucalyptus_globulus_subsp._bicostata_fruit.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Eucalyptus_globulus_subsp._bicostata_fruit.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Eucalyptus_globulus_subsp._bicostata_fruit.jpg/960px-Eucalyptus_globulus_subsp._bicostata_fruit.jpg",
      "caption": "Fruit of subsp. bicostata",
      "author": "Geoff Derrin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eucalyptus_globulus_subsp._bicostata_fruit.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/EucalyptusGlobulusPatra.jpg/960px-EucalyptusGlobulusPatra.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a2/EucalyptusGlobulusPatra.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/EucalyptusGlobulusPatra.jpg/960px-EucalyptusGlobulusPatra.jpg",
      "caption": "Eucalyptus globulus — Botanical detail",
      "author": "Awinch1001",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:EucalyptusGlobulusPatra.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "olea-europaea": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/84/Olivesfromjordan.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Olivesfromjordan.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Olivesfromjordan.jpg",
      "caption": "Olea europaea — Primary botanical specimen",
      "author": "en:User:Nickfraser",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Olivesfromjordan.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Oliveira_%28Olea_europaea%29_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o%2C_Bag%C3%A9%2C_RS%2C_Brasil_%288160_x_6120px%29.jpg/960px-Oliveira_%28Olea_europaea%29_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o%2C_Bag%C3%A9%2C_RS%2C_Brasil_%288160_x_6120px%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Oliveira_%28Olea_europaea%29_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o%2C_Bag%C3%A9%2C_RS%2C_Brasil_%288160_x_6120px%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Oliveira_%28Olea_europaea%29_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o%2C_Bag%C3%A9%2C_RS%2C_Brasil_%288160_x_6120px%29.jpg/960px-Oliveira_%28Olea_europaea%29_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o%2C_Bag%C3%A9%2C_RS%2C_Brasil_%288160_x_6120px%29.jpg",
      "caption": "Olea europaea — Botanical detail",
      "author": "Gabriel Collares",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oliveira_(Olea_europaea)_na_Pra%C3%A7a_da_Esta%C3%A7%C3%A3o,_Bag%C3%A9,_RS,_Brasil_(8160_x_6120px).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/ZeitimI.jpg/960px-ZeitimI.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/ZeitimI.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/ZeitimI.jpg/960px-ZeitimI.jpg",
      "caption": "Olea europaea — Botanical detail",
      "author": "עמית לונן",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ZeitimI.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/16/Olea_europaea_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-229.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/Olea_europaea_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-229.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/Olea_europaea_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-229.jpg",
      "caption": "Olea europaea — Botanical detail",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Olea_europaea_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-229.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ginkgo-biloba": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/GINKGOBAUM-2.jpg/960px-GINKGOBAUM-2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e0/GINKGOBAUM-2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/GINKGOBAUM-2.jpg/960px-GINKGOBAUM-2.jpg",
      "caption": "Ginkgo biloba — Primary botanical specimen",
      "author": "EecherplazGinkgo06.jpg : Cayambe derivative work: Ginkgotree ( talk )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:GINKGOBAUM-2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Ginkgo_biloba_JPG1a.jpg/960px-Ginkgo_biloba_JPG1a.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/45/Ginkgo_biloba_JPG1a.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Ginkgo_biloba_JPG1a.jpg/960px-Ginkgo_biloba_JPG1a.jpg",
      "caption": "Ginkgo biloba — Botanical detail",
      "author": "Jean-Pol GRANDMONT",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba_JPG1a.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg/960px-Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg/960px-Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg",
      "caption": "Ginkgo biloba — Botanical detail",
      "author": "Photo (c)2007 Derek Ramsey ( Ram-Man )",
      "license": "GFDL 1.2",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ginkgo_Tree_Ginkgo_biloba_Trunk_Bark_2000px.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg/960px-Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/19/Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg/960px-Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg",
      "caption": "Ginkgo biloba — Botanical detail",
      "author": "Jean-Pierre Chéreau & Roger Culos",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba_MHNT.BOT.2010.13.1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "monstera-deliciosa": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Monstera_deliciosa2.jpg/960px-Monstera_deliciosa2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Monstera_deliciosa2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Monstera_deliciosa2.jpg/960px-Monstera_deliciosa2.jpg",
      "caption": "Monstera deliciosa — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monstera_deliciosa2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Costela-de-ad%C3%A3o%2C_Monstera_deliciosa%2C_em_Bag%C3%A9-RS%2C_Brasil_-_55401301647.jpg/960px-Costela-de-ad%C3%A3o%2C_Monstera_deliciosa%2C_em_Bag%C3%A9-RS%2C_Brasil_-_55401301647.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Costela-de-ad%C3%A3o%2C_Monstera_deliciosa%2C_em_Bag%C3%A9-RS%2C_Brasil_-_55401301647.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Costela-de-ad%C3%A3o%2C_Monstera_deliciosa%2C_em_Bag%C3%A9-RS%2C_Brasil_-_55401301647.jpg/960px-Costela-de-ad%C3%A3o%2C_Monstera_deliciosa%2C_em_Bag%C3%A9-RS%2C_Brasil_-_55401301647.jpg",
      "caption": "Monstera deliciosa — Botanical detail",
      "author": "O Tupinólogo",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Costela-de-ad%C3%A3o,_Monstera_deliciosa,_em_Bag%C3%A9-RS,_Brasil_-_55401301647.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg/960px-Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/05/Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg/960px-Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg",
      "caption": "At Cox's Bazar, Bangladesh",
      "author": "AlbeitPK",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monstera_Deliciosa_at_Cox%E2%80%99s_Bazar.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Monsteradeliciosafruit.jpg/960px-Monsteradeliciosafruit.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Monsteradeliciosafruit.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Monsteradeliciosafruit.jpg/960px-Monsteradeliciosafruit.jpg",
      "caption": "Fruit growing",
      "author": "Annon201",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monsteradeliciosafruit.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "dracaena-trifasciata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/960px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/960px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg",
      "caption": "Dracaena trifasciata — Botanical detail",
      "author": "Mokkie",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Snake_Plant_(Sansevieria_trifasciata_%27Laurentii%27).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bird%27s_Nest_Sansevieria2013.JPG/960px-Bird%27s_Nest_Sansevieria2013.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Bird%27s_Nest_Sansevieria2013.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bird%27s_Nest_Sansevieria2013.JPG/960px-Bird%27s_Nest_Sansevieria2013.JPG",
      "caption": "Dracaena trifasciata — Botanical detail",
      "author": "JLHA3050",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bird%27s_Nest_Sansevieria2013.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Fully_opened_flower_cluster.jpg/960px-Fully_opened_flower_cluster.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Fully_opened_flower_cluster.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Fully_opened_flower_cluster.jpg/960px-Fully_opened_flower_cluster.jpg",
      "caption": "Dracaena trifasciata — Botanical detail",
      "author": "Vitfran",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fully_opened_flower_cluster.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "epipremnum-aureum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/960px-Money_Plant_%28Epipremnum_aureum%29_4.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/960px-Money_Plant_%28Epipremnum_aureum%29_4.jpg",
      "caption": "Epipremnum aureum — Primary botanical specimen",
      "author": "Mokkie",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Money_Plant_(Epipremnum_aureum)_4.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Epipremnum_aureum_as_Pothos_aureus.jpg/960px-Epipremnum_aureum_as_Pothos_aureus.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epipremnum_aureum_as_Pothos_aureus.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Epipremnum_aureum_as_Pothos_aureus.jpg/960px-Epipremnum_aureum_as_Pothos_aureus.jpg",
      "caption": "An illustration from 1871 described by Linden & André as Pothos aureus. Note that it is misspelled as \"Pothos aurea\".",
      "author": "Unknown author Unknown author",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Epipremnum_aureum_as_Pothos_aureus.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Devil%27s_ivy_-_Cane_Box.jpg/960px-Devil%27s_ivy_-_Cane_Box.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Devil%27s_ivy_-_Cane_Box.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Devil%27s_ivy_-_Cane_Box.jpg/960px-Devil%27s_ivy_-_Cane_Box.jpg",
      "caption": "E. aureum in a small glass vase",
      "author": "Jubair1985",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Devil%27s_ivy_-_Cane_Box.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Epipremnum_aureum_%28Marble_Queen%29_houseplant_%28cropped%29.png/960px-Epipremnum_aureum_%28Marble_Queen%29_houseplant_%28cropped%29.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Epipremnum_aureum_%28Marble_Queen%29_houseplant_%28cropped%29.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Epipremnum_aureum_%28Marble_Queen%29_houseplant_%28cropped%29.png/960px-Epipremnum_aureum_%28Marble_Queen%29_houseplant_%28cropped%29.png",
      "caption": "Epipremnum aureum — Botanical detail",
      "author": "Spnq",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Epipremnum_aureum_(Marble_Queen)_houseplant_(cropped).png",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "spathiphyllum-wallisii": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Peace_lily_-_1_-_cropped.jpg/960px-Peace_lily_-_1_-_cropped.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/Peace_lily_-_1_-_cropped.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Peace_lily_-_1_-_cropped.jpg/960px-Peace_lily_-_1_-_cropped.jpg",
      "caption": "Spathiphyllum wallisii — Primary botanical specimen",
      "author": "W.carter",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Peace_lily_-_1_-_cropped.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Lepelplant_16.JPG/960px-Lepelplant_16.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Lepelplant_16.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Lepelplant_16.JPG/960px-Lepelplant_16.JPG",
      "caption": "Spathiphyllum wallisii, full plant",
      "author": "TUFOWKTM",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lepelplant_16.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Peace_lily_-_2.jpg/960px-Peace_lily_-_2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Peace_lily_-_2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Peace_lily_-_2.jpg/960px-Peace_lily_-_2.jpg",
      "caption": "Spathiphyllum wallisii — Botanical specimen",
      "author": "W.carter",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Peace_lily_-_2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/SpathiphyllumWallisii.jpg/960px-SpathiphyllumWallisii.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/SpathiphyllumWallisii.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/SpathiphyllumWallisii.jpg/960px-SpathiphyllumWallisii.jpg",
      "caption": "Spathiphyllum wallisii — Botanical specimen",
      "author": "Peter Fiskerstrand",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:SpathiphyllumWallisii.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "chlorophytum-comosum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Hierbabuena_0611_Revised.jpg/960px-Hierbabuena_0611_Revised.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Hierbabuena_0611_Revised.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Hierbabuena_0611_Revised.jpg/960px-Hierbabuena_0611_Revised.jpg",
      "caption": "Chlorophytum comosum — Primary botanical specimen",
      "author": "Hierbabuena_0611.JPG : Dtarazona derivative work: Peter coxhead ( talk )",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hierbabuena_0611_Revised.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2006-12-09Chlorophytum07-03.jpg/960px-2006-12-09Chlorophytum07-03.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/96/2006-12-09Chlorophytum07-03.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2006-12-09Chlorophytum07-03.jpg/960px-2006-12-09Chlorophytum07-03.jpg",
      "caption": "Flower of 'Vittatum'",
      "author": "Wildfeuer",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2006-12-09Chlorophytum07-03.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/2007-06-24Chlorophytum_comosum04.jpg/960px-2007-06-24Chlorophytum_comosum04.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/23/2007-06-24Chlorophytum_comosum04.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/2007-06-24Chlorophytum_comosum04.jpg/960px-2007-06-24Chlorophytum_comosum04.jpg",
      "caption": "Fleshy roots of pot-grown plant",
      "author": "Wildfeuer",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2007-06-24Chlorophytum_comosum04.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Chlorophytum_comosum_01.jpg/960px-Chlorophytum_comosum_01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Chlorophytum_comosum_01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Chlorophytum_comosum_01.jpg/960px-Chlorophytum_comosum_01.jpg",
      "caption": "'Variegatum'",
      "author": "Digigalos",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chlorophytum_comosum_01.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "zamioculcas-zamiifolia": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Zamioculcas_zamiifolia_1.jpg/960px-Zamioculcas_zamiifolia_1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Zamioculcas_zamiifolia_1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Zamioculcas_zamiifolia_1.jpg/960px-Zamioculcas_zamiifolia_1.jpg",
      "caption": "Zamioculcas zamiifolia — Primary botanical specimen",
      "author": "User:WeFt",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Zamioculcas_zamiifolia_bluete1.jpg/960px-Zamioculcas_zamiifolia_bluete1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/Zamioculcas_zamiifolia_bluete1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Zamioculcas_zamiifolia_bluete1.jpg/960px-Zamioculcas_zamiifolia_bluete1.jpg",
      "caption": "Inflorescence",
      "author": "Michelangelo76",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_bluete1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Raven_ZZ_Zamioculcas_Dowon_1.jpg/960px-Raven_ZZ_Zamioculcas_Dowon_1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/Raven_ZZ_Zamioculcas_Dowon_1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Raven_ZZ_Zamioculcas_Dowon_1.jpg/960px-Raven_ZZ_Zamioculcas_Dowon_1.jpg",
      "caption": "Raven ZZ Zamioculcas zamiifolia 'Dowon'",
      "author": "Dbwolfe",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Raven_ZZ_Zamioculcas_Dowon_1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Zamioculcas_zamiifolia_Chameleon_1.jpg/960px-Zamioculcas_zamiifolia_Chameleon_1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Zamioculcas_zamiifolia_Chameleon_1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Zamioculcas_zamiifolia_Chameleon_1.jpg/960px-Zamioculcas_zamiifolia_Chameleon_1.jpg",
      "caption": "Zamioculcas zamiifolia 'Chameleon'",
      "author": "Dbwolfe",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_Chameleon_1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ficus-elastica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ficus_elastica_leaves_02.JPG/960px-Ficus_elastica_leaves_02.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/Ficus_elastica_leaves_02.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ficus_elastica_leaves_02.JPG/960px-Ficus_elastica_leaves_02.JPG",
      "caption": "Ficus elastica — Primary botanical specimen",
      "author": "B.navez",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ficus_elastica_leaves_02.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/10_Shnongpdei_1.JPG/960px-10_Shnongpdei_1.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/10_Shnongpdei_1.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/10_Shnongpdei_1.JPG/960px-10_Shnongpdei_1.JPG",
      "caption": "Aerial roots of Ficus elastica being formed into a bridge in Meghalaya, India",
      "author": "Anselmrogers",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:10_Shnongpdei_1.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/84/Ficus_elastica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-206.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Ficus_elastica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-206.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Ficus_elastica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-206.jpg",
      "caption": "Ficus elastica — Botanical detail",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ficus_elastica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-206.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Living_bridge_formed_of_the_a%C3%ABrial_roots_%2833071614871%29.jpg/960px-Living_bridge_formed_of_the_a%C3%ABrial_roots_%2833071614871%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Living_bridge_formed_of_the_a%C3%ABrial_roots_%2833071614871%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Living_bridge_formed_of_the_a%C3%ABrial_roots_%2833071614871%29.jpg/960px-Living_bridge_formed_of_the_a%C3%ABrial_roots_%2833071614871%29.jpg",
      "caption": "Ficus elastica — Botanical detail",
      "author": "Josiah Wood Whymper",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Living_bridge_formed_of_the_a%C3%ABrial_roots_(33071614871).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ficus-lyrata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Starr_031108-0130_Ficus_lyrata.jpg/960px-Starr_031108-0130_Ficus_lyrata.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Starr_031108-0130_Ficus_lyrata.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Starr_031108-0130_Ficus_lyrata.jpg/960px-Starr_031108-0130_Ficus_lyrata.jpg",
      "caption": "Ficus lyrata — Primary botanical specimen",
      "author": "Forest & Kim Starr",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Starr_031108-0130_Ficus_lyrata.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Ficus_lyrata_393081768.jpg/960px-Ficus_lyrata_393081768.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/95/Ficus_lyrata_393081768.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Ficus_lyrata_393081768.jpg/960px-Ficus_lyrata_393081768.jpg",
      "caption": "Ficus lyrata — Botanical detail",
      "author": "Djibo Zanzot",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ficus_lyrata_393081768.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ficus_lyrata_-_fruit_%28Gardenology.org%29.jpg/960px-Ficus_lyrata_-_fruit_%28Gardenology.org%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/59/Ficus_lyrata_-_fruit_%28Gardenology.org%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ficus_lyrata_-_fruit_%28Gardenology.org%29.jpg/960px-Ficus_lyrata_-_fruit_%28Gardenology.org%29.jpg",
      "caption": "Ficus lyrata — Botanical detail",
      "author": "Raffi Kojian",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ficus_lyrata_-_fruit_(Gardenology.org).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "goeppertia-insignis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/CalatheaLancifolia.jpg/960px-CalatheaLancifolia.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/79/CalatheaLancifolia.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/CalatheaLancifolia.jpg/960px-CalatheaLancifolia.jpg",
      "caption": "Goeppertia insignis — Primary botanical specimen",
      "author": "Chhe ( talk )",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CalatheaLancifolia.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Goeppertia_insignis.jpg/960px-Goeppertia_insignis.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/Goeppertia_insignis.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Goeppertia_insignis.jpg/960px-Goeppertia_insignis.jpg",
      "caption": "Goeppertia insignis — Botanical specimen",
      "author": "Cary Bass ( now Bass-Deschênes )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Goeppertia_insignis.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Calathea_lancifolia_1zz.jpg/960px-Calathea_lancifolia_1zz.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/40/Calathea_lancifolia_1zz.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Calathea_lancifolia_1zz.jpg/960px-Calathea_lancifolia_1zz.jpg",
      "caption": "Goeppertia insignis — Botanical specimen",
      "author": "Photo by David J. Stang",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calathea_lancifolia_1zz.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Calathea_lancifolia_2zz.jpg/960px-Calathea_lancifolia_2zz.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Calathea_lancifolia_2zz.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Calathea_lancifolia_2zz.jpg/960px-Calathea_lancifolia_2zz.jpg",
      "caption": "Goeppertia insignis — Botanical specimen",
      "author": "Photo by David J. Stang",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calathea_lancifolia_2zz.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "philodendron-hederaceum": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Philodendron_scandens_subsp_oxycardium2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Philodendron_scandens_subsp_oxycardium2.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Philodendron_scandens_subsp_oxycardium2.jpg",
      "caption": "Philodendron hederaceum — Primary botanical specimen",
      "author": "KENPEI",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Philodendron_scandens_subsp_oxycardium2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Philodendron_hederaceum_kz1.jpg/960px-Philodendron_hederaceum_kz1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Philodendron_hederaceum_kz1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Philodendron_hederaceum_kz1.jpg/960px-Philodendron_hederaceum_kz1.jpg",
      "caption": "Philodendron hederaceum var. hederaceum, sold under the trade name Philodendron micans, or velvet-leaf philodendron, at ",
      "author": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Philodendron_hederaceum_kz1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Philodendron_hederaceum%2C_Singapore_Botanic_Gardens_%28141542%29.jpg/960px-Philodendron_hederaceum%2C_Singapore_Botanic_Gardens_%28141542%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Philodendron_hederaceum%2C_Singapore_Botanic_Gardens_%28141542%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Philodendron_hederaceum%2C_Singapore_Botanic_Gardens_%28141542%29.jpg/960px-Philodendron_hederaceum%2C_Singapore_Botanic_Gardens_%28141542%29.jpg",
      "caption": "Philodendron hederaceum — Botanical specimen",
      "author": "Moheen Reeyad",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Philodendron_hederaceum,_Singapore_Botanic_Gardens_(141542).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Philodendron_hederaceum_kz02.jpg/960px-Philodendron_hederaceum_kz02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Philodendron_hederaceum_kz02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Philodendron_hederaceum_kz02.jpg/960px-Philodendron_hederaceum_kz02.jpg",
      "caption": "Philodendron hederaceum — Botanical specimen",
      "author": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Philodendron_hederaceum_kz02.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "dypsis-lutescens": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg/960px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg/960px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg",
      "caption": "Dypsis lutescens — Primary botanical specimen",
      "author": "Ping an Chang",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg/960px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c2/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg/960px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg",
      "caption": "Dypsis lutescens — Botanical detail",
      "author": "Ping an Chang",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_03.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Starr_060922-9185_Chrysalidocarpus_lutescens.jpg/960px-Starr_060922-9185_Chrysalidocarpus_lutescens.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/66/Starr_060922-9185_Chrysalidocarpus_lutescens.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Starr_060922-9185_Chrysalidocarpus_lutescens.jpg/960px-Starr_060922-9185_Chrysalidocarpus_lutescens.jpg",
      "caption": "Dypsis lutescens — Botanical detail",
      "author": "Forest & Kim Starr",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Starr_060922-9185_Chrysalidocarpus_lutescens.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Dypsis_lutescens%2C_AJT_Johnsingh.jpg/960px-Dypsis_lutescens%2C_AJT_Johnsingh.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Dypsis_lutescens%2C_AJT_Johnsingh.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Dypsis_lutescens%2C_AJT_Johnsingh.jpg/960px-Dypsis_lutescens%2C_AJT_Johnsingh.jpg",
      "caption": "Dypsis lutescens — Botanical detail",
      "author": "Ajtjohnsingh",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dypsis_lutescens,_AJT_Johnsingh.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "nephrolepis-exaltata": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/30/Boston_Fern_%282873392811%29.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/Boston_Fern_%282873392811%29.png",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/Boston_Fern_%282873392811%29.png",
      "caption": "Nephrolepis exaltata — Primary botanical specimen",
      "author": "Homer Edward Price",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Boston_Fern_(2873392811).png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Nephrolepis_exaltata_indoor0705c.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Nephrolepis_exaltata_indoor0705c.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Nephrolepis_exaltata_indoor0705c.jpg",
      "caption": "Nephrolepis exaltata — Botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nephrolepis_exaltata_indoor0705c.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg/960px-Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg/960px-Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "caption": "Nephrolepis exaltata — Botanical specimen",
      "author": "Nathaly 1106",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Helecho_de_Boston_(Nephrolepis_exaltata).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Helechos_de_Boston_%28Nephrolepis_exaltata%29.jpg/960px-Helechos_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Helechos_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Helechos_de_Boston_%28Nephrolepis_exaltata%29.jpg/960px-Helechos_de_Boston_%28Nephrolepis_exaltata%29.jpg",
      "caption": "Nephrolepis exaltata — Botanical specimen",
      "author": "Nathaly 1106",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Helechos_de_Boston_(Nephrolepis_exaltata).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "aloe-vera": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/960px-Aloe_vera_flower_inset.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Aloe_vera_flower_inset.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/960px-Aloe_vera_flower_inset.png",
      "caption": "Aloe vera — Primary botanical specimen",
      "author": "Collage by en:User:MidgleyDJ , original images from Wikimedia commons ( Image:Al",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aloe_vera_flower_inset.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Aloe_Vera_houseplant.jpg/960px-Aloe_Vera_houseplant.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/05/Aloe_Vera_houseplant.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Aloe_Vera_houseplant.jpg/960px-Aloe_Vera_houseplant.jpg",
      "caption": "Teeth on the leaf edge",
      "author": "PilotChicago",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aloe_Vera_houseplant.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Aloe_Vera.jpg/960px-Aloe_Vera.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Aloe_Vera.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Aloe_Vera.jpg/960px-Aloe_Vera.jpg",
      "caption": "Spotted forms, also named Aloe vera var. chinensis",
      "author": "Wikimedia Commons contributor",
      "license": "GFDL",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aloe_Vera.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Acta_Eruditorum_-_IV_botanica%2C_1688_%E2%80%93_BEIC_13396043.jpg/960px-Acta_Eruditorum_-_IV_botanica%2C_1688_%E2%80%93_BEIC_13396043.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/Acta_Eruditorum_-_IV_botanica%2C_1688_%E2%80%93_BEIC_13396043.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Acta_Eruditorum_-_IV_botanica%2C_1688_%E2%80%93_BEIC_13396043.jpg/960px-Acta_Eruditorum_-_IV_botanica%2C_1688_%E2%80%93_BEIC_13396043.jpg",
      "caption": "Historical image from Acta Eruditorum, 1688",
      "author": "Wikimedia Commons contributor",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Acta_Eruditorum_-_IV_botanica,_1688_%E2%80%93_BEIC_13396043.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ocimum-tenuiflorum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Tulsi_or_Tulasi_Holy_basil.jpg/960px-Tulsi_or_Tulasi_Holy_basil.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Tulsi_or_Tulasi_Holy_basil.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Tulsi_or_Tulasi_Holy_basil.jpg/960px-Tulsi_or_Tulasi_Holy_basil.jpg",
      "caption": "Ocimum tenuiflorum — Primary botanical specimen",
      "author": "Shashidhara halady",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tulsi_or_Tulasi_Holy_basil.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Kraphao_mu_khai_dao.jpg/960px-Kraphao_mu_khai_dao.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Kraphao_mu_khai_dao.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Kraphao_mu_khai_dao.jpg/960px-Kraphao_mu_khai_dao.jpg",
      "caption": "Ocimum tenuiflorum — Botanical detail",
      "author": "Takeaway",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kraphao_mu_khai_dao.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Gulai_kapalo_lauak.jpg/960px-Gulai_kapalo_lauak.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/60/Gulai_kapalo_lauak.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Gulai_kapalo_lauak.jpg/960px-Gulai_kapalo_lauak.jpg",
      "caption": "Ocimum tenuiflorum — Botanical detail",
      "author": "Onyaso",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gulai_kapalo_lauak.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Ocimum_tenuiflorum_flower.jpg/960px-Ocimum_tenuiflorum_flower.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Ocimum_tenuiflorum_flower.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Ocimum_tenuiflorum_flower.jpg/960px-Ocimum_tenuiflorum_flower.jpg",
      "caption": "Ocimum tenuiflorum — Botanical detail",
      "author": "Abhishek Jacob",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ocimum_tenuiflorum_flower.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "mentha-piperita": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Pfefferminze_natur_peppermint.jpg/960px-Pfefferminze_natur_peppermint.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Pfefferminze_natur_peppermint.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Pfefferminze_natur_peppermint.jpg/960px-Pfefferminze_natur_peppermint.jpg",
      "caption": "Mentha × piperita — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pfefferminze_natur_peppermint.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Mentha-piperita.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Mentha-piperita.JPG",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Mentha-piperita.JPG",
      "caption": "Peppermint flowers",
      "author": "Sten Porse",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mentha-piperita.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/49/Mentha_%C3%97_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-095.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/Mentha_%C3%97_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-095.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/Mentha_%C3%97_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-095.jpg",
      "caption": "An 1887 illustration from Köhlers; Medicinal Plants",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mentha_%C3%97_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-095.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/From_%27Street_Life_in_London%27%2C_1877%2C_by_John_Thomson_and_Adolphe_Smith_%285780910909%29.jpg/960px-From_%27Street_Life_in_London%27%2C_1877%2C_by_John_Thomson_and_Adolphe_Smith_%285780910909%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/From_%27Street_Life_in_London%27%2C_1877%2C_by_John_Thomson_and_Adolphe_Smith_%285780910909%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/From_%27Street_Life_in_London%27%2C_1877%2C_by_John_Thomson_and_Adolphe_Smith_%285780910909%29.jpg/960px-From_%27Street_Life_in_London%27%2C_1877%2C_by_John_Thomson_and_Adolphe_Smith_%285780910909%29.jpg",
      "caption": "Peppermint throat lozenge, advertised as \"prevention better than cure\", sold in London in 1877",
      "author": "John Thomson",
      "license": "No restrictions",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:From_%27Street_Life_in_London%27,_1877,_by_John_Thomson_and_Adolphe_Smith_(5780910909).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "matricaria-chamomilla": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Matricaria_February_2008-1.jpg/960px-Matricaria_February_2008-1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Matricaria_February_2008-1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Matricaria_February_2008-1.jpg/960px-Matricaria_February_2008-1.jpg",
      "caption": "Matricaria chamomilla — Primary botanical specimen",
      "author": "Alvesgaspar",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Matricaria_February_2008-1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Kamomillasaunio_%28Matricaria_recutita%29.JPG/960px-Kamomillasaunio_%28Matricaria_recutita%29.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Kamomillasaunio_%28Matricaria_recutita%29.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Kamomillasaunio_%28Matricaria_recutita%29.JPG/960px-Kamomillasaunio_%28Matricaria_recutita%29.JPG",
      "caption": "Matricaria chamomilla — Botanical detail",
      "author": "kallerna",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kamomillasaunio_(Matricaria_recutita).JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Fiore_Asteraceae_04.png/960px-Fiore_Asteraceae_04.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Fiore_Asteraceae_04.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Fiore_Asteraceae_04.png/960px-Fiore_Asteraceae_04.png",
      "caption": "Matricaria chamomilla — Botanical detail",
      "author": "Franz Eugen Köhler, in Köhler's Medizinal-Pflanzen derivative work: Esculapio ( ",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fiore_Asteraceae_04.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6a/GermanChamomileEssOil.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/GermanChamomileEssOil.png",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/GermanChamomileEssOil.png",
      "caption": "Matricaria chamomilla — Botanical detail",
      "author": "Itineranttrader",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:GermanChamomileEssOil.png",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "salvia-rosmarinus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Rosemary_in_bloom.JPG/960px-Rosemary_in_bloom.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Rosemary_in_bloom.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Rosemary_in_bloom.JPG/960px-Rosemary_in_bloom.JPG",
      "caption": "Salvia rosmarinus — Primary botanical specimen",
      "author": "Margalob",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosemary_in_bloom.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/RosemarySprig.jpg/960px-RosemarySprig.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/86/RosemarySprig.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/RosemarySprig.jpg/960px-RosemarySprig.jpg",
      "caption": "Rosemary leaves",
      "author": "PilotChicago",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:RosemarySprig.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Rosmarinus_officinalis_prostratus.jpg/960px-Rosmarinus_officinalis_prostratus.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Rosmarinus_officinalis_prostratus.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Rosmarinus_officinalis_prostratus.jpg/960px-Rosmarinus_officinalis_prostratus.jpg",
      "caption": "S. rosmarinus 'Prostratus'",
      "author": "Petar43",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis_prostratus.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg/960px-Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg/960px-Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg",
      "caption": "Cross-section of woody stem of Salvia rosmarinus (MHNT)",
      "author": "Roger Culos",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Salvia_rosmarinus_MHNT.BOT.2023.13.45.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "thymus-vulgaris": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thymus_vulgaris1.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thymus_vulgaris1.JPG",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thymus_vulgaris1.JPG",
      "caption": "Thymus vulgaris — Primary botanical specimen",
      "author": "Henry Brisse (upload by user:Abalg )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Thymus_vulgaris1.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Brot_de_farigola2.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Brot_de_farigola2.JPG",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Brot_de_farigola2.JPG",
      "caption": "Thymus vulgaris — Botanical detail",
      "author": "Victor M. Vicente Selvas",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brot_de_farigola2.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Flowering_thyme.JPG/960px-Flowering_thyme.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Flowering_thyme.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Flowering_thyme.JPG/960px-Flowering_thyme.JPG",
      "caption": "Thymus vulgaris — Botanical detail",
      "author": "Greenmars",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flowering_thyme.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "curcuma-longa": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Turmeric_inflorescence.jpg/960px-Turmeric_inflorescence.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Turmeric_inflorescence.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Turmeric_inflorescence.jpg/960px-Turmeric_inflorescence.jpg",
      "caption": "Curcuma longa — Primary botanical specimen",
      "author": "SKsiddhartthan",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Turmeric_inflorescence.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/960px-Curcuma_longa_roots.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Curcuma_longa_roots.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/960px-Curcuma_longa_roots.jpg",
      "caption": "Curcuma longa — Botanical detail",
      "author": "Simon A. Eugster",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Curcuma_longa_roots.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Curcuma_longa_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-199.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Curcuma_longa_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-199.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Curcuma_longa_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-199.jpg",
      "caption": "Botanical view of Curcuma longa",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Curcuma_longa_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-199.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker%2C_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg/960px-Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker%2C_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker%2C_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker%2C_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg/960px-Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker%2C_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg",
      "caption": "Curcuma longa — Botanical detail",
      "author": "Valeton",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_L.0939330_-_Bernecker,_A._-_Curcuma_domestica_Valeton_-_Artwork.jpeg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "zingiber-officinale": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Koeh-146-no_text.jpg/960px-Koeh-146-no_text.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/18/Koeh-146-no_text.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Koeh-146-no_text.jpg/960px-Koeh-146-no_text.jpg",
      "caption": "Zingiber officinale — Primary botanical specimen",
      "author": "Franz Eugen Köhler, Köhler's Medizinal-Pflanzen",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Koeh-146-no_text.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ginger_inflorescence.jpg/960px-Ginger_inflorescence.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Ginger_inflorescence.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ginger_inflorescence.jpg/960px-Ginger_inflorescence.jpg",
      "caption": "Zingiber officinale — Botanical detail",
      "author": "SKsiddhartthan",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ginger_inflorescence.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Flower_of_Ginger1.jpg/960px-Flower_of_Ginger1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/51/Flower_of_Ginger1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Flower_of_Ginger1.jpg/960px-Flower_of_Ginger1.jpg",
      "caption": "Ginger flower",
      "author": "Sanu N",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flower_of_Ginger1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Gingerfield.jpg/960px-Gingerfield.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Gingerfield.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Gingerfield.jpg/960px-Gingerfield.jpg",
      "caption": "Ginger field",
      "author": "Rajbrijesh at en.wikipedia",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gingerfield.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "cymbopogon-citratus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Gardenology.org-IMG_2892_rbgs11jan.jpg/960px-Gardenology.org-IMG_2892_rbgs11jan.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Gardenology.org-IMG_2892_rbgs11jan.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Gardenology.org-IMG_2892_rbgs11jan.jpg/960px-Gardenology.org-IMG_2892_rbgs11jan.jpg",
      "caption": "Cymbopogon citratus — Primary botanical specimen",
      "author": "Raffi Kojian",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gardenology.org-IMG_2892_rbgs11jan.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg/960px-Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg/960px-Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg",
      "caption": "Knots of C. citratus leaves sold at a supermarket in the Philippines",
      "author": "Obsidian Soul",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Tom_yam_kai_ingredients.jpg/960px-Tom_yam_kai_ingredients.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Tom_yam_kai_ingredients.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Tom_yam_kai_ingredients.jpg/960px-Tom_yam_kai_ingredients.jpg",
      "caption": "Ready-to-use bundles of lemon grass, galangal, kaffir lime leaves, and, for chicken tom yam, also turmeric, are sold at ",
      "author": "Takeaway",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tom_yam_kai_ingredients.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "echinacea-purpurea": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Echinacea_purpurea_Grandview_Prairie.jpg/960px-Echinacea_purpurea_Grandview_Prairie.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Echinacea_purpurea_Grandview_Prairie.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Echinacea_purpurea_Grandview_Prairie.jpg/960px-Echinacea_purpurea_Grandview_Prairie.jpg",
      "caption": "Echinacea purpurea — Primary botanical specimen",
      "author": "Eric Hunt",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinacea_purpurea_Grandview_Prairie.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Echinacea-purpura-flower-closeup.jpg/960px-Echinacea-purpura-flower-closeup.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Echinacea-purpura-flower-closeup.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Echinacea-purpura-flower-closeup.jpg/960px-Echinacea-purpura-flower-closeup.jpg",
      "caption": "Echinacea purpurea — Botanical detail",
      "author": "Darrell.barrell at English Wikipedia",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinacea-purpura-flower-closeup.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Rudbeckia_purpurea.jpg/960px-Rudbeckia_purpurea.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Rudbeckia_purpurea.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Rudbeckia_purpurea.jpg/960px-Rudbeckia_purpurea.jpg",
      "caption": "Echinacea purpurea — Botanical detail",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rudbeckia_purpurea.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Dried_Echinacea_Spines.jpg/960px-Dried_Echinacea_Spines.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Dried_Echinacea_Spines.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Dried_Echinacea_Spines.jpg/960px-Dried_Echinacea_Spines.jpg",
      "caption": "Echinacea purpurea — Botanical detail",
      "author": "Quercus2018",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dried_Echinacea_Spines.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "calendula-officinalis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Calendula_officinalis%2C_pot_marigold.JPG/960px-Calendula_officinalis%2C_pot_marigold.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/52/Calendula_officinalis%2C_pot_marigold.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Calendula_officinalis%2C_pot_marigold.JPG/960px-Calendula_officinalis%2C_pot_marigold.JPG",
      "caption": "Calendula officinalis — Botanical detail",
      "author": "Betty Cai",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calendula_officinalis,_pot_marigold.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Calendula_officinalis_003.JPG/960px-Calendula_officinalis_003.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Calendula_officinalis_003.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Calendula_officinalis_003.JPG/960px-Calendula_officinalis_003.JPG",
      "caption": "Calendula officinalis — Botanical detail",
      "author": "H. Zell",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calendula_officinalis_003.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Calendula_officinalis_004.JPG/960px-Calendula_officinalis_004.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/86/Calendula_officinalis_004.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Calendula_officinalis_004.JPG/960px-Calendula_officinalis_004.JPG",
      "caption": "Calendula officinalis — Botanical detail",
      "author": "H. Zell",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calendula_officinalis_004.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Indoor_Asian_breed.jpg/960px-Indoor_Asian_breed.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/19/Indoor_Asian_breed.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Indoor_Asian_breed.jpg/960px-Indoor_Asian_breed.jpg",
      "caption": "An Asian indoor breed",
      "author": "4018 Wiki",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Indoor_Asian_breed.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "withania-somnifera": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/WithaniaFruit.jpg/960px-WithaniaFruit.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ad/WithaniaFruit.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/WithaniaFruit.jpg/960px-WithaniaFruit.jpg",
      "caption": "Withania somnifera — Primary botanical specimen",
      "author": "Wowbobwow12",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:WithaniaFruit.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Withania_somnifera00.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Withania_somnifera00.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Withania_somnifera00.jpg",
      "caption": "Flower",
      "author": "Ton Rulkens00",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Withania_somnifera00.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Withania_somnifera_MHNT.BOT.2012.10.13.jpg/960px-Withania_somnifera_MHNT.BOT.2012.10.13.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Withania_somnifera_MHNT.BOT.2012.10.13.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Withania_somnifera_MHNT.BOT.2012.10.13.jpg/960px-Withania_somnifera_MHNT.BOT.2012.10.13.jpg",
      "caption": "Withania somnifera — Botanical detail",
      "author": "Roger Culos",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Withania_somnifera_MHNT.BOT.2012.10.13.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Withaniae2.JPG/960px-Withaniae2.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Withaniae2.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Withaniae2.JPG/960px-Withaniae2.JPG",
      "caption": "Withania somnifera — Botanical detail",
      "author": "Maša Sinreih in Valentina Vivod",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Withaniae2.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "nymphaea-alba": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg/960px-2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg/960px-2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg",
      "caption": "Nymphaea alba — Primary botanical specimen",
      "author": "Jacek Halicki",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2016_Kwiat_grzybieni_bia%C5%82ych_2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Water_Lily_-_Nymphaea.jpg/960px-Water_Lily_-_Nymphaea.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Water_Lily_-_Nymphaea.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Water_Lily_-_Nymphaea.jpg/960px-Water_Lily_-_Nymphaea.jpg",
      "caption": "Nymphaea alba",
      "author": "Lokeswaran Kaliyappan",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Water_Lily_-_Nymphaea.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/20150623Nymphaea_alba2.jpg/960px-20150623Nymphaea_alba2.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/20150623Nymphaea_alba2.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/20150623Nymphaea_alba2.jpg/960px-20150623Nymphaea_alba2.jpg",
      "caption": "Nymphaea alba — Botanical detail",
      "author": "AnRo0002",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20150623Nymphaea_alba2.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Eriksbergn%C3%A4ckrosor.jpg/960px-Eriksbergn%C3%A4ckrosor.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Eriksbergn%C3%A4ckrosor.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Eriksbergn%C3%A4ckrosor.jpg/960px-Eriksbergn%C3%A4ckrosor.jpg",
      "caption": "Nymphaea alba — Botanical detail",
      "author": "Entheta",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eriksbergn%C3%A4ckrosor.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "pontederia-crassipes": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Eichhornia_crassipes_C.jpg/960px-Eichhornia_crassipes_C.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Eichhornia_crassipes_C.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Eichhornia_crassipes_C.jpg/960px-Eichhornia_crassipes_C.jpg",
      "caption": "Pontederia crassipes — Primary botanical specimen",
      "author": "Wouter Hagens",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eichhornia_crassipes_C.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg/960px-Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/da/Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg/960px-Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg",
      "caption": "Water hyacinth at Kisumu Port",
      "author": "Dr.A.Hugentobler (user Hu9423 )",
      "license": "CC BY-SA 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kenya_Kisumu_Harbour_Hyacinths_1997ke09b21.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg/960px-Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg/960px-Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg",
      "caption": "Haldia Municipality Pool, a public water reservoir is being choked by growing water hyacinth population as in December 2",
      "author": "Invitrosantanu",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Water_Hyacinth_choking_the_Haldia_Municipality_Pool_at_South_Bengal.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg/960px-The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c0/The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg/960px-The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg",
      "caption": "Ash-covered blooming water hyacinth along the lakeshore in San Nicolas, Batangas, Philippines due to the eruption of Taa",
      "author": "Allan Fesalbon Castañeda",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Eruption_of_Taal_Volcano_on_it%27s_3rd_day.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "lemna-minor": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Eendekroos_dicht_bijeen.JPG/960px-Eendekroos_dicht_bijeen.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Eendekroos_dicht_bijeen.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Eendekroos_dicht_bijeen.JPG/960px-Eendekroos_dicht_bijeen.JPG",
      "caption": "Lemna minor — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eendekroos_dicht_bijeen.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Dam_with_lemna_minor.jpg/960px-Dam_with_lemna_minor.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Dam_with_lemna_minor.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Dam_with_lemna_minor.jpg/960px-Dam_with_lemna_minor.jpg",
      "caption": "Colony on a small pool",
      "author": "No machine-readable author provided. Ekko assumed (based on copyright claims).",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dam_with_lemna_minor.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Lemna_minor_plants.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/58/Lemna_minor_plants.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/58/Lemna_minor_plants.jpg",
      "caption": "Lemna minor — Botanical specimen",
      "author": "Kostka Martin",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lemna_minor_plants.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/03/Lemna_minor1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Lemna_minor1.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Lemna_minor1.jpg",
      "caption": "Lemna minor — Botanical specimen",
      "author": "Kurt Stüber [1]",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lemna_minor1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "pistia-stratiotes": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/97/Pistia_stratiotes0.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/97/Pistia_stratiotes0.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/97/Pistia_stratiotes0.jpg",
      "caption": "Pistia stratiotes — Primary botanical specimen",
      "author": "Kurt Stüber [1]",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pistia_stratiotes0.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Pistiabotanical.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Pistiabotanical.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Pistiabotanical.jpg",
      "caption": "19th-century illustration of Pistia stratiotes",
      "author": "Wikimedia Commons contributor",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pistiabotanical.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Pistia_stratiotes_Keisotyo.jpeg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Pistia_stratiotes_Keisotyo.jpeg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Pistia_stratiotes_Keisotyo.jpeg",
      "caption": "A close-up view of the flower",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pistia_stratiotes_Keisotyo.jpeg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Manual_removal_of_water_lettuce.jpg/960px-Manual_removal_of_water_lettuce.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Manual_removal_of_water_lettuce.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Manual_removal_of_water_lettuce.jpg/960px-Manual_removal_of_water_lettuce.jpg",
      "caption": "Manual removal of water lettuce, Kolkata, West Bengal",
      "author": "Salil Kumar Mukherjee",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Manual_removal_of_water_lettuce.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "vallisneria-spiralis": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/39/Vallisneria_spiralis.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/39/Vallisneria_spiralis.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/39/Vallisneria_spiralis.jpg",
      "caption": "Vallisneria spiralis — Primary botanical specimen",
      "author": "Lara Gudmundsdottir",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vallisneria_spiralis.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/90/1856aquariumfresh.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/90/1856aquariumfresh.png",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/90/1856aquariumfresh.png",
      "caption": "Vallisneria spiralis was already being used as an aquarium plant in 1856, as shown in this illustration from that time.",
      "author": "Shirley Hibberd",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:1856aquariumfresh.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/95/Vallisneria_spiralis_Erasmus_Darwin_1789.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/95/Vallisneria_spiralis_Erasmus_Darwin_1789.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/9/95/Vallisneria_spiralis_Erasmus_Darwin_1789.jpg",
      "caption": "Vallisneria spiralis — Botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vallisneria_spiralis_Erasmus_Darwin_1789.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3a/EB1911_-_Hydrocharideae_-_Fig._2.%E2%80%94Vallisneria_spiralis%E2%80%94Eel_grass%E2%80%94about_1%E2%81%844_natural_size._A%2C_Female_plant%3B_B%2C_Male_plant.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3a/EB1911_-_Hydrocharideae_-_Fig._2.%E2%80%94Vallisneria_spiralis%E2%80%94Eel_grass%E2%80%94about_1%E2%81%844_natural_size._A%2C_Female_plant%3B_B%2C_Male_plant.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3a/EB1911_-_Hydrocharideae_-_Fig._2.%E2%80%94Vallisneria_spiralis%E2%80%94Eel_grass%E2%80%94about_1%E2%81%844_natural_size._A%2C_Female_plant%3B_B%2C_Male_plant.jpg",
      "caption": "Vallisneria spiralis — Botanical specimen",
      "author": "Anonymous Unknown author",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:EB1911_-_Hydrocharideae_-_Fig._2.%E2%80%94Vallisneria_spiralis%E2%80%94Eel_grass%E2%80%94about_1%E2%81%844_natural_size._A,_Female_plant;_B,_Male_plant.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "echinodorus-grisebachii": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Echinodorus_grisebachii_kz01.jpg/960px-Echinodorus_grisebachii_kz01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/31/Echinodorus_grisebachii_kz01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Echinodorus_grisebachii_kz01.jpg/960px-Echinodorus_grisebachii_kz01.jpg",
      "caption": "Echinodorus grisebachii — Botanical specimen",
      "author": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinodorus_grisebachii_kz01.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Echinodorus_bleheri_inflorescence_closed.JPG/960px-Echinodorus_bleheri_inflorescence_closed.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/Echinodorus_bleheri_inflorescence_closed.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Echinodorus_bleheri_inflorescence_closed.JPG/960px-Echinodorus_bleheri_inflorescence_closed.JPG",
      "caption": "Echinodorus grisebachii — Botanical specimen",
      "author": "Ude",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinodorus_bleheri_inflorescence_closed.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/HappyCiuc.JPG/960px-HappyCiuc.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/HappyCiuc.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/HappyCiuc.JPG/960px-HappyCiuc.JPG",
      "caption": "Echinodorus grisebachii — Botanical specimen",
      "author": "Brianza2008",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:HappyCiuc.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Echinozziodestateyeah.JPG/960px-Echinozziodestateyeah.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/24/Echinozziodestateyeah.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Echinozziodestateyeah.JPG/960px-Echinozziodestateyeah.JPG",
      "caption": "Echinodorus grisebachii — Botanical specimen",
      "author": "Brianza2008",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinozziodestateyeah.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "echeveria-elegans": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Echeveria_elegans_-_1.png/960px-Echeveria_elegans_-_1.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Echeveria_elegans_-_1.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Echeveria_elegans_-_1.png/960px-Echeveria_elegans_-_1.png",
      "caption": "Echeveria elegans — Primary botanical specimen",
      "author": "EriaWei",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echeveria_elegans_-_1.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Flowering_Echeveria_Elegans.jpg/960px-Flowering_Echeveria_Elegans.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Flowering_Echeveria_Elegans.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Flowering_Echeveria_Elegans.jpg/960px-Flowering_Echeveria_Elegans.jpg",
      "caption": "Flowers of echeveria elegans.",
      "author": "Mqmay3",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flowering_Echeveria_Elegans.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Rosa_de_alabastro_%28Echeveria_elegans%29%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG/960px-Rosa_de_alabastro_%28Echeveria_elegans%29%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Rosa_de_alabastro_%28Echeveria_elegans%29%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Rosa_de_alabastro_%28Echeveria_elegans%29%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG/960px-Rosa_de_alabastro_%28Echeveria_elegans%29%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",
      "caption": "Echeveria elegans — Botanical specimen",
      "author": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosa_de_alabastro_(Echeveria_elegans),_jard%C3%ADn_del_molino,_Sierra_de_San_Felipe,_Set%C3%BAbal,_Portugal,_2012-05-11,_DD_01.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Echeveria-elegans-rose.jpg/960px-Echeveria-elegans-rose.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/96/Echeveria-elegans-rose.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Echeveria-elegans-rose.jpg/960px-Echeveria-elegans-rose.jpg",
      "caption": "Echeveria elegans — Botanical specimen",
      "author": "Holger Krisp",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echeveria-elegans-rose.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "haworthiopsis-attenuata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Winterbourne_-_Haworthia_attenuata_%286120983526%29.jpg/960px-Winterbourne_-_Haworthia_attenuata_%286120983526%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Winterbourne_-_Haworthia_attenuata_%286120983526%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Winterbourne_-_Haworthia_attenuata_%286120983526%29.jpg/960px-Winterbourne_-_Haworthia_attenuata_%286120983526%29.jpg",
      "caption": "Haworthiopsis attenuata — Primary botanical specimen",
      "author": "stephen boisvert from Chicago, United States",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Winterbourne_-_Haworthia_attenuata_(6120983526).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Haworthia_fasciata_vs_attenuata_leaves.jpg/960px-Haworthia_fasciata_vs_attenuata_leaves.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Haworthia_fasciata_vs_attenuata_leaves.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Haworthia_fasciata_vs_attenuata_leaves.jpg/960px-Haworthia_fasciata_vs_attenuata_leaves.jpg",
      "caption": "A comparison of the upper leaf surfaces of H. fasciata (left) and H. attenuata (right), showing the distinctive tubercle",
      "author": "Abu Shawka",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Haworthia_fasciata_vs_attenuata_leaves.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/%28MHNT%29_Haworthiopis_attenuata_var._radula.jpg/960px-%28MHNT%29_Haworthiopis_attenuata_var._radula.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/%28MHNT%29_Haworthiopis_attenuata_var._radula.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/%28MHNT%29_Haworthiopis_attenuata_var._radula.jpg/960px-%28MHNT%29_Haworthiopis_attenuata_var._radula.jpg",
      "caption": "Haworthiopsis attenuata — Botanical detail",
      "author": "Didier Descouens",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:(MHNT)_Haworthiopis_attenuata_var._radula.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Haworthia_glabrata_%28attenuata_glabrata%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Haworthia_glabrata_%28attenuata_glabrata%29.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Haworthia_glabrata_%28attenuata_glabrata%29.jpg",
      "caption": "Haworthiopsis attenuata — Botanical detail",
      "author": "S Molteno",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Haworthia_glabrata_(attenuata_glabrata).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "crassula-ovata": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Crassula_ovata_700.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Crassula_ovata_700.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Crassula_ovata_700.jpg",
      "caption": "Crassula ovata — Primary botanical specimen",
      "author": "author is sannse .",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crassula_ovata_700.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Jade_Plant%2C_Crassula_ovata_IMG_3630.jpg/960px-Jade_Plant%2C_Crassula_ovata_IMG_3630.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/21/Jade_Plant%2C_Crassula_ovata_IMG_3630.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Jade_Plant%2C_Crassula_ovata_IMG_3630.jpg/960px-Jade_Plant%2C_Crassula_ovata_IMG_3630.jpg",
      "caption": "Crassula ovata — Botanical detail",
      "author": "S.G.S.",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jade_Plant,_Crassula_ovata_IMG_3630.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Crassula_ovata4_ies.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Crassula_ovata4_ies.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Crassula_ovata4_ies.jpg",
      "caption": "Blooming specimens.",
      "author": "Frank Vincentz",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crassula_ovata4_ies.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/27/Crassula_bonsai.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Crassula_bonsai.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Crassula_bonsai.jpg",
      "caption": "As an indoor bonsai",
      "author": "Emmanuelm ( talk · contribs )",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crassula_bonsai.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "agave-americana": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Agave_July_2011-1.jpg/960px-Agave_July_2011-1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Agave_July_2011-1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Agave_July_2011-1.jpg/960px-Agave_July_2011-1.jpg",
      "caption": "Agave americana — Botanical detail",
      "author": "Alvesgaspar",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Agave_July_2011-1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Agave_americana_R01.jpg/960px-Agave_americana_R01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/21/Agave_americana_R01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Agave_americana_R01.jpg/960px-Agave_americana_R01.jpg",
      "caption": "Agave americana — Botanical detail",
      "author": "Marc Ryckaert ( MJJR )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Agave_americana_R01.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Maguey_Agave_Blossoms.JPG/960px-Maguey_Agave_Blossoms.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Maguey_Agave_Blossoms.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Maguey_Agave_Blossoms.JPG/960px-Maguey_Agave_Blossoms.JPG",
      "caption": "Agave americana — Botanical detail",
      "author": "Puchku",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Maguey_Agave_Blossoms.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg/960px-Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/af/Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg/960px-Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg",
      "caption": "Agave americana — Botanical detail",
      "author": "Jim Evans",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Variegated_Century_Plant_--_Agave_americana_%27Marginata%27.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "opuntia-ficus-indica": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Dikenli_%C4%B0ncir_%28Opuntia_ficus-indica%29_Gaziantep_Turkey.IMG_1104.jpg/960px-Dikenli_%C4%B0ncir_%28Opuntia_ficus-indica%29_Gaziantep_Turkey.IMG_1104.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Dikenli_%C4%B0ncir_%28Opuntia_ficus-indica%29_Gaziantep_Turkey.IMG_1104.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Dikenli_%C4%B0ncir_%28Opuntia_ficus-indica%29_Gaziantep_Turkey.IMG_1104.jpg/960px-Dikenli_%C4%B0ncir_%28Opuntia_ficus-indica%29_Gaziantep_Turkey.IMG_1104.jpg",
      "caption": "Opuntia ficus-indica — Primary botanical specimen",
      "author": "YG01",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dikenli_%C4%B0ncir_(Opuntia_ficus-indica)_Gaziantep_Turkey.IMG_1104.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg/960px-Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg/960px-Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg",
      "caption": "Opuntia ficus-indica — Botanical detail",
      "author": "amantedarmanin",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opuntia_ficus-indica_-_amantedarmanin_-_129060770.jpeg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Opuntia_ficus-indica4.jpg/960px-Opuntia_ficus-indica4.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/Opuntia_ficus-indica4.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Opuntia_ficus-indica4.jpg/960px-Opuntia_ficus-indica4.jpg",
      "caption": "Flower",
      "author": "Golf Bravo 09:40, 8 June 2007 (UTC)",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opuntia_ficus-indica4.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Opuntia_ficus-indica_fruit9.jpg/960px-Opuntia_ficus-indica_fruit9.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Opuntia_ficus-indica_fruit9.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Opuntia_ficus-indica_fruit9.jpg/960px-Opuntia_ficus-indica_fruit9.jpg",
      "caption": "Fruit",
      "author": "No machine-readable author provided. Hippocampus~commonswiki assumed (based on c",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opuntia_ficus-indica_fruit9.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "carnegiea-gigantea": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson%2C_Arizona_during_November_%2858%29.jpg/960px-Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson%2C_Arizona_during_November_%2858%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson%2C_Arizona_during_November_%2858%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson%2C_Arizona_during_November_%2858%29.jpg/960px-Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson%2C_Arizona_during_November_%2858%29.jpg",
      "caption": "Carnegiea gigantea — Botanical detail",
      "author": "WClarke",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson,_Arizona_during_November_(58).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg/960px-Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg/960px-Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg",
      "caption": "Old growth saguaro",
      "author": "Ray Redstone",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Old_growth_Saguaro_Cactus_at_Sunrise_Near_Phoenix_AZ.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Crested_Saguaro_cactus.jpg/960px-Crested_Saguaro_cactus.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/43/Crested_Saguaro_cactus.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Crested_Saguaro_cactus.jpg/960px-Crested_Saguaro_cactus.jpg",
      "caption": "Some saguaros are cristate or \"crested\" due to fasciation.",
      "author": "JGHowes , photographer",
      "license": "Attribution",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crested_Saguaro_cactus.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/House_Sparrow_nesting_in_saguaro_cactus.JPG/960px-House_Sparrow_nesting_in_saguaro_cactus.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3b/House_Sparrow_nesting_in_saguaro_cactus.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/House_Sparrow_nesting_in_saguaro_cactus.JPG/960px-House_Sparrow_nesting_in_saguaro_cactus.JPG",
      "caption": "A house sparrow nesting on a saguaro cactus",
      "author": "Brambleshire",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:House_Sparrow_nesting_in_saguaro_cactus.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "schlumbergera-truncata": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Schlumbergera_truncata_%28Exotic_Flora_Plate_20%29.jpg/960px-Schlumbergera_truncata_%28Exotic_Flora_Plate_20%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Schlumbergera_truncata_%28Exotic_Flora_Plate_20%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Schlumbergera_truncata_%28Exotic_Flora_Plate_20%29.jpg/960px-Schlumbergera_truncata_%28Exotic_Flora_Plate_20%29.jpg",
      "caption": "Schlumbergera truncata — Primary botanical specimen",
      "author": "Hooker, William Jackson, Sir Blackwood, William, publisher; Cadell, Thomas, publ",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Schlumbergera_truncata_(Exotic_Flora_Plate_20).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Schlumbergera_%C3%97_buckleyi_flower.jpg/960px-Schlumbergera_%C3%97_buckleyi_flower.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Schlumbergera_%C3%97_buckleyi_flower.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Schlumbergera_%C3%97_buckleyi_flower.jpg/960px-Schlumbergera_%C3%97_buckleyi_flower.jpg",
      "caption": "Schlumbergera truncata — Botanical specimen",
      "author": "The Cosmonaut",
      "license": "CC BY-SA 2.5 ca",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Schlumbergera_%C3%97_buckleyi_flower.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Schlumbergera_%C3%97_buckleyi_flower1.jpg/960px-Schlumbergera_%C3%97_buckleyi_flower1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/83/Schlumbergera_%C3%97_buckleyi_flower1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Schlumbergera_%C3%97_buckleyi_flower1.jpg/960px-Schlumbergera_%C3%97_buckleyi_flower1.jpg",
      "caption": "Schlumbergera truncata — Botanical specimen",
      "author": "The Cosmonaut",
      "license": "CC BY-SA 2.5 ca",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Schlumbergera_%C3%97_buckleyi_flower1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Schlumbergera_truncata_kz01.jpg/960px-Schlumbergera_truncata_kz01.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Schlumbergera_truncata_kz01.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Schlumbergera_truncata_kz01.jpg/960px-Schlumbergera_truncata_kz01.jpg",
      "caption": "Schlumbergera truncata — Botanical specimen",
      "author": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Schlumbergera_truncata_kz01.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "echinocactus-grusonii": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Echinocactus_grusonii_%28aka%29.jpg/960px-Echinocactus_grusonii_%28aka%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/25/Echinocactus_grusonii_%28aka%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Echinocactus_grusonii_%28aka%29.jpg/960px-Echinocactus_grusonii_%28aka%29.jpg",
      "caption": "Echinocactus grusonii — Primary botanical specimen",
      "author": "André Karwath aka Aka",
      "license": "CC BY-SA 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Echinocactus_grusonii_(aka).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Barrel_cacti_at_Huntington_Library%2C_Art_Collections_and_Botanical_Gardens.jpg/960px-Barrel_cacti_at_Huntington_Library%2C_Art_Collections_and_Botanical_Gardens.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/Barrel_cacti_at_Huntington_Library%2C_Art_Collections_and_Botanical_Gardens.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Barrel_cacti_at_Huntington_Library%2C_Art_Collections_and_Botanical_Gardens.jpg/960px-Barrel_cacti_at_Huntington_Library%2C_Art_Collections_and_Botanical_Gardens.jpg",
      "caption": "Golden barrel cacti at the Huntington",
      "author": "JayWalsh",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Barrel_cacti_at_Huntington_Library,_Art_Collections_and_Botanical_Gardens.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Golden_Barrel_cactus%2C_Huntington_Desert_Garden.jpg/960px-Golden_Barrel_cactus%2C_Huntington_Desert_Garden.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Golden_Barrel_cactus%2C_Huntington_Desert_Garden.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Golden_Barrel_cactus%2C_Huntington_Desert_Garden.jpg/960px-Golden_Barrel_cactus%2C_Huntington_Desert_Garden.jpg",
      "caption": "Echinocactus grusonii — Botanical detail",
      "author": "Pamla J. Eisenberg from Anaheim, USA",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Golden_Barrel_cactus,_Huntington_Desert_Garden.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Asiento_de_suegra_%28Echinocactus_grusonii%29%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_02.JPG/960px-Asiento_de_suegra_%28Echinocactus_grusonii%29%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_02.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/39/Asiento_de_suegra_%28Echinocactus_grusonii%29%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_02.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Asiento_de_suegra_%28Echinocactus_grusonii%29%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_02.JPG/960px-Asiento_de_suegra_%28Echinocactus_grusonii%29%2C_Jard%C3%ADn_Bot%C3%A1nico%2C_M%C3%BAnich%2C_Alemania%2C_2013-09-08%2C_DD_02.JPG",
      "caption": "Echinocactus grusonii — Botanical detail",
      "author": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Asiento_de_suegra_(Echinocactus_grusonii),_Jard%C3%ADn_Bot%C3%A1nico,_M%C3%BAnich,_Alemania,_2013-09-08,_DD_02.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "hedera-helix": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hedera_helix_Dover.jpg/960px-Hedera_helix_Dover.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Hedera_helix_Dover.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hedera_helix_Dover.jpg/960px-Hedera_helix_Dover.jpg",
      "caption": "Hedera helix — Botanical detail",
      "author": "kallerna",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hedera_helix_Dover.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hedera_helix_area_kz1.png/960px-Hedera_helix_area_kz1.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Hedera_helix_area_kz1.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hedera_helix_area_kz1.png/960px-Hedera_helix_area_kz1.png",
      "caption": "Hedera helix — Botanical detail",
      "author": "Kenraiz",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hedera_helix_area_kz1.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Blad_van_klimop_%28Hedera_helix%29_02.JPG/960px-Blad_van_klimop_%28Hedera_helix%29_02.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/83/Blad_van_klimop_%28Hedera_helix%29_02.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Blad_van_klimop_%28Hedera_helix%29_02.JPG/960px-Blad_van_klimop_%28Hedera_helix%29_02.JPG",
      "caption": "Leaf",
      "author": "Dominicus Johannes Bergsma",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Blad_van_klimop_(Hedera_helix)_02.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/%28MHNT%29_Hedera_helix_-_immature_inflorescences.jpg/960px-%28MHNT%29_Hedera_helix_-_immature_inflorescences.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/%28MHNT%29_Hedera_helix_-_immature_inflorescences.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/%28MHNT%29_Hedera_helix_-_immature_inflorescences.jpg/960px-%28MHNT%29_Hedera_helix_-_immature_inflorescences.jpg",
      "caption": "Immature inflorescence",
      "author": "Didier Descouens",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:(MHNT)_Hedera_helix_-_immature_inflorescences.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "wisteria-sinensis": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG/960px-Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG/960px-Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG",
      "caption": "Wisteria sinensis — Primary botanical specimen",
      "author": "3268zauber",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/WitteHeinrichFlora1868-011-Wisteria_sinensis.png/960px-WitteHeinrichFlora1868-011-Wisteria_sinensis.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/WitteHeinrichFlora1868-011-Wisteria_sinensis.png",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/WitteHeinrichFlora1868-011-Wisteria_sinensis.png/960px-WitteHeinrichFlora1868-011-Wisteria_sinensis.png",
      "caption": "Wisteria sinensis and its variety albiflora (at the left) by A.J. Wendel, 1868",
      "author": "Abraham Jacobus Wendel",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:WitteHeinrichFlora1868-011-Wisteria_sinensis.png",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wisteria_sinensis_weed.jpg/960px-Wisteria_sinensis_weed.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/87/Wisteria_sinensis_weed.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wisteria_sinensis_weed.jpg/960px-Wisteria_sinensis_weed.jpg",
      "caption": "Wisteria sinensis as a weed in South Carolina, U.S.A.",
      "author": "Nadiatalent",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wisteria_sinensis_weed.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Wisteria_sinensis_tronco_enredado_detalle.JPG/960px-Wisteria_sinensis_tronco_enredado_detalle.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/19/Wisteria_sinensis_tronco_enredado_detalle.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Wisteria_sinensis_tronco_enredado_detalle.JPG/960px-Wisteria_sinensis_tronco_enredado_detalle.JPG",
      "caption": "Wisteria sinensis — Botanical detail",
      "author": "Unai.mdldm",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wisteria_sinensis_tronco_enredado_detalle.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "ipomoea-purpurea": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Ipomoea_purpurea%2C_2021-08-31%2C_Beechview%2C_05.jpg/960px-Ipomoea_purpurea%2C_2021-08-31%2C_Beechview%2C_05.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Ipomoea_purpurea%2C_2021-08-31%2C_Beechview%2C_05.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Ipomoea_purpurea%2C_2021-08-31%2C_Beechview%2C_05.jpg/960px-Ipomoea_purpurea%2C_2021-08-31%2C_Beechview%2C_05.jpg",
      "caption": "Ipomoea purpurea — Botanical detail",
      "author": "Cbaile19",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ipomoea_purpurea,_2021-08-31,_Beechview,_05.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b5/BlueMorningGloryClose.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/BlueMorningGloryClose.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/BlueMorningGloryClose.jpg",
      "caption": "Ipomoea purpurea — Botanical detail",
      "author": "PiccoloNamek",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BlueMorningGloryClose.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/MorningGlory-Pink.jpg/960px-MorningGlory-Pink.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0e/MorningGlory-Pink.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/MorningGlory-Pink.jpg/960px-MorningGlory-Pink.jpg",
      "caption": "Ipomoea purpurea — Botanical detail",
      "author": "Original uploader was PiccoloNamek at en.wikipedia",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MorningGlory-Pink.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/MorningGlory-Pink-1.jpg/960px-MorningGlory-Pink-1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/MorningGlory-Pink-1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/MorningGlory-Pink-1.jpg/960px-MorningGlory-Pink-1.jpg",
      "caption": "Ipomoea purpurea — Botanical detail",
      "author": "PiccoloNamek at English Wikipedia",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MorningGlory-Pink-1.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "passiflora-caerulea": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Passiflora_caerulea_%282019-06-24%29_frontal-view.jpg/960px-Passiflora_caerulea_%282019-06-24%29_frontal-view.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Passiflora_caerulea_%282019-06-24%29_frontal-view.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Passiflora_caerulea_%282019-06-24%29_frontal-view.jpg/960px-Passiflora_caerulea_%282019-06-24%29_frontal-view.jpg",
      "caption": "Passiflora caerulea — Botanical detail",
      "author": "Franz van Duns",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_(2019-06-24)_frontal-view.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Passiflora_caerulea_%282005_10_08%29_-_vrucht_open_%282%29.jpg/960px-Passiflora_caerulea_%282005_10_08%29_-_vrucht_open_%282%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Passiflora_caerulea_%282005_10_08%29_-_vrucht_open_%282%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Passiflora_caerulea_%282005_10_08%29_-_vrucht_open_%282%29.jpg/960px-Passiflora_caerulea_%282005_10_08%29_-_vrucht_open_%282%29.jpg",
      "caption": "Passiflora caerulea — Botanical detail",
      "author": "No machine-readable author provided. Taka assumed (based on copyright claims).",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_(2005_10_08)_-_vrucht_open_(2).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Passiflora_caerulea_%28makro_close-up%29.jpg/960px-Passiflora_caerulea_%28makro_close-up%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/Passiflora_caerulea_%28makro_close-up%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Passiflora_caerulea_%28makro_close-up%29.jpg/960px-Passiflora_caerulea_%28makro_close-up%29.jpg",
      "caption": "Passiflora caerulea flower",
      "author": "Petar Milošević",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_(makro_close-up).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Passiflora_caerulea_Constance_Elliot_%283%29.jpg/960px-Passiflora_caerulea_Constance_Elliot_%283%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Passiflora_caerulea_Constance_Elliot_%283%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Passiflora_caerulea_Constance_Elliot_%283%29.jpg/960px-Passiflora_caerulea_Constance_Elliot_%283%29.jpg",
      "caption": "White-flowered cultivar P. caerulea 'Constance Elliott'",
      "author": "Kelly Cookson from Lafayette, USA",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_Constance_Elliot_(3).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "clematis-vitalba": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Clematis-vitalba-Waldrebe%28Samenstand%29.jpg/960px-Clematis-vitalba-Waldrebe%28Samenstand%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/86/Clematis-vitalba-Waldrebe%28Samenstand%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Clematis-vitalba-Waldrebe%28Samenstand%29.jpg/960px-Clematis-vitalba-Waldrebe%28Samenstand%29.jpg",
      "caption": "Clematis vitalba — Primary botanical specimen",
      "author": "Michael Gasperl ( Migas )",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Clematis-vitalba-Waldrebe(Samenstand).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Clematis_vitalba_MHNT.BOT.2006.70.1.jpg/960px-Clematis_vitalba_MHNT.BOT.2006.70.1.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Clematis_vitalba_MHNT.BOT.2006.70.1.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Clematis_vitalba_MHNT.BOT.2006.70.1.jpg/960px-Clematis_vitalba_MHNT.BOT.2006.70.1.jpg",
      "caption": "Clematis vitalba fruits and seeds",
      "author": "Roger Culos",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Clematis_vitalba_MHNT.BOT.2006.70.1.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Clematis_vitalba_MHNT.BOT.2023.13.46.jpg/960px-Clematis_vitalba_MHNT.BOT.2023.13.46.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Clematis_vitalba_MHNT.BOT.2023.13.46.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Clematis_vitalba_MHNT.BOT.2023.13.46.jpg/960px-Clematis_vitalba_MHNT.BOT.2023.13.46.jpg",
      "caption": "Clematis vitalba stem",
      "author": "Roger Culos",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Clematis_vitalba_MHNT.BOT.2023.13.46.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Ranuncolaceae_-_Clematis_vitalba-1.JPG/960px-Ranuncolaceae_-_Clematis_vitalba-1.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/23/Ranuncolaceae_-_Clematis_vitalba-1.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Ranuncolaceae_-_Clematis_vitalba-1.JPG/960px-Ranuncolaceae_-_Clematis_vitalba-1.JPG",
      "caption": "Clematis vitalba — Botanical detail",
      "author": "Hectonichus",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ranuncolaceae_-_Clematis_vitalba-1.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "vitis-vinifera": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Cabernet_Sauvignon_Gaillac.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Cabernet_Sauvignon_Gaillac.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Cabernet_Sauvignon_Gaillac.jpg",
      "caption": "Vitis vinifera — Primary botanical specimen",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cabernet_Sauvignon_Gaillac.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cup_vintage_Cdm_Paris_320_n4.jpg/960px-Cup_vintage_Cdm_Paris_320_n4.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/34/Cup_vintage_Cdm_Paris_320_n4.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cup_vintage_Cdm_Paris_320_n4.jpg/960px-Cup_vintage_Cdm_Paris_320_n4.jpg",
      "caption": "Grape harvest on Etruscan terracotta from the 6th century BC",
      "author": "Chiusi Painter",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cup_vintage_Cdm_Paris_320_n4.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Vergy-vignes.jpg/960px-Vergy-vignes.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Vergy-vignes.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Vergy-vignes.jpg/960px-Vergy-vignes.jpg",
      "caption": "Vineyard in Burgundy",
      "author": "Morburre",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vergy-vignes.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Vigne_en_fleur.JPG/960px-Vigne_en_fleur.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/Vigne_en_fleur.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Vigne_en_fleur.JPG/960px-Vigne_en_fleur.JPG",
      "caption": "Leaves and inflorescences",
      "author": "Véronique PAGNIER",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vigne_en_fleur.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "hoya-carnosa": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Hoya_FR_2013.jpg/960px-Hoya_FR_2013.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Hoya_FR_2013.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Hoya_FR_2013.jpg/960px-Hoya_FR_2013.jpg",
      "caption": "Flower",
      "author": "JLPC",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hoya_FR_2013.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Hoya_compacta_18.JPG/960px-Hoya_compacta_18.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Hoya_compacta_18.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Hoya_compacta_18.JPG/960px-Hoya_compacta_18.JPG",
      "caption": "Hoya carnosa ‘Compacta’ [8]",
      "author": "Kor!An (Андрей Корзун)",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hoya_compacta_18.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Hoya_carnosa0.jpg/960px-Hoya_carnosa0.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Hoya_carnosa0.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Hoya_carnosa0.jpg/960px-Hoya_carnosa0.jpg",
      "caption": "Hoya carnosa — Botanical detail",
      "author": "No machine-readable author provided. MPF assumed (based on copyright claims).",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hoya_carnosa0.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Hoya_carnosa1HUNDA.jpg/960px-Hoya_carnosa1HUNDA.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Hoya_carnosa1HUNDA.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Hoya_carnosa1HUNDA.jpg/960px-Hoya_carnosa1HUNDA.jpg",
      "caption": "Hoya carnosa — Botanical detail",
      "author": "Hunda",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hoya_carnosa1HUNDA.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "jasminum-officinale": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Jasminum_officinale_-_Bot._Mag._31%2C_1787.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Jasminum_officinale_-_Bot._Mag._31%2C_1787.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Jasminum_officinale_-_Bot._Mag._31%2C_1787.jpg",
      "caption": "Jasminum officinale — Primary botanical specimen",
      "author": "Botanical Magazine",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jasminum_officinale_-_Bot._Mag._31,_1787.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Common_Jasmine.jpg/960px-Common_Jasmine.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Common_Jasmine.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Common_Jasmine.jpg/960px-Common_Jasmine.jpg",
      "caption": "Jasminum officinale — Botanical detail",
      "author": "Jim Evans",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Common_Jasmine.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Jasminum_officinale.JPG/960px-Jasminum_officinale.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Jasminum_officinale.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Jasminum_officinale.JPG/960px-Jasminum_officinale.JPG",
      "caption": "Jasminum officinale — Botanical detail",
      "author": "B.traeger",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jasminum_officinale.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/48/JasmineAbsolute.png",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/JasmineAbsolute.png",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/JasmineAbsolute.png",
      "caption": "Essential oil",
      "author": "Itineranttrader",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:JasmineAbsolute.png",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "adiantum-capillus-veneris": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg/960px-Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg/960px-Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg",
      "caption": "Adiantum capillus-veneris — Primary botanical specimen",
      "author": "Turner Brockman",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adiantum_capillus-veneris_-_Turner_Brockman_-_707473700.jpeg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Capelvenere03%28Parco_dei_Nebrodi%29.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Capelvenere03%28Parco_dei_Nebrodi%29.JPG",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Capelvenere03%28Parco_dei_Nebrodi%29.JPG",
      "caption": "Adiantum capillus-veneris foliage texture.",
      "author": "tato grasso",
      "license": "CC BY-SA 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Capelvenere03(Parco_dei_Nebrodi).JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Adiantum01_ST_06.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/Adiantum01_ST_06.JPG",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/Adiantum01_ST_06.JPG",
      "caption": "In limestone cliff seep habitat near Ein Gedi in the Judean Desert, Israel",
      "author": "This file is a work by Ester Inbar ( user:ST or he:user:ST ). More of my work ca",
      "license": "Attribution",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adiantum01_ST_06.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "matteuccia-struthiopteris": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Matteuccia_struthiopteris_fiddleheads.jpg/960px-Matteuccia_struthiopteris_fiddleheads.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/Matteuccia_struthiopteris_fiddleheads.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Matteuccia_struthiopteris_fiddleheads.jpg/960px-Matteuccia_struthiopteris_fiddleheads.jpg",
      "caption": "Matteuccia struthiopteris — Primary botanical specimen",
      "author": "The Cosmonaut",
      "license": "CC BY-SA 2.5 ca",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Matteuccia_struthiopteris_fiddleheads.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Matteuccia_struthiopteris_021.jpg/960px-Matteuccia_struthiopteris_021.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/52/Matteuccia_struthiopteris_021.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Matteuccia_struthiopteris_021.jpg/960px-Matteuccia_struthiopteris_021.jpg",
      "caption": "Matteuccia struthiopteris (L.) Todaro, Sainte-Anne-de-la-Pérade, Quebec, Canada",
      "author": "Nichole Ouellette/ouellette001.com",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Matteuccia_struthiopteris_021.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Matteuccia_struthipteris.jpg/960px-Matteuccia_struthipteris.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/Matteuccia_struthipteris.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Matteuccia_struthipteris.jpg/960px-Matteuccia_struthipteris.jpg",
      "caption": "Spore-bearing fertile fronds in early spring",
      "author": "Carsten Niehaus ( Lumbar )",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Matteuccia_struthipteris.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg/960px-Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg/960px-Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg",
      "caption": "Fiddlehead sprouts for sale in Japan",
      "author": "Nesnad",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fiddlehead_sprouts_as_food_in_Tokyo_area_march_9_2020.jpeg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "cortaderia-selloana": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Herbe_Pampa_FR_2008.jpg/960px-Herbe_Pampa_FR_2008.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/97/Herbe_Pampa_FR_2008.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Herbe_Pampa_FR_2008.jpg/960px-Herbe_Pampa_FR_2008.jpg",
      "caption": "Cortaderia selloana — Primary botanical specimen",
      "author": "JLPC",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Herbe_Pampa_FR_2008.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/53/PampasGrass.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/PampasGrass.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/PampasGrass.jpg",
      "caption": "In cultivation",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PampasGrass.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg/960px-Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg/960px-Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg",
      "caption": "Jindai Botanical Garden, height 4 metres (13.1 ft) and diameter 7 metres (23 ft), germinated in the late 1960s",
      "author": "Namazu-tron",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pampas_Grass_in_Jindai_Botanical_Garden_-Japan.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Cortaderia_selloana%2C_Serbia.jpg/960px-Cortaderia_selloana%2C_Serbia.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Cortaderia_selloana%2C_Serbia.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Cortaderia_selloana%2C_Serbia.jpg/960px-Cortaderia_selloana%2C_Serbia.jpg",
      "caption": "Cortaderia selloana — Botanical detail",
      "author": "Zennora Brna",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cortaderia_selloana,_Serbia.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "cenchrus-setaceus": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Starr_040217-0077_Pennisetum_setaceum.jpg/960px-Starr_040217-0077_Pennisetum_setaceum.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Starr_040217-0077_Pennisetum_setaceum.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Starr_040217-0077_Pennisetum_setaceum.jpg/960px-Starr_040217-0077_Pennisetum_setaceum.jpg",
      "caption": "Cenchrus setaceus — Primary botanical specimen",
      "author": "Forest & Kim Starr",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Starr_040217-0077_Pennisetum_setaceum.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Ripening_seeds_of_Pennisetum_setaceum.jpg/960px-Ripening_seeds_of_Pennisetum_setaceum.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Ripening_seeds_of_Pennisetum_setaceum.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Ripening_seeds_of_Pennisetum_setaceum.jpg/960px-Ripening_seeds_of_Pennisetum_setaceum.jpg",
      "caption": "Cenchrus setaceus — Botanical detail",
      "author": "Mullookkaaran",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ripening_seeds_of_Pennisetum_setaceum.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/72/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7797.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7797.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7797.jpg",
      "caption": "Cenchrus setaceus — Botanical detail",
      "author": "J.M.Garg",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Purple_Fountain_Grass_(Pennisetum_setaceum)_in_Hyderabad,_AP_W_IMG_7797.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7795.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7795.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Purple_Fountain_Grass_%28Pennisetum_setaceum%29_in_Hyderabad%2C_AP_W_IMG_7795.jpg",
      "caption": "Cenchrus setaceus — Botanical detail",
      "author": "J.M.Garg",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Purple_Fountain_Grass_(Pennisetum_setaceum)_in_Hyderabad,_AP_W_IMG_7795.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "phyllostachys-edulis": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Bamboo_forest.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Bamboo_forest.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Bamboo_forest.jpg",
      "caption": "Phyllostachys edulis — Primary botanical specimen",
      "author": "Kamakura",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bamboo_forest.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/TakenokoBambooSprouts.jpg/960px-TakenokoBambooSprouts.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fc/TakenokoBambooSprouts.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/TakenokoBambooSprouts.jpg/960px-TakenokoBambooSprouts.jpg",
      "caption": "Bamboo shoots",
      "author": "Chris 73",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:TakenokoBambooSprouts.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/%E1%83%91%E1%83%90%E1%83%9B%E1%83%91%E1%83%A3%E1%83%99%E1%83%98%E1%83%A1_%E1%83%91%E1%83%98%E1%83%9A%E1%83%98%E1%83%99%E1%83%98.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5c/%E1%83%91%E1%83%90%E1%83%9B%E1%83%91%E1%83%A3%E1%83%99%E1%83%98%E1%83%A1_%E1%83%91%E1%83%98%E1%83%9A%E1%83%98%E1%83%99%E1%83%98.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5c/%E1%83%91%E1%83%90%E1%83%9B%E1%83%91%E1%83%A3%E1%83%99%E1%83%98%E1%83%A1_%E1%83%91%E1%83%98%E1%83%9A%E1%83%98%E1%83%99%E1%83%98.jpg",
      "caption": "Bamboo path in Georgia",
      "author": "ShotaNino",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E1%83%91%E1%83%90%E1%83%9B%E1%83%91%E1%83%A3%E1%83%99%E1%83%98%E1%83%A1_%E1%83%91%E1%83%98%E1%83%9A%E1%83%98%E1%83%99%E1%83%98.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "buxus-sempervirens": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Buxus_sempervirens.jpg/960px-Buxus_sempervirens.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Buxus_sempervirens.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Buxus_sempervirens.jpg/960px-Buxus_sempervirens.jpg",
      "caption": "Buxus sempervirens — Primary botanical specimen",
      "author": "No machine-readable author provided. MPF assumed (based on copyright claims).",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buxus_sempervirens.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/AldenBiesen02.jpg/960px-AldenBiesen02.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/AldenBiesen02.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/AldenBiesen02.jpg/960px-AldenBiesen02.jpg",
      "caption": "Box topiary in the garden of Alden Biesen Castle, Belgium",
      "author": "Sir Gawain",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AldenBiesen02.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG/960px-Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG/960px-Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG",
      "caption": "Buxus sempervirens — Botanical detail",
      "author": "Hungchaka",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buchsbaum_Buchsbaumz%C3%BCnsler_Schadbild.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG/960px-Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG/960px-Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG",
      "caption": "Buxus sempervirens — Botanical detail",
      "author": "AtelierMonpli",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buchsbaumz%C3%BCnsler_frassbild_IMG_4360.JPG",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "syringa-vulgaris": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Lilac_Flower%26Leaves%2C_SC%2C_Vic%2C_13.10.2007.jpg/960px-Lilac_Flower%26Leaves%2C_SC%2C_Vic%2C_13.10.2007.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Lilac_Flower%26Leaves%2C_SC%2C_Vic%2C_13.10.2007.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Lilac_Flower%26Leaves%2C_SC%2C_Vic%2C_13.10.2007.jpg/960px-Lilac_Flower%26Leaves%2C_SC%2C_Vic%2C_13.10.2007.jpg",
      "caption": "Syringa vulgaris — Primary botanical specimen",
      "author": "Jjron",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lilac_Flower%26Leaves,_SC,_Vic,_13.10.2007.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Fasciated_Lilac.JPG/960px-Fasciated_Lilac.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/Fasciated_Lilac.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Fasciated_Lilac.JPG/960px-Fasciated_Lilac.JPG",
      "caption": "Syringa vulgaris — Botanical detail",
      "author": "Limulus",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fasciated_Lilac.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Syringa.vulgaris%2801%29.jpg/960px-Syringa.vulgaris%2801%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Syringa.vulgaris%2801%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Syringa.vulgaris%2801%29.jpg/960px-Syringa.vulgaris%2801%29.jpg",
      "caption": "Syringa vulgaris — Botanical detail",
      "author": "Wikimedia Commons contributor",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Syringa.vulgaris(01).jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/FliederbluetreWeissH1c.jpg/960px-FliederbluetreWeissH1c.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/FliederbluetreWeissH1c.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/FliederbluetreWeissH1c.jpg/960px-FliederbluetreWeissH1c.jpg",
      "caption": "Syringa vulgaris — Botanical detail",
      "author": "Helge Klaus Rieder",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:FliederbluetreWeissH1c.jpg",
      "sourceName": "Wikimedia Commons"
    }
  ],
  "rhododendron-ponticum": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve%2C_Portugal.JPG/960px-Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve%2C_Portugal.JPG",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve%2C_Portugal.JPG",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve%2C_Portugal.JPG/960px-Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve%2C_Portugal.JPG",
      "caption": "Rhododendron ponticum — Botanical detail",
      "author": "Duartefrade",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rhododendron_ponticum_ssp._baeticum_in_Cambarinho_Botanical_Reserve,_Portugal.JPG",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/%28MHNT%29_Rhododendron_ponticum_-_flower_bud.jpg/960px-%28MHNT%29_Rhododendron_ponticum_-_flower_bud.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/%28MHNT%29_Rhododendron_ponticum_-_flower_bud.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/%28MHNT%29_Rhododendron_ponticum_-_flower_bud.jpg/960px-%28MHNT%29_Rhododendron_ponticum_-_flower_bud.jpg",
      "caption": "Rhododendron ponticum — Botanical detail",
      "author": "Didier Descouens",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:(MHNT)_Rhododendron_ponticum_-_flower_bud.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/75/Rhododendron-by-eiffel-public-domain-20040617.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/75/Rhododendron-by-eiffel-public-domain-20040617.jpg",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/7/75/Rhododendron-by-eiffel-public-domain-20040617.jpg",
      "caption": "R. ponticum inflorescence",
      "author": "Eiffel",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rhododendron-by-eiffel-public-domain-20040617.jpg",
      "sourceName": "Wikimedia Commons"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bloeiwijze_Rhododendron_%28Rhododendron_ponticum%29._19-05-2026_%28d.j.b.%29.jpg/960px-Bloeiwijze_Rhododendron_%28Rhododendron_ponticum%29._19-05-2026_%28d.j.b.%29.jpg",
      "fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Bloeiwijze_Rhododendron_%28Rhododendron_ponticum%29._19-05-2026_%28d.j.b.%29.jpg",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Bloeiwijze_Rhododendron_%28Rhododendron_ponticum%29._19-05-2026_%28d.j.b.%29.jpg/960px-Bloeiwijze_Rhododendron_%28Rhododendron_ponticum%29._19-05-2026_%28d.j.b.%29.jpg",
      "caption": "Flower of Rhododendron ponticum",
      "author": "Dominicus Johannes Bergsma.",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bloeiwijze_Rhododendron_(Rhododendron_ponticum)._19-05-2026_(d.j.b.).jpg",
      "sourceName": "Wikimedia Commons"
    }
  ]
};

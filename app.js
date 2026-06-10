/* ==========================================================================
   SAMU MICROGREENS - INTERACTIVE APPLICATION LOGIC V2
   ========================================================================== */

// 1. PRODUCT DATABASE SYSTEM (V2 Assets Structure)
// Category ranges. Perishable items trigger 50km franchise limits.
const PRODUCT_CATALOG = [
  // CATEGORY 1: Value-Added Cosmetics (Non-Perishable)
  {
    id: "cos-soap-sensitive",
    name: "Green Pea Soap Bar",
    category: "cosmetics",
    price: 180,
    isPerishable: false,
    image: "assets/cosmetic-products/soap-green-pea/soap-green-pea_1.png",
    image2: "assets/cosmetic-products/soap-green-pea/soap-green-pea_1.png",
    description: "Gentle soap infused with green pea microgreen extract, formulated for sensitive and normal skin types."
  },
  {
    id: "cos-hair-oil",
    name: "Nutrient-Rich Hair Oil",
    category: "cosmetics",
    price: 320,
    isPerishable: false,
    image: "assets/cosmetic-products/hair-oil/hair-oil_1.png",
    image2: "assets/cosmetic-products/hair-oil/hair-oil_1.png",
    description: "Formulated with sesame, mustard microgreen leaf extracts, and essential herbs to strengthen roots."
  },
  {
    id: "cos-face-pack",
    name: "Herbal Face Pack Powder",
    category: "cosmetics",
    price: 240,
    isPerishable: false,
    image: "assets/cosmetic-products/face-pack/face-pack_1.png",
    image2: "assets/cosmetic-products/face-pack/face-pack_1.png",
    description: "Sun-dried organic microgreens blended with premium sandalwood and multani mitti."
  },
  {
    id: "cos-moisturizer",
    name: "Hydrating Sage Moisturizer",
    category: "cosmetics",
    price: 380,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Fast-absorbing, non-greasy moisturizer infused with antioxidants from fresh plant shoots."
  },
  {
    id: "cos-sunscreen",
    name: "Sunscreen Lotion SPF 40",
    category: "cosmetics",
    price: 450,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Shields skin from UV rays while nourishing cells with natural botanical minerals."
  },
  {
    id: "cos-hair-serum",
    name: "Revitalizing Hair Serum",
    category: "cosmetics",
    price: 480,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Ultra-lightweight oil designed to tames frizz and add a dazzling organic gloss."
  },
  {
    id: "cos-face-serum",
    name: "Vit-C Brightening Face Serum",
    category: "cosmetics",
    price: 520,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Premium hydration serum featuring cold-extracted red amaranthus shoots."
  },
  {
    id: "cos-beetroot-lip",
    name: "Organic Beetroot Lip Balm",
    category: "cosmetics",
    price: 150,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Naturally tinting balm using rich organic beetroot extracts and beeswax."
  },
  {
    id: "cos-currant-lip",
    name: "Black Currant Lip Balm",
    category: "cosmetics",
    price: 150,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Soothing balm with a refreshing organic black currant essence and natural shea butter."
  },
  {
    id: "cos-whitening",
    name: "Botanical Whitening Cream",
    category: "cosmetics",
    price: 420,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Promotes natural tone balancing with safe, zero-chemical active plant compounds."
  },
  {
    id: "cos-baby-soap",
    name: "Tear-Free Baby Soap",
    category: "cosmetics",
    price: 190,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Hypoallergenic, extra-mild formulation enriched with organic oats and virgin coconut oil."
  },
  {
    id: "cos-shampoo",
    name: "Gentle Microgreen Shampoo",
    category: "cosmetics",
    price: 290,
    isPerishable: false,
    image: "assets/cosmetic-products/cosmetics.png",
    description: "Cleanses hair gently while feeding vitamins directly to the hair shaft."
  },

  // CATEGORY 2: Value-Added Food Products (Non-Perishable)
  {
    id: "food-idli-mix",
    name: "Sprouted Idli Podi",
    category: "food",
    price: 140,
    isPerishable: false,
    image: "assets/food-products/idli-podi/idli-podi_1.png",
    image2: "assets/food-products/idli-podi/idli-podi_1.png",
    description: "Nutritious stone-ground rice and black gram batter mix, dried and packed."
  },
  {
    id: "food-dosa-mix",
    name: "Crispy Millet Dosa Mix",
    category: "food",
    price: 150,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "A multigrain pre-mix for preparing ultra-crispy, high-fiber dietary dosas."
  },
  {
    id: "food-soup-mix",
    name: "Moringa Soup Mix Powder",
    category: "food",
    price: 180,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Instant hot soup mix loaded with moringa and green pea microgreen extracts."
  },
  {
    id: "food-hmix-diabetes",
    name: "Diabetic Health Mix",
    category: "food",
    price: 260,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Specialized low glycemic index roasted sprout mix for insulin support."
  },
  {
    id: "food-hmix-baby",
    name: "Sprouted Baby Health Mix",
    category: "food",
    price: 280,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Gentle baby porridge powder crafted from 15 traditional sprouted grains."
  },
  {
    id: "food-hmix-general",
    name: "Superfood General Health Mix",
    category: "food",
    price: 220,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Nutritional booster for all ages, featuring wheatgrass and multi-millet powders."
  },
  {
    id: "food-chapati-reg",
    name: "Multigrain Chapati Mix",
    category: "food",
    price: 130,
    isPerishable: false,
    image: "assets/food-products/chapathi-mix/chapathi-mix_1.png",
    image2: "assets/food-products/chapathi-mix/chapathi-mix_1.png",
    description: "Robust whole wheat flour blended with flaxseed and nutrient-rich sprout powders."
  },
  {
    id: "food-chapati-gf",
    name: "Gluten-Free Chapati Mix",
    category: "food",
    price: 170,
    isPerishable: false,
    image: "assets/food-products/chapathi-mix/chapathi-mix_1.png",
    image2: "assets/food-products/chapathi-mix/chapathi-mix_1.png",
    description: "100% gluten-free flour made of jowar, ragi, and dehydrated microgreen stalks."
  },
  {
    id: "food-kanji-preg",
    name: "Kanji Mix - Pregnancy Care",
    category: "food",
    price: 340,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Nutrient-packed traditional wellness gruel supporting fetal growth."
  },
  {
    id: "food-kanji-conceive",
    name: "Kanji Mix - Fertility Support",
    category: "food",
    price: 360,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Ayurvedic blend of seeds and sprouts to promote reproductive hormone balance."
  },
  {
    id: "food-kanji-lact",
    name: "Kanji Mix - Lactation Support",
    category: "food",
    price: 340,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Post-pregnancy wellness drink rich in fenugreek shoots to boost breastfeeding milk production."
  },
  {
    id: "food-kanji-gest",
    name: "Kanji Mix - Gestational Care",
    category: "food",
    price: 350,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Designed specifically to help control blood sugar levels during maternal cycles."
  },
  {
    id: "food-kanji-women",
    name: "Women's Wellness Kanji Mix",
    category: "food",
    price: 310,
    isPerishable: false,
    image: "assets/food-products/food.png",
    description: "Balancing nutrients designed to reduce fatigue and support overall female energy cycles."
  },

  // CATEGORY 3: Snack Products (Baked fresh = Perishable)
  {
    id: "snack-chocolate",
    name: "Microgreen Dark Chocolate",
    category: "snacks",
    price: 190,
    isPerishable: false,
    image: "assets/snack-products/chocolate-dark/chocolate-dark_1.png",
    image2: "assets/snack-products/chocolate-dark/chocolate-dark_1.png",
    description: "70% Single-origin dark chocolate containing active freeze-dried mint microgreen crunch."
  },
  {
    id: "snack-almond-choc",
    name: "Almond Microgreen Chocolate",
    category: "snacks",
    price: 210,
    isPerishable: false,
    image: "assets/snack-products/chocolate-almond/chocolate-almond_1.png",
    image2: "assets/snack-products/chocolate-almond/chocolate-almond_1.png",
    description: "Creamy milk chocolate enriched with roasted almond slivers and wheatgrass powder."
  },
  {
    id: "snack-brownie",
    name: "Sprouted Wheat Brownie",
    category: "snacks",
    price: 120,
    isPerishable: false,
    image: "assets/snack-products/brownie/brownie_1.png",
    image2: "assets/snack-products/brownie/brownie_1.png",
    description: "Indulgent fudge brownie sweetened with palm jaggery and powered by ground cocoa sprouts."
  },
  {
    id: "snack-muffin",
    name: "Fresh Blueberry Muffin (2pc)",
    category: "snacks",
    price: 90,
    isPerishable: true,
    image: "assets/snack-products/snacks.png",
    description: "Freshly baked, super soft morning muffins containing local organic blueberries. Perishable!"
  },
  {
    id: "snack-bread",
    name: "Fresh Sprouted Wheat Bread",
    category: "snacks",
    price: 80,
    isPerishable: true,
    image: "assets/snack-products/snacks.png",
    description: "Artisanal, freshly sliced daily bread made of sprouted wheatgrass. Perishable!"
  },

  // CATEGORY 4: Dry Greens / Microgreens Products (Non-Perishable)
  {
    id: "dry-horsegram",
    name: "Dehydrated Horse Gram Shoots",
    category: "dry_greens",
    price: 120,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Rich source of proteins and iron, dried at low temp to preserve minerals."
  },
  {
    id: "dry-blackgram",
    name: "Dehydrated Black Gram Greens",
    category: "dry_greens",
    price: 120,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "High potassium dehydrated leaves, ideal to toss into cooked curries or lentils."
  },
  {
    id: "dry-sunflower",
    name: "Dried Sunflower Shoots",
    category: "dry_greens",
    price: 140,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Provides a delicious nutty flavor, perfect for visual salad garnishing."
  },
  {
    id: "dry-omam",
    name: "Dried Omam (Ajwain) Greens",
    category: "dry_greens",
    price: 130,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Aids digestion and respiratory health, packed with strong thymol aromatics."
  },
  {
    id: "dry-karunjeeragam",
    name: "Dried Black Seed Shoots",
    category: "dry_greens",
    price: 150,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Immune-boosting dried microgreens from traditional Nigella Sativa crops."
  },
  {
    id: "dry-redamaranthus",
    name: "Dehydrated Red Amaranth",
    category: "dry_greens",
    price: 140,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Vibrant ruby-red dried leaves full of Vitamin C, calcium, and amino acids."
  },
  {
    id: "dry-chia",
    name: "Dehydrated Chia Shoots",
    category: "dry_greens",
    price: 160,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Omega-3 loaded green shoots, highly concentrated dry supplement powder."
  },
  {
    id: "dry-wheatgrass",
    name: "Premium Wheatgrass Powder",
    category: "dry_greens",
    price: 210,
    isPerishable: false,
    image: "assets/dried-microgreens/dried_greens.png",
    description: "Superfood green powder. Mix 1 spoon in water for a complete chlorophyll detox."
  },

  // CATEGORY 5: Fresh Microgreens (100% Perishable)
  {
    id: "fresh-horsegram",
    name: "Fresh Horse Gram Microgreens",
    category: "fresh_greens",
    price: 75,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Crispy, earthy microgreens harvested at dawn. Extremely high in protein."
  },
  {
    id: "fresh-sunflower",
    name: "Fresh Sunflower Microgreens",
    category: "fresh_greens",
    price: 85,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Big, juicy, crunchy shoots with a nutty taste. Excellent base for any fresh salad."
  },
  {
    id: "fresh-redamaranthus",
    name: "Fresh Red Amaranth Microgreens",
    category: "fresh_greens",
    price: 90,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Gorgeous, colorful delicate red stalks. A majestic visual garnish with a mild taste."
  },
  {
    id: "fresh-wheatgrass",
    name: "Live Wheatgrass Tray",
    category: "fresh_greens",
    price: 120,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Grown live in a sustainable coco-peat soil tray. Harvest fresh directly at your kitchen!"
  },
  {
    id: "fresh-chia",
    name: "Fresh Chia Microgreens",
    category: "fresh_greens",
    price: 95,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Tiny, mineral-dense gel-forming shoots. Refreshing and cooling digestive food."
  },
  {
    id: "fresh-broccoli",
    name: "Fresh Broccoli Microgreens",
    category: "fresh_greens",
    price: 110,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Dense in sulforaphane, a powerful compound. Mild broccoli flavor with intense vitamins."
  },
  {
    id: "fresh-purplecabbage",
    name: "Fresh Purple Cabbage Greens",
    category: "fresh_greens",
    price: 100,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Beautiful violet shoots. Contains 40 times more Vitamin E than fully matured cabbages."
  },
  {
    id: "fresh-onion",
    name: "Fresh Small Onion Microgreens",
    category: "fresh_greens",
    price: 95,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Unique slender, hair-like grass shoots carrying a distinct, mild sweet onion flavor."
  },
  {
    id: "fresh-smoothie",
    name: "Green Detox Super Smoothie",
    category: "fresh_greens",
    price: 160,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Prepared fresh with live wheatgrass, banana, green apple, and almond milk. Perishable!"
  },
  {
    id: "fresh-salad",
    name: "Rainbow Microgreen Salad Cup",
    category: "fresh_greens",
    price: 140,
    isPerishable: true,
    image: "assets/fresh-microgreens/fresh_greens.png",
    description: "Organic blend of sunflower, radish, and amaranth greens, pomegranate, and lime zest."
  },

  // CATEGORY 6: Sprouting Seeds
  {
    id: "seed-fenugreek",
    name: "Organic Fenugreek Seeds",
    category: "seeds",
    price: 80,
    isPerishable: false,
    image: "assets/seeds/fenugreek/fenugreek_1.png",
    image2: "assets/seeds/fenugreek/fenugreek_1.png",
    description: "Classic sprouting seed with a slightly bitter, maple-like flavour and powerful digestive benefits."
  },
  {
    id: "seed-mustard",
    name: "Organic Mustard Seeds",
    category: "seeds",
    price: 70,
    isPerishable: false,
    image: "assets/seeds/mustard/mustard_1.png",
    image2: "assets/seeds/mustard/mustard_1.png",
    description: "Pungent, spicy microgreens seeds rich in glucosinolates and antioxidant compounds."
  },
  {
    id: "seed-sesame",
    name: "Organic Sesame Seeds",
    category: "seeds",
    price: 90,
    isPerishable: false,
    image: "assets/seeds/sesame/sesame_1.png",
    image2: "assets/seeds/sesame/sesame_1.png",
    description: "High-calcium, nutty-flavoured sesame that sprouts into delicate, nutrient-dense shoots."
  },
  {
    id: "seed-wheat",
    name: "Organic Wheat Seeds",
    category: "seeds",
    price: 60,
    isPerishable: false,
    image: "assets/seeds/wheat/wheat_1.png",
    image2: "assets/seeds/wheat/wheat_1.png",
    description: "Premium hard red wheat berries for growing fresh wheatgrass or sprouting directly."
  },
  {
    id: "seed-black-gram",
    name: "Organic Black Gram Seeds",
    category: "seeds",
    price: 85,
    isPerishable: false,
    image: "assets/seeds/black-gram/black-gram_1.png",
    image2: "assets/seeds/black-gram/black-gram_1.png",
    description: "Urad dal seeds delivering high protein content and excellent sprouting potential."
  },
  {
    id: "seed-green-gram",
    name: "Organic Green Gram Seeds",
    category: "seeds",
    price: 80,
    isPerishable: false,
    image: "assets/seeds/green-gram/green-gram_1.png",
    image2: "assets/seeds/green-gram/green-gram_1.png",
    description: "Mung bean seeds, the most popular sprouting legume — crisp, sweet, and enzyme-rich."
  },
  {
    id: "seed-horse-gram",
    name: "Organic Horse Gram Seeds",
    category: "seeds",
    price: 75,
    isPerishable: false,
    image: "assets/seeds/horse-gram/horse-gram_1.png",
    image2: "assets/seeds/horse-gram/horse-gram_1.png",
    description: "One of the highest protein legumes — traditionally used for weight management and stamina."
  },
  {
    id: "seed-chickpea",
    name: "Organic Chickpea Seeds",
    category: "seeds",
    price: 90,
    isPerishable: false,
    image: "assets/seeds/chickpea/chickpea_1.png",
    image2: "assets/seeds/chickpea/chickpea_1.png",
    description: "Sprouted chana packed with folate, iron, and plant-based protein for daily nourishment."
  },
  {
    id: "seed-cowpea",
    name: "Organic Cowpea Seeds",
    category: "seeds",
    price: 85,
    isPerishable: false,
    image: "assets/seeds/cowpea/cowpea_1.png",
    image2: "assets/seeds/cowpea/cowpea_1.png",
    description: "Lobia seeds that sprout quickly and are rich in zinc, iron, and dietary fibre."
  },
  {
    id: "seed-peas",
    name: "Organic Peas Seeds",
    category: "seeds",
    price: 80,
    isPerishable: false,
    image: "assets/seeds/peas/peas_1.png",
    image2: "assets/seeds/peas/peas_1.png",
    description: "Sweet, crunchy pea shoots brimming with vitamins C, A, and folate."
  },
  {
    id: "seed-omam",
    name: "Organic Omam (Ajwain) Seeds",
    category: "seeds",
    price: 100,
    isPerishable: false,
    image: "assets/seeds/omam/omam_1.png",
    image2: "assets/seeds/omam/omam_1.png",
    description: "Carom seeds with intense thymol aroma — prized for digestive and respiratory wellness."
  }
];

// STATE MANAGEMENT
const STATE = {
  activeCategory: "all",
  cart: []
};

// 4. RENDERING FUNCTIONS

// Populate products into grid
function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = STATE.activeCategory === "all"
    ? PRODUCT_CATALOG
    : PRODUCT_CATALOG.filter(p => p.category === STATE.activeCategory);

  filtered.forEach(product => {
    let fallbackClass = "product-fallback-visual";
    let iconSvg = "";

    if (product.category === "cosmetics") {
      fallbackClass += " fallback-cosmetics";
      iconSvg = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12,2A3,3 0 0,0 9,5V6H5A2,2 0 0,0 3,8V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V8A2,2 0 0,0 19,6H15V5A3,3 0 0,0 12,2M12,4A1,1 0 0,1 13,5V6H11V5A1,1 0 0,1 12,4M5,8H19V20H5V8M12,10A4,4 0 0,0 8,14A4,4 0 0,0 12,18A4,4 0 0,0 16,14A4,4 0 0,0 12,10Z"/></svg>`;
    } else if (product.category === "food") {
      fallbackClass += " fallback-food";
      iconSvg = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M2,21H22V19H2V21M20,8H4A2,2 0 0,0 2,10V15A2,2 0 0,0 4,17H20A2,2 0 0,0 22,15V10A2,2 0 0,0 20,8M4,10H8V15H4V10M10,10H14V15H10V10M20,15H16V10H20V15M12,2A3,3 0 0,0 9,5H15A3,3 0 0,0 12,2Z"/></svg>`;
    } else if (product.category === "snacks") {
      fallbackClass += " fallback-snacks";
      iconSvg = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 15.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 11v1c0 1.66 1.34 3 3 3v2.93zm5.66-2.87l-1.41-1.41C17.74 12.87 18 11.97 18 11v-1c0-2.76-2.24-5-5-5V3.07c3.95.49 7 3.85 7 7.93 0 1.5-.42 2.9-1.14 4.09l-.2.97z"/></svg>`;
    } else if (product.category === "seeds") {
      fallbackClass += " fallback-seeds";
      iconSvg = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a9 9 0 0 1 9 9c0 4.97-4.03 9-9 9S3 15.97 3 11a9 9 0 0 1 9-9m0 2a7 7 0 0 0-7 7c0 3.87 3.13 7 7 7s7-3.13 7-7a7 7 0 0 0-7-7m0 1c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/></svg>`;
    } else {
      iconSvg = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17,8C8,10 5.9,16.17 5.18,20.34C5.12,20.7 5.4,21 5.76,21H6.72C10.64,21 16.12,18.64 18.91,14.22C21.58,10 20,4 20,4C20,4 18,7.78 17,8M6.06,11.2C7.38,8.23 10,6 12,5C10.7,7.27 10,10 10.3,12C9,12.3 7,13.7 6.4,14.6C6.4,14 6.2,12.4 6.06,11.2Z"/></svg>`;
    }

    const cardContainer = document.createElement("div");
    cardContainer.className = "product-card-container";

    cardContainer.innerHTML = `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-image-container">
          <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.querySelector('.product-fallback-visual').style.display='flex';">
          ${product.image2 ? `<img class="product-img--hover" src="${product.image2}" alt="${product.name} alternate view">` : ""}
          <div class="${fallbackClass}" style="display: none;">
            ${iconSvg}
            <span style="font-size: 11px; font-weight:700; opacity:0.8;">${product.category.replace('_',' ').toUpperCase()}</span>
          </div>
        </div>
        <div class="product-meta">
          <h3>${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-pricing-row">
            <span class="product-price">₹${product.price}</span>
            <button class="add-cart-btn" aria-label="Add to Cart" data-id="${product.id}">
              <svg style="width:18px; height:18px;" viewBox="0 0 24 24"><path fill="currentColor" d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(cardContainer);
  });

  attach3DTilt();
}

// 3D Mouse Tilt card effects
function attach3DTilt() {
  const cards = document.querySelectorAll(".product-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const deltaX = x - centerX;
      const deltaY = y - centerY;
      
      const rotateX = -(deltaY / centerY) * 8; // Softened to 8deg
      const rotateY = (deltaX / centerX) * 8;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  });
}
// Franchise checker logic removed

// Render the Cart Items list
function renderCart() {
  const container = document.getElementById("cart-items-container");
  const countBadge = document.getElementById("cart-badge-count");
  if (!container) return;

  const totalItems = STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  countBadge.textContent = totalItems;
  countBadge.style.display = totalItems > 0 ? "flex" : "none";

  if (STATE.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <svg style="width:54px; height:54px;" viewBox="0 0 24 24">
          <path d="M17.21,9l-4.38-6.56c-0.19-0.28-0.51-0.42-0.83-0.42c-0.32,0-0.64,0.14-0.83,0.43L6.79,9H2v2h2v9c0,1.1,0.9,2,2,2h12 c1.1,0,2-0.9,2-2v-9h2V9H17.21z M9,9l3-4.5L15,9H9z M18,20H6v-9h12V20z M9,13h2v5H9V13z M13,13h2v5h-2V13z"/>
        </svg>
        <p style="font-weight:600; font-family:var(--font-serif); font-size:1.15rem; color:var(--clr-primary);">Your basket is empty</p>
        <p style="font-size:13px; opacity:0.8;">Explore our sprouted food mixes, organic cosmetics, and fresh daily harvests.</p>
      </div>
    `;
    updateCartFooter(0, false);
    return;
  }

  container.innerHTML = "";
  let subtotal = 0;

  STATE.cart.forEach(item => {
    subtotal += item.price * item.qty;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="fallback-thumb" style="display:none;">
          <svg style="width:24px; height:24px;" viewBox="0 0 24 24"><path fill="currentColor" d="M17,8C8,10 5.9,16.17 5.18,20.34C5.12,20.7 5.4,21 5.76,21H6.72C10.64,21 16.12,18.64 18.91,14.22C21.58,10 20,4 20,4C20,4 18,7.78 17,8M6.06,11.2C7.38,8.23 10,6 12,5C10.7,7.27 10,10 10.3,12C9,12.3 7,13.7 6.4,14.6C6.4,14 6.2,12.4 6.06,11.2Z"/></svg>
        </div>
      </div>
      <div class="cart-item-details">
        <div class="cart-item-title-row">
          <div>
            <div class="cart-item-title">${item.name}</div>
          </div>
          <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
            <svg style="width:16px; height:16px;" viewBox="0 0 24 24"><path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>
          </button>
        </div>
        <div class="cart-item-bottom-row">
          <span class="cart-item-price">₹${item.price * item.qty}</span>
          <div class="quantity-controller">
            <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
          </div>
        </div>
      </div>
    `;

    container.appendChild(itemDiv);
  });

  updateCartFooter(subtotal);
}

// Update totals and validate distance constraints in Cart footer
function updateCartFooter(subtotal) {
  const footer = document.getElementById("cart-drawer-footer");
  if (!footer) return;

  if (subtotal === 0) {
    footer.style.display = "none";
    return;
  }

  footer.style.display = "flex";

  footer.innerHTML = `
    <div class="cart-pricing-summary">
      <div class="pricing-row">
        <span>Subtotal</span>
        <span>₹${subtotal}</span>
      </div>
      <div class="pricing-row">
        <span>Delivery Fee</span>
        <span>FREE</span>
      </div>
      <div class="pricing-row total">
        <span>Grand Total</span>
        <span>₹${subtotal}</span>
      </div>
    </div>

    <button id="checkout-button" class="btn btn-secondary btn-checkout">
      Complete Secure Checkout
    </button>
  `;

  document.getElementById("checkout-button").addEventListener("click", () => {
    triggerCheckoutSuccess();
  });
}

// 5. CART INTERACTIONS ACTIONS
function addToCart(productId) {
  const product = PRODUCT_CATALOG.find(p => p.id === productId);
  if (!product) return;

  const existing = STATE.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    STATE.cart.push({ ...product, qty: 1 });
  }

  showToast(`Added ${product.name} to basket.`, "success");
  renderCart();
}

function updateCartQty(productId, action) {
  const item = STATE.cart.find(i => i.id === productId);
  if (!item) return;

  if (action === "increase") {
    item.qty += 1;
  } else if (action === "decrease") {
    item.qty -= 1;
    if (item.qty <= 0) {
      STATE.cart = STATE.cart.filter(i => i.id !== productId);
      showToast("Item removed from basket.", "error");
    }
  }

  renderCart();
}

function removeFromCart(productId) {
  const item = STATE.cart.find(i => i.id === productId);
  if (item) {
    STATE.cart = STATE.cart.filter(i => i.id !== productId);
    showToast(`Removed ${item.name} from basket.`, "error");
  }
  renderCart();
}

function triggerCheckoutSuccess() {
  STATE.cart = [];
  renderCart();

  document.getElementById("cart-drawer-overlay").classList.remove("open");
  showSuccessModal();
}

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  const icon = type === "success" 
    ? `<svg style="width:18px; height:18px;" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"/></svg>`
    : `<svg style="width:18px; height:18px;" viewBox="0 0 24 24"><path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/></svg>`;

  toast.innerHTML = `
    ${icon}
    <span style="font-weight:500;">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function showSuccessModal() {
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.inset = "0";
  modal.style.background = "rgba(6, 27, 14, 0.4)";
  modal.style.backdropFilter = "blur(12px)";
  modal.style.webkitBackdropFilter = "blur(12px)";
  modal.style.zIndex = "3000";
  modal.style.display = "flex";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.padding = "2rem";

  modal.innerHTML = `
    <div style="max-width: 500px; width:100%; padding:3rem; border-radius:16px; border:1px solid var(--clr-outline-variant); background-color:var(--clr-background); text-align:center; display:flex; flex-direction:column; gap:1.2rem; box-shadow:var(--shadow-medium);">
      <div style="width:72px; height:72px; border-radius:50%; background-color:rgba(77,100,83,0.1); border:1px solid var(--clr-surface-tint); color:var(--clr-surface-tint); display:flex; align-items:center; justify-content:center; margin: 0 auto;">
        <svg style="width:36px; height:36px;" viewBox="0 0 24 24"><path fill="currentColor" d="M10,17L5,12L6.41,10.59L10,14.17L17.59 6.58L19 8L10 17Z"/></svg>
      </div>
      
      <h3 style="font-size:24px; font-family:var(--font-serif); color:var(--clr-primary);">Organic Order Logged!</h3>
      
      <p style="color:var(--clr-on-surface-variant); font-size:14.5px; line-height:1.6;">
        Your healthy lifestyle package has been securely logged. A tracking link is being prepared.
      </p>

      <button id="close-success-btn" class="btn btn-primary" style="margin: 10px auto 0 auto; padding: 12px 24px;">
        Continue Nurturing
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("close-success-btn").addEventListener("click", () => {
    modal.remove();
  });
}

// 6. SCROLL ENTRANCE SLIDE OBSERVER FOR HOMEPAGE STORIES (CONTINUITY EXPERIENCE)
function initScrollRevealEffects() {
  const sections = document.querySelectorAll(".scroll-reveal-section");
  if (sections.length === 0) return;

  // Add baseline starting visual offsets in CSS via simple inline styles or classes
  sections.forEach(section => {
    const textPane = section.querySelector(".story-text-pane");
    const visualPane = section.querySelector(".story-visual-pane");
    
    if (textPane && visualPane) {
      textPane.style.opacity = "0";
      textPane.style.transform = "translateY(30px)";
      textPane.style.transition = "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
      
      visualPane.style.opacity = "0";
      visualPane.style.transform = "scale(0.9) translateY(20px)";
      visualPane.style.transition = "opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)";
    }
  });

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -10% 0px"
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const textPane = entry.target.querySelector(".story-text-pane");
        const visualPane = entry.target.querySelector(".story-visual-pane");
        
        if (textPane && visualPane) {
          textPane.style.opacity = "1";
          textPane.style.transform = "translateY(0)";
          
          visualPane.style.opacity = "1";
          visualPane.style.transform = "scale(1) translateY(0)";
        }
        // Unobserve to keep static reveal
        self.unobserve(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
}

// 6.5 SPA VIEW SWITCHING SYSTEM
function switchView(viewName, targetCategory = 'all') {
  // Select all view sections
  const sections = document.querySelectorAll('.view-section');
  
  // Hide all sections first
  sections.forEach(sec => {
    sec.classList.remove('active-view');
  });

  // Show sections based on the active view
  if (viewName === 'home') {
    const homeIds = ['hero-section', 'story-1', 'story-2', 'story-3', 'story-4', 'story-5'];
    homeIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('active-view');
    });
  } else if (viewName === 'shop') {
    const shopIds = ['marketplace-section'];
    shopIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('active-view');
    });
    
    // Update active category
    STATE.activeCategory = targetCategory;
    
    // Sync category filter tabs
    const btn = document.querySelector(`.filter-btn[data-category="${targetCategory}"]`);
    if (btn) {
      const categoryFilters = document.querySelectorAll(".filter-btn");
      categoryFilters.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
    }
    renderProducts();
  } else if (viewName === 'about') {
    const el = document.getElementById('about-us-section');
    if (el) el.classList.add('active-view');
  } else if (viewName === 'contact') {
    const contactIds = ['contact-section', 'newsletter-section'];
    contactIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('active-view');
    });
  }

  // Update active class on both desktop and mobile nav links
  const navLinks = document.querySelectorAll('.nav-links .nav-tab, .mobile-nav-links .nav-tab');
  navLinks.forEach(link => {
    if (link.getAttribute('data-view') === viewName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Reset scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function handleContactSubmit(e) {
  e.preventDefault();
  showToast("Message sent! We'll get back to you shortly.", "success");
  e.target.reset();
}

// 7. EVENT INITIALIZERS AND DOM MOUNTING
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  
  // Initialize slide-in reveals
  initScrollRevealEffects();

  // Navigation transition on scrolling
  window.addEventListener("scroll", () => {
    const nav = document.getElementById("main-nav");
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // Set up view switching for all nav tabs
  const navTabs = document.querySelectorAll(".nav-tab");
  navTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      const view = tab.getAttribute("data-view");
      switchView(view);
    });
  });

  // Set up view switching for storytelling range triggers
  const shopTriggers = document.querySelectorAll(".shop-category-trigger");
  shopTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = trigger.getAttribute("data-category") || "all";
      switchView("shop", cat);
    });
  });

  // Set up view switching for About Us triggers (e.g. Explore Benefits button in Hero)
  const aboutTriggers = document.querySelectorAll(".nav-tab-about-trigger");
  aboutTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const view = trigger.getAttribute("data-view") || "about";
      switchView(view);
    });
  });

  // Cart overlays open/close
  const drawerOverlay = document.getElementById("cart-drawer-overlay");
  const openCartBtn = document.getElementById("nav-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-drawer");

  openCartBtn.addEventListener("click", () => {
    drawerOverlay.classList.add("open");
  });

  closeCartBtn.addEventListener("click", () => {
    drawerOverlay.classList.remove("open");
  });

  drawerOverlay.addEventListener("click", (e) => {
    if (e.target === drawerOverlay) {
      drawerOverlay.classList.remove("open");
    }
  });

  // Product filters
  const categoryFilters = document.querySelectorAll(".filter-btn");
  categoryFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryFilters.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      STATE.activeCategory = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  // Quick Add handler
  document.getElementById("products-grid").addEventListener("click", (e) => {
    const addBtn = e.target.closest(".add-cart-btn");
    if (addBtn) {
      const pid = addBtn.getAttribute("data-id");
      addToCart(pid);
    }
  });

  // Cart drawer handlers (delegated)
  const cartDrawer = document.getElementById("cart-drawer");
  cartDrawer.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".cart-item-remove");
    const qtyBtn = e.target.closest(".qty-btn");

    if (removeBtn) {
      const pid = removeBtn.getAttribute("data-id");
      removeFromCart(pid);
    }

    if (qtyBtn) {
      const pid = qtyBtn.getAttribute("data-id");
      const action = qtyBtn.getAttribute("data-action");
      updateCartQty(pid, action);
    }
  });

  // Mobile hamburger navigation
  const hamburgerBtn = document.getElementById("nav-hamburger-btn");
  const mobileNavOverlay = document.getElementById("mobile-nav-overlay");
  const mobileNavCloseBtn = document.getElementById("mobile-nav-close-btn");

  function openMobileNav() {
    hamburgerBtn.classList.add("open");
    mobileNavOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileNav() {
    hamburgerBtn.classList.remove("open");
    mobileNavOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  hamburgerBtn.addEventListener("click", openMobileNav);
  mobileNavCloseBtn.addEventListener("click", closeMobileNav);

  mobileNavOverlay.addEventListener("click", (e) => {
    if (e.target === mobileNavOverlay) closeMobileNav();
  });

  document.querySelector(".mobile-nav-links").addEventListener("click", closeMobileNav);
  document.querySelector(".mobile-nav-cta-area").addEventListener("click", closeMobileNav);
  document.querySelector(".mobile-nav-header .logo").addEventListener("click", closeMobileNav);

  // Set default view on load
  switchView("home");
});

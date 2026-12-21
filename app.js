const WHATSAPP_NUMBER = "919904241695";
const COMPANY_EMAIL = "discovercropchemicals@gmail.com";

// Expose read-only catalogue tools to browsers implementing the WebMCP API.
function registerWebMcpTools() {
  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== "function") return;

  try {
    modelContext.registerTool("get_company_profile", {
      description: "Get public contact and location details for Discover Crop Chemicals.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: async () => ({
        name: "Discover Crop Chemicals",
        location: "Rajkot, Gujarat, India",
        telephone: "+91 99042 41695",
        email: COMPANY_EMAIL,
        about: "about.html",
        contact: "contact.html",
        terms: "terms.html"
      })
    });
    modelContext.registerTool("search_products", {
      description: "Search the public product catalogue by brand, formulation, or category. Does not provide application advice.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Brand, formulation, or category to find." } },
        required: ["query"],
        additionalProperties: false
      },
      execute: async ({ query }) => {
        const term = String(query || "").trim().toLowerCase();
        if (!term) return [];
        return PRODUCTS.filter((product) =>
          [product.brand, product.technical, product.category].some((value) => value.toLowerCase().includes(term))
        ).map(({ brand, technical, category, packing }) => ({ brand, technical, category, packing }));
      }
    });
  } catch (error) {
    console.warn("WebMCP tool registration failed.", error);
  }
}

registerWebMcpTools();

const PRODUCTS = [
  // Existing product entries: Insecticides (1–17)
  {
    id: 1,
    brand: "CLEAN BOLD",
    category: "Insecticides",
    technical: "Abamectin 1.9% EC",
    dose: "250 ml. per Acre",
    packing: "250 ml. | 500 ml. | 1 Ltr.",
    image: "assets/products/01-clean-bold.jpg",
    modeOfAction: "Translaminar, Contact & Stomach Acaricide-Insecticide — rapidly penetrates leaf tissue to paralyze sucking mites and leaf-mining larvae.",
    crops: ["Chilli", "Cotton", "Grapes", "Rose", "Tomato", "Brinjal", "Tea", "Ornamentals"],
    targetType: "Targeted Pests & Mites",
    targets: ["Red Spider Mites", "Yellow Mites", "Two-Spotted Mites", "Thrips", "Leaf Miners"],
    application: "Foliar spray at 250 ml per acre in 180–200 litres of water at early pest/mite appearance, ensuring uniform under-leaf coverage.",
    benefits: [
      "Strong translaminar action controls mites hiding on the underside of leaves.",
      "Fast feeding cessation protects young shoots, flowers, and fruit skin quality.",
      "Rainfast shortly after drying with extended residual mite suppression."
    ]
  },
  {
    id: 2,
    brand: "TESLA",
    category: "Insecticides",
    technical: "Acetamiprid 20% SP",
    dose: "100 gm. per Acre",
    packing: "100 gm. | 250 gm.",
    image: "assets/products/02-tesla.jpg",
    modeOfAction: "Systemic Neonicotinoid Insecticide with translaminar & contact action — disrupts insect nicotinic acetylcholine receptors causing rapid knockdown.",
    crops: ["Cotton", "Chilli", "Paddy (Rice)", "Cabbage", "Cauliflower", "Okra (Bhindi)", "Mustard", "Vegetables"],
    targetType: "Targeted Sucking Pests",
    targets: ["Aphids", "Jassids (Leafhoppers)", "Whiteflies", "Thrips", "Brown Plant Hopper (BPH)"],
    application: "Foliar spray at 50–100 gm per acre dissolved in 180–200 litres of water at initial sucking pest buildup.",
    benefits: [
      "100% water-soluble powder (SP) mixes instantly without clogging spray nozzles.",
      "Quick systemic movement protects newly emerging leaves from virus-vector whiteflies & jassids.",
      "Economical low-dose control with reliable residual protection."
    ]
  },
  {
    id: 3,
    brand: "EXTER",
    category: "Insecticides",
    technical: "Bifenthrin 10% EC",
    dose: "350 - 400 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/03-exter.jpg",
    modeOfAction: "Broad-Spectrum Contact & Stomach Pyrethroid Insecticide-Termiticide — acts on insect sodium channels for fast knockdown and repellent action.",
    crops: ["Cotton", "Paddy (Rice)", "Sugarcane", "Wheat", "Groundnut", "Soybean", "Mango", "Pulses"],
    targetType: "Targeted Pests & Termites",
    targets: ["Bollworms", "Whiteflies", "Stem Borer", "Leaf Folder", "Termites", "Sucking & Chewing Pests"],
    application: "Foliar spray at 350–400 ml per acre in 200 litres of water; for sugarcane/soil termite management, apply via soil drenching near root zone.",
    benefits: [
      "Dual capability against both foliar chewing/sucking insects and soil termites.",
      "Strong phyto-tonic sheen and firm binding to soil & leaf wax.",
      "Effective even at varied field temperatures with strong anti-feeding effect."
    ]
  },
  {
    id: 4,
    brand: "STRIKER",
    category: "Insecticides",
    technical: "Cartap Hydrochloride 50% SP",
    dose: "400 gm. per Acre",
    packing: "100 gm. | 250 gm.",
    image: "assets/products/04-striker.jpg",
    modeOfAction: "Systemic, Contact & Stomach Nereistoxin Analogue — blocks synaptic transmission in the central nervous system, causing immediate larval paralysis.",
    crops: ["Paddy (Rice)", "Cabbage", "Cauliflower", "Tomato", "Sugarcane", "Cole Crops", "Vegetables"],
    targetType: "Targeted Borer & Caterpillar Pests",
    targets: ["Yellow Stem Borer", "Rice Leaf Folder", "Diamondback Moth (DBM)", "Shoot & Fruit Borer", "Leaf Miners"],
    application: "Foliar spray at 400 gm per acre mixed in 180–200 litres of water at vegetative, tillering, or pest egg-hatching stage.",
    benefits: [
      "Controls all stages of target pests — eggs, larvae, and adults.",
      "Breaks resistance developed against conventional organophosphate and pyrethroid sprays.",
      "Preventive & curative protection against Dead Heart and White Earhead in paddy."
    ]
  },
  {
    id: 5,
    brand: "VIKRANT",
    category: "Insecticides",
    technical: "Chlorantraniliprole 0.5% + Thiamethoxam 1.0% GR",
    dose: "4 kg. per Acre",
    packing: "4 kg.",
    image: "assets/products/05-vikrant.jpg",
    modeOfAction: "Dual-Active Systemic Granular Insecticide (Diamide + Neonicotinoid) — absorbed by roots and translocated upward to stop both stem borers and sucking hoppers.",
    crops: ["Paddy (Rice)", "Sugarcane", "Maize", "Groundnut"],
    targetType: "Targeted Stem & Sucking Pests",
    targets: ["Yellow Stem Borer", "Leaf Folder", "Brown Plant Hopper (BPH)", "Green Leafhopper (GLH)", "Early Shoot Borer"],
    application: "Soil broadcast at 4 kg per acre (15–25 days after paddy transplanting or with basal/top-dress fertilizer in moist soil).",
    benefits: [
      "Complete root-to-tip protection against both chewing borers and early sucking hoppers.",
      "Promotes vigorous root growth, greener tillers, and stronger stem stand.",
      "Easy dust-free granular broadcast without needing spray labour."
    ]
  },
  {
    id: 6,
    brand: "DISCOVER 505",
    category: "Insecticides",
    technical: "Chlorpyriphos 50% + Cypermethrin 5% EC",
    dose: "350 - 400 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/06-discover-505.jpg",
    modeOfAction: "Synergistic Contact, Stomach & Vapor-Action Combination (Organophosphate + Pyrethroid) — delivers instant knockdown and deep canopy penetration.",
    crops: ["Cotton", "Paddy (Rice)", "Soybean", "Chickpea (Chana)", "Pigeonpea (Tur)", "Maize", "Cabbage", "Vegetables"],
    targetType: "Targeted Chewing & Sucking Pests",
    targets: ["American & Spotted Bollworms", "Pink Bollworm", "Spodoptera", "Stem Borer", "Leaf Folder", "Aphids", "Jassids", "Thrips"],
    application: "Foliar spray at 350–400 ml per acre in 180–200 litres of water during active larval or sucking pest infestation.",
    benefits: [
      "Dual chemistry prevents buildup of single-mode pest resistance.",
      "Vapor action reaches hidden caterpillars inside folded leaves and dense bolls.",
      "Simultaneously clears both lepidopteran caterpillars and sucking insects."
    ]
  },
  {
    id: 7,
    brand: "DUSTER",
    category: "Insecticides",
    technical: "Diafenthiuron 50% WP",
    dose: "100 gm. per Acre",
    packing: "100 gm. | 250 gm.",
    image: "assets/products/07-duster.jpg",
    modeOfAction: "Translaminar & Vapor-Phase Thiourea Insecticide-Acaricide — inhibits mitochondrial respiration in whiteflies, sucking pests, and mites.",
    crops: ["Cotton", "Chilli", "Cabbage", "Brinjal", "Cardamom", "Tomato", "Citrus", "Okra"],
    targetType: "Targeted Sucking Pests & Mites",
    targets: ["Whiteflies (Nymphs & Adults)", "Aphids", "Jassids", "Thrips", "Red & Yellow Mites", "Diamondback Moth"],
    application: "Foliar spray at 100–200 gm per acre in 200 litres of water during bright sunlight for optimal vapor activation.",
    benefits: [
      "Unique vapor + translaminar action reaches dense lower cotton and chilli canopies.",
      "Controls both adult whiteflies and immature nymphs/mites in a single spray.",
      "Safe on beneficial predatory insects when used at recommended field rates."
    ]
  },
  {
    id: 8,
    brand: "DHURANDHAR",
    category: "Insecticides",
    technical: "Emamectin Benzoate 1.9% EC",
    dose: "250 ml. per Acre",
    packing: "250 ml. | 500 ml. | 1 Ltr.",
    image: "assets/products/08-dhurandhar.jpg",
    modeOfAction: "Liquid Avermectin Stomach & Contact Larvicide — activates chloride channels in nerve cells so caterpillars stop feeding within hours.",
    crops: ["Cotton", "Soybean", "Chilli", "Chickpea (Gram)", "Pigeonpea (Tur)", "Maize", "Paddy (Rice)", "Tomato"],
    targetType: "Targeted Caterpillars & Borers",
    targets: ["Fall Armyworm", "Bollworms", "Fruit & Pod Borers", "Spodoptera (Tobacco Caterpillar)", "Leaf Folder", "Semilooper"],
    application: "Foliar spray at 250 ml per acre in 180–200 litres of water at early larval emergence or egg-hatching stage.",
    benefits: [
      "Fast-spreading liquid EC formulation covers waxy leaves and maize whorls evenly.",
      "Larvae stop feeding within 2 hours, preventing fruit, pod, and boll damage.",
      "Strong translaminar reservoir inside leaves resists wash-off."
    ]
  },
  {
    id: 9,
    brand: "RAFEL",
    category: "Insecticides",
    technical: "Emamectin Benzoate 5% SG",
    dose: "100 gm. per Acre",
    packing: "100 gm. | 250 gm. | 500 gm.",
    image: "assets/products/09-rafel.jpg",
    modeOfAction: "Water-Soluble Granular (SG) Stomach & Translaminar Larvicide — causes irreversible larval paralysis and rapid cessation of crop feeding.",
    crops: ["Cotton", "Okra (Bhindi)", "Cabbage", "Cauliflower", "Chilli", "Brinjal", "Red Gram (Tur)", "Chickpea", "Grapes"],
    targetType: "Targeted Lepidopteran Pests",
    targets: ["Bollworms", "Fruit & Shoot Borer", "Pod Borer (Helicoverpa)", "Diamondback Moth", "Thrips", "Mites", "Tea Looper"],
    application: "Foliar spray at 80–100 gm per acre dissolved thoroughly in 180–200 litres of water at first sign of larvae.",
    benefits: [
      "Premium dust-free soluble granules dissolve rapidly in field water.",
      "Highly effective against tough, multi-insecticide-resistant caterpillars.",
      "Short waiting period and IPM-compatible profile for vegetables & pulses."
    ]
  },
  {
    id: 10,
    brand: "FORCE",
    category: "Insecticides",
    technical: "Fenobucarb (BPMC) 50% EC",
    dose: "500 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/10-force.jpg",
    modeOfAction: "Fast-Knockdown Contact Carbamate Insecticide — inhibits acetylcholinesterase enzyme for immediate hopper drop in paddy fields.",
    crops: ["Paddy (Rice)", "Wheat", "Sugarcane", "Mango", "Cotton"],
    targetType: "Targeted Planthoppers & Leafhoppers",
    targets: ["Brown Plant Hopper (BPH)", "White-Backed Plant Hopper (WBPH)", "Green Leafhopper (GLH)", "Mango Hoppers", "Aphids"],
    application: "Direct spray toward the base of paddy stems/clumps at 500 ml per acre in 200 litres of water.",
    benefits: [
      "Lightning-fast contact knockdown stops 'hopper burn' outbreaks in standing paddy.",
      "Ideal rotational partner with systemic hoppericides like Pymetrozine.",
      "Proven efficacy at lower stem zones where BPH colonies congregate."
    ]
  },
  {
    id: 11,
    brand: "JACKPOT",
    category: "Insecticides",
    technical: "Fipronil 40% + Imidacloprid 40% WG",
    dose: "100 gm. per Acre",
    packing: "40 gm. | 100 gm.",
    image: "assets/products/11-jackpot.jpg",
    modeOfAction: "High-Potency Dual Systemic & Contact Insecticide (Phenylpyrazole + Neonicotinoid) — targets both GABA-gated chloride and nicotinic nerve channels.",
    crops: ["Sugarcane", "Groundnut", "Cotton", "Paddy (Rice)", "Chilli", "Onion", "Vegetables"],
    targetType: "Targeted Soil & Sucking Pests",
    targets: ["White Grubs", "Termites", "Thrips", "Jassids", "Whiteflies", "Brown Plant Hopper", "Early Shoot Borer"],
    application: "Soil drenching (100–150 gm/acre for white grubs in sugarcane & groundnut) or foliar spray (40–60 gm/acre for sucking pests).",
    benefits: [
      "Industry-benchmark protection against destructive subterranean White Grubs & Termites.",
      "Strong phytotonic root-enhancing effect produces lush green, stress-tolerant crops.",
      "Concentrated 80% total active WG formulation delivers long-duration control."
    ]
  },
  {
    id: 12,
    brand: "PRIME-70",
    category: "Insecticides",
    technical: "Imidacloprid 70% WG",
    dose: "50 gm. per Acre",
    packing: "50 gm. | 100 gm.",
    image: "assets/products/12-prime-70.jpg",
    modeOfAction: "Concentrated Systemic Neonicotinoid Granule — rapidly absorbed by foliage and roots to protect entire plant vascular tissue from sap-feeders.",
    crops: ["Cotton", "Paddy (Rice)", "Okra (Bhindi)", "Cucumber", "Chilli", "Tomato", "Mango", "Sunflower"],
    targetType: "Targeted Sucking Insects",
    targets: ["Jassids", "Aphids", "Thrips", "Whiteflies", "Brown Plant Hopper", "Mango Hoppers"],
    application: "Foliar spray at 30–50 gm per acre mixed in 180–200 litres of water at early sucking pest incidence.",
    benefits: [
      "Ultra-low dosage water-dispersible granule with zero solvent phytotoxicity.",
      "Acropetal systemic movement shields newly unfolding apical shoots.",
      "Prevents leaf curl and mosaic viral transmission caused by sucking vectors."
    ]
  },
  {
    id: 13,
    brand: "LAMSTAR",
    category: "Insecticides",
    technical: "Lambda Cyhalothrin 4.9% CS",
    dose: "250 - 300 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/13-lamstar.jpg",
    modeOfAction: "Advanced Capsule Suspension (CS) Micro-Encapsulated Pyrethroid — controlled slow release gives rapid contact knockdown without skin irritation.",
    crops: ["Cotton", "Paddy (Rice)", "Brinjal", "Tomato", "Okra", "Red Gram (Tur)", "Soybean", "Grapes", "Chilli"],
    targetType: "Targeted Chewing & Sucking Pests",
    targets: ["Bollworms", "Stem Borer", "Leaf Folder", "Shoot & Fruit Borer", "Pod Borer", "Thrips", "Flea Beetle", "Mosquito Bug"],
    application: "Foliar spray at 250–300 ml per acre in 180–200 litres of water ensuring thorough coverage of foliage and fruiting bodies.",
    benefits: [
      "Zeon-style Capsule Suspension technology protects active ingredient from UV degradation.",
      "Significantly reduced skin/eye irritation for spray operators compared to conventional EC.",
      "Longer residual insect control across vegetables, pulses, cotton, and paddy."
    ]
  },
  {
    id: 14,
    brand: "TANDAV",
    category: "Insecticides",
    technical: "Novaluron 5.25% + Indoxacarb 4.5% SC",
    dose: "100 gm. per Acre",
    packing: "250 ml. | 500 ml.",
    image: "assets/products/14-tandav.jpg",
    modeOfAction: "Dual-Mode Suspension Concentrate (Chitin Synthesis Inhibitor IGR + Sodium Channel Blocker) — halts larval feeding immediately and blocks molting.",
    crops: ["Tomato", "Soybean", "Chilli", "Pigeonpea (Tur)", "Chickpea (Chana)", "Black Gram (Urad)", "Cotton", "Groundnut"],
    targetType: "Targeted Caterpillars & Pod Borers",
    targets: ["Helicoverpa Fruit & Pod Borer", "Spodoptera Litura (Armyworm)", "Semiloopers", "Maruca Spotted Pod Borer", "Leaf Folders"],
    application: "Foliar spray in 180–200 litres of water per acre at flower initiation or early caterpillar/egg appearance.",
    benefits: [
      "Two distinct modes of action eliminate tough, resistant caterpillar populations.",
      "Stops larval feeding within hours while preventing next-generation pupation.",
      "Excellent rainfastness and crop safety on flowers, pods, and tender fruits."
    ]
  },
  {
    id: 15,
    brand: "ULTRA 404",
    category: "Insecticides",
    technical: "Profenophos 40% + Cypermethrin 4% EC",
    dose: "500 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/15-ultra-404.jpg",
    modeOfAction: "Broad-Spectrum Translaminar, Ovicidal & Contact Insecticide — combines organophosphate egg-kill power with pyrethroid larval knockdown.",
    crops: ["Cotton", "Soybean", "Chilli", "Pigeonpea (Tur)", "Chickpea", "Maize", "Groundnut", "Vegetables"],
    targetType: "Targeted Bollworms & Sucking Pests",
    targets: ["Pink, Spotted & American Bollworms", "Girdle Beetle", "Semilooper", "Tobacco Caterpillar", "Aphids", "Jassids", "Thrips", "Whiteflies"],
    application: "Foliar spray at 400–500 ml per acre in 200 litres of water during vegetative to boll/pod formation stage.",
    benefits: [
      "Strong ovicidal action destroys insect eggs before caterpillars hatch.",
      "Translaminar penetration reaches larvae feeding beneath leaf surfaces.",
      "Trusted all-round cotton and soybean crop protector."
    ]
  },
  {
    id: 16,
    brand: "KAVACH",
    category: "Insecticides",
    technical: "Pymetrozine 50% WG",
    dose: "120 gm. per Acre",
    packing: "120 gm. | 250 gm.",
    image: "assets/products/16-kavach.jpg",
    modeOfAction: "Selective Systemic Pyridine Azomethine Chordotonal Organ Modulator — permanently paralyzes the sucking pump of planthoppers within minutes.",
    crops: ["Paddy (Rice)", "Mango", "Cotton", "Vegetables"],
    targetType: "Targeted Planthoppers",
    targets: ["Brown Plant Hopper (BPH)", "White-Backed Plant Hopper (WBPH)", "Green Leafhopper (GLH)", "Mango Hoppers"],
    application: "Foliar spray at 120 gm per acre in 200 litres of water, directing spray nozzles toward the lower base of rice hills.",
    benefits: [
      "Immediate cessation of sap feeding prevents hopper burn and lodging in paddy.",
      "Reduces egg-laying capacity of female hoppers, suppressing resurgence.",
      "Highly selective and safe to natural predators like spiders and mirid bugs."
    ]
  },
  {
    id: 17,
    brand: "COVER 25",
    category: "Insecticides",
    technical: "Thiamethoxam 25% WG",
    dose: "100 - 150 gm. per Acre",
    packing: "100 gm. | 250 gm. | 500 gm.",
    image: "assets/products/17-cover-25.jpg",
    modeOfAction: "Fast-Uptake Second-Generation Systemic Neonicotinoid — rapidly translocates through xylem to shield stems, leaves, and new shoots.",
    crops: ["Paddy (Rice)", "Cotton", "Wheat", "Mustard", "Mango", "Citrus", "Tomato", "Brinjal", "Okra", "Cumin", "Potato"],
    targetType: "Targeted Sucking Pests",
    targets: ["Aphids", "Jassids", "Thrips", "Whiteflies", "Brown Plant Hopper", "Stem Fly", "Psyllids", "Mosquito Bug"],
    application: "Foliar spray at 80–150 gm per acre in 180–200 litres of water or soil drenching around root zone.",
    benefits: [
      "Quickly absorbed into plant sap — high rainfastness and long residual protection.",
      "Enhances plant vigor, greener foliage, and root development under field stress.",
      "Free-flowing water-dispersible granules dissolve cleanly with zero dust."
    ]
  },

  // Existing product entries: Fungicides (18–25)
  {
    id: 18,
    brand: "AZO-D",
    category: "Fungicides",
    technical: "Azoxystrobin 23% SC",
    dose: "150 - 200 ml. per Acre",
    packing: "100 ml. | 250 ml.",
    image: "assets/products/18-azo-d.jpg",
    modeOfAction: "Broad-Spectrum Systemic & Translaminar Strobilurin (QoI) Fungicide — inhibits mitochondrial respiration of fungi, stopping spore germination and mycelial growth.",
    crops: ["Grapes", "Chilli", "Mango", "Tomato", "Potato", "Paddy (Rice)", "Cumin (Jeera)", "Cucurbits", "Pomegranate", "Onion"],
    targetType: "Targeted Fungal Diseases",
    targets: ["Downy Mildew", "Powdery Mildew", "Anthracnose (Fruit Rot)", "Early & Late Blight", "Leaf Spot", "Sheath Blight", "Rust"],
    application: "Preventive or early curative foliar spray at 150–200 ml per acre in 200 litres of water.",
    benefits: [
      "Controls all four major classes of plant pathogenic fungi in a single molecule.",
      "Boosts photosynthesis and 'greening effect' for plump, export-grade harvest quality.",
      "Protects new leaf growth via systemic & translaminar redistribution."
    ]
  },
  {
    id: 19,
    brand: "FUNGI COVER",
    category: "Fungicides",
    technical: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC",
    dose: "150 ml. per Acre",
    packing: "100 ml. | 250 ml.",
    image: "assets/products/19-fungi-cover.jpg",
    modeOfAction: "Dual-Systemic Preventive & Eradicant Fungicide (Strobilurin + Triazole) — combines spore-shielding protection with deep curative sterol-inhibition.",
    crops: ["Paddy (Rice)", "Chilli", "Tomato", "Cotton", "Onion", "Wheat", "Maize", "Sugarcane", "Turmeric", "Groundnut"],
    targetType: "Targeted Fungal Diseases",
    targets: ["Sheath Blight & Rice Blast", "Anthracnose / Dieback", "Powdery Mildew", "Early & Late Blight", "Purple Blotch", "Yellow Rust", "Grey Mildew"],
    application: "Foliar spray at 150–200 ml per acre in 200 litres of water at disease onset or critical flowering/fruiting stage.",
    benefits: [
      "Two complementary systemic modes deliver both preventive shield and curative kickback.",
      "Improves grain filling in paddy/wheat and fruit shine in chilli, tomato, and onion.",
      "Built-in resistance management for high-value horticulture and field crops."
    ]
  },
  {
    id: 20,
    brand: "HEXA-D",
    category: "Fungicides",
    technical: "Hexaconazole 5% SC",
    dose: "300 - 400 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/20-hexa-d.jpg",
    modeOfAction: "Systemic Triazole Ergosterol Biosynthesis Inhibitor — stops fungal cell membrane formation with protective, curative, and antisporulant activity.",
    crops: ["Paddy (Rice)", "Groundnut", "Mango", "Grapes", "Apple", "Soybean", "Tea", "Pulses", "Vegetables"],
    targetType: "Targeted Fungal Diseases",
    targets: ["Sheath Blight", "Powdery Mildew", "Tikka Leaf Spot", "Rust", "Scab", "Blister Blight", "Cercospora Leaf Spot"],
    application: "Foliar spray at 300–400 ml per acre in 200 litres of water when initial lesions appear on lower leaves/sheaths.",
    benefits: [
      "Fine water-based Suspension Concentrate (SC) prevents leaf scorching and improves coverage.",
      "Keeps flag leaves green and healthy in paddy and groundnut for heavier grain/pod weight.",
      "Highly cost-effective systemic control of sheath blight and powdery mildew."
    ]
  },
  {
    id: 21,
    brand: "TEJAS",
    category: "Fungicides",
    technical: "Metalaxyl 8% + Mancozeb 64% WP",
    dose: "1 kg. per Acre",
    packing: "500 gm. | 1 Kg.",
    image: "assets/products/21-tejas.jpg",
    modeOfAction: "Systemic + Multi-Site Contact Fungicide — Metalaxyl cures internal Oomycete infection from inside while Mancozeb forms an external protective Zinc/Manganese shield.",
    crops: ["Potato", "Tomato", "Grapes", "Mustard", "Black Pepper", "Pearl Millet (Bajra)", "Cucurbits", "Onion", "Nursery Crops"],
    targetType: "Targeted Oomycete & Blight Diseases",
    targets: ["Late Blight", "Downy Mildew", "Damping Off", "White Rust", "Phytophthora Foot & Root Rot", "Leaf Blight"],
    application: "Foliar spray at 500 gm – 1 kg per acre in 200 litres of water, or soil drenching in vegetable nurseries against damping-off.",
    benefits: [
      "Gold-standard protection during cloudy, humid, and rainy blight weather.",
      "Systemic movement protects new shoots grown after spraying.",
      "Supplies beneficial Zinc and Manganese trace nutrition to crop foliage."
    ]
  },
  {
    id: 22,
    brand: "DEFENDER",
    category: "Fungicides",
    technical: "Propiconazole 25% EC",
    dose: "200 ml. per Acre",
    packing: "250 ml. | 500 ml.",
    image: "assets/products/22-defender.jpg",
    modeOfAction: "Broad-Spectrum Systemic Triazole Fungicide — rapidly absorbed within 1 hour of spray to arrest fungal haustoria and spore development.",
    crops: ["Wheat", "Paddy (Rice)", "Groundnut", "Soybean", "Banana", "Cotton", "Coffee", "Tea"],
    targetType: "Targeted Fungal Diseases",
    targets: ["Yellow, Brown & Black Rust", "Karnal Bunt", "Sheath Blight", "False Smut (Lakshmi Disease)", "Sigatoka Leaf Spot", "Tikka Disease"],
    application: "Foliar spray at 200 ml per acre in 200 litres of water at boot-leaf/panicle emergence or early rust/blight appearance.",
    benefits: [
      "Proven defense against False Smut & Dirty Panicle in paddy and Rusts in wheat.",
      "Quick foliar absorption ensures reliable protection even during monsoon showers.",
      "Delivers cleaner, brighter, disease-free grains at harvest."
    ]
  },
  {
    id: 23,
    brand: "SIKANDAR",
    category: "Fungicides",
    technical: "Sulphur 40% SC",
    dose: "250 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/23-sikandar.jpg",
    modeOfAction: "Triple-Action Flowable Liquid Contact Fungicide, Miticide & Secondary Plant Nutrient — micronized sulphur particles provide uniform leaf coverage and vapor action.",
    crops: ["Grapes", "Mango", "Cumin (Jeera)", "Groundnut", "Mustard", "Soybean", "Pulses", "Pea", "Apple", "Roses"],
    targetType: "Targeted Diseases, Mites & Nutrition",
    targets: ["Powdery Mildew", "Scab", "Tikka Leaf Spot", "Red & Yellow Mites", "Sulphur Deficiency (Yellowing)"],
    application: "Foliar spray at 250–500 ml per acre in 200 litres of water (spray during cooler morning or evening hours).",
    benefits: [
      "Dust-free liquid SC suspension mixes effortlessly without settling in the spray tank.",
      "Micron-sized particles stick firmly to leaves without scorching tender foliage.",
      "Boosts oil content in oilseeds (groundnut, mustard, soybean) and crop winter hardiness."
    ]
  },
  {
    id: 24,
    brand: "JUPITER",
    category: "Fungicides",
    technical: "Tebuconazole 10% + Sulphur 65% WG",
    dose: "350 - 400 gm. per Acre",
    packing: "250 gm. | 500 gm.",
    image: "assets/products/24-jupiter.jpg",
    modeOfAction: "Triple-Benefit Systemic + Contact + Vapor WG Fungicide — Tebuconazole eradicates deep-seated infection while Sulphur provides multi-site contact, mite suppression, and nutrition.",
    crops: ["Chilli", "Soybean", "Groundnut", "Cumin (Jeera)", "Mango", "Grapes", "Pulses", "Onion", "Garlic"],
    targetType: "Targeted Fungal Diseases",
    targets: ["Powdery Mildew", "Fruit Rot (Anthracnose)", "Leaf Spot", "Pod Blight", "Rust", "Mite Suppression"],
    application: "Foliar spray at 350–500 gm per acre mixed in 200 litres of water at flowering/podding or early disease symptoms.",
    benefits: [
      "Instant dispersion in water with zero dust and superior leaf adhesion.",
      "Prevents flower & fruit drop caused by powdery mildew and anthracnose in chilli & mango.",
      "Enhances green foliage, pod filling, and seed oil/luster quality."
    ]
  },
  {
    id: 25,
    brand: "MERCURY",
    category: "Fungicides",
    technical: "Tricyclazole 75% WP",
    dose: "120 gm. per Acre",
    packing: "120 gm.",
    image: "assets/products/25-mercury.jpg",
    modeOfAction: "Specialized Systemic Melanin Biosynthesis Inhibitor — prevents Rice Blast fungus (*Pyricularia oryzae*) from penetrating rice leaves and panicle necks.",
    crops: ["Paddy (Rice)"],
    targetType: "Targeted Paddy Blast Diseases",
    targets: ["Leaf Blast", "Node Blast", "Neck Blast (Rotten Neck)", "Collar Blast"],
    application: "Foliar spray at 120 gm per acre in 200 litres of water at tillering stage and repeat at boot/panicle emergence stage.",
    benefits: [
      "Absorbed within 1 hour by paddy leaves and stems — unaffected by monsoon rain.",
      "Protects the panicle neck to prevent chaffy grains and broken rice during milling.",
      "Long systemic residual protection for higher paddy grain weight and shine."
    ]
  },

  // Existing product entries: Herbicides (26–29)
  {
    id: 26,
    brand: "RICECOVER",
    category: "Herbicides",
    technical: "Bispyribac Sodium 10% W/V SC",
    dose: "100 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/26-ricecover.jpg",
    modeOfAction: "Selective Post-Emergence Systemic ALS-Inhibitor Herbicide — absorbed by weed foliage and roots, stopping weed growth immediately while keeping rice completely safe.",
    crops: ["Transplanted Paddy", "Direct-Seeded Rice (DSR)", "Paddy Nurseries"],
    targetType: "Targeted Grassy, Sedge & Broadleaf Weeds",
    targets: ["Echinochloa crus-galli (Swank / Jungli Rice)", "Echinochloa colonum", "Cyperus difformis (Motha / Sedges)", "Ischaemum rugosum", "Commelina & Broadleaf Weeds"],
    application: "Drain standing water and spray 80–100 ml per acre in 120–150 litres of water at 2–4 leaf stage of weeds (15–25 days after sowing/transplanting); re-irrigate after 48 hours.",
    benefits: [
      "One-shot post-emergence control of major grasses, sedges, and broadleaf weeds in rice.",
      "Wide application window (12–25 days) with high selectivity and safety to paddy crop.",
      "Eliminates costly manual weeding labour and frees nutrients for rice tillering."
    ]
  },
  {
    id: 27,
    brand: "RUNOUT",
    category: "Herbicides",
    technical: "Paraquat Dichloride 24% SL",
    dose: "1 Ltr. per Acre",
    packing: "500 ml. | 1 Ltr. | 5 Ltr. | 20 Ltr.",
    image: "assets/products/27-runout.jpg",
    modeOfAction: "Fast-Acting Non-Selective Contact Herbicide — disrupts photosynthesis in green weed tissue in sunlight, desiccating weeds within hours without harming underground crop roots.",
    crops: ["Tea", "Potato", "Cotton (Directed Inter-row)", "Sugarcane", "Rubber", "Grapes & Orchards", "Bunds & Non-Crop Areas", "Zero-Tillage Pre-Sowing"],
    targetType: "Targeted Annual & Perennial Green Weeds",
    targets: ["Broadleaf Weeds", "Annual & Perennial Grasses", "Sedges", "Inter-Row Orchard & Bund Weeds"],
    application: "Directed spray using a protective hood at 800 ml – 1 Ltr per acre in 150–200 litres of clean (non-muddy) water onto actively growing weeds.",
    benefits: [
      "Visible weed burn-down within 2–4 hours under bright sunlight.",
      "Inactivated immediately on contact with soil — zero soil residue for next crop.",
      "Rainfast within 30 minutes of application; preserves soil structure by avoiding deep tillage."
    ]
  },
  {
    id: 28,
    brand: "PRETIGUARD",
    category: "Herbicides",
    technical: "Pretilachlor 50% EC",
    dose: "1 Ltr. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/28-pretiguard.jpg",
    modeOfAction: "Selective Pre-Emergence Chloroacetamide Herbicide — inhibits cell division in germinating weed shoots, preventing weeds from emerging in transplanted paddy.",
    crops: ["Transplanted Paddy (Rice)"],
    targetType: "Targeted Germinating Paddy Weeds",
    targets: ["Echinochloa spp. (Barnyard Grass)", "Leptochloa chinensis", "Cyperus iria & Cyperus difformis (Sedges)", "Fimbristylis", "Ludwigia & Eclipta"],
    application: "Apply 500–600 ml (up to 1 Ltr in heavy soils) per acre within 0–4 days of paddy transplanting in 2–3 cm standing water (spray or mix with 20 kg sand for broadcast).",
    benefits: [
      "Stops weed competition from Day 1 so transplanted seedlings establish maximum tillers.",
      "Completely safe on young transplanted rice without stunting or yellowing.",
      "Convenient sand-mix broadcast or flat-fan spray options."
    ]
  },
  {
    id: 29,
    brand: "ROOTHALT",
    category: "Herbicides",
    technical: "Pyrazosulfuron Ethyl 10% WP",
    dose: "80 gm. per Acre",
    packing: "80 gm.",
    image: "assets/products/29-roothalt.jpg",
    modeOfAction: "Low-Dose Selective Systemic Pre- & Early Post-Emergence Sulfonylurea Herbicide — absorbed through roots and shoots of sedges and broadleaf weeds.",
    crops: ["Transplanted Paddy (Rice)", "Direct-Seeded Rice (DSR)", "Paddy Nurseries"],
    targetType: "Targeted Broadleaf Weeds & Sedges",
    targets: ["Cyperus iria & Cyperus rotundus (Motha)", "Fimbristylis", "Scirpus", "Marsilea quadrifolia", "Monochoria", "Alternanthera & Eclipta"],
    application: "Apply single 80 gm pack per acre within 3–7 days after transplanting/sowing by spraying in 150 litres water or mixing with sand/urea in moist soil.",
    benefits: [
      "Ultra-convenient single 80 gm per-acre pack — easy measurement and handling.",
      "Outstanding control of stubborn sedges (Motha) and aquatic broadleaf weeds.",
      "Long residual soil activity keeps paddy fields clean during critical early growth."
    ]
  },

  // Existing product entries: Plant Growth Regulators (30–31)
  {
    id: 30,
    brand: "GIB PLUS",
    category: "PGR",
    technical: "Gibberellic Acid 0.001% L",
    dose: "300 ml. per Acre",
    packing: "500 ml. | 1 Ltr.",
    image: "assets/products/30-gib-plus.jpg",
    modeOfAction: "Synergistic Liquid Plant Growth Regulator — stimulates natural gibberellin hormone pathways, cell elongation, photosynthesis, and nutrient mobilization.",
    crops: ["Paddy (Rice)", "Cotton", "Sugarcane", "Groundnut", "Grapes", "Banana", "Cabbage", "Cauliflower", "Onion", "Brinjal", "Chilli", "Vegetables"],
    targetType: "Targeted Crop Growth Stages & Benefits",
    targets: ["Vigorous Vegetative Growth", "Profuse Flowering", "Reduced Flower & Boll Drop", "Larger Fruit / Boll / Bunch Size", "Stress Recovery"],
    application: "Foliar spray at 250–300 ml per acre in 180–200 litres of water during vegetative stage and repeat at pre-flowering / fruit-setting stage.",
    benefits: [
      "Ready-to-mix liquid formulation — no separate alcohol solvent needed.",
      "Enhances nutrient uptake, greener canopy, and uniform fruit/grain size.",
      "Compatible with most standard foliar fertilizers and crop protection sprays."
    ]
  },
  {
    id: 31,
    brand: "NUTRITION",
    category: "PGR",
    technical: "Gibberellic Acid 0.186% SP",
    dose: "50 gm. per Acre",
    packing: "100 gm.",
    image: "assets/products/31-nutrition.jpg",
    modeOfAction: "Water-Soluble Powder Plant Growth Hormone (SP) — accelerates cell division, stem/internode elongation, flowering synchronization, and fruit retention.",
    crops: ["Cotton", "Paddy (Rice)", "Sugarcane", "Tomato", "Okra (Bhindi)", "Brinjal", "Potato", "Grapes", "Citrus", "Horticulture Crops"],
    targetType: "Targeted Crop Growth Stages & Benefits",
    targets: ["Flower Retention", "Boll Size & Lint Quality (Cotton)", "Internode Elongation (Sugarcane)", "Panicle Emergence (Paddy)", "Seed Dormancy Breaking"],
    application: "Foliar spray at 50 gm per acre dissolved directly in 180–200 litres of clean water at square/flower initiation and early boll/fruit development.",
    benefits: [
      "Dissolves directly in plain water — quick, hassle-free tank preparation.",
      "Significantly reduces square, flower, and young fruit shedding.",
      "Boosts marketable yield, fruit luster, and cotton fiber strength."
    ]
  },
  // New products added from the product images provided.
  {
    "id": 32,
    "brand": "MICRO-71",
    "category": "Herbicides",
    "technical": "Ammonium Salt of Glyphosate 71% SG",
    "dose": "Refer to the approved product label.",
    "packing": "100 gm.",
    "image": "assets/products/32-micro-71.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 33,
    "brand": "MAGIC+",
    "category": "Fungicides",
    "technical": "Carbendazim 12% + Mancozeb 63% WP",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/33-magic.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 34,
    "brand": "SHAKTIMAN",
    "category": "Insecticides",
    "technical": "Chlorantraniliprole 0.4% GR",
    "dose": "Refer to the approved product label.",
    "packing": "4 kg.",
    "image": "assets/products/34-shaktiman.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 35,
    "brand": "DISCO",
    "category": "Fungicides",
    "technical": "Thiophanate Methyl 70% WP",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/35-disco.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 36,
    "brand": "FINISHER",
    "category": "Herbicides",
    "technical": "Metribuzin 70% WP",
    "dose": "Refer to the approved product label.",
    "packing": "250 gm.",
    "image": "assets/products/36-finisher.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 37,
    "brand": "ALTROZ",
    "category": "Herbicides",
    "technical": "Atrazine 50% WP",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/37-altroz.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 38,
    "brand": "BLUE STAR",
    "category": "Fungicides",
    "technical": "Copper Oxychloride 50% WG",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/38-blue-star.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 39,
    "brand": "CALERIO",
    "category": "Fungicides",
    "technical": "Carbendazim 50% WP",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/39-calerio.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 40,
    "brand": "SULPHUR-D",
    "category": "Fungicides",
    "technical": "Sulphur 80% WDG",
    "dose": "Refer to the approved product label.",
    "packing": "3 kg.",
    "image": "assets/products/40-sulphur-d.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 41,
    "brand": "MAGESTIC",
    "category": "Fungicides",
    "technical": "Mancozeb 75% WP",
    "dose": "Refer to the approved product label.",
    "packing": "500 gm.",
    "image": "assets/products/41-magestic.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 42,
    "brand": "SINGHAM",
    "category": "Herbicides",
    "technical": "Tembotrione 34.4% SC",
    "dose": "Refer to the approved product label.",
    "packing": "115 ml.",
    "image": "assets/products/42-singham.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 43,
    "brand": "SECURE",
    "category": "Fungicides",
    "technical": "Azoxystrobin 11% + Tebuconazole 18.3% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/43-secure.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 44,
    "brand": "DRAGON",
    "category": "Fungicides",
    "technical": "Tebuconazole 50% + Trifloxystrobin 25% WG",
    "dose": "Refer to the approved product label.",
    "packing": "100 gm.",
    "image": "assets/products/44-dragon.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 45,
    "brand": "ARENA",
    "category": "Insecticides",
    "technical": "Indoxacarb 14.5% + Acetamiprid 7.7% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/45-arena.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 46,
    "brand": "NUTRI PLUS",
    "category": "PGR",
    "technical": "Nitrobenzene 20% EW",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/46-nutri-plus.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 47,
    "brand": "STROM",
    "category": "Herbicides",
    "technical": "2,4-D Amine Salt 58% SL",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/47-strom.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 48,
    "brand": "BOUNCER",
    "category": "Herbicides",
    "technical": "Pendimethalin 30% EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/48-bouncer.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 49,
    "brand": "SULTAN",
    "category": "PGR",
    "technical": "Paclobutrazol 23% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/49-sultan.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 50,
    "brand": "LOCKDOWN",
    "category": "PGR",
    "technical": "Paclobutrazol 40% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/50-lockdown.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 51,
    "brand": "THUNDER",
    "category": "Insecticides",
    "technical": "Thiamethoxam 12.6% + Lambda Cyhalothrin 9.5% ZC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/51-thunder.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 52,
    "brand": "IMPACT",
    "category": "Insecticides",
    "technical": "Imidacloprid 30.5% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/52-impact.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 53,
    "brand": "VIBRIO",
    "category": "Fungicides",
    "technical": "Validamycin 3% L",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/53-vibrio.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 54,
    "brand": "MAJOR",
    "category": "Insecticides",
    "technical": "Imidacloprid 17.8% SL",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/54-major.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 55,
    "brand": "DHANUSH",
    "category": "Insecticides",
    "technical": "Chlorantraniliprole 18.5% SC",
    "dose": "Refer to the approved product label.",
    "packing": "150 ml.",
    "image": "assets/products/55-dhanush.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 56,
    "brand": "WINNER",
    "category": "Insecticides",
    "technical": "Azadirachtin 1% (10,000 ppm min.) EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/56-winner.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 57,
    "brand": "SAMRAT",
    "category": "Insecticides",
    "technical": "Chlorantraniliprole 9.3% + Lambda-cyhalothrin 4.6% ZC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/57-samrat.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 58,
    "brand": "TWINSTAR",
    "category": "Insecticides",
    "technical": "Dinotefuran 15% + Pymetrozine 45% WG",
    "dose": "Refer to the approved product label.",
    "packing": "250 gm.",
    "image": "assets/products/58-twinstar.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 59,
    "brand": "CROWN",
    "category": "Insecticides",
    "technical": "Dinotefuran 20% SG",
    "dose": "Refer to the approved product label.",
    "packing": "250 gm.",
    "image": "assets/products/59-crown.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 60,
    "brand": "GOLDI",
    "category": "Herbicides",
    "technical": "Oxyfluorfen 23.5% EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/60-goldi.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 61,
    "brand": "TARGO",
    "category": "Herbicides",
    "technical": "Quizalofop-ethyl 10% EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/61-targo.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 62,
    "brand": "GLOSTER",
    "category": "Insecticides",
    "technical": "Chlorpyrifos 50% EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/62-gloster.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 63,
    "brand": "RANGER",
    "category": "Insecticides",
    "technical": "Tolfenpyrad 15% EC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/63-ranger.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 64,
    "brand": "GLY ZONE",
    "category": "Herbicides",
    "technical": "Glyphosate 41% SL",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/64-gly-zone.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 65,
    "brand": "SPARROW",
    "category": "Insecticides",
    "technical": "Diafenthiuron 47.8% SC",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/65-sparrow.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  },
  {
    "id": 66,
    "brand": "U-TURN",
    "category": "Herbicides",
    "technical": "Glufosinate Ammonium 13.5% SL",
    "dose": "Refer to the approved product label.",
    "packing": "1 Ltr.",
    "image": "assets/products/66-u-turn.jpg",
    "modeOfAction": "See the approved product label for product-specific information.",
    "crops": [],
    "targetType": "Product information",
    "targets": [],
    "application": "Use only as directed on the approved product label. Confirm approved crop uses, permissions, and availability with the company.",
    "benefits": []
  }
];

function buildWhatsAppUrl(product) {
  const msg =
    `Hello Discover Crop Chemicals,\n` +
    `I would like to inquire about:\n` +
    `• Brand: *${product.brand}*\n` +
    `• Technical: ${product.technical}\n` +
    `• Segment: ${product.category}\n` +
    `• Packing: ${product.packing}\n` +
    `Please share order & dealership details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

const productsGrid = document.getElementById("productsGrid");
if (productsGrid) {
let requestedCategory = new URLSearchParams(window.location.search).get("category") || "All";
let activeCategory = ["All", "Insecticides", "Fungicides", "Herbicides", "PGR"].includes(requestedCategory)
  ? requestedCategory
  : "All";
let productQuery = "";

const productTabs = document.querySelectorAll("#productTabs .filter-tab");
const productSearch = document.getElementById("productSearch");
const clearSearch = document.getElementById("clearSearch");

// Render Product Cards
function renderProducts() {
  const q = productQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      !q ||
      p.brand.toLowerCase().includes(q) ||
      p.technical.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.crops.some((c) => c.toLowerCase().includes(q)) ||
      p.targets.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matching formulations found</h3>
        <p style="color:var(--slate-500); margin:8px 0 18px;">Try searching by brand name, technical ingredient, crop (e.g., Cotton, Paddy), or pest/disease.</p>
        <button class="btn btn-outline btn-sm" id="resetCatalogBtn">Show All 66 Products</button>
      </div>
    `;
    document.getElementById("resetCatalogBtn")?.addEventListener("click", () => {
      activeCategory = "All";
      productQuery = "";
      productSearch.value = "";
      clearSearch.style.display = "none";
      productTabs.forEach((b) => b.classList.toggle("active", b.dataset.category === "All"));
      renderProducts();
    });
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (p) => `
        <article class="product-card">
          <div class="product-card-top">
            <span class="cat-badge cat-${p.category}">${p.category}</span>
            <img src="${p.image}" alt="${p.brand} - ${p.technical}" loading="lazy" />
          </div>
          <div class="product-card-body">
            <h3>${p.brand}</h3>
            <p class="tech-name">${p.technical}</p>

            <div class="card-actions">
              <button type="button" class="btn btn-navy btn-sm" data-open-modal="${p.id}">
                View Details
              </button>
              <a href="${buildWhatsAppUrl(p)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                Inquire Now
              </a>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

// Product Full Agronomic Datasheet Modal
const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === Number(productId));
  if (!p) return;

  const packBadges = p.packing
    .split("|")
    .map(
      (pack) =>
        `<span style="display:inline-block; padding:6px 12px; border-radius:8px; background:var(--slate-100); border:1px solid var(--slate-200); font-weight:700; font-size:0.82rem; color:var(--navy-900);">${pack.trim()}</span>`
    )
    .join("");

  const cropTags = p.crops
    .map((c) => `<span class="crop-tag">${c}</span>`)
    .join("");

  const targetTags = p.targets
    .map((t) => `<span class="target-tag">${t}</span>`)
    .join("");

  const benefitItems = p.benefits
    .map((b) => `<li>${b}</li>`)
    .join("");

  modalContent.innerHTML = `
    <div class="modal-body-grid">
      <div class="modal-left-col">
        <div class="modal-img-box">
          <img src="${p.image}" alt="${p.brand} - ${p.technical}" />
        </div>

        <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:12px; padding:14px;">
          <span class="agro-label" style="margin-bottom:8px;">Available Pack Sizes</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">${packBadges}</div>
        </div>

        <div style="display:grid; gap:8px;">
          <a href="${buildWhatsAppUrl(p)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" style="width:100%;">
            Inquire on WhatsApp
          </a>
          <a href="tel:+919904241695" class="btn btn-outline btn-sm" style="width:100%;">
            Call +91 99042 41695
          </a>
        </div>
      </div>

      <div>
        <span class="cat-badge cat-${p.category}" style="position:static; display:inline-block; margin-bottom:8px;">${p.category}</span>
        <h3 id="modalTitle" style="font-size:1.75rem; margin-bottom:4px;">${p.brand}</h3>
        <p style="color:var(--red-600); font-weight:700; margin-bottom:14px; font-size:1rem;">Technical: ${p.technical}</p>

        <div class="mode-box">
          <strong>Mode of Action:</strong> ${p.modeOfAction}
        </div>

        ${p.crops.length ? `<div class="agro-section">
          <span class="agro-label">Targeted Crops</span>
          <div class="tag-cloud">${cropTags}</div>
        </div>` : ""}

        ${p.targets.length ? `<div class="agro-section">
          <span class="agro-label">${p.targetType}</span>
          <div class="tag-cloud">${targetTags}</div>
        </div>` : ""}

        <div class="prod-specs" style="grid-template-columns: 1fr 1fr; gap:12px; padding:14px; margin-bottom:16px;">
          <div>
            <span>Recommended Dose</span>
            <strong>${p.dose}</strong>
          </div>
          <div>
            <span>Available Packings</span>
            <strong>${p.packing}</strong>
          </div>
          <div style="grid-column: 1 / -1; border-top: 1px solid var(--slate-200); padding-top:8px;">
            <span>Application Method &amp; Field Guidance</span>
            <strong style="font-weight:600; color:var(--slate-700);">${p.application}</strong>
          </div>
        </div>

        ${p.benefits.length ? `<div class="agro-section" style="margin-bottom:0;">
          <span class="agro-label">Key Features &amp; Farmer Benefits</span>
          <ul class="benefits-list">
            ${benefitItems}
          </ul>
        </div>` : ""}
      </div>
    </div>
  `;

  productModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  productModal.classList.remove("open");
  document.body.style.overflow = "";
}

productsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-modal]");
  if (btn) {
    openProductModal(btn.dataset.openModal);
  }
});

modalClose.addEventListener("click", closeProductModal);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && productModal.classList.contains("open")) {
    closeProductModal();
  }
});

// Product Filter & Search Listeners
productTabs.forEach((tab) => {
  tab.classList.toggle("active", tab.dataset.category === activeCategory);
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;
    productTabs.forEach((b) => b.classList.toggle("active", b === tab));
    renderProducts();
  });
});

productSearch.addEventListener("input", (e) => {
  productQuery = e.target.value;
  clearSearch.style.display = productQuery ? "block" : "none";

  // Text searches always start from the full catalogue, regardless of the previously selected category.
  if (productQuery.trim()) {
    activeCategory = "All";
    productTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.category === "All"));
  }

  renderProducts();
});

clearSearch.addEventListener("click", () => {
  productQuery = "";
  productSearch.value = "";
  clearSearch.style.display = "none";
  renderProducts();
});

// Footer segment quick jump
document.querySelectorAll("[data-jump-cat]").forEach((link) => {
  link.addEventListener("click", () => {
    const cat = link.dataset.jumpCat;
    activeCategory = cat;
    productTabs.forEach((b) => b.classList.toggle("active", b.dataset.category === cat));
    renderProducts();
  });
});

renderProducts();
}

// Inquiry Form -> Direct WhatsApp & Email (Zero Backend Required)
const inquiryForm = document.getElementById("inquiryForm");
const sendEmailBtn = document.getElementById("sendEmailBtn");

if (inquiryForm && sendEmailBtn) {

function collectFormPayload() {
  const name = document.getElementById("inqName").value.trim();
  const firm = document.getElementById("inqFirm").value.trim();
  const phone = document.getElementById("inqPhone").value.trim();
  const location = document.getElementById("inqLocation").value.trim();
  const subject = document.getElementById("inqSubject").value;
  const message = document.getElementById("inqMessage").value.trim();
  return { name, firm, phone, location, subject, message };
}

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = collectFormPayload();
  const text =
    `*New Website Inquiry — Discover Crop Chemicals*\n\n` +
    `• *Name:* ${data.name}\n` +
    `• *Firm Name:* ${data.firm}\n` +
    `• *Phone:* ${data.phone}\n` +
    `• *City / State:* ${data.location}\n` +
    `• *Purpose:* ${data.subject}\n` +
    (data.message ? `• *Details:* ${data.message}\n` : "");

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener"
  );
});

sendEmailBtn.addEventListener("click", () => {
  if (!inquiryForm.reportValidity()) return;
  const data = collectFormPayload();
  const subject = `Inquiry: ${data.subject} - ${data.firm}`;
  const body =
    `Hello Discover Crop Chemicals,\n\n` +
    `Name: ${data.name}\n` +
    `Firm / Agency: ${data.firm}\n` +
    `Phone / WhatsApp: ${data.phone}\n` +
    `City & State: ${data.location}\n` +
    `Inquiry Type: ${data.subject}\n` +
    `Requirement Details: ${data.message || "N/A"}\n\n` +
    `Thank you.`;

  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
}

// Navbar Sticky Shadow & Mobile Drawer
const navbar = document.getElementById("navbar");
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
const navDropdowns = document.querySelectorAll(".nav-dropdown");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 16);
});

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

function closeNavDropdowns() {
  navDropdowns.forEach((dropdown) => {
    dropdown.classList.remove("open");
    dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
  });
}

navDropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".nav-dropdown-toggle");
  toggle.addEventListener("click", () => {
    const shouldOpen = !dropdown.classList.contains("open");
    closeNavDropdowns();
    if (shouldOpen) {
      dropdown.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-dropdown")) closeNavDropdowns();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeNavDropdowns();
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    closeNavDropdowns();
  });
});


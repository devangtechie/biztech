import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Neoatom Biztech Solutions database seeding...");

  // 1. Clean existing records
  await prisma.laptopUnit.deleteMany();
  await prisma.laptopImage.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.refund.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.order.deleteMany();
  await prisma.videoMeeting.deleteMany();
  await prisma.review.deleteMany();
  await prisma.laptop.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.priceBand.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.blog.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.comparisonRow.deleteMany();
  await prisma.serviceArea.deleteMany();
  await prisma.siteCounter.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.user.deleteMany();

  // 2. Users & Roles (OWASP bcrypt hash)
  const salt = await bcrypt.genSalt(12);
  const adminPassword = await bcrypt.hash("Admin@Neoatom2026!", salt);
  const managerPassword = await bcrypt.hash("Manager@Neoatom2026!", salt);
  const staffPassword = await bcrypt.hash("Staff@Neoatom2026!", salt);

  const admin = await prisma.user.create({
    data: {
      name: "Neoatom Principal Administrator",
      email: "admin@neoatom.in",
      passwordHash: adminPassword,
      phone: "+918920829542",
      role: "ADMIN",
    },
  });

  await prisma.user.create({
    data: {
      name: "Operations Manager",
      email: "manager@neoatom.in",
      passwordHash: managerPassword,
      phone: "+919876543210",
      role: "MANAGER",
    },
  });

  await prisma.user.create({
    data: {
      name: "Quality Assurance Staff",
      email: "staff@neoatom.in",
      passwordHash: staffPassword,
      phone: "+919876543211",
      role: "STAFF",
    },
  });

  // 3. Brands
  const brands = await Promise.all([
    prisma.brand.create({
      data: {
        name: "Dell",
        slug: "dell",
        description: "Enterprise-grade Latitude, XPS, and Precision laptops known for durability and seamless upgradability.",
        featured: true,
      },
    }),
    prisma.brand.create({
      data: {
        name: "HP",
        slug: "hp",
        description: "Premium business EliteBook, ZBook mobile workstations, and ProBook devices with sleek aluminum chassis.",
        featured: true,
      },
    }),
    prisma.brand.create({
      data: {
        name: "Lenovo",
        slug: "lenovo",
        description: "Legendary ThinkPad T-series, X1 Carbon, and Legion gaming laptops with industry-best keyboards.",
        featured: true,
      },
    }),
    prisma.brand.create({
      data: {
        name: "Apple",
        slug: "apple",
        description: "Certified pre-owned MacBook Air and MacBook Pro with Retina displays and long-lasting battery life.",
        featured: true,
      },
    }),
    prisma.brand.create({
      data: {
        name: "Asus",
        slug: "asus",
        description: "High-performance ROG Zephyrus and ZenBook series for gaming, heavy rendering and creator workloads.",
        featured: true,
      },
    }),
  ]);

  const [dell, hp, lenovo, apple, asus] = brands;

  // 4. Price Bands
  const priceBandsData = [
    { label: "Under ₹20,000", slug: "under-20000", minPrice: 0, maxPrice: 2000000, displayOrder: 1 },
    { label: "Under ₹25,000", slug: "under-25000", minPrice: 0, maxPrice: 2500000, displayOrder: 2 },
    { label: "Under ₹30,000", slug: "under-30000", minPrice: 0, maxPrice: 3000000, displayOrder: 3 },
    { label: "Under ₹35,000", slug: "under-35000", minPrice: 0, maxPrice: 3500000, displayOrder: 4 },
    { label: "Under ₹40,000", slug: "under-40000", minPrice: 0, maxPrice: 4000000, displayOrder: 5 },
    { label: "Under ₹50,000", slug: "under-50000", minPrice: 0, maxPrice: 5000000, displayOrder: 6 },
    { label: "Under ₹60,000", slug: "under-60000", minPrice: 0, maxPrice: 6000000, displayOrder: 7 },
    { label: "Under ₹70,000", slug: "under-70000", minPrice: 0, maxPrice: 7000000, displayOrder: 8 },
    { label: "Under ₹80,000", slug: "under-80000", minPrice: 0, maxPrice: 8000000, displayOrder: 9 },
    { label: "Under ₹90,000", slug: "under-90000", minPrice: 0, maxPrice: 9000000, displayOrder: 10 },
  ];

  for (const pb of priceBandsData) {
    await prisma.priceBand.create({ data: pb });
  }

  // Helper images for laptops
  const laptopImages = [
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80",
  ];

  // 5. 20 Laptops with realistic sample data
  const laptopsData = [
    {
      title: "Dell Latitude 7490 Core i5 8th Gen (16GB RAM / 512GB NVMe SSD)",
      slug: "dell-latitude-7490-i5-16gb-512gb",
      brandId: dell.id,
      brandName: "Dell",
      modelName: "Latitude 7490",
      sku: "DELL-LAT-7490-01",
      mrpPaise: 8999900,
      sellingPricePaise: 2399900,
      costPricePaise: 1700000,
      discountPercent: 73,
      grade: "A_PLUS",
      conditionNotes: "Like New condition. Minimal signs of handling. 100% functional display and keyboard.",
      warrantyMonths: 12,
      processor: "Intel Core i5-8350U (Quad Core up to 3.6 GHz)",
      ramGb: 16,
      ramType: "DDR4",
      storageGb: 512,
      storageType: "M.2 NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD Anti-Glare",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Pro 64-bit",
      batteryBackupHours: 4.5,
      batteryHealthPercent: 92,
      weightKg: 1.4,
      touchScreen: false,
      color: "Carbon Black",
      ports: "1x Thunderbolt 3 / USB-C, 3x USB 3.1, HDMI 1.4, RJ45 Gigabit Ethernet, Audio combo",
      quantity: 5,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: true,
      shortDescription: "Ultra-reliable business ultrabook built with magnesium alloy chassis, fast NVMe SSD, and 1-year replacement warranty.",
      fullDescription: "The Dell Latitude 7490 is engineered for high-performance productivity. Tested thoroughly under our multi-point refurbishment protocol, this unit features 16GB RAM and a 512GB high-speed NVMe SSD. It arrives with a genuine charger, GST invoice, and 12 months comprehensive hardware warranty.",
      seoTitle: "Refurbished Dell Latitude 7490 i5 16GB 512GB SSD | Neoatom Biztech",
      seoDescription: "Buy certified refurbished Dell Latitude 7490 with Intel Core i5, 16GB RAM, 512GB SSD. 7-day replacement, 12M warranty & Pan-India delivery from Nehru Place.",
    },
    {
      title: "Dell Latitude 5420 Core i5 11th Gen (16GB RAM / 512GB SSD / Iris Xe)",
      slug: "dell-latitude-5420-i5-11th-16gb-512gb",
      brandId: dell.id,
      brandName: "Dell",
      modelName: "Latitude 5420",
      sku: "DELL-LAT-5420-02",
      mrpPaise: 11500000,
      sellingPricePaise: 3499900,
      costPricePaise: 2700000,
      discountPercent: 70,
      grade: "A_PLUS",
      conditionNotes: "Flawless screen, immaculate chassis, battery health above 90%.",
      warrantyMonths: 12,
      processor: "Intel Core i5-1145G7 (vPro, Quad Core up to 4.4 GHz)",
      ramGb: 16,
      ramType: "DDR4 3200MHz",
      storageGb: 512,
      storageType: "PCIe NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS 400 nits",
      gpu: "Intel Iris Xe Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 5.5,
      batteryHealthPercent: 94,
      weightKg: 1.37,
      touchScreen: false,
      color: "Titan Grey",
      ports: "2x Thunderbolt 4 / USB-C, 2x USB 3.2, HDMI 2.0, microSD reader",
      quantity: 3,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: false,
      shortDescription: "Modern 11th Gen Intel ultrabook with Thunderbolt 4, Iris Xe graphics, and long battery life.",
      fullDescription: "Dell Latitude 5420 offers contemporary 11th Gen processing power. Perfect for demanding software engineers, financial analysts, and corporate professionals.",
      seoTitle: "Refurbished Dell Latitude 5420 11th Gen i5 | Neoatom Biztech",
      seoDescription: "Get certified pre-owned Dell Latitude 5420 Core i5 11th Gen at ₹34,999. Tested with 12 months warranty from Nehru Place, New Delhi.",
    },
    {
      title: "Dell XPS 13 9370 4K UHD Touch Core i7 8th Gen (16GB RAM / 512GB SSD)",
      slug: "dell-xps-13-9370-i7-4k-touch",
      brandId: dell.id,
      brandName: "Dell",
      modelName: "XPS 13 9370",
      sku: "DELL-XPS-9370-03",
      mrpPaise: 14500000,
      sellingPricePaise: 3899900,
      costPricePaise: 3000000,
      discountPercent: 73,
      grade: "A",
      conditionNotes: "Stunning 4K InfinityEdge touchscreen. Minor scuffs on bottom lid.",
      warrantyMonths: 6,
      processor: "Intel Core i7-8550U (Quad Core up to 4.0 GHz)",
      ramGb: 16,
      ramType: "LPDDR3",
      storageGb: 512,
      storageType: "NVMe SSD",
      displaySizeInches: 13.3,
      resolution: "3840x2160 4K UHD Touchscreen",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Home",
      batteryBackupHours: 4.0,
      batteryHealthPercent: 88,
      weightKg: 1.21,
      touchScreen: true,
      color: "Platinum Silver with Black Carbon Fiber",
      ports: "2x Thunderbolt 3, 1x USB-C 3.1, Headphone Jack, MicroSD slot",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: true,
      shortDescription: "Ultra-compact 4K UHD touchscreen flagship with machined aluminum and carbon fiber palm rest.",
      fullDescription: "Experience visual brilliance with the Dell XPS 13 9370 featuring an edge-to-edge 4K UHD touch panel. Rigorously tested by our technicians.",
      seoTitle: "Refurbished Dell XPS 13 9370 4K Touch Core i7 | Neoatom",
      seoDescription: "Buy refurbished Dell XPS 13 9370 with 4K touch display, 16GB RAM, 512GB SSD at ₹38,999. Tested and certified.",
    },
    {
      title: "Dell Precision 3541 Workstation Core i7 9th Gen (32GB RAM / 1TB SSD / Nvidia Quadro)",
      slug: "dell-precision-3541-workstation-i7-32gb-1tb",
      brandId: dell.id,
      brandName: "Dell",
      modelName: "Precision 3541",
      sku: "DELL-PREC-3541-04",
      mrpPaise: 16500000,
      sellingPricePaise: 4899900,
      costPricePaise: 3900000,
      discountPercent: 70,
      grade: "A_PLUS",
      conditionNotes: "Heavy workstation grade. Pristine condition with high-capacity dual cooling fans.",
      warrantyMonths: 12,
      processor: "Intel Core i7-9750H (6 Cores, 12 Threads up to 4.5 GHz)",
      ramGb: 32,
      ramType: "DDR4 2666MHz",
      storageGb: 1024,
      storageType: "NVMe High-Speed SSD",
      displaySizeInches: 15.6,
      resolution: "1920x1080 FHD IPS",
      gpu: "Nvidia Quadro P620 4GB Dedicated GDDR5",
      os: "Windows 11 Pro for Workstations",
      batteryBackupHours: 3.5,
      batteryHealthPercent: 91,
      weightKg: 1.97,
      touchScreen: false,
      color: "Mineral Grey",
      ports: "1x Thunderbolt 3, 3x USB 3.1, HDMI 2.0, RJ45 Ethernet, SD Card reader",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "High-power ISV-certified mobile workstation for CAD, 3D Maya, video editing, and architecture software.",
      fullDescription: "Dell Precision 3541 delivers true workstation grade horsepower with 6 cores and dedicated Nvidia Quadro GPU. Backed by 12 months hardware warranty.",
      seoTitle: "Refurbished Dell Precision 3541 Workstation | Neoatom",
      seoDescription: "Certified refurbished Dell Precision 3541 32GB RAM 1TB SSD Nvidia Quadro at ₹48,999. Ideal for CAD and Video Editing.",
    },
    {
      title: "HP EliteBook 840 G6 Core i5 8th Gen (16GB RAM / 512GB NVMe SSD)",
      slug: "hp-elitebook-840-g6-i5-16gb-512gb",
      brandId: hp.id,
      brandName: "HP",
      modelName: "EliteBook 840 G6",
      sku: "HP-ELITE-840G6-01",
      mrpPaise: 9800000,
      sellingPricePaise: 2499900,
      costPricePaise: 1800000,
      discountPercent: 74,
      grade: "A_PLUS",
      conditionNotes: "All-metal unibody chassis. Clean trackpad and Bang & Olufsen audio system.",
      warrantyMonths: 12,
      processor: "Intel Core i5-8365U (Quad Core up to 4.1 GHz)",
      ramGb: 16,
      ramType: "DDR4",
      storageGb: 512,
      storageType: "M.2 PCIe NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD Anti-Glare IPS",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Pro",
      batteryBackupHours: 4.5,
      batteryHealthPercent: 90,
      weightKg: 1.48,
      touchScreen: false,
      color: "Natural Silver Aluminum",
      ports: "1x Thunderbolt (USB-C), 2x USB 3.1, HDMI 1.4b, RJ45 Ethernet, Docking connector",
      quantity: 6,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: true,
      shortDescription: "Premium aluminum business laptop with Bang & Olufsen sound, privacy camera shutter, and 12-month warranty.",
      fullDescription: "The HP EliteBook 840 G6 is one of the most sought-after refurbished business laptops in India. Solid metal build, whisper-quiet operation, and vivid FHD IPS screen.",
      seoTitle: "Refurbished HP EliteBook 840 G6 Core i5 16GB 512GB | Neoatom",
      seoDescription: "Buy certified refurbished HP EliteBook 840 G6 at ₹24,999. 7-day replacement, 1-year warranty, pan-India delivery from Nehru Place.",
    },
    {
      title: "HP EliteBook 840 G8 Core i5 11th Gen (16GB RAM / 512GB SSD / Backlit KB)",
      slug: "hp-elitebook-840-g8-i5-11th-16gb-512gb",
      brandId: hp.id,
      brandName: "HP",
      modelName: "EliteBook 840 G8",
      sku: "HP-ELITE-840G8-02",
      mrpPaise: 12200000,
      sellingPricePaise: 3699900,
      costPricePaise: 2900000,
      discountPercent: 70,
      grade: "A_PLUS",
      conditionNotes: "Like New showroom condition. Premium textured precision clickpad.",
      warrantyMonths: 12,
      processor: "Intel Core i5-1135G7 (Quad Core up to 4.2 GHz)",
      ramGb: 16,
      ramType: "DDR4 3200MHz",
      storageGb: 512,
      storageType: "NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS Anti-Glare 400 nits",
      gpu: "Intel Iris Xe Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 6.0,
      batteryHealthPercent: 95,
      weightKg: 1.35,
      touchScreen: false,
      color: "Pike Silver Aluminum",
      ports: "2x Thunderbolt 4 with USB4 Type-C, 2x SuperSpeed USB Type-A, HDMI 2.0b, Audio jack",
      quantity: 4,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: false,
      shortDescription: "Current-generation design with ultra-thin bezels, Thunderbolt 4, and Iris Xe graphics.",
      fullDescription: "HP EliteBook 840 G8 is crafted from recycled aluminum and engineered for peak corporate mobility. Equipped with 16GB high-speed RAM and 512GB SSD.",
      seoTitle: "Refurbished HP EliteBook 840 G8 11th Gen | Neoatom Biztech",
      seoDescription: "Purchase certified HP EliteBook 840 G8 Core i5 11th Gen at ₹36,999. Tested with 12M warranty from Nehru Place, New Delhi.",
    },
    {
      title: "HP ZBook Firefly 14 G7 Mobile Workstation Core i7 10th Gen (32GB / 1TB / Quadro P520)",
      slug: "hp-zbook-firefly-14-g7-i7-32gb-1tb",
      brandId: hp.id,
      brandName: "HP",
      modelName: "ZBook Firefly 14 G7",
      sku: "HP-ZBOOK-14G7-03",
      mrpPaise: 15900000,
      sellingPricePaise: 4499900,
      costPricePaise: 3500000,
      discountPercent: 71,
      grade: "A",
      conditionNotes: "Extremely portable workstation. Minor cosmetic wear on edges only.",
      warrantyMonths: 12,
      processor: "Intel Core i7-10610U (6 Cores up to 4.9 GHz vPro)",
      ramGb: 32,
      ramType: "DDR4",
      storageGb: 1024,
      storageType: "PCIe NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS HP SureView Privacy",
      gpu: "Nvidia Quadro P520 4GB Dedicated Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 4.5,
      batteryHealthPercent: 89,
      weightKg: 1.41,
      touchScreen: false,
      color: "Space Grey Metal",
      ports: "2x USB Type-C (Thunderbolt 3), 2x USB 3.1, HDMI 1.4b, Headphone/mic combo",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: true,
      shortDescription: "Pro-grade CAD & creator mobile workstation weighing only 1.4kg with Nvidia Quadro GPU.",
      fullDescription: "The HP ZBook Firefly 14 G7 combines ultrabook portability with mobile workstation reliability. Ideal for architects, video editors, and engineers.",
      seoTitle: "Refurbished HP ZBook Firefly 14 G7 Mobile Workstation | Neoatom",
      seoDescription: "Buy certified HP ZBook Firefly 14 G7 with Core i7 10th Gen, 32GB RAM, 1TB SSD & Quadro GPU at ₹44,999.",
    },
    {
      title: "HP ProBook 440 G8 Core i3 11th Gen (8GB RAM / 256GB SSD)",
      slug: "hp-probook-440-g8-i3-8gb-256gb",
      brandId: hp.id,
      brandName: "HP",
      modelName: "ProBook 440 G8",
      sku: "HP-PRO-440G8-04",
      mrpPaise: 5999900,
      sellingPricePaise: 1999900,
      costPricePaise: 1400000,
      discountPercent: 67,
      grade: "A_PLUS",
      conditionNotes: "Budget champion. Zero scratches, clean battery, ready for school & office work.",
      warrantyMonths: 6,
      processor: "Intel Core i3-1115G4 (Dual Core up to 4.1 GHz)",
      ramGb: 8,
      ramType: "DDR4",
      storageGb: 256,
      storageType: "NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD Anti-Glare",
      gpu: "Intel UHD Graphics",
      os: "Windows 11 Home",
      batteryBackupHours: 4.0,
      batteryHealthPercent: 93,
      weightKg: 1.38,
      touchScreen: false,
      color: "Pike Silver",
      ports: "1x USB-C 3.2, 3x USB-A 3.2, HDMI 1.4b, RJ45, MicroSD slot",
      quantity: 7,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: true,
      isExclusiveDeal: false,
      shortDescription: "Best laptop under ₹20,000 for students and basic office tasks with modern 11th Gen processor.",
      fullDescription: "The HP ProBook 440 G8 brings 11th Gen capability to an unbeatable sub-₹20,000 price point. Upgradable RAM and storage slots ensure future-proof usability.",
      seoTitle: "Refurbished HP ProBook 440 G8 Under ₹20,000 | Neoatom Biztech",
      seoDescription: "Buy refurbished HP ProBook 440 G8 Core i3 11th Gen at ₹19,999. Tested, verified with 6 months warranty.",
    },
    {
      title: "Lenovo ThinkPad T480 Core i5 8th Gen (16GB RAM / 512GB SSD / Dual Battery)",
      slug: "lenovo-thinkpad-t480-i5-16gb-512gb",
      brandId: lenovo.id,
      brandName: "Lenovo",
      modelName: "ThinkPad T480",
      sku: "LEN-T480-01",
      mrpPaise: 9400000,
      sellingPricePaise: 2299900,
      costPricePaise: 1650000,
      discountPercent: 75,
      grade: "A_PLUS",
      conditionNotes: "The ultimate developer machine. Famous dual battery system giving 6+ hours backup.",
      warrantyMonths: 12,
      processor: "Intel Core i5-8250U / 8350U (Quad Core up to 3.6 GHz)",
      ramGb: 16,
      ramType: "DDR4 Dual Channel",
      storageGb: 512,
      storageType: "M.2 NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS Matte",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Pro 64-bit",
      batteryBackupHours: 6.5,
      batteryHealthPercent: 91,
      weightKg: 1.58,
      touchScreen: false,
      color: "Matte Raven Black",
      ports: "1x Thunderbolt 3, 1x USB-C, 2x USB 3.1, HDMI 1.4b, RJ45 Ethernet, 4-in-1 Card Reader",
      quantity: 8,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: true,
      shortDescription: "The gold standard for coding and Linux. Legendary spill-resistant keyboard and dual-battery bridge system.",
      fullDescription: "Beloved by software engineers worldwide, the Lenovo ThinkPad T480 offers unmatched keyboard travel, military-spec MIL-STD-810G durability, and hot-swappable dual batteries.",
      seoTitle: "Refurbished Lenovo ThinkPad T480 i5 16GB 512GB SSD | Neoatom",
      seoDescription: "Certified refurbished Lenovo ThinkPad T480 at ₹22,999. Tested, dual battery, 1-year warranty, pan-India delivery from Nehru Place.",
    },
    {
      title: "Lenovo ThinkPad T14 Gen 2 Core i5 11th Gen (16GB RAM / 512GB NVMe / Iris Xe)",
      slug: "lenovo-thinkpad-t14-gen-2-i5-11th-16gb-512gb",
      brandId: lenovo.id,
      brandName: "Lenovo",
      modelName: "ThinkPad T14 Gen 2",
      sku: "LEN-T14G2-02",
      mrpPaise: 12800000,
      sellingPricePaise: 3799900,
      costPricePaise: 3000000,
      discountPercent: 70,
      grade: "A_PLUS",
      conditionNotes: "Like New condition. Modern magnesium-reinforced chassis with Wi-Fi 6E.",
      warrantyMonths: 12,
      processor: "Intel Core i5-1145G7 vPro (Quad Core up to 4.4 GHz)",
      ramGb: 16,
      ramType: "DDR4 3200MHz",
      storageGb: 512,
      storageType: "PCIe Gen 4 NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS Anti-Glare 300 nits",
      gpu: "Intel Iris Xe Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 6.0,
      batteryHealthPercent: 96,
      weightKg: 1.47,
      touchScreen: false,
      color: "Black Soft-Touch Finish",
      ports: "2x Thunderbolt 4 / USB4, 2x USB 3.2 Gen 1, HDMI 2.0, RJ45 Ethernet, Headphone jack",
      quantity: 4,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: false,
      shortDescription: "Current generation enterprise powerhouse with dual Thunderbolt 4 and rapid charging.",
      fullDescription: "The Lenovo ThinkPad T14 Gen 2 provides executive-level security, privacy webcam shutter, and cutting-edge 11th Gen Intel vPro architecture.",
      seoTitle: "Refurbished Lenovo ThinkPad T14 Gen 2 | Neoatom Biztech",
      seoDescription: "Buy certified Lenovo ThinkPad T14 Gen 2 Core i5 11th Gen at ₹37,999. Tested with 12 months warranty.",
    },
    {
      title: "Lenovo ThinkPad X1 Carbon Gen 7 Core i7 8th Gen (16GB RAM / 512GB SSD / 1.09 kg)",
      slug: "lenovo-thinkpad-x1-carbon-gen-7-i7-16gb",
      brandId: lenovo.id,
      brandName: "Lenovo",
      modelName: "ThinkPad X1 Carbon Gen 7",
      sku: "LEN-X1C7-03",
      mrpPaise: 16900000,
      sellingPricePaise: 3499900,
      costPricePaise: 2700000,
      discountPercent: 79,
      grade: "A",
      conditionNotes: "Featherlight 1.09 kg carbon-fiber ultrabook. Micro scuff on base, spotless screen.",
      warrantyMonths: 12,
      processor: "Intel Core i7-8665U (Quad Core up to 4.8 GHz)",
      ramGb: 16,
      ramType: "LPDDR3 2133MHz",
      storageGb: 512,
      storageType: "M.2 PCIe NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD IPS Low Power 400 nits",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Pro",
      batteryBackupHours: 5.5,
      batteryHealthPercent: 90,
      weightKg: 1.09,
      touchScreen: false,
      color: "Carbon Black",
      ports: "2x Thunderbolt 3, 2x USB 3.1 Gen 1, HDMI 1.4b, Headphone / mic combo",
      quantity: 3,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: false,
      isExclusiveDeal: true,
      shortDescription: "Ultra-thin executive flagship crafted with carbon-fiber reinforced top cover weighing barely 1 kg.",
      fullDescription: "ThinkPad X1 Carbon Gen 7 combines unparalleled portability with legendary ThinkPad ruggedness. Featuring Dolby Atmos 4-speaker system and 14-inch 400-nit panel.",
      seoTitle: "Refurbished ThinkPad X1 Carbon Gen 7 Core i7 | Neoatom",
      seoDescription: "Certified refurbished Lenovo ThinkPad X1 Carbon Gen 7 at ₹34,999. Ultra-light 1.09kg, 16GB RAM, 12M warranty.",
    },
    {
      title: "Lenovo ThinkPad L14 Gen 1 Ryzen 5 PRO (16GB RAM / 512GB SSD / Radeon)",
      slug: "lenovo-thinkpad-l14-gen-1-ryzen-5-pro",
      brandId: lenovo.id,
      brandName: "Lenovo",
      modelName: "ThinkPad L14 Gen 1",
      sku: "LEN-L14G1-04",
      mrpPaise: 8800000,
      sellingPricePaise: 2699900,
      costPricePaise: 2000000,
      discountPercent: 69,
      grade: "A_PLUS",
      conditionNotes: "Immaculate condition. AMD 6-core 12-thread beast for multi-threaded programming.",
      warrantyMonths: 12,
      processor: "AMD Ryzen 5 PRO 4650U (6 Cores, 12 Threads up to 4.0 GHz)",
      ramGb: 16,
      ramType: "DDR4 3200MHz",
      storageGb: 512,
      storageType: "NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD Anti-Glare",
      gpu: "AMD Radeon Vega Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 5.0,
      batteryHealthPercent: 93,
      weightKg: 1.61,
      touchScreen: false,
      color: "Black",
      ports: "2x USB-C 3.2, 2x USB-A 3.2, HDMI 2.0, RJ45 Ethernet, MicroSD",
      quantity: 4,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "High-core-count 6-core AMD Ryzen PRO processor with upgraded 16GB dual channel memory.",
      fullDescription: "Lenovo ThinkPad L14 Gen 1 powered by AMD Ryzen 5 PRO 4650U offers exceptional compiling and multitasking efficiency.",
      seoTitle: "Refurbished Lenovo ThinkPad L14 Ryzen 5 PRO | Neoatom",
      seoDescription: "Buy refurbished ThinkPad L14 AMD Ryzen 5 PRO 6-Core at ₹26,999. 16GB RAM, 512GB SSD, 12 months warranty.",
    },
    {
      title: "Apple MacBook Air M1 Chip 2020 (8GB Unified RAM / 256GB SSD / Space Grey)",
      slug: "apple-macbook-air-m1-2020-space-grey",
      brandId: apple.id,
      brandName: "Apple",
      modelName: "MacBook Air M1",
      sku: "APP-MBA-M1-01",
      mrpPaise: 9990000,
      sellingPricePaise: 4999900,
      costPricePaise: 4200000,
      discountPercent: 50,
      grade: "A_PLUS",
      conditionNotes: "Like New condition. Zero scratches on Retina screen. Battery health 93% with low cycle count.",
      warrantyMonths: 6,
      processor: "Apple M1 Chip (8-core CPU, 7-core GPU, 16-core Neural Engine)",
      ramGb: 8,
      ramType: "Unified Memory",
      storageGb: 256,
      storageType: "High-Speed Apple SSD",
      displaySizeInches: 13.3,
      resolution: "2560x1600 Retina Display with P3 Wide Color",
      gpu: "Apple 7-Core Integrated GPU",
      os: "macOS Sonoma (Clean Install)",
      batteryBackupHours: 10.0,
      batteryHealthPercent: 93,
      weightKg: 1.29,
      touchScreen: false,
      color: "Space Grey",
      ports: "2x Thunderbolt / USB 4 ports, 3.5mm Headphone Jack",
      quantity: 3,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: true,
      shortDescription: "Fanless, silent operation with legendary M1 battery life lasting up to 12 hours. Certified pre-owned with 6 months warranty.",
      fullDescription: "The Apple MacBook Air with revolutionary M1 chip delivers groundbreaking performance and efficiency. Screen, keyboard, trackpad, and battery have passed our strict testing protocol.",
      seoTitle: "Certified Refurbished Apple MacBook Air M1 | Neoatom Biztech",
      seoDescription: "Buy certified refurbished MacBook Air M1 in Space Grey at ₹49,999. Tested, 6 months warranty, 7-day replacement from Nehru Place.",
    },
    {
      title: "Apple MacBook Pro 13-inch Touch Bar Core i5 (16GB RAM / 512GB SSD / Four Thunderbolt)",
      slug: "apple-macbook-pro-13-touchbar-i5-16gb-512gb",
      brandId: apple.id,
      brandName: "Apple",
      modelName: "MacBook Pro 13",
      sku: "APP-MBP-13TB-02",
      mrpPaise: 16990000,
      sellingPricePaise: 4299900,
      costPricePaise: 3400000,
      discountPercent: 74,
      grade: "A",
      conditionNotes: "Crisp Retina display with True Tone. Touch Bar and Touch ID 100% verified.",
      warrantyMonths: 6,
      processor: "Intel Core i5 Quad Core 2.3 GHz (Turbo Boost up to 3.8 GHz)",
      ramGb: 16,
      ramType: "LPDDR3 2133MHz",
      storageGb: 512,
      storageType: "Apple Super-Fast SSD",
      displaySizeInches: 13.3,
      resolution: "2560x1600 Retina Display 500 nits",
      gpu: "Intel Iris Plus Graphics 655",
      os: "macOS Ventura",
      batteryBackupHours: 6.0,
      batteryHealthPercent: 88,
      weightKg: 1.37,
      touchScreen: false,
      color: "Silver",
      ports: "4x Thunderbolt 3 (USB-C) ports, 3.5mm Headphone Jack",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "Upgraded 16GB RAM edition with OLED Touch Bar, four Thunderbolt 3 ports, and 500-nit Retina display.",
      fullDescription: "Apple MacBook Pro 13-inch with interactive Touch Bar and Touch ID security. Packed with 16GB RAM and 512GB flash storage for developers and designers.",
      seoTitle: "Refurbished Apple MacBook Pro 13 Touch Bar 16GB | Neoatom",
      seoDescription: "Get certified refurbished MacBook Pro 13 with Touch Bar, 16GB RAM, 512GB SSD at ₹42,999. 6M warranty.",
    },
    {
      title: "Apple MacBook Pro 14-inch M1 Pro Chip (16GB Unified RAM / 512GB SSD / Liquid Retina XDR)",
      slug: "apple-macbook-pro-14-m1-pro-16gb-512gb",
      brandId: apple.id,
      brandName: "Apple",
      modelName: "MacBook Pro 14",
      sku: "APP-MBP-14M1P-03",
      mrpPaise: 19490000,
      sellingPricePaise: 8999900,
      costPricePaise: 7500000,
      discountPercent: 54,
      grade: "A_PLUS",
      conditionNotes: "Like New flagship condition. Mini-LED 120Hz ProMotion display in immaculate state.",
      warrantyMonths: 6,
      processor: "Apple M1 Pro (8-Core CPU, 14-Core GPU, 16-Core Neural Engine)",
      ramGb: 16,
      ramType: "Unified Memory",
      storageGb: 512,
      storageType: "Apple Gen 4 SSD (5000 MB/s)",
      displaySizeInches: 14.2,
      resolution: "3024x1964 Liquid Retina XDR 120Hz ProMotion",
      gpu: "Apple 14-Core GPU",
      os: "macOS Sonoma",
      batteryBackupHours: 11.0,
      batteryHealthPercent: 95,
      weightKg: 1.6,
      touchScreen: false,
      color: "Space Grey",
      ports: "3x Thunderbolt 4, HDMI port, SDXC card slot, MagSafe 3 charging, Headphone jack",
      quantity: 1,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: false,
      isExclusiveDeal: true,
      shortDescription: "Flagship pro laptop with 120Hz Liquid Retina XDR display, HDMI, MagSafe 3, and SD card reader.",
      fullDescription: "The 14-inch MacBook Pro with M1 Pro chip is the pinnacle of creative productivity. Certified pre-owned with complete physical and electrical diagnostics.",
      seoTitle: "Refurbished Apple MacBook Pro 14 M1 Pro 16GB | Neoatom",
      seoDescription: "Purchase certified Apple MacBook Pro 14 M1 Pro at ₹89,999. Like New grade with 6 months warranty from Nehru Place.",
    },
    {
      title: "Asus ROG Zephyrus G14 Gaming Ryzen 7 (16GB RAM / 1TB SSD / Nvidia GTX 1650 / 120Hz)",
      slug: "asus-rog-zephyrus-g14-ryzen-7-gtx1650",
      brandId: asus.id,
      brandName: "Asus",
      modelName: "ROG Zephyrus G14",
      sku: "ASUS-ROG-G14-01",
      mrpPaise: 10999000,
      sellingPricePaise: 4499900,
      costPricePaise: 3500000,
      discountPercent: 59,
      grade: "A_PLUS",
      conditionNotes: "Ultraportable gaming laptop weighing just 1.6kg. Dual fans serviced and cleaned.",
      warrantyMonths: 6,
      processor: "AMD Ryzen 7 4800HS (8 Cores, 16 Threads up to 4.2 GHz)",
      ramGb: 16,
      ramType: "DDR4 3200MHz",
      storageGb: 1024,
      storageType: "PCIe NVMe SSD",
      displaySizeInches: 14.0,
      resolution: "1920x1080 FHD 120Hz IPS Anti-Glare Pantone Validated",
      gpu: "Nvidia GeForce GTX 1650 4GB GDDR6 Dedicated",
      os: "Windows 11 Home",
      batteryBackupHours: 5.0,
      batteryHealthPercent: 90,
      weightKg: 1.6,
      touchScreen: false,
      color: "Moonlight White",
      ports: "1x USB 3.2 Gen 2 Type-C with DisplayPort and Power Delivery, 1x USB-C, 2x USB-A 3.2, HDMI 2.0b",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: true,
      isBestseller: true,
      isExclusiveDeal: false,
      shortDescription: "Ultra-compact 14-inch gaming notebook powered by 8-core AMD Ryzen 7 and 120Hz gaming display.",
      fullDescription: "Asus ROG Zephyrus G14 strikes the ideal balance between everyday ultrabook convenience and gaming performance. Thermal paste replaced with high-grade compound during inspection.",
      seoTitle: "Refurbished Asus ROG Zephyrus G14 Gaming Laptop | Neoatom",
      seoDescription: "Certified refurbished Asus ROG Zephyrus G14 Ryzen 7 with 120Hz screen at ₹44,999. Tested with 6M warranty.",
    },
    {
      title: "Lenovo Legion 5 Gaming Core i7 10th Gen (16GB RAM / 512GB SSD / Nvidia RTX 2060 6GB / 144Hz)",
      slug: "lenovo-legion-5-i7-rtx2060-144hz",
      brandId: lenovo.id,
      brandName: "Lenovo",
      modelName: "Legion 5 15IMH05H",
      sku: "LEN-LEG-5-01",
      mrpPaise: 13999000,
      sellingPricePaise: 5499900,
      costPricePaise: 4400000,
      discountPercent: 61,
      grade: "A",
      conditionNotes: "Dedicated RTX 2060 GPU with ray tracing support. Flawless 144Hz high refresh display.",
      warrantyMonths: 6,
      processor: "Intel Core i7-10750H (6 Cores, 12 Threads up to 5.0 GHz)",
      ramGb: 16,
      ramType: "DDR4 2933MHz",
      storageGb: 512,
      storageType: "NVMe SSD",
      displaySizeInches: 15.6,
      resolution: "1920x1080 FHD 144Hz IPS 100% sRGB",
      gpu: "Nvidia GeForce RTX 2060 6GB GDDR6 Dedicated",
      os: "Windows 11 Home",
      batteryBackupHours: 3.5,
      batteryHealthPercent: 88,
      weightKg: 2.3,
      touchScreen: false,
      color: "Phantom Black",
      ports: "1x USB-C 3.2, 4x USB 3.2 Gen 1, HDMI 2.0, RJ45 Ethernet, Headphone jack",
      quantity: 2,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: true,
      isExclusiveDeal: true,
      shortDescription: "High-FPS gaming powerhouse with 144Hz 100% sRGB panel, Coldfront 2.0 dual-channel thermal system.",
      fullDescription: "Experience AAA gaming and hardware-accelerated 3D rendering with Lenovo Legion 5 equipped with Nvidia RTX 2060 graphics.",
      seoTitle: "Refurbished Lenovo Legion 5 RTX 2060 Gaming Laptop | Neoatom",
      seoDescription: "Buy certified Lenovo Legion 5 Core i7 with RTX 2060 6GB at ₹54,999. Tested, 6 months warranty from Nehru Place.",
    },
    {
      title: "Dell Latitude 3400 Core i3 8th Gen (8GB RAM / 256GB SSD)",
      slug: "dell-latitude-3400-i3-8gb-256gb",
      brandId: dell.id,
      brandName: "Dell",
      modelName: "Latitude 3400",
      sku: "DELL-LAT-3400-05",
      mrpPaise: 5499900,
      sellingPricePaise: 1849900,
      costPricePaise: 1300000,
      discountPercent: 66,
      grade: "B",
      conditionNotes: "Grade B (Very Good). Minor cosmetic marks on outer casing. Internally 100% inspected and functional.",
      warrantyMonths: 6,
      processor: "Intel Core i3-8145U (Dual Core up to 3.9 GHz)",
      ramGb: 8,
      ramType: "DDR4",
      storageGb: 256,
      storageType: "Fast SSD",
      displaySizeInches: 14.0,
      resolution: "1366x768 HD Anti-Glare",
      gpu: "Intel UHD Graphics 620",
      os: "Windows 11 Home",
      batteryBackupHours: 3.5,
      batteryHealthPercent: 84,
      weightKg: 1.67,
      touchScreen: false,
      color: "Black",
      ports: "1x USB-C 3.1, 2x USB 3.1, 1x USB 2.0, HDMI, VGA, RJ45",
      quantity: 3,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "Pocket-friendly Dell business laptop under ₹20,000 with legacy VGA and HDMI ports.",
      fullDescription: "Dell Latitude 3400 delivers solid value for students, billing counters, and everyday home computing tasks.",
      seoTitle: "Refurbished Dell Latitude 3400 Under ₹20,000 | Neoatom",
      seoDescription: "Affordable refurbished Dell Latitude 3400 at ₹18,499. Thoroughly tested with 6 months warranty.",
    },
    {
      title: "HP EliteBook 830 G7 Core i7 10th Gen (16GB RAM / 512GB SSD / 13.3-inch)",
      slug: "hp-elitebook-830-g7-i7-16gb-512gb",
      brandId: hp.id,
      brandName: "HP",
      modelName: "EliteBook 830 G7",
      sku: "HP-ELITE-830G7-05",
      mrpPaise: 13500000,
      sellingPricePaise: 3899900,
      costPricePaise: 3000000,
      discountPercent: 71,
      grade: "A_PLUS",
      conditionNotes: "Compact 13.3-inch executive chassis. Battery health above 92%.",
      warrantyMonths: 12,
      processor: "Intel Core i7-10610U (6 Cores up to 4.9 GHz)",
      ramGb: 16,
      ramType: "DDR4",
      storageGb: 512,
      storageType: "NVMe SSD",
      displaySizeInches: 13.3,
      resolution: "1920x1080 FHD IPS Anti-Glare 400 nits",
      gpu: "Intel UHD Graphics",
      os: "Windows 11 Pro",
      batteryBackupHours: 5.5,
      batteryHealthPercent: 92,
      weightKg: 1.25,
      touchScreen: false,
      color: "Pike Silver Metal",
      ports: "2x Thunderbolt 3, 2x USB 3.1, HDMI 1.4b, Audio jack",
      quantity: 3,
      inStock: true,
      status: "AVAILABLE",
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "Ultra-compact 13.3-inch executive laptop with 6-core Intel Core i7 processor.",
      fullDescription: "The HP EliteBook 830 G7 is built for frequent travelers who need strong processing power in a small footprint.",
      seoTitle: "Refurbished HP EliteBook 830 G7 Core i7 | Neoatom Biztech",
      seoDescription: "Buy certified HP EliteBook 830 G7 Core i7 at ₹38,999. Tested with 12 months warranty.",
    },
    {
      title: "Apple MacBook Pro 15-inch Retina Core i7 16GB (Sold Out Sample Display)",
      slug: "apple-macbook-pro-15-retina-sold-out",
      brandId: apple.id,
      brandName: "Apple",
      modelName: "MacBook Pro 15",
      sku: "APP-MBP-15-SOLDOUT",
      mrpPaise: 18990000,
      sellingPricePaise: 3599900,
      costPricePaise: 2800000,
      discountPercent: 81,
      grade: "A",
      conditionNotes: "Unit sold out. Preserved for category catalog showcase.",
      warrantyMonths: 6,
      processor: "Intel Core i7 Quad Core 2.6 GHz",
      ramGb: 16,
      ramType: "DDR3L",
      storageGb: 512,
      storageType: "Apple Flash Storage",
      displaySizeInches: 15.4,
      resolution: "2880x1800 Retina Display",
      gpu: "Radeon Pro Graphics + Intel Iris Pro",
      os: "macOS Monterey",
      batteryBackupHours: 4.5,
      batteryHealthPercent: 87,
      weightKg: 1.83,
      touchScreen: false,
      color: "Space Grey",
      ports: "4x Thunderbolt 3, 3.5mm Headphone Jack",
      quantity: 0,
      inStock: false,
      status: "SOLD", // Sold out sample to demonstrate sold-out UI and sorting at the end
      isFeatured: false,
      isBestseller: false,
      isExclusiveDeal: false,
      shortDescription: "Sold out unit demonstrating automated out-of-stock badge and catalog sorting.",
      fullDescription: "This unit was sold to a verified customer in New Delhi. Shows our sold-out state and transparency.",
      seoTitle: "Sold Out: Apple MacBook Pro 15 Retina | Neoatom",
      seoDescription: "Sold out certified pre-owned MacBook Pro 15.",
    },
  ];

  for (let i = 0; i < laptopsData.length; i++) {
    const lData = laptopsData[i];
    const laptop = await prisma.laptop.create({
      data: lData,
    });

    // Create 4 images per laptop as required
    for (let j = 0; j < 4; j++) {
      const imgUrl = laptopImages[(i + j) % laptopImages.length];
      await prisma.laptopImage.create({
        data: {
          laptopId: laptop.id,
          url: imgUrl,
          altText: `${laptop.title} - Angle ${j + 1} view showing body, keyboard, display, and ports`,
          isPrimary: j === 0,
          displayOrder: j,
        },
      });
    }

    // Create physical units
    if (lData.quantity > 0) {
      for (let u = 0; u < lData.quantity; u++) {
        await prisma.laptopUnit.create({
          data: {
            laptopId: laptop.id,
            serialNumber: `${laptop.brandName.toUpperCase()}-${laptop.modelName.replace(/\s+/g, "").toUpperCase()}-SN${1000 + i * 10 + u}`,
            grade: laptop.grade,
            status: "AVAILABLE",
            costPrice: laptop.costPricePaise,
          },
        });
      }
    }
  }

  // 6. Coupons (including mandatory flat ₹500 prepaid coupon)
  await prisma.coupon.create({
    data: {
      code: "NEO500",
      description: "Flat ₹500 instant discount on all prepaid orders (UPI / Cards / Netbanking)",
      discountType: "FLAT",
      discountValue: 500,
      minOrderValuePaise: 1500000, // min ₹15,000 order
      isPrepaidOnly: true,
      active: true,
    },
  });

  await prisma.coupon.create({
    data: {
      code: "WELCOME1000",
      description: "Special festive discount of ₹1,000 on orders above ₹40,000",
      discountType: "FLAT",
      discountValue: 1000,
      minOrderValuePaise: 4000000,
      isPrepaidOnly: false,
      active: true,
    },
  });

  // 7. 5 Comprehensive Original Blogs
  const blogsData = [
    {
      title: "The Smart Indian Buyer's Guide to Certified Refurbished Laptops in 2026",
      slug: "smart-buyers-guide-refurbished-laptops-india",
      excerpt: "Why corporate business-class laptops from Dell, HP and Lenovo offer 3x better durability than brand-new budget consumer laptops.",
      content: `Buying a laptop in India has changed dramatically. A brand new consumer laptop under ₹35,000 typically comes with a plastic chassis, a weak processor, and non-upgradable soldered memory that starts choking within 18 months.

In contrast, enterprise-grade business laptops like the Dell Latitude 7000 series, HP EliteBook 800 series, and Lenovo ThinkPad T-series originally retailed between ₹90,000 and ₹1,50,000. These machines are built from aircraft-grade aluminum, magnesium alloy, and carbon fiber. When professionally refurbished, tested, and backed by a genuine 1-year service warranty, they deliver supreme performance and longevity at a fraction of the cost.

At Neoatom Biztech Solutions in Nehru Place, New Delhi, every device goes through strict multi-point stress testing, component thermal checks, and fresh OS installation. You receive a legally verified GST invoice, dedicated after-sales support, and peace of mind.`,
      coverImage: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
      readingTimeMinutes: 5,
      tags: "Refurbished Laptops, Buying Guide, Tech Tips",
      seoTitle: "Smart Buyer's Guide to Refurbished Laptops in India (2026)",
      seoDescription: "Discover why certified refurbished Dell, HP, and ThinkPad laptops outlast budget new laptops. Complete Indian buyer's guide.",
    },
    {
      title: "ThinkPad vs EliteBook vs Latitude: Which Business Laptop Suits Your Work?",
      slug: "thinkpad-vs-elitebook-vs-latitude-comparison",
      excerpt: "Detailed breakdown of keyboard ergonomics, thermal cooling, Linux compatibility, and display quality across the big three corporate brands.",
      content: `For decades, three brands have dominated corporate workstations worldwide: Lenovo ThinkPad, HP EliteBook, and Dell Latitude.

**1. Lenovo ThinkPad (The Developer's Choice)**
If you write code, work in terminal environments, or spend hours drafting documents, ThinkPad is unmatched. Its legendary curved keycaps, tactile travel distance, and trackpoint deliver the best typing experience in the industry. Models like the ThinkPad T480 and T14 also offer flawless Linux kernel compatibility.

**2. HP EliteBook (The Executive Workhorse)**
HP EliteBooks excel in design and audio-visual clarity. Built from CNC-machined unibody aluminum with Bang & Olufsen sound, EliteBooks are ideal for managerial professionals, video conference users, and remote workers who value a modern aesthetic.

**3. Dell Latitude (The High-Reliability Tank)**
Dell Latitudes are renowned for straightforward internal layouts and easily available modular parts. If you want a dependable daily driver that is easy to service, upgrade, and maintain over 5+ years, Latitude 7000 or 5000 series is a superb investment.`,
      coverImage: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
      readingTimeMinutes: 6,
      tags: "ThinkPad, EliteBook, Latitude, Laptop Comparison",
      seoTitle: "ThinkPad vs EliteBook vs Latitude Comparison | Neoatom",
      seoDescription: "Comparing ThinkPad, EliteBook and Latitude laptops for developers, executives, and students in India.",
    },
    {
      title: "How Neoatom Biztech Refurbishes Every Laptop: Inside Our Testing Protocol",
      slug: "inside-neoatom-testing-refurbishment-protocol",
      excerpt: "From motherboards and thermal paste replacement to keyboard stress tests and battery health verification: what happens before your order ships.",
      content: `At Neoatom Biztech Solutions, we believe refurbished does not mean second-hand — it means certified, tested, and guaranteed.

Our technical inspection team in Nehru Place, New Delhi follows a multi-stage protocol:
1. **Visual & Structural Grading:** Casing, hinges, ports, and display bezel are inspected and graded (A+, A, or B).
2. **Motherboard & Port Diagnostics:** Electrical continuity testing on Thunderbolt, USB, HDMI, and charging ICs.
3. **Thermal Overhaul:** Old thermal compound is cleaned off the CPU/GPU and replaced with high-conductivity compound; cooling fans are sanitized.
4. **Keyboard & Trackpad Stress Test:** Every single key is tested for actuation and bounce; multi-touch gestures and biometric sensors are calibrated.
5. **Battery Health Benchmark:** Battery is load-tested under continuous video playback. Devices with degraded batteries are replaced or noted with truthful backup estimates.
6. **Fresh OS & GST Billing:** A fresh, licensed operating system is deployed without bloatware, and each order ships with an official GST tax invoice.`,
      coverImage: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
      readingTimeMinutes: 4,
      tags: "Testing Process, Quality Assurance, Refurbished Tech",
      seoTitle: "Inside Our Laptop Refurbishment Protocol | Neoatom Biztech",
      seoDescription: "Step-by-step look at how Neoatom tests, cleans, and certifies refurbished laptops in New Delhi before dispatch.",
    },
    {
      title: "Battery Health 101: How to Maximize Battery Life on a Refurbished Laptop",
      slug: "battery-health-maximization-refurbished-laptops",
      excerpt: "Actionable charging habits, power thresholds, and BIOS settings to ensure your refurbished laptop battery lasts for years.",
      content: `Modern lithium-ion batteries respond best to balanced charge cycles. Here are 5 practical tips to keep your refurbished laptop running on peak battery health:

1. **Enable Battery Thresholds in BIOS/Software:** If you keep your laptop plugged in at your desk, cap the charge limit to 80%. Lenovo Vantage, Dell Command Power Manager, and HP Battery Health Manager all provide this setting.
2. **Avoid Deep Discharges:** Do not let your battery drop to 0% repeatedly. Reconnect the charger around 15% to 20%.
3. **Keep Temperatures Down:** Excessive heat is the number one enemy of lithium cells. Keep ventilation vents unblocked and avoid using laptops directly on blankets or soft pillows.
4. **Calibrate Every 3 Months:** Once every few months, let the battery drain to 10% and charge it continuously to 100% so the operating system's fuel gauge stays accurate.`,
      coverImage: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80",
      readingTimeMinutes: 4,
      tags: "Battery Tips, Hardware Maintenance, Tech Guide",
      seoTitle: "How to Maximize Battery Life on Refurbished Laptops | Neoatom",
      seoDescription: "Simple steps to extend laptop battery life, calibrate battery health, and use charge thresholds.",
    },
    {
      title: "Best Laptops for Indian Engineering and BCA/MCA Students in 2026",
      slug: "best-laptops-engineering-bca-students-india",
      excerpt: "Curated recommendations for students learning Python, Docker, Web Development, Cloud Computing and Data Science on a budget.",
      content: `Students pursuing B.Tech Computer Science, BCA, MCA, or Data Science bootcamps need laptops with strong multi-core CPUs, at least 16GB RAM for running Docker containers and virtual machines, and fast NVMe storage.

Buying a new laptop with these specs often requires ₹60,000 to ₹80,000. But with certified refurbished business machines:
- **Under ₹25,000:** The Dell Latitude 7490 or Lenovo ThinkPad T480 provides quad-core i5 processing, 16GB RAM, 512GB SSD, and an exceptional typing keyboard.
- **Under ₹35,000:** The ThinkPad X1 Carbon Gen 7 or HP EliteBook 840 G8 delivers lightweight portability for campus commuting along with 11th Gen speed.
- **For AI/ML & 3D Projects:** A mobile workstation like the Dell Precision 3541 or HP ZBook with dedicated Nvidia Quadro GPU delivers stable compute power without overheating.`,
      coverImage: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80",
      readingTimeMinutes: 5,
      tags: "Student Guide, Coding Laptops, Education",
      seoTitle: "Best Refurbished Laptops for Engineering Students | Neoatom",
      seoDescription: "Budget-friendly, high-performance refurbished laptops for programming, Docker, and college students in India.",
    },
  ];

  for (const blog of blogsData) {
    await prisma.blog.create({ data: blog });
  }

  // 8. 15 Comprehensive FAQs across all required categories
  const faqsData = [
    // Order & Delivery
    {
      category: "Order & Delivery",
      question: "How long does delivery take across India?",
      answer: "We ship orders pan-India with multi-layer shockproof packaging. Metro cities usually arrive within 2–5 business days, Tier 2 and Tier 3 cities within 4–7 business days, and remote locations within 5–9 business days. Same-day dispatch is available for orders placed before 1:00 PM IST.",
      displayOrder: 1,
    },
    {
      category: "Order & Delivery",
      question: "Is delivery free on all orders?",
      answer: "Yes, standard delivery is free across most pin codes in India for all prepaid orders. For select remote areas, a nominal courier fee may be displayed transparently at checkout.",
      displayOrder: 2,
    },
    {
      category: "Order & Delivery",
      question: "How can I track my shipment after placing an order?",
      answer: "As soon as your laptop is dispatched from our Nehru Place facility, you will receive an SMS and WhatsApp message containing your courier partner name, tracking AWB number, and a direct live tracking link.",
      displayOrder: 3,
    },

    // Returns & Refund
    {
      category: "Returns & Refund",
      question: "What is your 7-day replacement and return policy?",
      answer: "You are covered by our 7-day policy starting from the exact date of delivery. If the laptop arrives damaged, defective, not functioning, or different from described, you can opt for an immediate replacement or return with full refund. The device must be in original condition with box, accessories, and invoice.",
      displayOrder: 4,
    },
    {
      category: "Returns & Refund",
      question: "Is an unboxing video mandatory for transit damage claims?",
      answer: "Yes. To protect both buyers and sellers from courier mishandling, transit damage or missing accessory claims require a clear, uncut unboxing video recorded from opening the sealed outer courier parcel. Please notify our team within 24 hours of delivery.",
      displayOrder: 5,
    },
    {
      category: "Returns & Refund",
      question: "How does the refund process work?",
      answer: "Once our technical team receives and inspects the returned unit, your refund is approved. For prepaid orders (UPI/cards), refunds reflect in 3–5 working days to the original payment source. For COD orders, refund is transferred via IMPS/NEFT bank transfer within 5–7 working days.",
      displayOrder: 6,
    },

    // Payment & Pricing
    {
      category: "Payment & Pricing",
      question: "What payment methods do you accept?",
      answer: "We accept all major Indian payment methods through Razorpay: UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking, and select digital wallets. Cash on Delivery (COD) is also available for eligible pin codes.",
      displayOrder: 7,
    },
    {
      category: "Payment & Pricing",
      question: "Is there an extra discount for prepaid orders?",
      answer: "Yes! Use coupon code NEO500 at checkout to receive an instant flat ₹500 discount on all prepaid orders paid via UPI, Net Banking, or Cards.",
      displayOrder: 8,
    },
    {
      category: "Payment & Pricing",
      question: "Do all prices include GST and will I get a tax invoice?",
      answer: "Yes, all prices displayed on Neoatom Biztech Solutions are inclusive of 18% GST. Every single order is shipped with a legally valid GST Tax Invoice. You can also enter your company GSTIN during checkout to claim input tax credit.",
      displayOrder: 9,
    },

    // Warranty
    {
      category: "Warranty",
      question: "What is covered under the Neoatom service warranty?",
      answer: "Every certified laptop comes with a 3 to 12-month hardware service warranty (stated clearly on the product page). This covers all internal hardware components including motherboard, processor, RAM, storage SSD, display panels (non-physical failure), and internal ports. If a part fails during the warranty, we repair or replace it free of charge.",
      displayOrder: 10,
    },
    {
      category: "Warranty",
      question: "What is excluded from the warranty coverage?",
      answer: "The warranty does not cover physical drops, liquid spillage, electrical surge/burn marks, cracked displays after delivery, unauthorized tampering or third-party repair, software viruses/OS corruption, or removal of the Neoatom tamper-evident warranty seal.",
      displayOrder: 11,
    },

    // Support & Services
    {
      category: "Support & Services",
      question: "What are your customer support working hours?",
      answer: "Our customer service and technical support desk operates Monday through Saturday, from 10:00 AM to 6:00 PM IST. You can reach us via phone or WhatsApp at +91 89208 29542 or email support@neoatom.in.",
      displayOrder: 12,
    },

    // Sell To Us
    {
      category: "Sell To Us",
      question: "How does the 'Sell To Us' laptop exchange program work?",
      answer: "Simply visit our 'Sell To Us' page and enter your old laptop's brand, model, age, specifications, and condition. Our team will review your submission and provide an upfront valuation estimate within 24 hours. We arrange doorstep inspection and pickup in major cities with instant bank payment.",
      displayOrder: 13,
    },

    // Video Demo
    {
      category: "Video Demo",
      question: "How do I book a Live Laptop Video Demo before buying?",
      answer: "Click the 'Book Live Video Demo' button on any laptop listing. Choose an available date and IST time slot, and enter your WhatsApp number. You will receive an instant meeting link. During the private call, our team member will show you the exact laptop, its physical body, display, ports, and keyboard live on camera.",
      displayOrder: 14,
    },
    {
      category: "Video Demo",
      question: "Do I need to download any software to join the video demo?",
      answer: "No app download is needed. The secure meeting link opens directly in any standard mobile or desktop web browser (Chrome, Safari, Edge, Firefox).",
      displayOrder: 15,
    },
  ];

  for (const faq of faqsData) {
    await prisma.faq.create({ data: faq });
  }

  // 10. Comparison Table ("Neoatom Biztech Solutions vs Others")
  const comparisonData = [
    {
      featureName: "Warranty Period",
      neoatomValue: "Up to 12 Months Comprehensive Service Warranty",
      othersValue: "Usually 30 days or no written warranty",
      category: "Warranty & Support",
      displayOrder: 1,
    },
    {
      featureName: "Testing & Certification",
      neoatomValue: "Rigorous multi-point electrical & thermal diagnostic checklist",
      othersValue: "Basic power-on check only",
      category: "Quality Assurance",
      displayOrder: 2,
    },
    {
      featureName: "Live Video Demo",
      neoatomValue: "Private 1-on-1 video call to inspect actual laptop before paying",
      othersValue: "Stock photos only, no live device inspection",
      category: "Customer Experience",
      displayOrder: 3,
    },
    {
      featureName: "Return / Replacement Policy",
      neoatomValue: "7-Day Replacement or Full Return Policy",
      othersValue: "No returns accepted or difficult dispute process",
      category: "Buyer Protection",
      displayOrder: 4,
    },
    {
      featureName: "Official GST Invoice",
      neoatomValue: "Every order ships with a 100% legal GST tax invoice",
      othersValue: "Handwritten receipts or zero tax documentation",
      category: "Legality & Billing",
      displayOrder: 5,
    },
    {
      featureName: "Operating System & Charger",
      neoatomValue: "Fresh licensed OS installed + tested high-wattage original charger",
      othersValue: "Unlicensed OS, bloatware or cheap third-party adapter",
      category: "Hardware & Software",
      displayOrder: 6,
    },
    {
      featureName: "Physical Store & Presence",
      neoatomValue: "Established center at B24 Deepali Building, Nehru Place, New Delhi",
      othersValue: "Anonymous classifieds or fly-by-night sellers",
      category: "Trust & Credibility",
      displayOrder: 7,
    },
  ];

  for (const comp of comparisonData) {
    await prisma.comparisonRow.create({ data: comp });
  }

  // 11. Service Areas (Pan-India delivery coverage)
  const serviceAreas = [
    { city: "Delhi NCR (Delhi, Noida, Gurugram, Faridabad, Ghaziabad)", state: "Delhi NCR", pincodes: "110001-110096, 201301, 122001", estimatedDays: "1-2 business days (Same day available in select areas)" },
    { city: "Mumbai & MMR", state: "Maharashtra", pincodes: "400001-400104", estimatedDays: "2-3 business days" },
    { city: "Bengaluru", state: "Karnataka", pincodes: "560001-560100", estimatedDays: "2-4 business days" },
    { city: "Hyderabad", state: "Telangana", pincodes: "500001-500095", estimatedDays: "2-4 business days" },
    { city: "Chennai", state: "Tamil Nadu", pincodes: "600001-600120", estimatedDays: "3-5 business days" },
    { city: "Pune", state: "Maharashtra", pincodes: "411001-411060", estimatedDays: "2-4 business days" },
    { city: "Kolkata", state: "West Bengal", pincodes: "700001-700150", estimatedDays: "3-5 business days" },
    { city: "Ahmedabad", state: "Gujarat", pincodes: "380001-380060", estimatedDays: "2-4 business days" },
    { city: "Jaipur", state: "Rajasthan", pincodes: "302001-302035", estimatedDays: "2-3 business days" },
    { city: "Chandigarh Tricity", state: "Punjab/Haryana", pincodes: "160001-160071", estimatedDays: "2-3 business days" },
  ];

  for (const sa of serviceAreas) {
    await prisma.serviceArea.create({ data: sa });
  }

  // 12. Site Counters (SAMPLE - Admin-editable)
  const siteCounters = [
    { key: "laptops_tested", label: "Laptops Tested & Inspected", value: "25,000", suffix: "+", displayOrder: 1 },
    { key: "happy_customers", label: "Satisfied Indian Customers", value: "18,500", suffix: "+", displayOrder: 2 },
    { key: "pincodes_served", label: "Pin Codes Covered Across India", value: "19,000", suffix: "+", displayOrder: 3 },
    { key: "customer_rating", label: "Average Customer Rating", value: "4.8", suffix: " / 5.0", displayOrder: 4 },
  ];

  for (const sc of siteCounters) {
    await prisma.siteCounter.create({ data: sc });
  }

  // 13. Site Settings (Announcement Ticker, Trust Strip, Contact)
  const defaultSettings = [
    {
      key: "announcements",
      value: JSON.stringify([
        "⚡ Easy 7-Day Replacement Guarantee on All Refurbished Laptops",
        "🛡️ Up to 12 Months Comprehensive Hardware Service Warranty",
        "🎉 Flat ₹500 OFF on all Prepaid Orders! Use Coupon: NEO500",
        "✨ Certified Refurbished Business Laptops: Save up to 70% vs MRP",
        "🚚 Free Pan-India Insured Express Delivery from Nehru Place, New Delhi",
      ]),
      description: "Scrolling announcement ticker text items",
    },
    {
      key: "trust_strip",
      value: JSON.stringify([
        { title: "Trusted Refurbisher", subtitle: "100% Quality Inspected & Certified", icon: "ShieldCheck" },
        { title: "100% Secure Checkout", subtitle: "Razorpay Encrypted UPI & Cards", icon: "Lock" },
        { title: "Easy 7-Day Replacement", subtitle: "Zero Hassle Return / Replacement", icon: "RotateCcw" },
        { title: "Dedicated Support", subtitle: "Mon-Sat 10:00 AM – 6:00 PM IST", icon: "Headphones" },
      ]),
      description: "4-item trust strip under hero section",
    },
    {
      key: "contact_details",
      value: JSON.stringify({
        phone: "+91 89208 29542",
        whatsapp: "+91 89208 29542",
        email: "support@neoatom.in",
        address: "B24, Deepali Building, Nehru Place, New Delhi, Delhi 110019, India",
        hours: "10:00 AM - 6:00 PM (Monday - Saturday)",
        coordinates: { lat: 28.5485246, lng: 77.2530104 },
      }),
      description: "Company contact information",
    },
  ];

  for (const setting of defaultSettings) {
    await prisma.siteSetting.create({ data: setting });
  }

  console.log("✅ Database seeding completed successfully with staff accounts, brands, categories, price bands, blogs, FAQs, settings, and comparison data!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

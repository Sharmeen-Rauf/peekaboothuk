const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create Booths
  const booths = [
    { id: "air", name: "Open Air Photo Booth", description: "Studio quality with instant prints", basePrice: 35000 },
    { id: "360", name: "360 Video Booth", description: "Viral slow-motion 360° videos", basePrice: 40000 },
    { id: "digital", name: "Digital Photo Booth", description: "Social media focused & eco-friendly", basePrice: 30000 },
    { id: "vogue", name: "Vogue Magazine Booth", description: "Premium celebrity experience", basePrice: 75000 },
  ];

  for (const booth of booths) {
    await prisma.booth.upsert({
      where: { id: booth.id },
      update: {},
      create: booth,
    });
  }

  // 2. Create Admin User
  await prisma.user.upsert({
    where: { email: "peekaboothrentalweb1850@gmail.com" },
    update: { role: "SUPER_ADMIN" },
    create: {
      email: "peekaboothrentalweb1850@gmail.com",
      name: "Peek-A-Booth Admin",
      role: "SUPER_ADMIN",
    },
  });

  console.log("Seed finished!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

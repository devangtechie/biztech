const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
  const [laptops, units, brands, blogs, faqs, users] = await Promise.all([
    prisma.laptop.count(),
    prisma.laptopUnit.count(),
    prisma.brand.count(),
    prisma.blog.count(),
    prisma.faq.count(),
    prisma.user.count(),
  ]);

  console.log({
    database: "MySQL 8.0 (localhost:3306/biztech)",
    laptops,
    units,
    brands,
    blogs,
    faqs,
    users,
  });

  await prisma.$disconnect();
}

test().catch((e) => {
  console.error("Prisma MySQL Error:", e);
  process.exit(1);
});

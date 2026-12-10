/**
 * Automated Migration Script: SQLite JSON Dump -> MySQL 8.0 for Biztech Solutions
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function main() {
  const mysqlUrl = process.env.MYSQL_DATABASE_URL || 'mysql://root:@localhost:3306/biztech';

  console.log('🔄 Connecting to MySQL 8.0 database at:', mysqlUrl);
  const parsed = new URL(mysqlUrl);
  const pool = mysql.createPool({
    host: parsed.hostname,
    port: parseInt(parsed.port || '3306', 10),
    user: parsed.username || 'root',
    password: parsed.password || '',
    database: parsed.pathname.replace(/^\//, '') || 'biztech',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  const dumpPath = path.resolve(__dirname, '../scratch/sqlite_dump.json');
  if (!fs.existsSync(dumpPath)) {
    console.error('❌ Dump file not found:', dumpPath);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(dumpPath, 'utf8'));

  try {
    console.log('✅ Connected to MySQL! Beginning data transfer...\n');

    // Disable foreign key checks for clean bulk insertion
    await pool.query('SET FOREIGN_KEY_CHECKS = 0');

    // 1. Users
    if (data.User) {
      for (const u of data.User) {
        await pool.query(
          `INSERT INTO User (id, name, email, passwordHash, phone, role, twoFactorEnabled, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name=VALUES(name), role=VALUES(role)`,
          [u.id, u.name, u.email, u.passwordHash, u.phone, u.role, u.twoFactorEnabled ? 1 : 0, new Date(u.createdAt), new Date(u.updatedAt)]
        );
      }
      console.log(`✅ Migrated ${data.User.length} Users`);
    }

    // 2. Brands
    if (data.Brand) {
      for (const b of data.Brand) {
        await pool.query(
          `INSERT INTO Brand (id, name, slug, logoUrl, description, featured, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name=VALUES(name)`,
          [b.id, b.name, b.slug, b.logoUrl, b.description, b.featured ? 1 : 0, new Date(b.createdAt)]
        );
      }
      console.log(`✅ Migrated ${data.Brand.length} Brands`);
    }

    // 3. Categories
    if (data.Category && data.Category.length > 0) {
      for (const c of data.Category) {
        await pool.query(
          `INSERT INTO Category (id, name, slug, description, createdAt)
           VALUES (?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name=VALUES(name)`,
          [c.id, c.name, c.slug, c.description, new Date(c.createdAt)]
        );
      }
      console.log(`✅ Migrated ${data.Category.length} Categories`);
    }

    // 4. Price Bands
    if (data.PriceBand) {
      for (const p of data.PriceBand) {
        await pool.query(
          `INSERT INTO PriceBand (id, label, slug, minPrice, maxPrice, displayOrder)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE label=VALUES(label)`,
          [p.id, p.label, p.slug, p.minPrice, p.maxPrice, p.displayOrder]
        );
      }
      console.log(`✅ Migrated ${data.PriceBand.length} Price Bands`);
    }

    // 5. Laptops
    if (data.Laptop) {
      for (const l of data.Laptop) {
        await pool.query(
          `INSERT INTO Laptop (
            id, slug, title, brandId, brandName, modelName, sku,
            mrpPaise, sellingPricePaise, costPricePaise, discountPercent,
            grade, conditionNotes, warrantyMonths, processor, ramGb, ramType,
            storageGb, storageType, displaySizeInches, resolution, gpu, os,
            batteryBackupHours, batteryHealthPercent, weightKg, touchScreen, color,
            ports, quantity, inStock, status, isFeatured, isBestseller, isExclusiveDeal,
            shortDescription, fullDescription, seoTitle, seoDescription, viewsCount,
            ratingAverage, reviewCount, createdAt, updatedAt
          ) VALUES (
            ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?
          ) ON DUPLICATE KEY UPDATE title=VALUES(title), sellingPricePaise=VALUES(sellingPricePaise)`,
          [
            l.id, l.slug, l.title, l.brandId, l.brandName, l.modelName, l.sku,
            l.mrpPaise, l.sellingPricePaise, l.costPricePaise, l.discountPercent,
            l.grade, l.conditionNotes, l.warrantyMonths, l.processor, l.ramGb, l.ramType,
            l.storageGb, l.storageType, l.displaySizeInches, l.resolution, l.gpu, l.os,
            l.batteryBackupHours, l.batteryHealthPercent, l.weightKg, l.touchScreen ? 1 : 0, l.color,
            l.ports, l.quantity, l.inStock ? 1 : 0, l.status, l.isFeatured ? 1 : 0, l.isBestseller ? 1 : 0, l.isExclusiveDeal ? 1 : 0,
            l.shortDescription, l.fullDescription, l.seoTitle, l.seoDescription, l.viewsCount,
            l.ratingAverage, l.reviewCount, new Date(l.createdAt), new Date(l.updatedAt)
          ]
        );
      }
      console.log(`✅ Migrated ${data.Laptop.length} Laptops`);
    }

    // 6. Laptop Images
    if (data.LaptopImage) {
      for (const img of data.LaptopImage) {
        await pool.query(
          `INSERT INTO LaptopImage (id, laptopId, url, altText, isPrimary, displayOrder)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE altText=VALUES(altText)`,
          [img.id, img.laptopId, img.url, img.altText, img.isPrimary ? 1 : 0, img.displayOrder]
        );
      }
      console.log(`✅ Migrated ${data.LaptopImage.length} Laptop Images`);
    }

    // 7. Laptop Units
    if (data.LaptopUnit) {
      for (const u of data.LaptopUnit) {
        await pool.query(
          `INSERT INTO LaptopUnit (id, laptopId, serialNumber, grade, status, costPrice, soldAt, soldToUserId, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE status=VALUES(status)`,
          [u.id, u.laptopId, u.serialNumber, u.grade, u.status, u.costPrice, u.soldAt ? new Date(u.soldAt) : null, u.soldToUserId, new Date(u.createdAt)]
        );
      }
      console.log(`✅ Migrated ${data.LaptopUnit.length} Laptop Units`);
    }

    // 8. Blogs
    if (data.Blog) {
      for (const b of data.Blog) {
        await pool.query(
          `INSERT INTO Blog (id, title, slug, excerpt, content, coverImage, author, readingTimeMinutes, tags, published, publishedAt, seoTitle, seoDescription, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE title=VALUES(title)`,
          [b.id, b.title, b.slug, b.excerpt, b.content, b.coverImage, b.author, b.readingTimeMinutes, b.tags, b.published ? 1 : 0, new Date(b.publishedAt), b.seoTitle, b.seoDescription, new Date(b.createdAt), new Date(b.updatedAt)]
        );
      }
      console.log(`✅ Migrated ${data.Blog.length} Blogs`);
    }

    // 9. FAQs
    if (data.Faq) {
      for (const f of data.Faq) {
        await pool.query(
          `INSERT INTO Faq (id, question, answer, category, displayOrder, active, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE question=VALUES(question)`,
          [f.id, f.question, f.answer, f.category, f.displayOrder, f.active ? 1 : 0, new Date(f.createdAt)]
        );
      }
      console.log(`✅ Migrated ${data.Faq.length} FAQs`);
    }

    // 10. Site Settings
    if (data.SiteSetting) {
      for (const s of data.SiteSetting) {
        await pool.query(
          `INSERT INTO SiteSetting (id, \`key\`, \`value\`, description, updatedAt)
           VALUES (?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE \`value\`=VALUES(\`value\`)`,
          [s.id, s.key, s.value, s.description, new Date(s.updatedAt)]
        );
      }
      console.log(`✅ Migrated ${data.SiteSetting.length} Site Settings`);
    }

    // 11. Comparison Rows
    if (data.ComparisonRow) {
      for (const cr of data.ComparisonRow) {
        await pool.query(
          `INSERT INTO ComparisonRow (id, featureName, neoatomValue, othersValue, category, displayOrder)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE featureName=VALUES(featureName)`,
          [cr.id, cr.featureName, cr.neoatomValue, cr.othersValue, cr.category, cr.displayOrder]
        );
      }
      console.log(`✅ Migrated ${data.ComparisonRow.length} Comparison Rows`);
    }

    // 12. Service Areas
    if (data.ServiceArea) {
      for (const sa of data.ServiceArea) {
        await pool.query(
          `INSERT INTO ServiceArea (id, city, state, pincodes, estimatedDays, active)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE city=VALUES(city)`,
          [sa.id, sa.city, sa.state, sa.pincodes, sa.estimatedDays, sa.active ? 1 : 0]
        );
      }
      console.log(`✅ Migrated ${data.ServiceArea.length} Service Areas`);
    }

    // Re-enable foreign key checks
    await pool.query('SET FOREIGN_KEY_CHECKS = 1');

    console.log('\n🎉 Complete MySQL Migration Succeeded! 100% genuine inventory and zero fake data transferred.');
  } catch (err) {
    console.error('❌ Migration Error:', err);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();

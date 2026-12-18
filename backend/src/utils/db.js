import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { hashPassword } from './crypto.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.resolve(__dirname, '../../data/buyhoreca.db');
const SCHEMA_FILE = path.resolve(__dirname, '../../schema.sql');

fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

export const db = new DatabaseSync(DB_FILE);

export function initDatabase() {
  const schema = fs.readFileSync(SCHEMA_FILE, 'utf8');
  db.exec(schema);

  const adminCount = db.prepare('SELECT COUNT(*) AS count FROM admins').get().count;
  if (adminCount === 0) {
    db.prepare(
      'INSERT INTO admins (id, name, email, role, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(
      'adm-1',
      'BuyHoReCa Admin',
      'admin@buyhoreca.com',
      'superadmin',
      hashPassword('admin123'),
      new Date().toISOString()
    );
  }

  const catCount = db.prepare('SELECT COUNT(*) AS count FROM categories').get().count;
  if (catCount === 0) {
    const seedCategories = [
      {
        name: 'TABLE TOP',
        nameAr: 'مستلزمات الطاولة',
        slug: 'table-top',
        image: '/images/categories/Speckled Ceramic Dinnerware Tabletop Display.png',
        subs: ['FLATWARE', 'GLASS WARE', 'CROCKERY', 'SALT & PEPPER', 'CONDIMENT ORGANIZER'],
      },
      {
        name: 'KITCHEN TOOL',
        nameAr: 'أدوات المطبخ',
        slug: 'kitchen-tool',
        image: '/images/categories/Modern Kitchen Tools Still Life.png',
        subs: ['KITCHEN CUTLERY', 'KITCHEN HAND TOOL', 'PREPARATION TOOL', 'FOOD STORAGE', 'GN-PANS', 'POLYPANS'],
      },
      {
        name: 'KITCHEN EQUIPMENTS',
        nameAr: 'معدات المطبخ',
        slug: 'kitchen-equipments',
        image: '/images/categories/Modern Kitchen Appliance Showcase.png',
        subs: ['COOKING EQUIPMENT', 'REFRIGERATION', 'FOOD PREP', 'DISHWASHING'],
      },
      {
        name: 'BUFFET',
        nameAr: 'البوفيه',
        slug: 'buffet',
        image: '/images/categories/Elegant Stainless Steel Buffet Display.png',
        subs: [
          'CHAFING DISHES & FOOD WARMERS',
          'COLD DISPLAYS & BOWLS',
          'SERVING TRAYS, PLATTERS & BOWLS',
          'BEVERAGE DISPENSERS',
          'BUFFET RISERS & DISPLAYS',
          'SERVING UTENSILS',
          'CARVING STATIONS & HEAT LAMPS',
        ],
      },
      {
        name: 'PIZZA',
        nameAr: 'البيتزا',
        slug: 'pizza',
        image: '/images/categories/Artisanal Pizza Kitchen in Warm Light.png',
        subs: [
          'PIZZA PEELS',
          'BAKING SURFACES',
          'CUTTING & SLICING TOOLS',
          'DOUGH PREP TOOLS',
          'OVEN ACCESSORIES & MAINTENANCE',
          'SERVING & TOPPING TOOLS',
          'DELIVERY & STORAGE',
        ],
      },
      {
        name: 'COFFEE',
        nameAr: 'القهوة',
        slug: 'coffee',
        image: '/images/categories/Artisanal Coffee Bar Setup.png',
        subs: [
          'ESPRESSO TOOLS & ACCESSORIES',
          'BREWING EQUIPMENT',
          'GRINDERS AND MAINTENANCE',
          'BARISTA GEAR AND SERVING',
        ],
      },
      {
        name: 'BAKING',
        nameAr: 'المخبوزات',
        slug: 'baking',
        image: '/images/categories/Professional Baking Station with Muffins.png',
        subs: [
          'BAKEWARE & MOLDS',
          'BAKING TOOLS & UTENSILS',
          'COMMERCIAL EQUIPMENT',
          'DECORATING SUPPLIES',
          'INGREDIENTS & RAW MATERIALS',
          'PACKAGING & PAPER GOODS',
        ],
      },
      {
        name: 'PRECISION TOOL',
        nameAr: 'الأدوات الدقيقة',
        slug: 'precision-tool',
        image: '/images/categories/Precision Tools Calibration Workbench.png',
        subs: [
          'MEASUREMENT',
          'CUTTING & PREP TOOL',
          'TEMPERATURE & COOKING CONTROL',
          'SPECIALIZED TECHNIQUE TOOLS',
          'TOOLS FOR CHEFS',
        ],
      },
      {
        name: 'HOTEL',
        nameAr: 'الفنادق',
        slug: 'hotel',
        image: '/images/categories/Luxurious Modern Hotel Bedroom.png',
        subs: [
          'BED & BATH LINENS',
          'AMENITIES',
          'ESSENTIALS & ELECTRONICS',
          'HOUSEKEEPING & CLEANING EQUIPMENT',
          'FOOD & BEVERAGE (F&B) SUPPLIES',
          'FRONT OFFICE & GUEST SERVICES',
          'UNIFORMS & STAFF SUPPLIES',
        ],
      },
      {
        name: 'HYGIENE',
        nameAr: 'النظافة والتعقيم',
        slug: 'hygiene',
        image: '/images/categories/Commercial Restroom Cleaning Essentials.png',
        subs: [
          'PERSONAL HYGIENE & CARE PRODUCTS',
          'SURFACE DISINFECTANTS & SANITIZERS',
          'CLEANING TOOLS & EQUIPMENT',
          'PROTECTIVE EQUIPMENT',
          'WASHROOM & FACILITY',
        ],
      },
    ];

    const insertCat = db.prepare(
      'INSERT INTO categories (name, name_ar, slug, image) VALUES (?, ?, ?, ?)'
    );
    const insertSub = db.prepare(
      'INSERT INTO subcategories (category_id, name, sort_order) VALUES (?, ?, ?)'
    );

    for (const cat of seedCategories) {
      const result = insertCat.run(cat.name, cat.nameAr, cat.slug, cat.image);
      const categoryId = Number(result.lastInsertRowid);
      cat.subs.forEach((sub, idx) => {
        insertSub.run(categoryId, sub, idx);
      });
    }
  }

  const productCount = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;
  if (productCount === 0) {
    const insertProd = db.prepare(
      `INSERT INTO products (id, name, name_ar, category, sku, price, old_price, stock, badge, is_best_seller, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    const seedProducts = [
      ['bs-1', 'Commercial Convection Oven 4-Tray Digital', 'فرن حراري تجاري رقمي 4 صواني', 'Kitchen Equipment', 'KE-4021', 3450, 3890, 18, 'Best Seller', 1, '/images/Commercial Convection Oven with Digital Controls.png'],
      ['bs-2', 'Speckled Stoneware Dinner Plate Set (12 Pcs)', 'طقم أطباق عشاء خزفية مرقطة (12 قطعة)', 'Tabletop', 'TT-1184', 420, 495, 64, 'Top Rated', 1, '/images/Speckled Stoneware Plate Set.png'],
      ['bs-3', 'Roll-Top Stainless Steel Chafing Dish 9L', 'سخان بوفيه ستانلس ستيل بغطاء دوار 9 لتر', 'Buffetware', 'BF-3092', 680, null, 42, 'Best Seller', 1, '/images/Stainless Steel Roll-Top Chafing Dish.png'],
      ['bs-4', 'Dual-Group Espresso Machine Pro Barista', 'ماكينة إسبريسو احترافية بمجموعتين للباريستا', 'Coffee', 'CF-8810', 8950, 9600, 7, 'Pro Choice', 1, '/images/Professional Dual-Group Espresso Machine.png'],
    ];
    for (const p of seedProducts) {
      insertProd.run(...p);
    }
  }

  const brandCount = db.prepare('SELECT COUNT(*) AS count FROM brands').get().count;
  if (brandCount === 0) {
    const insertBrand = db.prepare(
      'INSERT INTO brands (id, name, logo, active) VALUES (?, ?, ?, 1)'
    );
    const seedBrands = [
      ['br-1', 'Borgonovo', '/images/Brands/borgonovo_blogo.avif'],
      ['br-2', 'Bunn', '/images/Brands/brand-bunn-logo.avif'],
      ['br-3', 'Cal-Mil', '/images/Brands/CAL_MIL_Red_Badge_Logo.avif'],
      ['br-4', 'Carlisle', '/images/Brands/carlisle-vector-logo.png'],
      ['br-5', 'Cooper-Atkins', '/images/Brands/cooper-atkins-corporation-logo-vector.png'],
      ['br-6', 'Cristema', '/images/Brands/cristema_blogo.avif'],
      ['br-7', 'Ditting', '/images/Brands/ditting_b_logo.avif'],
      ['br-8', 'Hoteloop', '/images/Brands/Hoteloop_e84bbbbd-ba12-4f37-a6e2-41c9e85ce7f6.avif'],
      ['br-9', 'iSi', '/images/Brands/isi_blogo.avif'],
      ['br-10', 'Cambro', '/images/Brands/logo-cambro-ed77fd713f21cf0024a9a2b571e55fffb541df36b756a5b9eee1b3a0be7d8b2c.avif'],
    ];
    for (const b of seedBrands) {
      insertBrand.run(...b);
    }
  }

  const contentCount = db.prepare('SELECT COUNT(*) AS count FROM site_content').get().count;
  if (contentCount === 0) {
    const defaultContent = {
      promoCodes: [
        { id: 'new-customers', label: 'NEW CUSTOMERS', title: '10% OFF FIRST ORDER', code: 'WELCOME10', active: true },
        { id: 'bulk-offer', label: 'BULK ORDER OFFER', title: '5% OFF ABOVE AED 500', code: 'HORECA5', active: true },
      ],
      stats: {
        staff: '30+',
        warehouseSqFt: '25,000',
        showroomSqFt: '5,000',
        productsInStock: '50,000+',
        hotelsServed: '50+',
        restaurantsServed: '500+',
      },
    };
    db.prepare('INSERT INTO site_content (key, value_json) VALUES (?, ?)').run(
      'main',
      JSON.stringify(defaultContent)
    );
  }
}

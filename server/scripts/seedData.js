import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Lead from '../models/Lead.js';
import Order from '../models/Order.js';

dotenv.config();

// ─── Products ─────────────────────────────────────────────────────────────────
const products = [
  {
    name: 'Organic A2 Desi Cow Ghee',
    price: 899,
    stock: 45,
    category: 'Ghee & Dairy',
    description: 'Pure A2 ghee made from desi cow milk using traditional Bilona method. Rich in nutrients and authentic aroma.',
    badge: 'Bestseller',
    comingSoon: false,
  },
  {
    name: 'Wild Forest Honey',
    price: 449,
    stock: 80,
    category: 'Honey',
    description: 'Raw, unprocessed wild forest honey collected from the Himalayan foothills. Natural sweetener with medicinal properties.',
    badge: '100% Natural',
    comingSoon: false,
  },
  {
    name: 'Cold Pressed Groundnut Oil',
    price: 349,
    stock: 60,
    category: 'Oils',
    description: 'Wood-pressed groundnut oil extracted without heat for maximum nutrition retention. Ideal for Indian cooking.',
    badge: 'Wood Pressed',
    comingSoon: false,
  },
  {
    name: 'Organic Turmeric Powder',
    price: 199,
    stock: 120,
    category: 'Spices',
    description: 'High-curcumin organic turmeric grown without pesticides. Perfect for cooking and Ayurvedic use.',
    badge: 'Organic',
    comingSoon: false,
  },
  {
    name: 'Moringa Leaf Powder',
    price: 299,
    stock: 75,
    category: 'Superfoods',
    description: 'Nutrient-dense moringa leaf powder, a complete superfood with 90+ vitamins and minerals.',
    badge: 'Superfood',
    comingSoon: false,
  },
  {
    name: 'Cold Pressed Coconut Oil',
    price: 399,
    stock: 55,
    category: 'Oils',
    description: 'Virgin cold-pressed coconut oil for cooking, hair, and skin care. Pure and unrefined.',
    badge: 'Virgin',
    comingSoon: false,
  },
  {
    name: 'Organic Jaggery Powder',
    price: 179,
    stock: 150,
    category: 'Sweeteners',
    description: 'Natural cane jaggery powder, free from chemicals. A healthy alternative to refined sugar.',
    badge: 'No Chemicals',
    comingSoon: false,
  },
  {
    name: 'Himalayan Pink Salt',
    price: 149,
    stock: 200,
    category: 'Spices',
    description: 'Mineral-rich Himalayan pink salt with 84 trace minerals. Unrefined and naturally pink.',
    badge: 'Mineral Rich',
    comingSoon: false,
  },
  {
    name: 'Ashwagandha Root Powder',
    price: 259,
    stock: 90,
    category: 'Superfoods',
    description: 'Premium Ashwagandha root powder for stress relief and immunity. Certified organic.',
    badge: 'Ayurvedic',
    comingSoon: false,
  },
  {
    name: 'Black Sesame Seeds',
    price: 219,
    stock: 8,
    category: 'Seeds & Grains',
    description: 'Organic black sesame seeds rich in calcium and antioxidants. Great for ladoos and cooking.',
    badge: 'Organic',
    comingSoon: false,
  },
  {
    name: 'Organic Flaxseeds',
    price: 179,
    stock: 110,
    category: 'Seeds & Grains',
    description: 'Golden flaxseeds packed with Omega-3 fatty acids and dietary fibre. Great for smoothies.',
    badge: 'Omega-3 Rich',
    comingSoon: false,
  },
  {
    name: 'Kokum Syrup',
    price: 329,
    stock: 5,
    category: 'Beverages',
    description: 'Traditional Kokum squash made from fresh Kokum fruit. Natural coolant and digestive.',
    badge: 'Traditional',
    comingSoon: false,
  },
  {
    name: 'Organic Red Rice',
    price: 289,
    stock: 65,
    category: 'Seeds & Grains',
    description: 'Nutrient-rich red rice with natural fibre and antioxidants. Grown using traditional farming.',
    badge: 'High Fibre',
    comingSoon: false,
  },
  {
    name: 'Amla (Gooseberry) Powder',
    price: 229,
    stock: 85,
    category: 'Superfoods',
    description: 'Sun-dried Amla powder packed with Vitamin C. Boosts immunity and supports hair health.',
    badge: 'Vitamin C',
    comingSoon: false,
  },
  {
    name: 'A2 Cow Milk Paneer',
    price: 499,
    stock: 0,
    category: 'Ghee & Dairy',
    description: 'Fresh paneer made from pure A2 desi cow milk. Soft, nutritious, and chemical-free.',
    badge: 'A2 Milk',
    comingSoon: true,
  },
];

// ─── Leads ────────────────────────────────────────────────────────────────────
const leads = [
  { name: 'Priya Sharma', email: 'priya.sharma@gmail.com', message: 'I would like to know more about your A2 ghee. Do you ship to Delhi?', status: 'Converted' },
  { name: 'Rahul Gupta', email: 'rahul.gupta@outlook.com', message: 'Interested in bulk orders of honey for our café. Please share wholesale prices.', status: 'Contacted' },
  { name: 'Anjali Verma', email: 'anjali.v@yahoo.com', message: 'Is your turmeric powder certified organic? Need for Ayurvedic purpose.', status: 'Converted' },
  { name: 'Suresh Nair', email: 'suresh.nair@gmail.com', message: 'Looking for cold-pressed coconut oil. What is the shelf life?', status: 'New' },
  { name: 'Meena Patel', email: 'meena.patel@hotmail.com', message: 'My kids love the moringa powder. Can we get a subscription plan?', status: 'Contacted' },
  { name: 'Vikram Singh', email: 'vikram.singh@gmail.com', message: 'Interested in corporate gifting — organic hampers. Please contact me.', status: 'Contacted' },
  { name: 'Sunita Rao', email: 'sunita.rao@gmail.com', message: 'Do you have any discount for first-time buyers? Looking to try ghee and honey.', status: 'New' },
  { name: 'Amit Joshi', email: 'amit.joshi@rediffmail.com', message: 'Please send me the full product catalog with prices.', status: 'New' },
  { name: 'Kavitha Reddy', email: 'kavitha.r@gmail.com', message: 'Are your products available on any e-commerce platforms like Amazon?', status: 'New' },
  { name: 'Deepak Malhotra', email: 'deepak.m@gmail.com', message: 'Loved the jaggery powder! Want to order 5kg. Any bulk discount?', status: 'Converted' },
  { name: 'Nisha Agrawal', email: 'nisha.agrawal@gmail.com', message: 'Can you suggest a detox kit? Looking to start clean eating.', status: 'Contacted' },
  { name: 'Rohit Khanna', email: 'rohit.khanna@gmail.com', message: 'Do you deliver to Jaipur? Would like to try ashwagandha powder.', status: 'New' },
];

// ─── Orders helper ────────────────────────────────────────────────────────────
function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

const customerNames = ['Priya Sharma', 'Rahul Gupta', 'Anjali Verma', 'Deepak Malhotra', 'Meena Patel', 'Vikram Singh', 'Sunita Rao', 'Kavitha Reddy', 'Nisha Agrawal', 'Arjun Mehta', 'Pooja Iyer', 'Sanjay Pillai'];
const customerEmails = ['priya.sharma@gmail.com', 'rahul.gupta@outlook.com', 'anjali.v@yahoo.com', 'deepak.m@gmail.com', 'meena.patel@hotmail.com', 'vikram.singh@gmail.com', 'sunita.rao@gmail.com', 'kavitha.r@gmail.com', 'nisha.agrawal@gmail.com', 'arjun.m@gmail.com', 'pooja.iyer@gmail.com', 'sanjay.p@gmail.com'];
const statuses = ['Pending', 'Shipped', 'Delivered'];

// ─── Main Seed ────────────────────────────────────────────────────────────────
const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { tlsAllowInvalidCertificates: true });
    console.log('Connected to MongoDB ✅');

    // Clear existing data (except admin user)
    await Product.deleteMany({});
    await Lead.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared old products, leads, and orders 🗑️');

    // Seed Products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Seeded ${createdProducts.length} products`);

    // Seed Leads
    const createdLeads = await Lead.insertMany(leads);
    console.log(`✅ Seeded ${createdLeads.length} leads`);

    // Seed Orders — spread over last 6 months for analytics charts
    const orders = [];
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const availableProducts = createdProducts.filter(p => !p.comingSoon && p.stock > 0);

    for (let i = 0; i < 60; i++) {
      const numItems = Math.floor(Math.random() * 3) + 1;
      const orderProducts = [];
      let total = 0;

      for (let j = 0; j < numItems; j++) {
        const prod = availableProducts[Math.floor(Math.random() * availableProducts.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        orderProducts.push({
          name: prod.name,
          quantity,
          price: prod.price,
          productId: prod._id,
        });
        total += prod.price * quantity;
      }

      const customerIndex = Math.floor(Math.random() * customerNames.length);
      orders.push({
        products: orderProducts,
        total,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        customerName: customerNames[customerIndex],
        customerEmail: customerEmails[customerIndex],
        createdAt: randomDate(sixMonthsAgo, now),
        updatedAt: new Date(),
      });
    }

    await Order.insertMany(orders);
    console.log(`✅ Seeded ${orders.length} orders spread over 6 months`);

    console.log('\n🎉 All demo data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();

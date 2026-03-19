import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { tlsAllowInvalidCertificates: true });
    console.log('Connected to MongoDB ✅');

    const existingAdmin = await User.findOne({ email: 'admin@raghushyam.com' });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('  Email: admin@raghushyam.com');
      process.exit(0);
    }

    await User.create({
      email: 'admin@raghushyam.com',
      password: 'admin123',
      role: 'admin',
    });

    console.log('Admin user created successfully! ✅');
    console.log('  Email: admin@raghushyam.com');
    console.log('  Password: admin123');
    console.log('  ⚠️  Change this password in production!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedAdmin();

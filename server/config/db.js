import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      tlsAllowInvalidCertificates: true, // Dev workaround for Node.js v24 OpenSSL TLS issue
    });
    console.log('MongoDB Connected ✅');
  } catch (error) {
    console.error('DB Error:', error.message);
    process.exit(1);
  }
};

export default connectDB;

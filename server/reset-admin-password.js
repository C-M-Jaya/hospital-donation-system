const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    return true;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    return false;
  }
};

const resetAdminPassword = async () => {
  try {
    const connected = await connectDB();
    if (!connected) {
      process.exit(1);
    }

    const User = require('./models/User');
    
    console.log('\n🔄 Generating new bcrypt hash for "password123"...');
    
    // Generate fresh hash
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    console.log('⏳ Updating admin user in database...\n');

    // Update admin user
    const result = await User.updateOne(
      { email: 'alice@example.com' },
      { $set: { password: hashedPassword } }
    );

    if (result.modifiedCount > 0) {
      console.log(`
╔════════════════════════════════════════════════════╗
║     ✅ Admin Password Reset Successfully!         ║
╚════════════════════════════════════════════════════╝

📋 LOGIN CREDENTIALS:
   Email:    alice@example.com
   Password: password123
   Role:     admin

🔐 NEW BCRYPT HASH (saved in database):
   ${hashedPassword}

✨ You can now login with the credentials above!

🧪 TEST LOGIN:
   POST http://localhost:5000/api/auth/login
   Body: {
     "email": "alice@example.com",
     "password": "password123"
   }
      `);
    } else {
      console.log('❌ Admin user not found in database');
      console.log('Make sure you have seeded the database first: npm run seed');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

// Run the reset
console.log(`
╔════════════════════════════════════════════════════╗
║     Hospital Donation System - Admin Password Reset║
╚════════════════════════════════════════════════════╝
`);

resetAdminPassword();

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Hospital = require('../models/Hospital');
const Campaign = require('../models/Campaign');
const Donation = require('../models/Donation');

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB Connected for seeding');
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Seed data
const seedDatabase = async () => {
  try {
    // Connect to DB
    await connectDB();

    // Clear existing data (optional)
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Hospital.deleteMany({});
    await Campaign.deleteMany({});
    await Donation.deleteMany({});

    // Create Users
    console.log('👥 Creating users...');
    const users = await User.insertMany([
      {
        name: "John Donor",
        email: "john@example.com",
        password: "password123",
        phone: "9876543210",
        role: "donor",
        isVerified: true,
        address: {
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "USA"
        }
      },
      {
        name: "Alice Smith",
        email: "alice@example.com",
        password: "password123",
        phone: "9876543211",
        role: "donor",
        isVerified: true,
        address: {
          street: "456 Oak Ave",
          city: "Los Angeles",
          state: "CA",
          zipCode: "90001",
          country: "USA"
        }
      },
      {
        name: "City Hospital",
        email: "city.hospital@example.com",
        password: "password123",
        phone: "5551234567",
        role: "hospital",
        isVerified: true
      },
      {
        name: "Grace Medical Center",
        email: "grace.medical@example.com",
        password: "password123",
        phone: "5559876543",
        role: "hospital",
        isVerified: true
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: "password123",
        phone: "5550000000",
        role: "admin",
        isVerified: true
      }
    ]);

    console.log(`✅ Created ${users.length} users`);

    // Create Hospitals
    console.log('🏥 Creating hospitals...');
    const hospitals = await Hospital.insertMany([
      {
        userId: users[2]._id, // City Hospital user
        hospitalName: "City Hospital",
        registrationNumber: "REG001",
        description: "A leading healthcare provider in the city",
        website: "www.cityhospital.com",
        contactPerson: "Dr. Smith",
        department: "Emergency Care",
        totalBeds: 250,
        specializations: ["Cardiology", "Neurology", "Oncology"],
        isApproved: true,
        rating: 4.5
      },
      {
        userId: users[3]._id, // Grace Medical Center user
        hospitalName: "Grace Medical Center",
        registrationNumber: "REG002",
        description: "Compassionate healthcare for everyone",
        website: "www.gracemedical.com",
        contactPerson: "Dr. Johnson",
        department: "General Medicine",
        totalBeds: 180,
        specializations: ["Pediatrics", "Orthopedics"],
        isApproved: true,
        rating: 4.8
      }
    ]);

    console.log(`✅ Created ${hospitals.length} hospitals`);

    // Create Campaigns
    console.log('📢 Creating campaigns...');
    const campaigns = await Campaign.insertMany([
      {
        hospitalId: hospitals[0]._id,
        title: "Emergency ICU Equipment Fund",
        description: "Help us purchase life-saving ICU equipment for our emergency department",
        category: "medical-equipment",
        goalAmount: 500000,
        currentAmount: 125000,
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-12-31'),
        status: "active",
        donorCount: 45
      },
      {
        hospitalId: hospitals[0]._id,
        title: "Medicines & Supplies Drive",
        description: "Support our mission to provide essential medicines to needy patients",
        category: "medicines",
        goalAmount: 200000,
        currentAmount: 85000,
        startDate: new Date('2024-02-01'),
        endDate: new Date('2024-08-31'),
        status: "active",
        donorCount: 120
      },
      {
        hospitalId: hospitals[1]._id,
        title: "Pediatric Ward Renovation",
        description: "Create a safe and comfortable space for our young patients",
        category: "general",
        goalAmount: 300000,
        currentAmount: 180000,
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-09-15'),
        status: "active",
        donorCount: 78
      },
      {
        hospitalId: hospitals[1]._id,
        title: "Emergency Care Supplies",
        description: "Emergency medical supplies for disaster relief",
        category: "emergency-care",
        goalAmount: 150000,
        currentAmount: 150000,
        startDate: new Date('2023-01-01'),
        endDate: new Date('2023-12-31'),
        status: "completed",
        donorCount: 200
      }
    ]);

    console.log(`✅ Created ${campaigns.length} campaigns`);

    // Create Donations
    console.log('💰 Creating donations...');
    const donations = await Donation.insertMany([
      {
        donorId: users[0]._id,
        campaignId: campaigns[0]._id,
        hospitalId: hospitals[0]._id,
        amount: 10000,
        paymentMethod: "credit-card",
        transactionId: "TXN-2024-001",
        status: "completed",
        donorName: "John Donor",
        donorEmail: users[0].email,
        message: "Great work saving lives!",
        isAnonymous: false
      },
      {
        donorId: users[1]._id,
        campaignId: campaigns[0]._id,
        hospitalId: hospitals[0]._id,
        amount: 15000,
        paymentMethod: "debit-card",
        transactionId: "TXN-2024-002",
        status: "completed",
        donorName: "Alice Smith",
        donorEmail: users[1].email,
        message: "Keep up the good work!",
        isAnonymous: false
      },
      {
        donorId: users[0]._id,
        campaignId: campaigns[2]._id,
        hospitalId: hospitals[1]._id,
        amount: 25000,
        paymentMethod: "net-banking",
        transactionId: "TXN-2024-003",
        status: "completed",
        donorName: "John Donor",
        donorEmail: users[0].email,
        message: "Love your work for children!",
        isAnonymous: false
      },
      {
        donorId: users[1]._id,
        campaignId: campaigns[1]._id,
        hospitalId: hospitals[0]._id,
        amount: 5000,
        paymentMethod: "upi",
        transactionId: "TXN-2024-004",
        status: "completed",
        donorName: "Anonymous",
        donorEmail: "anonymous@example.com",
        message: "Help the needy",
        isAnonymous: true
      }
    ]);

    console.log(`✅ Created ${donations.length} donations`);

    console.log(`
╔════════════════════════════════════════╗
║     Database Seeding Complete! ✅      ║
╚════════════════════════════════════════╝

Summary:
  👥 Users: ${users.length}
  🏥 Hospitals: ${hospitals.length}
  📢 Campaigns: ${campaigns.length}
  💰 Donations: ${donations.length}

Sample Credentials:
  Donor:
    Email: john@example.com
    Password: password123

  Hospital:
    Email: city.hospital@example.com
    Password: password123

  Admin:
    Email: admin@example.com
    Password: password123
    `);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
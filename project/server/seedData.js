import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/adidas-ecommerce';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      family: 4
    });
    console.log('MongoDB connected for seeding...');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
};

// Import models from index.js
import { User, Product } from './index.js';

// Sample data
const userData = [
  {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
  }
];

const productData = [
  {
    name: 'Adidas Predator Elite FG',
    price: 249.99,
    image: 'https://images.pexels.com/photos/6540980/pexels-photo-6540980.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'boots',
    description: 'The ultimate precision boot for the elite player. Features advanced control elements for perfect touch and striking power.',
    isNewProduct: true,
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12']
  },
  {
    name: 'Adidas X Speedportal+ FG',
    price: 179.99,
    originalPrice: 219.99,
    discount: 18,
    image: 'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'boots',
    description: 'Designed for speed demons. Ultra-lightweight with optimized traction for explosive acceleration and quick directional changes.',
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12']
  },
  {
    name: 'Adidas Copa Pure+ FG',
    price: 199.99,
    image: 'https://images.pexels.com/photos/5730956/pexels-photo-5730956.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'boots',
    description: 'The modern classic. Premium K-leather upper offers exceptional touch and comfort for the technically gifted player.',
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12']
  },
  {
    name: 'Adidas Gamemode Knit FG',
    price: 129.99,
    originalPrice: 159.99,
    discount: 19,
    image: 'https://images.pexels.com/photos/13591748/pexels-photo-13591748.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'boots',
    description: 'A versatile boot for all-around players. Knit upper provides comfort and durability at an affordable price point.',
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12']
  },
  {
    name: 'Adidas Training Jersey',
    price: 59.99,
    image: 'https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'clothing',
    description: 'Breathable and lightweight training jersey with moisture-wicking technology to keep you dry during intense sessions.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    name: 'Adidas Training Pants',
    price: 49.99,
    originalPrice: 69.99,
    discount: 29,
    image: 'https://images.pexels.com/photos/6823164/pexels-photo-6823164.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'clothing',
    description: 'Comfortable training pants with tapered fit and zippered ankles. Perfect for training in all conditions.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    name: 'Adidas Soccer Ball',
    price: 29.99,
    image: 'https://images.pexels.com/photos/3448250/pexels-photo-3448250.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'equipment',
    description: 'Official size and weight match ball with durable construction for consistent performance on any surface.',
    sizes: ['3', '4', '5']
  },
  {
    name: 'Adidas Shin Guards',
    price: 19.99,
    image: 'https://images.pexels.com/photos/8224728/pexels-photo-8224728.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'equipment',
    description: 'Lightweight shin guards offering excellent protection without restricting movement.',
    isNewProduct: true,
    sizes: ['S', 'M', 'L']
  }
];

// Seed data function
const seedData = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    
    console.log('Existing data cleared');
    
    // Create users with hashed passwords
    const hashedUsers = await Promise.all(
      userData.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
        return user;
      })
    );
    
    // Insert users
    await User.insertMany(hashedUsers);
    console.log('Users seeded successfully');
    
    // Insert products
    await Product.insertMany(productData);
    console.log('Products seeded successfully');
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

// Run the seeding function
seedData();
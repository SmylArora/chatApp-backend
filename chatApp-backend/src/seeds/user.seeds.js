import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { connectDb } from "../lib/db.js";
import User from "../models/user.model.js";

config();

const seedUsers = [
  {
    email: "jane.smith1@example.com",
    fullName: "Jane Smith",
    password: "password123",
    profilePic: "https://i.pravatar.cc/150?img=11"
  },
  {
    email: "alex.brown2@example.com",
    fullName: "Alex Brown",
    password: "secure456",
    profilePic: "https://i.pravatar.cc/150?img=12"
  },
  {
    email: "emma.wilson3@example.com",
    fullName: "Emma Wilson",
    password: "mypassword7",
    profilePic: "https://i.pravatar.cc/150?img=13"
  },
  {
    email: "michael.jordan4@example.com",
    fullName: "Michael Jordan",
    password: "pass7890",
    profilePic: "https://i.pravatar.cc/150?img=14"
  },
  {
    email: "olivia.martin5@example.com",
    fullName: "Olivia Martin",
    password: "olivia321",
    profilePic: "https://i.pravatar.cc/150?img=15"
  },
  {
    email: "daniel.lee6@example.com",
    fullName: "Daniel Lee",
    password: "leeDaniel1",
    profilePic: "https://i.pravatar.cc/150?img=16"
  },
  {
    email: "sophia.clark7@example.com",
    fullName: "Sophia Clark",
    password: "clark888",
    profilePic: "https://i.pravatar.cc/150?img=17"
  },
  {
    email: "ryan.walker8@example.com",
    fullName: "Ryan Walker",
    password: "walker007",
    profilePic: "https://i.pravatar.cc/150?img=18"
  },
  {
    email: "isabella.hall9@example.com",
    fullName: "Isabella Hall",
    password: "hallIsabella",
    profilePic: "https://i.pravatar.cc/150?img=19"
  },
  {
    email: "liam.anderson10@example.com",
    fullName: "Liam Anderson",
    password: "anderson10",
    profilePic: "https://i.pravatar.cc/150?img=20"
  }
];

const seedDatabase = async () => {
  try {
    await connectDb();

    const hashedUsers = await Promise.all(
      seedUsers.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return {
          ...user,
          password: hashedPassword
        };
      })
    );

    await User.insertMany(hashedUsers);
    console.log("✅ Database seeded successfully with hashed passwords");

    process.exit();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();

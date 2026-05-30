import mongoose from "mongoose";
import dotenv from "dotenv";
import Department from "../models/Department.model.js";
import Doctor from "../models/Doctor.model.js";
import User from "../models/User.model.js";

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for Seeding");

    await Department.deleteMany({});
    await Doctor.deleteMany({});
    await User.deleteMany({});

    // Create Admin User
    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@hospital.com",
      password: "password123", // normally we'd hash, but user asked for simple normal code
      role: "Admin"
    });

    // Create Patient User
    const patientUser = await User.create({
      name: "Patient User",
      email: "patient@hospital.com",
      password: "password123",
      role: "Patient"
    });

    // Departments
    const depts = await Department.create([
      { name: "Cardiology", maxDoctors: 3, dailyPatientLimit: 50 },
      { name: "Orthopedics", maxDoctors: 3, dailyPatientLimit: 50 },
      { name: "General Medicine", maxDoctors: 5, dailyPatientLimit: 100 }
    ]);

    // Doctors
    await Doctor.create([
      { name: "Dr. Arun Kumar", department: depts[0]._id, dailyLimit: 20 },
      { name: "Dr. Rajesh Singh", department: depts[1]._id, dailyLimit: 20 },
      { name: "Dr. Priya Sharma", department: depts[2]._id, dailyLimit: 30 }
    ]);

    console.log("Database Seeded Successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed", err);
    process.exit(1);
  }
};

seedDB();

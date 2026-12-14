import dotenv from "dotenv";
import mongoose from "mongoose";

import { connectDB } from "./config/db.js";
import Doctor from "./models/Doctor.js";
import Clinic from "./models/Clinic.js";

dotenv.config();
await connectDB();

// This seed script is intentionally non-destructive: it never clears data.
// Appointment records are not seeded because every appointment must belong
// to a real authenticated User account.

const doctorCount = await Doctor.countDocuments();
if (doctorCount === 0) {
  await Doctor.insertMany([
    {
      name: "Dr. Sarah Ahmed",
      specialty: "Cardiology",
      experience: "8 years",
      consultationFee: 20,
      clinic: "MediCare Central",
    },
    {
      name: "Dr. Omar Khalid",
      specialty: "Dermatology",
      experience: "6 years",
      consultationFee: 15,
      clinic: "MediCare Al Khuwair",
    },
    {
      name: "Dr. Lina Hassan",
      specialty: "Pediatrics",
      experience: "10 years",
      consultationFee: 18,
      clinic: "MediCare Central",
    },
    {
      name: "Dr. Faisal Nasser",
      specialty: "Orthopedics",
      experience: "12 years",
      consultationFee: 25,
      clinic: "MediCare Seeb",
    },
    {
      name: "Dr. Maryam Said",
      specialty: "Neurology",
      experience: "9 years",
      consultationFee: 30,
      clinic: "MediCare Al Khuwair",
    },
  ]);
  console.log("Inserted five demo doctors.");
} else {
  console.log(`Kept existing doctors (${doctorCount}).`);
}

const clinicCount = await Clinic.countDocuments();
if (clinicCount === 0) {
  await Clinic.insertMany([
    {
      name: "MediCare Central",
      address: "Muscat, Oman",
      phone: "+968 24000001",
      isOpen: true,
      location: {
        type: "Point",
        coordinates: [58.4059, 23.588],
      },
    },
    {
      name: "MediCare Al Khuwair",
      address: "Al Khuwair, Muscat, Oman",
      phone: "+968 24000002",
      isOpen: true,
      location: {
        type: "Point",
        coordinates: [58.421, 23.593],
      },
    },
    {
      name: "MediCare Seeb",
      address: "Seeb, Muscat, Oman",
      phone: "+968 24000003",
      isOpen: false,
      location: {
        type: "Point",
        coordinates: [58.187, 23.67],
      },
    },
    {
      name: "MediCare Qurum",
      address: "Qurum, Muscat, Oman",
      phone: "+968 24000004",
      isOpen: true,
      location: {
        type: "Point",
        coordinates: [58.48, 23.62],
      },
    },
    {
      name: "MediCare Muttrah",
      address: "Muttrah, Muscat, Oman",
      phone: "+968 24000005",
      isOpen: true,
      location: {
        type: "Point",
        coordinates: [58.56, 23.615],
      },
    },
  ]);
  console.log("Inserted five demo clinics.");
} else {
  console.log(`Kept existing clinics (${clinicCount}).`);
}

console.log("Seed completed. Existing appointments and user accounts were preserved.");
await mongoose.disconnect();

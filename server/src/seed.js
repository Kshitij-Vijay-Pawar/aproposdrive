import mongoose from "mongoose";
import dotenv from "dotenv";
import Contact from "./models/Contact.model.js";

dotenv.config();

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Contact.insertMany([
    {
      name: "Arjun Singh",
      email: "arjun.singh.fake@example.com",
      phone: "9876543210",
    },
    {
      name: "Priya Sharma",
      email: "priya.sharma.fake@example.com",
      phone: "9123456789",
    },
    {
      name: "Kavita Rao",
      email: "kavita.rao.fake@example.com",
      phone: "9988776655",
    },
    {
      name: "Arjun Singh",
      email: "arjun.singh.fake@example.com",
      phone: "9876543210",
    },
    {
      name: "Priya Sharma",
      email: "priya.sharma.fake@example.com",
      phone: "9123456789",
    },
    {
      name: "Kavita Rao",
      email: "kavita.rao.fake@example.com",
      phone: "9988776655",
    },
  ]);

  console.log("Sample data inserted");
  process.exit();
};

seedData();

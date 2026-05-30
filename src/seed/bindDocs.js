import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Doctor from "../models/Doctor.model.js";
import User from "../models/User.model.js";

const bindDocs = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/opd_system");
    const docs = await Doctor.find();
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash("password123", salt);
    
    for (let doc of docs) {
      const email = doc.name.toLowerCase().replace("dr. ", "").split(" ")[0] + "@hospital.com";
      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({ name: doc.name, email, password: hash, role: "Doctor" });
      }
      doc.userId = user._id;
      await doc.save();
      console.log("Linked", doc.name, "to", email);
    }
    console.log("Done binding docs");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

bindDocs();

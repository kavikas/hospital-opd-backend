import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    maxDoctors: {
      type: Number,
      required: true
    },
    dailyPatientLimit: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);

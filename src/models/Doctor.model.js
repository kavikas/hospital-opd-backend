import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false // temporarily false so existing seeded data doesn't crash before script runs
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    dailyLimit: {
      type: Number,
      default: 20
    },
    todayCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);

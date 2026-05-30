import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient"
    },
    patientName: { type: String, required: true },
    patientPhone: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true
    },
    visitType: { type: String, default: "Consultation" },
    symptoms: { type: String },
    slot: { type: String },
    appointmentDate: {
      type: Date,
      default: () => new Date().setHours(0, 0, 0, 0)
    },
    tokenNumber: { type: String, required: true },
    status: {
      type: String,
      enum: ["WAITING", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
      default: "WAITING"
    },
    prescriptionData: { type: Object }
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);

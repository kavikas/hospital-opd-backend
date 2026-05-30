import Department from "../models/Department.model.js";
import Doctor from "../models/Doctor.model.js";
import Appointment from "../models/Appointment.model.js";
import Queue from "../models/Queue.model.js";

/**
 * BOOK OPD APPOINTMENT
 */
export const bookOPD = async (data) => {
  const { patientId, patientName, patientPhone, age, gender, departmentId, visitType, symptoms, slot } = data;

  // 1️⃣ Validate department
  const department = await Department.findById(departmentId);
  if (!department) {
    throw new Error("Department not found");
  }

  // 2️⃣ Fetch active doctors in department
  const doctors = await Doctor.find({
    department: department._id,
    isActive: true
  });

  if (doctors.length === 0) {
    throw new Error("No doctors available in this department");
  }

  // 3️⃣ Load balancing → find doctor with minimum waiting appointments today
  let selectedDoctor = null;
  let minQueueLength = Infinity;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (const doctor of doctors) {
    const queueLength = await Appointment.countDocuments({
      doctor: doctor._id,
      status: "WAITING",
      appointmentDate: { $gte: today }
    });

    if (queueLength < minQueueLength) {
      minQueueLength = queueLength;
      selectedDoctor = doctor;
    }
  }

  if (!selectedDoctor) {
    throw new Error("Doctor assignment failed");
  }

  // 4️⃣ Generate token number safely
  const tokenNumber = `T-${minQueueLength + 1}`;

  // 5️⃣ Create appointment
  const appointment = new Appointment({
    patient: patientId || null,
    patientName,
    patientPhone,
    age,
    gender,
    department: department._id,
    doctor: selectedDoctor._id,
    visitType,
    symptoms,
    slot,
    tokenNumber,
    status: "WAITING",
    appointmentDate: new Date()
  });

  await appointment.save();

  // Return populated appointment for real-time frontend
  return await Appointment.findById(appointment._id).populate("doctor department");
};

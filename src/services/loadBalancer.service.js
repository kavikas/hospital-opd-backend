import Doctor from "../models/Doctor.model.js";

export const assignDoctor = async (departmentId) => {
  const doctors = await Doctor.find({
    department: departmentId,
    isActive: true
  });

  if (!doctors.length) {
    throw new Error("No doctors available");
  }

  // find least loaded doctor
  doctors.sort((a, b) => a.todayCount - b.todayCount);

  const selectedDoctor = doctors[0];

  if (selectedDoctor.todayCount >= selectedDoctor.dailyLimit) {
    throw new Error("Doctor daily limit reached");
  }

  return selectedDoctor;
};

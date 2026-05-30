import Department from "../models/Department.model.js";

const departments = [
  {
    name: "General",
    maxDoctors: 3,
    dailyPatientLimit: 60
  },
  {
    name: "Orthopedic",
    maxDoctors: 3,
    dailyPatientLimit: 45
  },
  {
    name: "Cardiology",
    maxDoctors: 3,
    dailyPatientLimit: 30
  }
];

export const seedDepartments = async () => {
  for (const dept of departments) {
    const exists = await Department.findOne({ name: dept.name });
    if (!exists) {
      await Department.create(dept);
      console.log(`✅ Department seeded: ${dept.name}`);
    }
  }
};

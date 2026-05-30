import Doctor from "../models/Doctor.model.js";
import Department from "../models/Department.model.js";

export const seedDoctors = async () => {
  const departments = await Department.find();

  const doctors = [
    { name: "Dr. Kumar", dept: "General" },
    { name: "Dr. Priya", dept: "General" },
    { name: "Dr. Ravi", dept: "General" },

    { name: "Dr. Arun", dept: "Orthopedic" },
    { name: "Dr. Meena", dept: "Orthopedic" },
    { name: "Dr. Suresh", dept: "Orthopedic" },

    { name: "Dr. Shah", dept: "Cardiology" },
    { name: "Dr. Nisha", dept: "Cardiology" },
    { name: "Dr. Rahul", dept: "Cardiology" }
  ];

  for (const doc of doctors) {
    const department = departments.find(d => d.name === doc.dept);
    if (!department) continue;

    const exists = await Doctor.findOne({ name: doc.name });
    if (!exists) {
      await Doctor.create({
        name: doc.name,
        department: department._id
      });
      console.log(`👨‍⚕️ Doctor seeded: ${doc.name}`);
    }
  }
};

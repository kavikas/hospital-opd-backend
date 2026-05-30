import mongoose from "mongoose";
import Doctor from "../src/models/Doctor.model.js";
import Appointment from "../src/models/Appointment.model.js";

mongoose.connect("mongodb://localhost:27017/opd_system").then(async () => {
  const doctor = await Doctor.findOne({ userId: "6a198c81b1c8445c401040c6" });
  console.log("Found Doctor:", doctor._id);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const appointments = await Appointment.find({
    doctor: doctor._id,
    status: { $in: ["WAITING", "IN_PROGRESS"] },
    appointmentDate: { $gte: today }
  });
  console.log("Appointments Found:", appointments.length);

  const allAppts = await Appointment.find({});
  console.log("ALL Appointments in DB:", allAppts.length);
  if(allAppts.length > 0) {
    console.log("First Appt Doctor ID type:", typeof allAppts[0].doctor, allAppts[0].doctor);
    console.log("Doctor ID type:", typeof doctor._id, doctor._id);
    console.log("Are they equal?", String(allAppts[0].doctor) === String(doctor._id));
    console.log("Is appointmentDate >= today?", allAppts[0].appointmentDate >= today, allAppts[0].appointmentDate, today);
  }
  
  mongoose.disconnect();
});

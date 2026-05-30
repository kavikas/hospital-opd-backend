import Appointment from "../models/Appointment.model.js";
import Doctor from "../models/Doctor.model.js";

export const getDoctorProfile = async (req, res) => {
  try {
    const { doctorId: userId } = req.params;
    const doctor = await Doctor.findOne({ userId }).populate("department");
    if (!doctor) return res.status(404).json({ message: "Doctor not found for this user account" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDoctorQueue = async (req, res) => {
  try {
    const { doctorId: userId } = req.params;
    const doctor = await Doctor.findOne({ userId });
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const appointments = await Appointment.find({
      doctor: doctor._id,
      status: { $in: ["WAITING", "IN_PROGRESS"] },
      appointmentDate: { $gte: today }
    }).sort({ tokenNumber: 1 }).populate("patient");
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCompletedAppointments = async (req, res) => {
  try {
    const { doctorId: userId } = req.params;
    const doctor = await Doctor.findOne({ userId });
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });

    const appointments = await Appointment.find({
      doctor: doctor._id,
      status: "COMPLETED"
    }).sort({ updatedAt: -1 }).populate("patient");
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { status, prescriptionData } = req.body;
    
    const appointment = await Appointment.findByIdAndUpdate(
      appointmentId,
      { status, prescriptionData },
      { new: true }
    ).populate("patient doctor");
    
    // Emit socket event
    const io = req.app.get("io");
    if (io) {
      io.emit("appointment_updated", appointment);
    }
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
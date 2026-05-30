import Queue from "../models/Queue.model.js";

export const addToQueue = async (doctorId, appointment) => {
  const queueItem = new Queue({
    doctor: doctorId,
    appointment: appointment._id,
    tokenNumber: appointment.tokenNumber
  });

  await queueItem.save();
  return queueItem;
};

import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/opd_system').then(async () => {
  const db = mongoose.connection.useDb('opd_system');
  const admin = await db.collection('users').findOne({ role: 'Admin' });
  
  if (admin && admin.password === 'password123') {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password123', salt);
    await db.collection('users').updateOne({ role: 'Admin' }, { $set: { password: hash } });
    console.log('Admin password hashed successfully!');
  } else {
    console.log('Admin password is not plain text or admin not found.');
  }
  mongoose.disconnect();
});

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL;
  const user = await User.findOne({ email });
  if (user) { user.role = 'admin'; await user.save(); console.log('Promoted to admin:', email); }
  else { await User.create({ name: 'Admin', email, password: process.env.ADMIN_PASSWORD, role: 'admin' }); console.log('Admin created:', email); }
  process.exit(0);
})();

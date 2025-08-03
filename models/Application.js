const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ApplicationSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  address: String,
  dob: String,
  ssn: String,
  license: String,
  taxInfo: String,
  education: String,
  lastEmployer: String,
  lastTitle: String,
  employmentDates: String,
  reasonLeaving: String,
});

ApplicationSchema.pre('save', async function (next) {
  if (this.isModified('ssn')) {
    this.ssn = await bcrypt.hash(this.ssn, 10);
  }
  if (this.isModified('license')) {
    this.license = await bcrypt.hash(this.license, 10);
  }
  if (this.isModified('taxInfo')) {
    this.taxInfo = await bcrypt.hash(this.taxInfo, 10);
  }
  next();
});

module.exports = mongoose.model('Application', ApplicationSchema);

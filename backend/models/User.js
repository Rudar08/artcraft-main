const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  fullname: string,
  street: string,
  city: string,
  state: string,
  zipCode: string,
  isDefault: {
    type: Boolean,
    default: false
  }
})

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  }
}, {
  timestamps: true
});

module.exports = moongose.model('Address', addressSchema);
module.exports = mongoose.model('User', userSchema); 
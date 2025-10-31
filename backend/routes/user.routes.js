const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const admin = require('../middleware/admin');
const Address = require('../models/User');

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user.id);
    
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      
      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Get all users
router.get('/', auth, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/address', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const newAddress = new Address(req.body);
    user.addresses.push(newAddress);
    await user.save();
    res.status(201).json(newAddress);
  } catch (error) {
    res.status(500).json({ message: 'Unable to add address' });
  }
});

router.get('/address', auth, async (req,res)=>{
  try{
  const user = await User.findById(req.user.id);
  if(!user){ return res.status(404).json({message: "User not Found"})};
  res.json(user.addresses);
  }catch(error){
    res.status(500).json({message: 'Server error'});
  }
})

router.delete('/address/:id',auth, async (req,res)=>{
  try{
  const user = await User.findById(req.user.id);
  if(!user){ return res.status(404).json({message: "User not Found"})};
  const addressId = req.params.id
  user.addresses = user.addresses.filter((add) => add._id.toString() !== addressId);
  await user.save();
  res.json(user.addresses);
  }catch(error){
    res.status(500).json({message: 'Unable to delete address'});
  }
});


router.put('/address/:id',auth,async (req,res)=>{
  try{
    const user = await User.findById(req.user.id);
    if(!user){ return res.status(404).json({message: "User not Found"})};
    const addressId = req.params.id;

    const {fullname, street , city, state, zipCode, isDefault} = req.body;
    const address = user.addresses.id(addressId);
    if(!address){
      return res.status(404).json({message: "Address not Fountd"});
    }
    if(fullname) address.fullname = fullname;
    if(street) address.street = street;
    if(city) address.city = city;
    if(state) address.state = state;
    if(zipCode) address.zipCode = zipCode;

    if(isDefault){
      user.addresses.forEach((addr)=>
        (addr.idDefault = false)
      )
      address.isDefault = true;
    }
    await user.save();
    res.json( {message: 'address updated successfully', updatedAddresses: address });
  }catch(error){
    res.status(500).json({message: 'Unable to update address'});
  }
})

module.exports = router; 
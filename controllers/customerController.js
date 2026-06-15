const Customer = require("../models/Customer");

const onboardCustomer = async (req, res) => {
  try {
    const { fullName, email, phone, bvnOrNin, verificationType } = req.body;

    const existingCustomer = await Customer.findOne({ email });

    if (existingCustomer) {
      return res.status(400).json({
        message: "Customer already exists",
      });
    }

    const customer = await Customer.create({
      fullName,
      email,
      phone,
      bvnOrNin,
      verificationType,
      isVerified: true,
    });

    res.status(201).json({
      message: "Customer onboarded successfully",
      customer,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  onboardCustomer,
};
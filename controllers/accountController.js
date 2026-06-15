const Customer = require("../models/Customer");
const Account = require("../models/Account");

const generateAccountNumber = () => {
  return "10" + Math.floor(10000000 + Math.random() * 90000000);
};

const createAccount = async (req, res) => {
  try {
    const { customerId } = req.body;

    const customer = await Customer.findById(customerId);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const account = await Account.create({
      customerId,
      accountNumber: generateAccountNumber(),
      balance: 15000,
    });

    res.status(201).json({
      message: "Account created successfully",
      account,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAccountBalance = async (req, res) => {
  try {
    const requestedAccountNumber = req.params.accountNumber?.trim();

    if (!requestedAccountNumber) {
      return res.status(400).json({
        message: "Account number is required",
      });
    }

    const account = await Account.findOne({
      accountNumber: requestedAccountNumber,
    });

    if (!account) {
      return res.status(404).json({
        message: "Account not found",
        accountNumber: requestedAccountNumber,
      });
    }

    res.status(200).json({
      accountNumber: account.accountNumber,
      balance: account.balance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const nameEnquiry = async (req, res) => {
  try {
    const requestedAccountNumber = req.params.accountNumber?.trim();

    if (!requestedAccountNumber) {
      return res.status(400).json({
        message: "Account number is required",
      });
    }

    const account = await Account.findOne({
      accountNumber: requestedAccountNumber,
    }).populate("customerId");

    if (!account) {
      return res.status(404).json({
        message: "Account not found",
        accountNumber: requestedAccountNumber,
      });
    }

    res.status(200).json({
      accountNumber: account.accountNumber,
      accountName: account.customerId.fullName,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAccount,
  getAccountBalance,
  nameEnquiry,
};
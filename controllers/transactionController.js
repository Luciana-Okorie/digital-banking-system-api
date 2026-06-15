const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

const generateReference = () => {
  return "TXN" + Date.now();
};

const transfer = async (req, res) => {
  try {
    const { senderAccount, receiverAccount, amount } = req.body;

    const sender = await Account.findOne({ accountNumber: senderAccount });
    const receiver = await Account.findOne({ accountNumber: receiverAccount });

    if (!sender) return res.status(404).json({ message: "Sender account not found" });
    if (!receiver) return res.status(404).json({ message: "Receiver account not found" });

    if (sender.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    const transaction = await Transaction.create({
      senderAccount,
      receiverAccount,
      amount,
      reference: generateReference(),
      transactionType: "INTRA_BANK",
      status: "SUCCESS",
    });

    res.status(200).json({
      message: "Transfer successful",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTransactionStatus = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      reference: req.params.reference,
    });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  transfer,
  getTransactionStatus,
  getAllTransactions,
};
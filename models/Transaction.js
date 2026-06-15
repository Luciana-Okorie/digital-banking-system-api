const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    senderAccount: {
      type: String,
      required: true,
    },
    receiverAccount: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    reference: {
      type: String,
      required: true,
      unique: true,
    },
    transactionType: {
      type: String,
      enum: ["INTRA_BANK", "INTER_BANK"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
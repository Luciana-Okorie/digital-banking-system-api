const express = require("express");
const {
  transfer,
  getTransactionStatus,
  getAllTransactions,
} = require("../controllers/transactionController");

const router = express.Router();

router.get("/", getAllTransactions);
router.post("/transfer", transfer);
router.get("/status/:reference", getTransactionStatus);

module.exports = router;
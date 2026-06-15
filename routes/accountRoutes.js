const express = require("express");
const {
  createAccount,
  getAccountBalance,
  nameEnquiry,
} = require("../controllers/accountController");

const router = express.Router();

router.post("/create", createAccount);
router.get("/balance/:accountNumber", getAccountBalance);
router.get("/name-enquiry/:accountNumber", nameEnquiry);
module.exports = router;
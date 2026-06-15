const express = require("express");
const { onboardCustomer } = require("../controllers/customerController");

const router = express.Router();

router.post("/onboard", onboardCustomer);

module.exports = router;
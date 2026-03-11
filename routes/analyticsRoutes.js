const express = require("express");
const router = express.Router();

const {recommendProducts} = require("../controllers/analyticsController");

router.get("/recommend",recommendProducts);

module.exports = router;
const express = require("express");
const FeedController = require("../controllers/FeedController")
const router = express.Router();

router.get("/:id", FeedController.getFeed);

module.exports = router;
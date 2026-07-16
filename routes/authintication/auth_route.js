const express = require("express");
const sign_up = require("../../controllers/authintication/sign_up");
const sign_in = require("../../controllers/authintication/sign_in");
const upload = require("../../utils/multer");

const auth_router = express.Router();

auth_router.post("/sign-up", upload.single("image"), sign_up);

auth_router.post("/sign-in", sign_in);

module.exports = auth_router;

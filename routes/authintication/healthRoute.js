const express = require("express");

const health_route = express.Router();

health_route.get("/getHealth", (req, res) => {res.status(200)})

module.exports = health_route;

const userSchema = require("../../models/userSchema.model");
const bycrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const MYResponse = require("../../utils/response");

const sign_in = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const error = new MYResponse(
      400,
      "Invalid Login Credentials , Email and Password Are Required !",
      null,
    );
    return res.json(error);
  }

  const user = await userSchema.findOne({ email });

  if (!user) {
    const error = new MYResponse(
      400,
      "Invalid Login Credential , Email Is Not Matched",
      null,
    );
    return res.json(error);
  }

  if (user.passTrail == 3) {
    const error = new MYResponse(
      401,
      "Password Trial Limit Exceeded , Please Reset Your Password !",
      null,
    );
    return res.json(error);
  }

  const checkPassword = await bycrypt.compare(password, user.password);

  if (!checkPassword) {
    user.passTrail += 1;

    await user.save();
    const error = new MYResponse(
      400,
      "Invalid Login Credential , Password Is Not Matched",
      null,
    );
    return res.json(error);
  }

  //creating token
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      user_name: user.userName,
      role: user.role,
      image: user.image,
      createdAt: user.createdAt,
    },
    process.env.JWT_SECRET_KEY,
  );

  return res.json({
    status: 201,
    data: {
      message: "User Logged Successfully",
      token,
      image: user.image,
      id: user._id,
    },
  });
};

module.exports = sign_in;

const cloudinary = require("../../utils/cloudinary");
const MYResponse = require("../../utils/response");
const userSchema = require("../../models/userSchema.model");
const bcrypt = require("bcryptjs");

const sign_up = async (req, res) => {
  try {
    const { user_name, email, password } = req.body;

    if (!user_name || !email || !password) {
      const error = new MYResponse(400, "All fields are required", null);
      return res.json(error);
    }

    const existUser = await userSchema.findOne({ email });
    if (existUser) {
      const error = new MYResponse(
        400,
        "User already exists, try logging in",
        null
      );

      return res.json(error);
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    let uploadedImage;

    if (req.file) {
      const cld = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString(
          "base64"
        )}`,
        {
          folder: "lazio_users",
        }
      );
      uploadedImage = cld.secure_url;
    }

    const newUser = await userSchema.create({
      user_name,
      email,
      password: hashedPassword,
      image: uploadedImage,
    });

    return res.status(201).json({
      status: 201,
      data: {
        message: "User registered successfully",
        user: { user_name, email, uploadedImage },
      },
    });
  } catch (error) {
    const er = new MYResponse(500, "Internal Server Error", error.message);
    return res.status(500).json(er);
  }
};

module.exports = sign_up;

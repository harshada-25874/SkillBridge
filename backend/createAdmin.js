const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./models/User");

dotenv.config();

const resetAdminPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@skillbridge.com";
    const password = "admin123";

    const admin = await User.findOne({
      email
    });

    if (!admin) {
      console.log("Admin not found");
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    admin.password = hashedPassword;
    admin.role = "admin";

    await admin.save();

    console.log("Admin password reset successfully");
    console.log("Email:", email);
    console.log("Password:", password);

    process.exit(0);

  } catch (error) {
    console.error(
      "Password reset failed:",
      error.message
    );

    process.exit(1);
  }
};

resetAdminPassword();
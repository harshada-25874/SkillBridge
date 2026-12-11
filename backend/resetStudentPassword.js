const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./models/User");

dotenv.config();

const resetStudentPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const newPassword = "student123";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const student = await User.findOneAndUpdate(
      {
        email: "teststudent@gmail.com",
        role: "student"
      },
      {
        password: hashedPassword
      },
      {
        returnDocument: "after"
      }
    );

    if (!student) {
      console.log("Student account not found");
      process.exit(1);
    }

    console.log("Student password reset successfully");
    console.log("Email:", student.email);
    console.log("New Password:", newPassword);

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

resetStudentPassword();
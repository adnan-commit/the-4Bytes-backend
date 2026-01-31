import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: {
      type: String,
      enum: ["LEADER", "SOLDIER"],
      default: "SOLDIER",
    },
    status: {
      type: String,
      default: "AVAILABLE",
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);

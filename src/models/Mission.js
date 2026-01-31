import mongoose from "mongoose";

const missionSchema = new mongoose.Schema(
  {
    missionCode: {
      type: String,
      unique: true,
    },
    missionName: String,

    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    soldiers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    startTime: Date,
    endTime: Date,

    status: {
      type: String,
      enum: ["PENDING", "ACTIVE", "SUCCESS", "FAILED", "TIMEOUT"],
      default: "PENDING",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Mission", missionSchema);

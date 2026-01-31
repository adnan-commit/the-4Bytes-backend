import Mission from "../models/Mission.js";

export const missionWatcher = async () => {
  const now = new Date();

  const started = await Mission.updateMany(
    {
      startTime: { $lte: now },
      status: "PENDING",
    },
    {
      status: "ACTIVE",
    },
  );

  const ended = await Mission.updateMany(
    {
      endTime: { $lte: now },
      status: "ACTIVE",
    },
    {
      status: "TIMEOUT",
    },
  );

  if (started.modifiedCount || ended.modifiedCount) {
    console.log("Mission state updated automatically");
  }
};

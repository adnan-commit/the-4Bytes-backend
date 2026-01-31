export const leaderOnly = (req, res, next) => {
  if (req.user.role !== "LEADER") {
    return res.status(403).json({ message: "Leader access only" });
  }
  next();
};

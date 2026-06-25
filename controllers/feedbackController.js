exports.createFeedback = (req, res) => {
  res.json({ message: "Feedback submitted successfully" });
};

exports.getFeedback = (req, res) => {
  res.json({ message: "All feedback data" });
};
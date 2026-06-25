exports.createStudent = (req, res) => {
  const { name, rollNumber, department } = req.body;

  if (!name || !rollNumber || !department) {
    return res.status(400).json({ message: "All fields are required" });
  }

  res.json({
    success: true,
    message: "Student created successfully",
    student: { name, rollNumber, department },
  });
};

exports.getStudents = (req, res) => {
  res.json({
    success: true,
    message: "Students list fetched",
    students: [],
  });
};
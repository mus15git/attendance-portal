const Attendance = require("../models/Attendance");

// MARK ATTENDANCE (Teacher)
exports.markAttendance = async (req, res) => {
  try {
    const { date, records } = req.body;

    const attendance = new Attendance({
      date,
      records
    });

    await attendance.save();

    res.json({ message: "Attendance marked" });

  } catch (err) {
    res.status(500).json(err);
  }
};

// GET STUDENT ATTENDANCE
exports.getStudentAttendance = async (req, res) => {
  try {
    const studentId = req.params.id;

    const data = await Attendance.find({
      "records.studentId": studentId
    });

    res.json(data);

  } catch (err) {
    res.status(500).json(err);
  }
};
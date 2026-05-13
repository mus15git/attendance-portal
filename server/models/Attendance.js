const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  date: String,
  records: [
    {
      studentId: String,
      status: String   // "present" or "absent"
    }
  ]
});

module.exports = mongoose.model("Attendance", attendanceSchema);
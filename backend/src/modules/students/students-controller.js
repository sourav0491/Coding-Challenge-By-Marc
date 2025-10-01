const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  //write your code
  const payload = req.query;
  const students = await getAllStudents(payload);
  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  //write your code
  const payload = req.body;
  const message = await addNewStudent(payload);
  res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  //write your code
  const { id } = req.params;
  const payload = { ...req.body, userId: id };
  const message = await updateStudent(payload);
  res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  //write your code
  const { id } = req.params;
  const detail = await getStudentDetail(id);
  res.json(detail);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  //write your code
  const { userId, reviewerId, status } = req.body;
  const message = await setStudentStatus({ userId, reviewerId, status });
  res.json(message);
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};

const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");
const {
  CreateStudentSchema,
  UpdateStudentSchema,
  UpdateStatusStudentSchema,
} = require("./student-schema");
const { validateRequest } = require("../../utils");

router.get("", studentController.handleGetAllStudents);
router.post(
  "",
  validateRequest(CreateStudentSchema),
  studentController.handleAddStudent
);
router.get("/:id", studentController.handleGetStudentDetail);
router.post(
  "/:id/status",
  validateRequest(UpdateStatusStudentSchema),
  studentController.handleStudentStatus
);
router.put(
  "/:id",
  validateRequest(UpdateStudentSchema),
  studentController.handleUpdateStudent
);

module.exports = { studentsRoutes: router };

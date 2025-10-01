const { z } = require("zod");

const createStudentZodSchema = {
  name: z.string().min(1, "Name is required"),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number"),
  email: z
    .string()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"),
  gender: z.enum(["Male", "Female", "Other"]),
  currentAddress: z.string().min(1, "Current address is required"),
  permanentAddress: z.string().min(1, "Permanent address is required"),
  guardianName: z.string().min(1, "Guardian name is required"),
  guardianPhone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Invalid guardian phone number"),
  relationOfGuardian: z.string().min(1, "Relation of guardian is required"),
  class: z.string().min(1, "Class is required"),
  section: z.string().min(1, "Section is required"),
  roll: z.custom((val) => {
    let roll = null;
    if (typeof val === "string" && val.trim() !== "" && !isNaN(val)) {
      roll = Number(val);
    } else if (typeof val === "number") {
      roll = val;
    }
    return roll !== null && Number.isInteger(roll) && roll > 0;
  }),
  dob: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "DOB must be in YYYY-MM-DD format"),
  admissionDate: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "Admission Date must be in YYYY-MM-DD format"
    ),
};
const CreateStudentSchema = z.object({
  body: z.object({ ...createStudentZodSchema }),
});

const UpdateStudentSchema = z.object({
  body: z.object({ ...createStudentZodSchema }),
});

const UpdateStatusStudentSchema = z.object({
  body: z.object({
    userId: z.number().min(1, "User ID must be a positive integer"),
    reviewerId: z.number().min(1, "Reviewer ID must be a positive integer"),
    status: z.boolean(),
  }),
});

module.exports = {
  CreateStudentSchema,
  UpdateStudentSchema,
  UpdateStatusStudentSchema,
};

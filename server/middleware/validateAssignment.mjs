/**
 * Validation rules:
 * - title: required
 * - content: required, length 500-1000 characters
 * - category: required, one of "Math", "English", "Biology"
 * - email: required, valid email format
 */

const ALLOWED_CATEGORIES = ["Math", "English", "Biology"];
const CONTENT_MIN_LENGTH = 500;
const CONTENT_MAX_LENGTH = 1000;

// Basic email format: local@domain.tld
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (value) => {
  if (typeof value !== "string" || !value.trim()) return false;
  return EMAIL_REGEX.test(value.trim());
};

export const validateAssignment = (req, res, next) => {
  const body = req.body || {};
  const errors = {};

  // Title: required
  if (body.title === undefined || body.title === null) {
    errors.title = "Title is required";
  } else if (typeof body.title !== "string") {
    errors.title = "Title must be a string";
  } else if (!body.title.trim()) {
    errors.title = "Title cannot be empty";
  }

  // Content: required, 500-1000 characters
  if (body.content === undefined || body.content === null) {
    errors.content = "Content is required";
  } else if (typeof body.content !== "string") {
    errors.content = "Content must be a string";
  } else {
    const len = body.content.length;
    if (len < CONTENT_MIN_LENGTH) {
      errors.content = `Content must be at least ${CONTENT_MIN_LENGTH} characters (current: ${len})`;
    } else if (len > CONTENT_MAX_LENGTH) {
      errors.content = `Content must be at most ${CONTENT_MAX_LENGTH} characters (current: ${len})`;
    }
  }

  // Category: required, one of "Math", "English", "Biology"
  if (body.category === undefined || body.category === null) {
    errors.category = "Category is required";
  } else if (typeof body.category !== "string") {
    errors.category = "Category must be a string";
  } else if (!ALLOWED_CATEGORIES.includes(body.category)) {
    errors.category = `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`;
  }

  // Email: required, valid format
  if (body.email === undefined || body.email === null) {
    errors.email = "Email is required";
  } else if (typeof body.email !== "string") {
    errors.email = "Email must be a string";
  } else if (!isValidEmail(body.email)) {
    errors.email = "Email must be a valid email address";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }

  next();
};

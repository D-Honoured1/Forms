const usersStorage = require("../storages/usersStorage");
// We’ll use express-validator to handle validation of the new fields
const { body, validationResult } = require("express-validator");

// Validation error messages
const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";

// Middleware array for validating user input
// Now includes email, age, and bio rules
const validateUser = [
  body("firstName").trim()
    .isAlpha().withMessage(`First name ${alphaErr}`)
    .isLength({ min: 1, max: 10 }).withMessage(`First name ${lengthErr}`),
  body("lastName").trim()
    .isAlpha().withMessage(`Last name ${alphaErr}`)
    .isLength({ min: 1, max: 10 }).withMessage(`Last name ${lengthErr}`),
  body("email")
    .isEmail().withMessage("Must be a valid email.")
    .normalizeEmail(),
  body("age")
    .optional()
    .isInt({ min: 18, max: 120 }).withMessage("Age must be between 18 and 120."),
  body("bio")
    .optional()
    .isLength({ max: 200 }).withMessage("Bio must be at most 200 characters."),
];

// List all users
exports.usersListGet = (req, res) => {
  res.render("index", {
    title: "User list",
    users: usersStorage.getUsers(),
  });
};

// Show the create user form
exports.usersCreateGet = (req, res) => {
  res.render("createUser", {
    title: "Create user",
  });
};

// Handle create user POST
exports.usersCreatePost = [
  validateUser, // run validation first
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // If validation fails, re-render the form with error messages
      return res.status(400).render("createUser", {
        title: "Create user",
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, bio } = req.body;
    usersStorage.addUser({ firstName, lastName, email, age, bio });
    res.redirect("/");
  }
];

// Show update form for a specific user
exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", {
    title: "Update user",
    user: user,
  });
};

// Handle update user POST
exports.usersUpdatePost = [
  validateUser, // run validation first
  (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user: user,
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, bio } = req.body;
    usersStorage.updateUser(req.params.id, { firstName, lastName, email, age, bio });
    res.redirect("/");
  }
];

// Tell the server to delete a matching user, if any. Otherwise, respond with an error.
exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

// New: handle searching for users by name or email
exports.usersSearchGet = (req, res) => {
  const { name, email } = req.query;
  const results = usersStorage.searchUsers({ name, email });
  res.render("search", {
    title: "Search results",
    results,
  });
};

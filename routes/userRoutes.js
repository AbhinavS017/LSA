const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const { isUserAuth } = require("../middleware/authMiddleware");

router.get("/signup", ctrl.getSignup);
router.post("/signup", ctrl.signup);

router.get("/login", ctrl.getLogin);
router.post("/login", ctrl.login);

router.get("/home", isUserAuth, ctrl.home);
router.get("/logout", ctrl.logout);

module.exports = router;
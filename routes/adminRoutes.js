const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/adminController");
const { isAdminAuth } = require("../middleware/authMiddleware");

router.get("/login", ctrl.getLogin);
router.post("/login", ctrl.login);

router.get("/dashboard", isAdminAuth, ctrl.dashboard);

router.post("/create", ctrl.createUser);
router.get("/delete/:id", ctrl.deleteUser);

router.get("/edit/:id", ctrl.getEditUser);
router.post("/edit/:id", ctrl.updateUser);

router.get("/logout", ctrl.logout);

module.exports = router;
const express = require("express");
const Order = require("../models/Order");
const { createCrudController } = require("../controllers/crudController");

const router = express.Router();
const ctrl = createCrudController(Order);

router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);
router.post("/", ctrl.create);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;

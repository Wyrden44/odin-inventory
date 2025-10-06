const {Router} = require("express");
const categoryRouter = Router();
const categoryController = require("../controllers/categoryController"); 

categoryRouter.get("/", categoryController.getCategories);

module.exports = categoryRouter;
const {Router} = require("express");
const categoryRouter = Router();
const categoryController = require("../controllers/categoryController"); 

categoryRouter.get("/", categoryController.getCategories);
categoryRouter.get("/edit/:categoryId", categoryController.editCategory);
categoryRouter.get("/new", categoryController.newCategory);
categoryRouter.post("/new", categoryController.postNewCategory);
categoryRouter.post("/edit/:categoryId", categoryController.postEditCategory);
categoryRouter.post("/delete/:categoryId", categoryController.deleteCategory);

module.exports = categoryRouter;
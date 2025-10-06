const db = require("../db/queries");

exports.getCategories = async (req, res) => {
    const categories = await db.getCategories();
    res.render("index", {title: "Categories", subsite: "categories", subargs: {categories}});
}

exports.editCategory = async (req, res) => {
    const {categoryId} = req.params;
    const category = await db.getCategory(categoryId);
    res.render("index", {title: `Edit Category #${categoryId}`, subsite: "editCategory", subargs: {category}});
}

exports.newCategory = async (req, res) => {
    res.render("index", {title: "Add new Category", subsite: "newCategory", subargs: {}});
}

exports.postEditCategory = async (req, res) => {
    const {id, name} = req.body;
    await db.updateCategory({id, name});
    res.redirect("/categories");
}

exports.postNewCategory = async (req, res) => {
    const {name} = req.body;
    await db.addCategory({name});
    res.redirect("/categories");
}

exports.deleteCategory = async (req, res) => {
    const {categoryId} = req.params;
    await db.deleteCategory(categoryId);
    res.redirect("/categories");
}

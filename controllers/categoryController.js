const { validationResult } = require("express-validator");
const {categoryValidator} = require("./formVaildation/formVaildation");           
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

exports.postEditCategory = [
    categoryValidator,
    async (req, res) => {
        const errors = validationResult(req).array();
        if (errors.length > 0) {
            const {categoryId} = req.params;
            const category = await db.getCategory(categoryId);
            return res.status(400).render("index", {title: `Edit Category #${categoryId}`, subsite: "editCategory", subargs: {category}, errors: errors});
        }
        const {id, name} = req.body;
        await db.updateCategory({id, name});
        res.redirect("/categories");
    }
]

exports.postNewCategory = [
    categoryValidator,
    async (req, res) => {
        const errors = validationResult(req).array();
        if (errors.length > 0) {
            return res.status(400).render("index", {title: "Add new Category", subsite: "newCategory", subargs: {}, errors: errors});
        }
        const {name} = req.body;
        await db.addCategory({name});
        res.redirect("/categories");
    }
]

exports.deleteCategory = async (req, res) => {
    const {categoryId} = req.params;
    await db.deleteCategory(categoryId);
    res.redirect("/categories");
}

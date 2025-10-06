const db = require("../db/queries");

exports.getCategories = async (req, res) => {
    const categories = await db.getCategories();
    res.render("index", {title: "Categories", subsite: "categories", subargs: {categories}});
}
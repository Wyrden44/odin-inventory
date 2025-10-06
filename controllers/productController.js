const db = require("../db/queries");

exports.getProducts = async (req, res) => {
    const products = await db.getProducts();
    res.render("index", {title: "Products", subsite: "products", subargs: {products}});
}
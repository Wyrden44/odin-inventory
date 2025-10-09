const {productValidator} = require("./formVaildation/formVaildation");
const {validationResult} = require("express-validator");
const db = require("../db/queries");

exports.getProducts = async (req, res) => {
    const products = await db.getProducts();
    res.render("index", {title: "Products", subsite: "products", subargs: {products}});
}

exports.editProduct = async (req, res) => {
    const {productId} = req.params;
    const product = await db.getProduct(productId);
    const genres = await db.getCategories();
    res.render("index", {title: `Edit Product #${productId}`, subsite: "editProduct", subargs: {product, genres}});
}

exports.newProduct = async (req, res) => {
    const genres = await db.getCategories();
    res.render("index", {title: "Add new Movie", subsite: "newProduct", subargs: {genres}});
}

exports.postEditProduct = [
    productValidator,
    async (req, res) => {
        const errors = validationResult(req).array();
        if (errors.length > 0) {
            const {productId} = req.params;
            const product = await db.getProduct(productId);
            const genres = await db.getCategories();
            return res.status(400).render("index", {title: `Edit Product #${productId}`, subsite: "editProduct", subargs: {product, genres}, errors});
        }
        const {id, title, releaseyear, genres} = req.body;
        await db.updateProduct({id, title, releaseyear, genres});
        res.redirect("/");
    }
]

exports.postNewProduct = [
    productValidator,
    async (req, res) => {
        const errors = validationResult(req).array();
        if (errors.length > 0) {
            const genres = await db.getCategories();
            return res.status(400).render("index", {title: "Add new Movie", subsite: "newProduct", subargs: {genres}, errors});
        }
        const {title, releaseyear, genres} = req.body;
        await db.addProduct({title, releaseyear, genres});
        res.redirect("/");
    }
]

exports.deleteProduct = async (req, res) => {
    const {productId} = req.params;
    await db.deleteProduct(productId);
    res.redirect("/");
}

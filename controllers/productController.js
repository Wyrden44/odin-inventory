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

exports.postEditProduct = async (req, res) => {
    const {id, title, releaseyear, genres} = req.body;
    console.log(req.body)
    console.log(genres);
    await db.updateProduct({id, title, releaseyear, genres});
    res.redirect("/");
}

exports.postNewProduct = async (req, res) => {
    const {title, releaseyear, genres} = req.body;
    await db.addProduct({title, releaseyear, genres});
    res.redirect("/");
}

exports.deleteProduct = async (req, res) => {
    const {productId} = req.params;
    await db.deleteProduct(productId);
    res.redirect("/");
}

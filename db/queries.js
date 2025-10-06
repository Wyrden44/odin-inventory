const pool = require("./pool");

async function getProducts() {
    const {rows} = await pool.query("SELECT * FROM movies");
    return rows;
}

async function getProduct(id) {
    const {rows} = await pool.query("SELECT * FROM movies WHERE id = $1", [id]);;
    return rows[0];
}

async function updateProduct({id, title, releaseyear}) {
    await pool.query("UPDATE movies SET title = $2, releaseyear = $3 WHERE id = $1", [id, title, releaseyear]);
}

async function addProduct({title, releaseyear, genres}) {
    await pool.query("INSERT INTO movies (title, releaseyear) VALUES ($1, $2)", [title, releaseyear])
}

async function deleteProduct(id) {
    await pool.query("DELETE FROM hasGenre WHERE movieId = $1", [id]);
    await pool.query("DELETE FROM movies WHERE id = $1", [id]);
}

async function getCategories() {
    const {rows} = await pool.query("SELECT * FROM genres");
    return rows;
}

module.exports = {
    getProducts,
    getCategories,
    getProduct,
    updateProduct,
    deleteProduct,
    addProduct,
}
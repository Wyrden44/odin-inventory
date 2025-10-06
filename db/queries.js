const pool = require("./pool");

async function getProducts() {
    const {rows} = await pool.query("SELECT * FROM movies");
    return rows;
}

async function getCategories() {
    const {rows} = await pool.query("SELECT * FROM genres");
    return rows;
}

module.exports = {
    getProducts,
    getCategories,
}
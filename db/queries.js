const pool = require("./pool");

async function getProducts() {
    const { rows } = await pool.query(`
    SELECT 
        movies.*, 
        ARRAY_AGG(genres.name) AS genres
    FROM movies
    LEFT JOIN hasGenre ON movies.id = hasGenre.movieId
    LEFT JOIN genres ON genres.id = hasGenre.genreId
    GROUP BY movies.id
    `);
    return rows;
}

async function getProduct(id) {
    const { rows } = await pool.query(`
    SELECT 
        movies.*, 
        ARRAY_AGG(genres.name) AS genres
    FROM movies
    LEFT JOIN hasGenre ON movies.id = hasGenre.movieId
    LEFT JOIN genres ON genres.id = hasGenre.genreId
    WHERE movies.id = $1
    GROUP BY movies.id
    `, [id]);
    return rows[0];
}

async function updateProduct({id, title, releaseyear, genres}) {
    await pool.query("UPDATE movies SET title = $2, releaseyear = $3 WHERE id = $1", [id, title, releaseyear]);
    await pool.query("DELETE FROM hasGenre WHERE movieId = $1", [id]);
    for (let genreId of genres) {
        await pool.query("INSERT INTO hasGenre (movieId, genreId) VALUES ($1, $2)", [id, genreId]);
    }
}

async function addProduct({title, releaseyear, genres}) {
    const {rows} = await pool.query("INSERT INTO movies (title, releaseyear) VALUES ($1, $2) RETURNING id", [title, releaseyear]);
    const id = rows[0].id;
    for (let genreId of genres) {
        await pool.query("INSERT INTO hasGenre (movieId, genreId) VALUES ($1, $2)", [id, genreId]);
    }
}

async function deleteProduct(id) {
    await pool.query("DELETE FROM hasGenre WHERE movieId = $1", [id]);
    await pool.query("DELETE FROM movies WHERE id = $1", [id]);
}

async function getCategories() {
    const {rows} = await pool.query("SELECT * FROM genres");
    return rows;
}

async function getCategory(id) {
    const {rows} = await pool.query("SELECT * FROM genres WHERE id = $1", [id]);;
    return rows[0];
}

async function updateCategory({id, name}) {
    await pool.query("UPDATE genres SET name = $2 WHERE id = $1", [id, name]);
}

async function addCategory({name}) {
    await pool.query("INSERT INTO genres (name) VALUES ($1)", [name])
}

async function deleteCategory(id) {
    await pool.query("DELETE FROM hasGenre WHERE genreId = $1", [id]);
    await pool.query("DELETE FROM genres WHERE id = $1", [id]);
}

module.exports = {
    getProducts,
    getCategories,
    getProduct,
    updateProduct,
    deleteProduct,
    addProduct,
    getCategory,
    updateCategory,
    addCategory,
    deleteCategory,
}
const { Client } = require("pg");
require("dotenv").config();

const CLEAR = `
DELETE FROM hasGenre;
DELETE FROM genres;
DELETE FROM movies;
`;

const CREATE = `
CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title VARCHAR(255),
    releaseyear INTEGER
);

CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS hasgenre (
    movieid INTEGER references movies(id),
    genreid INTEGER references movies(id)
);
`;

const SQL = `
INSERT INTO genres (name)
VALUES
    ('Action'),
    ('Sci-Fi'),
    ('Fantasy'),
    ('Adventure');

INSERT INTO movies (title, releaseYear)
VALUES
    ('Lord of the Rings: The Fellowship of the Ring', 2001),
    ('Lord of the Rings: The Two Towers', 2003),
    ('Lord of the Rings: The Return of the King', 2005),
    ('Star Wars: Revenge of the Sith', 2005),
    ('Harry Potter and the Order of the Phoenix', 2007);


INSERT INTO hasGenre (movieId, genreId)
SELECT m.id, g.id
FROM movies m
JOIN genres g ON
    (g.name = 'Fantasy'  AND (m.title LIKE 'Lord of the Rings%' OR m.title LIKE 'Harry Potter%'))
 OR (g.name = 'Sci-Fi'   AND  m.title LIKE 'Star Wars%')
 OR (g.name = 'Adventure' AND  m.title LIKE 'Lord of the Rings%');
`;

const CHECK = `SELECT * FROM hasGenre JOIN movies ON hasGenre.movieId = movies.id JOIN genres on hasGenre.genreId = genres.id;`;

async function main() {
    console.log("seeding...");
    const client = new Client({
        connectionString: process.env.CONNECTION_STRING,
    });
    await client.connect();
    await client.query(CREATE);
    await client.query(CLEAR);
    await client.query(SQL);
    const {rows} = await client.query(CHECK);
    console.log("CHECK", rows);
    await client.end();
    console.log("done");
}

main();
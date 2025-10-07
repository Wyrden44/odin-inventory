const {body, query} = require("express-validator");

const productValidator = [
    body("")
];

const categoryValidator = [
    body("")
];

module.exports = {
    productValidator,
    categoryValidator,
}
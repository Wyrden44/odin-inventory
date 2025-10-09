const {body, query} = require("express-validator");

const lengthMessage = "should be between 2 and 60 characters";
const numberMessage = "should be a number";
const emptyMessage = "should not be empty";
const alphaMessage = "should only be characters"

const productValidator = [
    body("id").if(body("id").exists())
        .trim()
        .isNumeric().withMessage("Id should be left unchanged!"),
    body("title").trim()
        .isLength({min: 2, max: 60}).withMessage(`Title ${lengthMessage}`)
        .notEmpty().withMessage(`Title ${emptyMessage}`),
    body("releaseyear").trim()
        .isNumeric({min: 1900, max: 2100}).withMessage(`Release Year ${numberMessage}`),
    body("genres").isArray().withMessage("Movie has to have Genre")
    ];

const categoryValidator = [
    body("name").trim()
        .isLength({min: 2, max: 60}).withMessage(`name ${lengthMessage}`),
];

module.exports = {
    productValidator,
    categoryValidator,
}
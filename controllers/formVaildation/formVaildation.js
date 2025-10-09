const {body, query} = require("express-validator");

const lengthMessage = "should be between 2 and 30 characters";
const numberMessage = "should be a number";
const emptyMessage = "should not be empty";

const productValidator = [
    body("id").trim()
        .isInt().withMessage("Id should be left unchanged!"),
    body("title").trim()
        .isLength({min: 2, max: 30}).withMessage(`Title ${lengthMessage}`)
        .notEmpty().withMessage(`Title ${emptyMessage}`),
    body("releaseyear").trim()
        .isInt({min: 1900, max: 2100}).withMessage(`Release Year ${numberMessage}`)
    ];

const categoryValidator = [
    body("name").trim()
        .isAlpha().withMessage(`name ${alphaMessage}`)
        .isLength({min: 2, max: 30}).withMessage(`name ${lengthMessage}`),
];

module.exports = {
    productValidator,
    categoryValidator,
}
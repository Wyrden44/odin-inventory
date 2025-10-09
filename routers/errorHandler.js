const {Router} = require("express");
const NotFoundError = require("../errors/notFoundError");
const errorHandler = Router();

errorHandler.use((req, res) => {
    res.status(404);
    throw new NotFoundError("Page does not exist!");
})

errorHandler.use((err, req, res, next) => {
    console.log("IN");
    res.render("index", {subsite: "errorPage", title: "Error Page", subargs: {error: err, statusCode: res.statusCode}});
});


module.exports = errorHandler;
const {Router} = require("express");
const mainRouter = Router();
const productRouter = require("./productRouter");
const categoryRouter = require("./categoryRouter");

mainRouter.get("/", (req, res) => {
    res.redirect("/products");
})

mainRouter.use("/products", productRouter);
mainRouter.use("/categories", categoryRouter);

module.exports = mainRouter;
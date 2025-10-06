exports.getProducts = (req, res) => {
    console.log("Test");
    res.render("index", {title: "Products"});
}
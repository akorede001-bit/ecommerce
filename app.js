const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyparser = require("body-parser");
const product = require("./models/product")
const methodOverride = require("method-override");
const flash = require("connect-flash");
const session = require("express-session");


app.set("view engine", "ejs");
app.set("views", "./views");

app.use(session({
    secret: 'GeegstackEcom',
    resave: false,
    saveUninitialized: true,
}))

app.use(flash());

app.use(methodOverride("_method"));

app.use(bodyparser.urlencoded());
app.use("/static", express.static("./public"));

mongoose.connect("mongodb+srv://adeagbomutiullah2022:mutiullah123@ecommerce.if2tkuz.mongodb.net/?appName=ecommerce")
.then(() => {
    console.log("Database connected successfuly...");
})
.catch((err) => {
    console.log("error connecting to Database: ", err,message);
})


app.get("/", (req, res)  => {
    res.render("index.ejs");

})

app.get("/products", (req, res) => {
    product.find({}, {_id: 1, name: 1, image: 1, category: 1, price: 1})
    .then ((products) => {
        res.render("products", {products})
    })
    .catch(() => {
        res.redirect("/")
    })
   // res.render("products", {products: productData});

})

app.get("/products/new", (req, res) => {
    res.render("create_product", {error: req.flash("errorMsg"), form: req.flash("formData")[0] || {} });
})

app.get("/products/:id", (req, res) => {
     const productId = req.params.id;
      product.findById(productId)
      .then ((product) => {
        res.render("single_product", {product})
    })
    .catch((err) => {
        res.redirect("/products")
    })
   // const product = productData.find(prod => prod.id == productId);
    //res.render("single_product.ejs", {product});
})

app.post("/products", (req, res) => {
    const {name, price, description, imageurl, category} = req.body;
    if (!name || !price || !description || !imageurl) {
        req.flash("errorMsg", "A required field is missing..");
        req.flash("formData",req.body);
        return res.redirect("/products/new");
    }else if (description.trim().length < 10 ){
        req.flash("errorMsg", "product description cannot be less than 10 characters.");
        req.flash("formData",req.body);
        return res.redirect("/products/new");
    }

    const productData = {
        name: name.trim(),
        price,
        description:  description.trim(),
        image: imageurl,
        category
    }

    product.create(productData)
    .then((resp) => {
        res.redirect("/products");
    })
    .catch(() => {
        res.redirect("/products/new")
        req.flash("errorMsg", "server error...");
    })

})

app.get("/products/:id/edit", (req, res) => {
    const productId = req.params.id;
    product.findOne({_id: productId})
    .then((product) => {
        res.render("edit_product", {product, error: req.flash("errorMsg")});
    })
    .catch(() => {
        res.redirect("/products");
    })
})

app.put("/products/:id", (req, res) => {
    const productId = req.params.id 
     const {name, price, description, imageurl, category} = req.body;
    if (!name || !price || !description || !imageurl) {
        req.flash("errorMsg", "a require field is missing..");
        return res.redirect("/products/" + productId + "/edit");
    }else if (description.trim().length < 10 ){
        req.flash("errorMsg","product description cannot be less than 10 characters.");
        return res.redirect("/products/" + productId + "/edit");
    }

    const productData = {
        name: name.trim(),
        price,
        description:  description.trim(),
        image: imageurl,
        category
    }

    product.findByIdAndUpdate(productId, productData)
    .then((resp) => {
        res.redirect("/products/" + productId);
    })
    .catch((err) => {
        console.log(err);
        res.redirect("/products/" + productId + "edit");
    })

})

app.delete("/products/:id", (req, res) => {
    const productId = req.params.id;
    product.findByIdAndDelete(productId)
     .then(() => {
        res.redirect("/products/");
    })
    .catch((err) => {
        console.log(err);
        res.redirect("/products/");
    })


})

app.listen(3003, () => {
    console.log("ecommerce app is currently  reuning...")
});
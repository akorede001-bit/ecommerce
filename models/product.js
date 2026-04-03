const mongoose = require("mongoose");

const productSchema = new mongoose.Schema ({
    name: {type: String, required: true},
    price: {type: Number, required: true},
    category: {type: String},
    image: {type: String, required: true},
    description: {type: String, required: true, minlength: 10},
    datecreated: {type: Date, default: Date.now()}
})

const productModel = mongoose.model("product", productSchema);

module.exports = productModel;
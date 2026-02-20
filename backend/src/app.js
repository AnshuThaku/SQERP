require("dotenv").config();


const express = require('express');
const path = require('path');
const app = express();

const cors = require("cors");


const companyRoutes = require("./routes/companyRoutes");






app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use("/uploads", express.static(path.join(__dirname, '..', 'uploads')));


app.use("/api/company", companyRoutes);


module.exports = app;
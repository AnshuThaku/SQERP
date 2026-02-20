const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "src", ".env") });
const app = require("./src/app");

const cors = require("cors");
app.use(cors());
const { connectDB } = require("./src/config/db");

connectDB();



app.listen(5000, () => {

    console.log("Server running on port 5000");

});

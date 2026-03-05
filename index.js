const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

require("./config/mongoose");

const routes = require("./config/routes");
const apiRoutes = require("./config/apiRoutes");
const authRoutes = require("./config/authRoutes");

app.set("view engine", "ejs");   // ⭐ هذا السطر المهم

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(apiRoutes);
app.use("/", authRoutes);
app.use("/", routes);

app.get("/test", (req, res) => {
  res.send("OK lolo");
});

app.listen(1200, () => {
  console.log("serveris working lolo");
});
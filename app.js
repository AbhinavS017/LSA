const express = require("express");
const app = express();
const connectDB = require("./config/db");
const session = require("express-session");
const MongoStore = require("connect-mongo");

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017/authApp"
  })
}));
app.get("/", (req, res) => {
  res.render("index");
});
app.use("/", require("./routes/userRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

app.listen(3000, () => console.log("Server running on port 3000"));
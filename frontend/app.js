const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  try {
    await axios.post("http://backend:5000/submit", {
      name: req.body.name,
      email: req.body.email,
    });

    res.redirect("/users");
  } catch (err) {
    res.send(err.message);
  }
});

app.get("/users", async (req, res) => {
  try {
    const response = await axios.get("http://backend:5000/users");

    res.render("users", {
      users: response.data,
    });
  } catch (err) {
    res.send(err.message);
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});

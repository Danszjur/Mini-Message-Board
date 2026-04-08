const express = require("express");
const crypto = require("crypto");
const { log } = require("console");

const app = express();
const PORT = 3000;

app.listen(PORT);

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

let messages = [
  {
    id: crypto.randomUUID(),
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    id: crypto.randomUUID(),
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

app.get("/", (req, res) => {
  res.render("index", { title: "Home", messages });
});

app.post("/", (req, res) => {
  const blog = req.body;
  messages.push({
    id: crypto.randomUUID(),
    user: blog.username,
    text: blog.posts,
    added: new Date(),
  });
  res.redirect("/");
});

app.get("/new", (req, res) => {
  res.render("form", { title: "New Post" });
});

app.get("/blogs/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);

  const blog = messages.find((msg) => msg.id === id);
  res.render("post", { blog, title: "Post" });
});

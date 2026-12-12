
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const crypto = require("crypto");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: "1a",
        username: "apnaCollage",
        content: "Ilove coding"
    },
    {
        id: "2b",
        username: "Darpan",
        content: "Ilove coding"
    },
    {
        id: "3c",
        username: "door",
        content: "protecting is my work"
    }
];

// Display all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// Show create post form
app.get("/posts/new", (req, res) => {
    res.render("new.ejs", { posts });
});

// Create a new post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;

    if (!username || !content) {
        return res.status(400).send("Username and content cannot be empty");
    }

    let id = crypto.randomUUID();

    posts.push({ id, username, content });

    res.redirect("/posts");
});

// Show edit form
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;

    let post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.render("edit.ejs", { post });
});

// Update post
app.post("/posts/:id", (req, res) => {
    let { id } = req.params;

    let newContent = req.body.content;

    if (!newContent) {
        return res.status(400).send("Content cannot be empty");
    }

    let post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.content = newContent;

    res.redirect("/posts");
});

// Show individual post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;

    let post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.render("show.ejs", { post });
});
app.delete("/posts/:id", (req, res) => {

    let { id } = req.params;

    let post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    posts = posts.filter((p) => p.id !== id);

    res.redirect("/posts");

});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

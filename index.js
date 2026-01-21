const express = require("express");

const index = express(); // server extensce create ho chuka hai

index.get("/", (req, res) => {
  res.send("hello inida");
});

index.get("/home", (req, res) => {
  res.send("this is home page");
});

index.get("/about", (req, res) => {
  res.send("this is about page");
});

index.get("/contact", (req, res) => {
  res.send("welcome to our contact section how can help you");
});
index.get("/end", (req, res) => {
  res.send("this is end page");
});
index.get("/mantu", (req, res) => {
  res.send("this is mantu page");
});

index.listen(5000); // server start

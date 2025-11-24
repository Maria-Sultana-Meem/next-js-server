const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let products = require("./data/products.json");


app.get("/products", (req, res) => res.json(products));


app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});


app.post("/products", (req, res) => {
  const newProduct = { id: Date.now().toString(), ...req.body };
  products.push(newProduct);

 
  fs.writeFileSync("./data/products.json", JSON.stringify(products, null, 2));

  res.status(201).json({ message: "Product added successfully!", product: newProduct });
});

app.delete("/products/:id", (req, res) => {
  const id = req.params.id;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1); 
  res.json({ message: "Product deleted successfully" });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

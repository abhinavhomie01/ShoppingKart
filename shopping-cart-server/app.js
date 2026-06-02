const express = require("express");
const cors = require("cors");
const products = require("./products.json");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

// ---------------------------------------------------
// 1) GET /products?page=1&limit=10
// ---------------------------------------------------

app.get("/products", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 100;

  const start = (page - 1) * limit;
  const end = start + limit;

  const paginatedProducts = products.slice(start, end); 

  res.json({
    page,
    limit,
    totalProducts: products.length,
    totalPages: Math.ceil(products.length / limit),
    data: paginatedProducts,
  });
});

// ---------------------------------------------------
// 2) GET /products/:id
// ---------------------------------------------------

app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json(product);
});

// ---------------------------------------------------
// 3) GET /filter
// Example:
// /filter?category=Electronics
// /filter?minPrice=1000&maxPrice=5000
// /filter?search=iphone
// ---------------------------------------------------

app.get("/filter", (req, res) => {
  let filteredProducts = [...products];

  const { category, minPrice, maxPrice, search } = req.query;

  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Filter by minimum price
  if (minPrice) {
    filteredProducts = filteredProducts.filter(
      (p) => p.price >= Number(minPrice)
    );
  }

  // Filter by maximum price
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(
      (p) => p.price <= Number(maxPrice)
    );
  }

  // Search by product name
  if (search) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({
    total: filteredProducts.length,
    data: filteredProducts,
  });
});

// ---------------------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
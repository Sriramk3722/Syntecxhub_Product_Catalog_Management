# Syntecxhub - Product Catalog Management

RESTful API built with Node.js, Express, MongoDB Atlas, and Mongoose.

## Features
- CRUD operations for products
- Search by product name or category
- Pagination (`page`, `limit`)
- MongoDB Aggregation summary by category
- Basic Authentication
- Input validation

## Endpoints
- `POST /products` – Create product
- `GET /products?search=&category=&page=&limit=` – List with search & pagination
- `GET /products/aggregate/summary` – Aggregation stats
- `GET /products/:id` – Get single product
- `PUT /products/:id` – Update product
- `DELETE /products/:id` – Delete product

## Run
```bash
npm install
node index.js
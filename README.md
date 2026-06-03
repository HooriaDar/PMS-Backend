# PMS - Backend

A Node.js CRUD application for managing products. It uses Express, EJS template views, Mongoose, MongoDB, and Swagger UI for API documentation.

## Features

- Product create, read, update, and delete operations
- Server-rendered product pages with EJS
- REST API endpoints for products
- Swagger documentation for the API
- MongoDB persistence with Mongoose

## Requirements

- Node.js
- npm
- MongoDB running locally, or a MongoDB connection string

## Setup

1. Install dependencies.

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root.

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/cruddb
   ```

3. Start the development server.

   ```bash
   npm run dev
   ```

For production-style startup:

```bash
npm start
```

The app runs at `http://localhost:5000` by default.

## Pages

- `GET /products` - list products
- `GET /products/new` - show create product form
- `POST /products` - create a product from the form
- `GET /products/:id/edit` - show edit product form
- `PUT /products/:id` - update a product from the form
- `DELETE /products/:id` - delete a product from the form

## API Routes

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`

## Swagger Docs

Open the Swagger UI in your browser:

```text
http://localhost:5000/api-docs
```

## Example API Request

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Keyboard\",\"description\":\"Mechanical keyboard\",\"price\":75.50,\"stock\":12}"
```

## Project Structure

```text
src/
  app.js
  server.js
  config/
  controllers/
  models/
  public/
  routes/
  views/
```

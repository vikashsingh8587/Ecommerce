# Croissant E-Commerce Backend

## Prerequisites
- Java 17 or higher
- Maven 3.8+

## Setup & Run

### 1. Build the project
```bash
mvn clean install
```

### 2. Run the application
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080/api`

### API Endpoints

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/search?q={query}` - Search products
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

## Database
The application uses H2 in-memory database with sample products pre-loaded.
Access H2 console at: `http://localhost:8080/h2-console`

## CORS Configuration
CORS is enabled for:
- http://localhost:3000
- http://localhost:5173
- http://127.0.0.1:3000
- http://127.0.0.1:5173


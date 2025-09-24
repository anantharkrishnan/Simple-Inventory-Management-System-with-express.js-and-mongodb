# 📦 Inventory Management API

A simple **Express.js API** that returns product details in JSON.  
Each product has:  `name`, `quantity`, `price`.




1. Install dependencies:
  
   nodemon
   mongoose
   dotenv
Run the server:


npm run dev
Server runs on:


http://localhost:3000

2. Endpoints
Root
GET / → returns plain text


Inventory API is Running
Health Check
GET /health → server status


{
    "success": true,
    "message": "server is healthy OK - Request completed successfully "
}
1.Items
GET /api/items/items-list→ all all 
 {
            "_id": "68d2ddecf5758a8a76db929a",
            "name": "powder",
            "quantity": 10,
            "price": 30,
            "__v": 0
        },
        {
            "_id": "68d38cfb1b8afb0887a151e3",
            "name": "Laptop",
            "quantity": 10,
            "price": 1500,
            "__v": 0
        },
        {
            "_id": "68d394081c5ffdd99d4f7766",
            "name": "mobile",
            "quantity": 6,
            "price": 1100,
            "__v": 0
        }
 2.Create item

POST /api/items/create→ add a new product

Request Body (JSON):

{
  "name": "Tablet",
  "quantity": 5,
  "price": 1200
}


Response:

{
    "success": true,
    "item": {
        "name": "Tablet",
        "quantity": 5,
        "price": 1200,
        "_id": "68d39aad1c5ffdd99d4f7769",
        "__v": 0
    },
    "message": "Created - A new item was successfully added to inventory"
}




 

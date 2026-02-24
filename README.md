# 🔐 SecureAuth Microservices Platform

## 🚀 Overview

SecureAuth is a Dockerized microservices-based authentication and user
management platform built using Node.js and MongoDB.

The system demonstrates scalable backend architecture with API Gateway
routing, JWT authentication, and Role-Based Access Control (RBAC).

This project simulates a production-ready backend system using service
isolation and containerization.

------------------------------------------------------------------------

## 🏗 Architecture

### Services

-   API Gateway (Port 3000)
-   Auth Service (Port 4000)
-   User Service (Port 5000)
-   MongoDB (Port 27017)

### Communication Flow

Client → API Gateway → Auth/User Services → MongoDB

------------------------------------------------------------------------

## 🔥 Features

-   User Registration
-   JWT-based Authentication
-   Role-Based Access Control (Admin/User)
-   Protected Routes with Middleware
-   API Gateway Routing using http-proxy-middleware
-   Dockerized Microservices
-   Centralized Error Handling
-   Health Check Endpoints
-   Clean Separation of Services

------------------------------------------------------------------------

## 🛠 Tech Stack

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   JSON Web Token (JWT)
-   Docker
-   Docker Compose
-   Morgan (Logging)
-   Joi (Validation)

------------------------------------------------------------------------

## 📦 Installation & Setup

### 1️⃣ Clone Repository

``` bash
git clone <your-repo-link>
cd secureauth-microservices-platform
```

### 2️⃣ Run with Docker

``` bash
docker-compose down -v
docker-compose up --build
```

------------------------------------------------------------------------

## 🔑 API Endpoints

### 🟢 Register User

POST `/auth/register`

Body:

``` json
{
  "name": "Ritika",
  "email": "ritika@test.com",
  "password": "123456",
  "role": "admin"
}
```

------------------------------------------------------------------------

### 🟢 Login

POST `/auth/login`

Body:

``` json
{
  "email": "ritika@test.com",
  "password": "123456"
}
```

------------------------------------------------------------------------

### 🔐 Get Users (Admin Only)

GET `/users`

Headers:

    Authorization: Bearer <JWT_TOKEN>

------------------------------------------------------------------------

## 🧪 Health Check Endpoints

-   GET `/health` (API Gateway)
-   GET `/health` (Auth Service)
-   GET `/health` (User Service)

------------------------------------------------------------------------

## 🔐 Security

-   Passwords hashed using bcrypt
-   JWT authentication with expiration
-   Role-Based Access Control (RBAC)
-   Protected routes using middleware
-   Service-level authorization

------------------------------------------------------------------------

## 🧠 Learning Outcomes

-   Designing microservices architecture
-   Service-to-service communication
-   API Gateway implementation
-   Docker container networking
-   Debugging containerized systems
-   Implementing RBAC in distributed systems

------------------------------------------------------------------------

## 📌 Future Improvements

-   Swagger API Documentation
-   Centralized Logging (Winston)
-   CI/CD Pipeline Integration
-   Kubernetes Deployment
-   Redis Caching Layer
-   Rate Limiting at Gateway Level

------------------------------------------------------------------------

## 👩‍💻 Author
Ritika

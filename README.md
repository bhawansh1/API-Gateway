# 🚀 Scalable API Gateway with Node.js & Express

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Microservices](https://img.shields.io/badge/Microservices-Architecture-blue?style=for-the-badge)

> **A production-ready API Gateway implementation demonstrating advanced system design patterns including Reverse Proxying, Rate Limiting, and Centralized Authentication.**

---

## 🏗️ Architecture Design

This project implements a **Microservices Architecture** where the API Gateway acts as the single entry point (Reverse Proxy) for all client requests, ensuring security, scalability, and maintainability.

```mermaid
graph TD
    Client[Client App / Postman] -->|HTTPS Request| Gateway[🛡️ API Gateway :3000]
    
    subgraph "Gateway Layer (Security & Routing)"
        Gateway --> Logger[📝 Logger]
        Logger --> Security[🔒 Helmet & CORS]
        Security --> RateLimit[Pm Rate Limiter]
        RateLimit --> Auth[🔑 JWT Verification]
        Auth --> Proxy[Zap Proxy Router]
    end
    
    Proxy -->|/users| US[👤 User Service :3001]
    Proxy -->|/products| PS[🛍️ Product Service :3002]
    Proxy -->|/orders| OS[📦 Order Service :3003]
```

## ✨ Key Features (Why this matters)

### 1. 🛡️ Centralized Authentication (JWT)
Instead of every microservice verifying tokens, the **Gateway** handles the heavy lifting.
- **How it works**: The Gateway intercepts requests to protected routes (like `/orders`), verifies the **JsonWebToken (JWT)** signature, and only forwards valid requests to the microservices.
- **Benefit**: Reduces code duplication and improves security posture.

### 2. 🚦 Intelligent Rate Limiting
Protects the system from DDoS attacks and abusive users.
- **Implementation**: Uses `express-rate-limit` to restrict IPs to a specific number of requests per window (e.g., 100 req/15min).
- **Benefit**: Ensures high availability and reliability for all users.

### 3. 🔄 Dynamic Proxying
Seamlessly routes requests to the appropriate microservice without exposing internal ports.
- **Implementation**: Powered by `http-proxy-middleware`. Clients only know `localhost:3000`; they never interact directly with backend services.

---

## 🛠️ Tech Stack

- **Core**: Node.js, Express.js
- **Gateway**: `http-proxy-middleware`
- **Security**: `jsonwebtoken` (JWT), `helmet`, `cors`
- **Resilience**: `express-rate-limit`
- **Logging**: `morgan` (Access logs)
- **DevOps**: `concurrently` (Multi-service orchestration)

---

## 🚀 Getting Started

### 1. Installation
Clone the repo and install dependencies for the Gateway and all mock services.

```bash
git clone https://github.com/yourusername/api-gateway.git
cd api-gateway
npm install
```

### 2. Run the System
Start the **Gateway** and **3 Microservices** with a single command:

```bash
npm start
```
*   **Gateway**: `http://localhost:3000`
*   **User Service**: `http://localhost:3001`
*   **Product Service**: `http://localhost:3002`
*   **Order Service**: `http://localhost:3003`

---

## 🔌 API Documentation

### 🔓 Public Routes
| Method | Endpoint | Description | Service |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | Get all users | User Service |
| `GET` | `/products` | List products | Product Service |
| `POST` | `/login` | **Get JWT Token** (Login: `admin`/`admin`) | User Service |

### 🔐 Protected Routes (Requires Header: `Authorization: Bearer <token>`)
| Method | Endpoint | Description | Service |
| :--- | :--- | :--- | :--- |
| `GET` | `/orders/history` | Get user order history | Order Service |

---

## 📂 Project Structure

```bash
├── gateway
│   ├── config
│   │   └── routes.js       # 🚦 Centralized Route Configuration
│   ├── middlewares
│   │   └── auth.js         # 🔑 JWT Verification Logic
│   └── server.js           # 🚀 Main Gateway Entry Point
├── services
│   ├── userService         # 👤 Microservice 1
│   ├── productService      # 🛍️ Microservice 2
│   └── orderService        # 📦 Microservice 3
└── package.json
```

---

## 👨‍💻 Author
**Bhawansh Singh**
*Software Engineer | Backend | Problem Solving*

> *Software engineer with a strong focus on problem solving and clean code. I have strong foundation in Data Structures & Algorithms, which has helped me build solid algorithmic thinking and write efficient, optimized solutions.
I work comfortably with JavaScript, React, Node, Angular, and REST APIs, and enjoy building responsive, user-friendly applications. I also have experience writing backend logic using Node and C++, and collaborating using Git in team-based environments.
I value code quality, scalability, and continuous learning, and I enjoy taking ownership of problems from understanding requirements to delivering reliable solutions.*

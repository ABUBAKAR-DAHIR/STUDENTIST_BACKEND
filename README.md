# 📬 STUDENTIST_BACKEND

A **Node.js + Express.js** backend service for the *Studentist* project — built to handle contact form submissions and store messages in MongoDB.

This backend accepts contact messages via a POST request and stores them securely.

---

## 🛠 Features

- REST API for sending messages  
- Stores messages in **MongoDB**  
- Easy integration with frontend  
- CORS enabled for cross-origin requests  
- Environment variable configuration  

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)  
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or local MongoDB setup  
- [Git](https://git-scm.com/)  

---

### 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/ABUBAKAR-DAHIR/STUDENTIST_BACKEND.git

Enter the project directory:

cd STUDENTIST_BACKEND


Install dependencies:

npm install


Create a .env file in the root:

MONGO_URI=your_mongodb_connection_string
PORT=3000

Replace your_mongodb_connection_string with your MongoDB URI.

🔧 Running Locally
npm run dev


By default, the server runs on:

http://localhost:3000

```

## 📡 API Endpoints
**POST /api/sendMessage**

Send a contact form message.

Request Body:
```bash
{
  "name": "John Doe",
  "email": "johndoe@example.com",
  "message": "Hello, this is a message."
}
```

Response:

```bash
{
  "message": "Message sent successfully",
  "data": {
    "_id": "64f7f54b3f1b0e5c12345678",
    "name": "John Doe",
    "email": "johndoe@example.com",
    "message": "Hello, this is a message.",
    "createdAt": "2025-10-06T10:00:00.000Z"
  }
}
```

## ⚙ Project Structure

```
STUDENTIST_BACKEND/
│
├── controller/
│   └── sendMessage.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── sendMessage.js
│
├── .env
├── index.js
├── package.json
├── package-lock.json
└── README.md

```

## 📌 Technologies Used

Node.js

Express.js

MongoDB

Mongoose

dotenv

cors

Nodemon

# 📫 Deployment

**This project is deployed at:** https://studentist-backend.onrender.com

## 📜 License

This project is licensed under the **MIT License**.

## NOTE
The repo for the Frontend is: https://github.com/ABUBAKAR-DAHIR/STUDENTIST

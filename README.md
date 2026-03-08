<div align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-18-green?style=for-the-badge&logo=node.js" alt="Node" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb" alt="MongoDB" />
</div>

<br />

<h1 align="center">Lumina: Constellation of Inspiration (Network Graph)</h1>

<p align="center">
  A physics-based, interactive 3D/2D network graph visualizing the inspirational connections between women in tech and history. Engineered with React Force Graph and a MongoDB relational Adjacency List database structure.
</p>

---

## ✨ Features

- **🌠 Physics-Based Visualizer**: Utilizes an HTML5 Canvas and `react-force-graph` to build mathematically driven constellation layouts that users can zoom, pan, and interact with in real-time.
- **🔗 Relational Adjacency Graph**: Driven by a MongoDB backend mapping complex Node/Edge structures, where each user addition organically expands the mathematical network.
- **🎨 Glassmorphism & Custom Canvas**: Custom 2D context drawing inside the graph engine mixed with beautiful pure CSS3 frosted-glass modal panels.
- **🌍 Full-Stack MERN Architecture**: Complete decoupled API schema using Express and Mongoose, providing instantaneous JSON topological updates to the client.

## 💻 Local Installation & Setup

Since this is a full-stack MERN application, you will need to run two separate servers concurrently (the Backend API and the Frontend React UI).

### Prerequisites:
Make sure you have MongoDB running locally on `localhost:27017` (the default MongoDB port) or create an Atlas URI.

### 1️⃣ Setting up the Backend (API Server)

Open your first terminal window and navigate to the backend folder:

```bash
cd backend
npm install
```

**Seed Initial Data (Optional but recommended):**
To start the constellation with a few famous nodes (Ada Lovelace, Grace Hopper, etc.):
```bash
node seed.js
```

**Start the Server:**
```bash
npm start
```
*(The backend runs on `http://localhost:5001`)*

---

### 2️⃣ Setting up the Frontend (React UI)

Open a **second, separate terminal window** and navigate to the frontend folder:

```bash
cd frontend
npm install
```

**Start the Client:**
```bash
npm run dev
```
*(The frontend runs on `http://localhost:5173`)*

Open your browser to the local Vite port and interact with the Constellation!

## 🧪 Tech Stack Breakdown
- **React.js (Vite)**
- **Tailwind CSS & Pure CSS3**
- **react-force-graph-2d**
- **Lucide-React (Iconography)**
- **Node.js + Express**
- **MongoDB + Mongoose**
- **Axios**

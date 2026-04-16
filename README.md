# AI-Based Skincare Recommendation System

A comprehensive MERN stack web application that recommends skincare routines and products based on user skin profiles. It allows users to track their routines, check ingredient compatibility, and get customized recommendations.

## Prerequisites

Before setting up the project, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v16.0 or higher recommended)
- [MongoDB Compass](https://www.mongodb.com/products/tools/compass) (or MongoDB Atlas for cloud database)
- [Git](https://git-scm.com/)

## Installation & Setup Guide

### 1. Download the Project
You can either clone the repository using Git or download it as a ZIP file.

**Option A: Clone via Git**
Open your terminal and run:
```bash
git clone https://github.com/RohanAdkine/Skincare-Recommendation-System.git
cd Skincare-Recommendation-System
```

**Option B: Download ZIP**
1. Click the green **<> Code** button at the top right of the repository.
2. Select **Download ZIP**.
3. Extract the downloaded ZIP file to a folder on your computer.
4. Open your terminal or command prompt and navigate to the extracted folder:
```bash
cd path/to/extracted/Skincare-Recommendation-System
```

### 2. Setup MongoDB (Database)
1. Open **MongoDB Compass**.
2. Create a new connection using the default URI: `mongodb://localhost:27017`
3. Click **Connect**. 
*(The application will automatically create the required database collections once it connects and runs).*

### 3. Backend Setup
Open a terminal in the project root folder and follow these steps to start the Node.js server.

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install backend dependencies:
```bash
npm install
```

3. Configure Environment Variables:
Create a file named `.env` in the `backend` folder and add the following details:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/skincare
JWT_SECRET=your_jwt_secret_key_here
```

4. (Optional) Import Seed Data:
If you want to populate the database with initial dummy products and sample data:
```bash
npm run data:import
```

5. Start the backend server:
```bash
npm run dev
```
*(The server should now be running on http://localhost:5000 and should display "MongoDB Connected")*

### 4. Frontend Setup
Open a **new, separate terminal window** and follow these steps to run the React application:

1. From the project root, navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the Vite development server:
```bash
npm run dev
```
*(The frontend should now be visible on http://localhost:5173)*

### 5. Open the Application
Open your web browser and visit: **[http://localhost:5173](http://localhost:5173)** to start using the system!

## Core Features
- **Skin Profile Customization:** Get tailored recommendations based on dry, oily, sensitive, or combination skin types.
- **Product & Routine Management:** Daily trackers specifically dedicated for AM/PM skincare routines.
- **Ingredient Analyzer:** Filter out harmful or incompatible product formulas using AI.
- **Secure Authentication:** User login and registration powered by JSON Web Tokens (JWT).

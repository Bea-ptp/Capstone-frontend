# React + Vite

Spice and Spoon

🥄 Spice & Spoon — Capstone Project
    A full‑stack web application that helps users discover, manage, and explore recipes and spices.
Built as the final project for the Software Development Capstone.A full-stack cooking app to manage recipes, spices and favorites. 

 🌶️Project Overview 

Spice & Spoon is a recipe and spice management web application designed to help users:

. Discover recipes based on the spices they already have

. Explore global spice blends and cooking techniques

. Create, edit, and delete recipes and spices

. Save favorites

. Search across recipes and spices

. Navigate through a clean, modern interface with a global spice‑themed background

The app aims to reduce food waste, inspire creativity, and make cooking more accessible for beginners and home cooks.


🎯 Target Audience
Spice & Spoon is designed for:

.Home cooks looking for inspiration

. Beginners who want simple, guided recipes

. Students and young adults cooking on a budget

. Cultural food enthusiasts exploring global spices

. Anyone wanting to use what they already have in their pantry

⭐ Core Features
🧂 1. Spice Inventory
Users can add, edit, and remove spices they have at home.

🍽️ 2. Recipe Management
 .Create new recipes

 .Edit existing recipes

. Delete recipes

. View recipe details (ingredients, steps, spice profile)

🔍 3. Search
Search recipes and spices by name.

⭐ 4. Favorites
Users can save recipes to their favorites list.

📸 5. (Planned) Camera Integration
Future enhancement: upload photos of dishes or spices.

🌍 6. (Planned) Spice Blend Generator
Teach users how to create blends like:
Mediterranean mix, curry masala, jerk seasoning, colombo, etc.

🛠️ Technology Stack
Frontend (Web App)
React

. React Router

. CSS

. Fetch API

Backend
 . Node.js

. Express

. PostgreSQL

. JWT Authentication

. bcrypt

📁 System Architecture Overview
Frontend
. UI pages (Home, Recipes, Spices, Favorites, Add/Edit forms)

. Navigation

. Search bar

. Global background styling

Backend
 . REST API (recipes, spices, auth)

. PostgreSQL database

. Authentication with JWT

CRUD operations

. External Services
(Planned) Camera / Image Picker

. (Optional) Supabase or Firebase for image storage

| Component | Cost |
| --- | --- |
| Local storage / PostgreSQL | Free |
| Supabase (optional) | Free tier |
| Firebase (optional) | Free tier |
| Deployment | Free |
| Domain name (optional) | $10–$15/year |
| Recipe API (optional) | $0–$10/month |

Estimated total: $0 – $25 depending on optional services.

🚀 Installation & Setup
1. Clone both repositories
git clone <frontend-repo-url>
git clone <backend-repo-url>

2. Install dependencies
Frontend:
npm install
npm run dev

Backend:
npm install
npm run dev

3. Environment variables (backend)
Create a .env file:
DATABASE_URL=postgres://...
JWT_SECRET=yourSecret
PORT=5000

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /login | User login |

Recipes
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /recipes | Get all recipes |
| POST | /recipes | Create a recipe |
| PUT | /recipes/:id | Update a recipe |
| DELETE | /recipes/:id | Delete a recipe |

Spices
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /spices | Get all spices |
| POST | /spices | Create a spice |
| PUT | /spices/:id | Update a spice |
| DELETE | /spices/:id | Delete a spice |

📄 Documentation Included
  . proposal.md
  . architecture.excalidraw
  . User flow 
  . Screenshots

  Author 
  Beatrice - Full stach Developer (Bootcamp 2026)  

  🎯 Project Status
Completed and fully functional.


  
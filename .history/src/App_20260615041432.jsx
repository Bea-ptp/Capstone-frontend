import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import Spices from "./pages/Spices";
import AddRecipe from "./pages/AddRecipe";
import AddSpice from "./pages/AddSpice";
import EditRecipe from "./pages/EditRecipe";
import EditSpice from "./pages/EditSpice";
import ViewRecipe from "./pages/ViewRecipe";
import ProtectedRoute from "./components/ProtectedRoute";
import "./global.css"


export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>

          {/* Redirect root "/" to login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recipes"
            element={
              <ProtectedRoute>
                <Recipes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/spices"
            element={
              <ProtectedRoute>
                <Spices />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-recipe"
            element={
              <ProtectedRoute>
                <AddRecipe />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-spice"
            element={
              <ProtectedRoute>
                <AddSpice />
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-recipe/:id"
            element={
              <ProtectedRoute>
                <EditRecipe />
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-spice/:id"
            element={
              <ProtectedRoute>
                <EditSpice />
              </ProtectedRoute>
            }
          />
          <Route path="/recipe/:id" element={<ViewRecipe />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}
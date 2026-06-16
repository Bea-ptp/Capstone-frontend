import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import Spices from "./pages/Spices";

import AddRecipe from "./pages/AddRecipe";
import AddSpice from "./pages/AddSpice";
import EditRecipe from "./pages/EditRecipe";
import EditSpice from "./pages/EditSpice";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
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

        {/* NEW protected routes */}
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
      </Routes>
    </BrowserRouter>
  );
}
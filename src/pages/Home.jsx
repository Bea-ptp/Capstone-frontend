import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="home-container">
        <h1 className="home-title">🥄 Spice & Spoon</h1>
        <p className="home-subtitle">
          Your personal place to store recipes, spices, and favorites.
        </p>
      </div>
    </>
  );
}
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function Spices() {
  const [spices, setSpices] = useState([]);

  useEffect(() => {
    apiClient.get("/spices").then((res) => setSpices(res.data));
  }, []);

  return (
    <div>
      <Navbar />
      <h1>Spices</h1>

      {spices.map((s) => (
        <div key={s._id}>{s.name}</div>
      ))}
    </div>
  );
}
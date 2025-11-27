import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function Dashboard() {
  const [units, setUnits] = useState([]);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const res = await axiosInstance.get("/my-units/");
        setUnits(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUnits();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Units</h1>
      <ul>
        {units.map((unit) => (
          <li key={unit.id} className="mb-2 flex justify-between items-center">
            <span>{unit.name}</span>
            <a
              href={`/scan/${unit.id}`}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Scan QR
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

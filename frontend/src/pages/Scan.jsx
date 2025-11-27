import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function Scan() {
  const { unitId } = useParams();
  const [message, setMessage] = useState("Scanning...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const markAttendance = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.post(`/scan/${unitId}/`);
        setMessage(typeof res.data === "string" ? res.data : JSON.stringify(res.data));
      } catch (err) {
        console.error("Attendance error:", err);
        setMessage(err.response?.data?.message || "Error marking attendance");
      } finally {
        setLoading(false);
      }
    };
    
    if (unitId) {
      markAttendance();
    } else {
      setMessage("Invalid unit ID");
      setLoading(false);
    }
  }, [unitId]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">{message}</h2>
        {loading && <p className="text-gray-600 mt-4">Processing...</p>}
      </div>
    </div>
  );
}

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function Scan() {
  const { unitId } = useParams();
  const [message, setMessage] = useState("Scanning...");

  useEffect(() => {
    const markAttendance = async () => {
      try {
        const res = await axiosInstance.post(`/scan/${unitId}/`);
        setMessage(res.data);
      } catch (err) {
        setMessage("Error marking attendance");
      }
    };
    markAttendance();
  }, [unitId]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <h2 className="text-2xl font-bold">{message}</h2>
    </div>
  );
}

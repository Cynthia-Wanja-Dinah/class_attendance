import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function AdminDashboard() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axiosInstance.get("/admin/attendance/");
        setAttendance(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchAttendance();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Attendance Records</h1>
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Student</th>
            <th className="border px-2 py-1">Unit</th>
            <th className="border px-2 py-1">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((att) => (
            <tr key={att.id} className="hover:bg-gray-100">
              <td className="border px-2 py-1">{att.student}</td>
              <td className="border px-2 py-1">{att.unit}</td>
              <td className="border px-2 py-1">{att.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

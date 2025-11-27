import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/register/", {
        username,
        password,
        admission_no: admissionNo,
      });
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Error: " + (err.response?.data.error || "Registration failed"));
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="p-6 shadow-md rounded-md bg-white w-96">
        <h2 className="text-2xl font-bold mb-4">Student Registration</h2>
        <input
          type="text"
          placeholder="Username"
          className="border p-2 w-full mb-3 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Admission Number"
          className="border p-2 w-full mb-3 rounded"
          value={admissionNo}
          onChange={(e) => setAdmissionNo(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600">
          Register
        </button>
      </form>
    </div>
  );
}

import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Subject from "./pages/Subject.jsx";
import Register from "./pages/Register.jsx";
import Chat from "./pages/Chat.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/chat" element={<Chat />} />
      {/* /chemistry, /physics, /maths */}
      <Route path="/:subject" element={<Subject />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Account from "./pages/Account";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-100 min-h-screen flex justify-center">
        <div className="w-[375px] bg-white min-h-screen shadow-md">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

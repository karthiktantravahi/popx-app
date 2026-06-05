import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Signin to your PopX account</h1>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="mb-4">
        <label className="text-sm text-purple-600">Email Address</label>
        <input
          className="w-full border rounded-lg p-3 mt-1 outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter email address"
        />
      </div>

      <div className="mb-6">
        <label className="text-sm text-purple-600">Password</label>
        <input
          type="password"
          className="w-full border rounded-lg p-3 mt-1 outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter password"
        />
      </div>

      <button
        onClick={() => navigate("/account")}
        className="w-full py-3 rounded-lg bg-gray-300 text-white font-semibold"
      >
        Login
      </button>
    </div>
  );
}

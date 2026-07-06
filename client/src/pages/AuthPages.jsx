import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export function Landing() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Smart Tourist Safety</h1>
        <p className="mt-3 text-slate-400">Enterprise-grade monitoring & emergency response</p>
        <Link className="mt-8 inline-block rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-8 py-3 font-semibold shadow-lg" to="/login">
          Sign in to console
        </Link>
      </div>
    </div>
  );
}

export function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    emergencyContacts: [
      { name: "", phone: "" },
      { name: "", phone: "" }
    ]
  });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(f);
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
    }
  };
  return (
    <AuthCard title="Create tourist account">
      <form onSubmit={submit} className="space-y-3">
        {["name", "email", "phone", "password"].map((k) => (
          <input
            key={k}
            required
            placeholder={k}
            className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-white placeholder:text-slate-400"
            type={k === "password" ? "password" : "text"}
            value={f[k]}
            onChange={(e) => setF({ ...f, [k]: e.target.value })}
          />
        ))}
        <p className="text-xs text-slate-400">Emergency contacts (min 2)</p>
        {f.emergencyContacts.map((c, idx) => (
          <div key={idx} className="grid grid-cols-2 gap-2">
            <input
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white"
              placeholder={`Contact ${idx + 1} name`}
              value={c.name}
              onChange={(e) => {
                const next = [...f.emergencyContacts];
                next[idx] = { ...next[idx], name: e.target.value };
                setF({ ...f, emergencyContacts: next });
              }}
            />
            <input
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white"
              placeholder={`Phone`}
              value={c.phone}
              onChange={(e) => {
                const next = [...f.emergencyContacts];
                next[idx] = { ...next[idx], phone: e.target.value };
                setF({ ...f, emergencyContacts: next });
              }}
            />
          </div>
        ))}
        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 font-semibold">
          Register
        </button>
      </form>
    </AuthCard>
  );
}

export function Login({ admin = false }) {
  const { login, user } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState(admin ? "admin@touristsafe.local" : "");
  const [password, setPassword] = useState(admin ? "Admin@123" : "");
  if (user) return <Navigate to="/dashboard" replace />;
  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
    }
  };
  return (
    <AuthCard title={admin ? "Authority sign in" : "Tourist sign in"}>
      <form onSubmit={submit} className="space-y-3">
        <input
          className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          autoComplete="email"
        />
        <input
          type="password"
          className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoComplete="current-password"
        />
        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-600 py-3 font-semibold">
          Continue
        </button>
      </form>
    </AuthCard>
  );
}

function AuthCard({ title, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 to-indigo-950 p-4 text-white">
      <motion.div
        className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-6 text-2xl font-bold">{title}</h2>
        {children}
        <div className="mt-6 text-center text-sm text-slate-400">
          <Link to="/register" className="text-cyan-400 hover:underline">
            Register
          </Link>
          {" · "}
          <Link to="/admin-login" className="text-fuchsia-400 hover:underline">
            Admin login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

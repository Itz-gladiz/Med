import { Activity, ArrowRight, ImagePlus, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
  const { login, loading, error, previewAsAdmin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@hospital.com");
  const [password, setPassword] = useState("admin123");

  const handleLogin = async (event) => {
    event.preventDefault();

    const result = await login(email, password);

    if (result.success) {
      // ✅ FIXED: go to admin dashboard instead of home
      navigate("/admin");
    }
  };

  const handlePreview = () => {
    previewAsAdmin();

    // ✅ FIXED: also go to admin dashboard
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-950">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT SIDE */}
        <section className="relative hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-x-10 top-10 h-72 rounded-lg border-2 border-dashed border-slate-600 bg-slate-900/80">
            <div className="grid h-full place-items-center text-center text-slate-400">
              <div>
                <ImagePlus className="mx-auto mb-3" size={38} />
                <p className="text-sm font-semibold">Hospital image / hero photo here</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-80">
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-lg border-2 border-dashed border-slate-500 bg-slate-900">
              <Activity size={28} />
            </div>

            <p className="mb-3 text-sm font-bold uppercase text-blue-300">
              Logo space above
            </p>

            <h1 className="max-w-md text-4xl font-extrabold leading-tight">
              Manage queues, patients, doctors, and appointments from one desk.
            </h1>

            <p className="mt-4 max-w-lg text-slate-300">
              This screen is ready for your hospital branding.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3">
            {["Live queue", "18 doctors", "45 visits"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-700 bg-slate-900/80 p-4"
              >
                <p className="text-sm font-bold">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">

            <div className="mb-8 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500">
                <Activity size={24} />
              </div>

              <h2 className="text-2xl font-extrabold">Hospital Admin</h2>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-extrabold">Welcome back</h1>
              <p className="mt-2 text-slate-600">
                Login to manage hospital system
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">

              {/* EMAIL */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700">
                  Email
                </span>

                <span className="relative block">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3"
                    type="email"
                  />
                </span>
              </label>

              {/* PASSWORD */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700">
                  Password
                </span>

                <span className="relative block">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3"
                    type="password"
                  />
                </span>
              </label>

              {/* ERROR */}
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-white font-bold"
              >
                {loading ? "Signing in..." : "Login"}
                <ArrowRight size={18} />
              </button>
            </form>

            {/* PREVIEW BUTTON */}
            <button
              onClick={handlePreview}
              className="mt-3 h-12 w-full rounded-lg border font-bold"
            >
              Preview Admin Dashboard
            </button>

          </div>
        </section>
      </div>
    </div>
  );
}
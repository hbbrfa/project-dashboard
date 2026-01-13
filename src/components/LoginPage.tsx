import { useState } from "react";
import {
  Lock,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Validasi 4 karakter
    if (code.length !== 4) {
      setError("Kode harus 4 karakter!");
      setIsLoading(false);
      return;
    }

    // Auto login after validation
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  };

  const handleCodeChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value.toUpperCase().slice(0, 4);
    setCode(value);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#1a0f2e] to-[#0f1629] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
      </div>

      <div className="relative w-full max-w-md z-10">
        {/* Login Card with Glass Effect */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>

          <div className="relative bg-gradient-to-br from-[#0f1629]/90 to-[#0a0f1e]/90 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header with Animated Gradient */}
            <div className="relative p-6 text-center border-b border-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 via-blue-500/10 to-purple-500/10 animate-gradient"></div>

              <div className="relative">
                {/* Logo with Glow */}
                <div className="relative w-14 h-14 mx-auto mb-3">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-blue-500 rounded-xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative w-14 h-14 bg-gradient-to-br from-teal-500 to-blue-500 rounded-xl flex items-center justify-center shadow-2xl shadow-teal-500/50 transform hover:scale-110 transition-transform duration-300">
                    <ShoppingBag className="w-7 h-7 text-white" />
                  </div>
                </div>

                <h1 className="text-2xl font-bold text-white mb-1.5 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  ArsFonee
                </h1>
                <div className="flex items-center justify-center gap-2 text-gray-400">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  <p className="text-xs">
                    Dashboard Admin Penjualan
                  </p>
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                </div>
              </div>
            </div>

            {/* Login Form */}
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5"
            >
              <div className="text-center mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-full mb-3">
                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-xs text-teal-400 font-medium">
                    Akses Masuk
                  </span>
                </div>
                <p className="text-gray-400 text-xs">
                  Masukkan kode akses 4 karakter
                </p>
              </div>

              <div>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                  <input
                    type="text"
                    value={code}
                    onChange={handleCodeChange}
                    placeholder="XXXX"
                    maxLength={4}
                    className="relative w-full px-5 py-3 bg-white/5 border-2 border-white/10 rounded-xl text-white text-center text-2xl font-bold tracking-[0.5em] placeholder:text-gray-600 placeholder:tracking-[0.5em] focus:outline-none focus:border-teal-500/50 focus:bg-white/10 transition-all uppercase"
                    style={{
                      letterSpacing:
                        code.length > 0 ? "0.5em" : "0.25em",
                    }}
                  />
                </div>

                {/* Character Indicators */}
                <div className="flex justify-center gap-2.5 mt-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        code.length > i
                          ? "bg-gradient-to-r from-teal-500 to-blue-500 scale-110 shadow-lg shadow-teal-500/50"
                          : "bg-white/10"
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              {error && (
                <div className="relative p-3 bg-red-500/20 border border-red-500/50 rounded-xl animate-shake">
                  <p className="text-red-400 text-xs text-center font-medium">
                    {error}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || code.length !== 4}
                className="relative w-full py-3 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 text-white font-bold text-sm rounded-xl overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/50 hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Memverifikasi...
                    </>
                  ) : (
                    <>
                      Masuk Dashboard
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
            <span className="w-1 h-1 bg-teal-500 rounded-full animate-pulse"></span>
            © 2026 ArsFonee. All rights reserved.
            <span className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-gradient {
          animation: gradient 3s ease-in-out infinite;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
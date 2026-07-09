import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import LenderDashboard from "@/pages/LenderDashboard";
import FarmerProfile from "@/pages/FarmerProfile";
import { Wheat } from "lucide-react";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-emerald-600 p-1.5 rounded-lg group-hover:bg-emerald-700 transition-colors">
                <Wheat className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                Farmer<span className="text-emerald-600">Trust</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors">Lender Portal</Link>
              <span className="text-sm font-semibold text-slate-400 cursor-not-allowed" title="Coming soon">Farmer Access</span>
              <span className="text-sm font-semibold text-slate-400 cursor-not-allowed" title="Coming soon">Data Partners</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-sm font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition-colors">Log In</button>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<LenderDashboard />} />
            <Route path="/farmer/:id" element={<FarmerProfile />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-slate-200 mt-16">
          <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">&copy; 2024 FarmerTrust Infrastructure. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <span className="hover:text-slate-600 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-slate-600 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </footer>
        <Toaster />
      </div>
    </Router>
  );
}
export default App;

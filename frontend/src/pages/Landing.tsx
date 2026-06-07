import { Link } from "react-router-dom";
export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold">Digital Estate & Legacy Planner</h1>
        <p className="text-slate-600 mt-3 text-lg">Catalog assets, assign beneficiaries, and automate secure transfer of your digital legacy.</p>
        <div className="mt-8 flex gap-3">
          <Link to="/register" className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium">Get started</Link>
          <Link to="/login" className="text-slate-700 underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}

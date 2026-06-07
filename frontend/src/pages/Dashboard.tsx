import { useEffect, useState } from "react";
import api from "../libs/api";
import { Boxes, Users, FileText } from "lucide-react";
export default function Dashboard() {
  const [data, setData] = useState<any | null>(null);
  useEffect(() => { api.get("/estate/overview").then((res) => setData(res.data)).catch(() => {}); }, []);
  if (!data) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading…</div>;
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-bold">EstatePlanner</div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <h1 className="text-3xl font-bold">Legacy Overview</h1>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border rounded-xl p-4"><div className="text-slate-500 text-sm">Assets</div><div className="text-2xl font-bold">{data.assetCount}</div></div>
          <div className="bg-white border rounded-xl p-4"><div className="text-slate-500 text-sm">Beneficiaries</div><div className="text-2xl font-bold">{data.beneficiaryCount}</div></div>
          <div className="bg-white border rounded-xl p-4"><div className="text-slate-500 text-sm">Transfers</div><div className="text-2xl font-bold">{data.transferCount}</div></div>
        </div>
        <p className="text-slate-600">Set up your trusted contacts and digital assets to automate secure transfers.</p>
      </div>
    </div>
  );
}

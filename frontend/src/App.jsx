import React, { useState, useEffect } from 'react';
import { ShieldAlert, Activity, ShieldCheck, MapPin, User, AlertTriangle } from 'lucide-react';

function App() {
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Poll backend every 2 seconds for fresh logs and AI alerts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const logRes = await fetch('http://127.0.0.1:8000/logs');
        const alertRes = await fetch('http://127.0.0.1:8000/alerts');
        setLogs(await logRes.json());
        setAlerts(await alertRes.json());
      } catch (error) {
        console.error("Pipeline disconnected:", error);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans p-6">
      
      {/* Top Navigation Bar */}
      <header className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-indigo-500 w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold text-white tracking-wide">Project Aegis</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">AI-Augmented SOC Hub</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg text-center">
            <p className="text-xs text-slate-500">Live Traffic</p>
            <p className="text-lg font-mono text-emerald-400">{logs.length} EPS</p>
          </div>
          <div className="bg-rose-950/30 border border-rose-900/50 px-4 py-2 rounded-lg text-center">
            <p className="text-xs text-rose-500">Active Threats</p>
            <p className="text-lg font-mono text-rose-400">{alerts.length}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Live Traffic Stream (The "Matrix" Feed) */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg flex flex-col h-[800px]">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
            <Activity className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-white">Live Identity Firehose</h2>
          </div>
          
          <div className="overflow-y-auto flex-1 pr-2 space-y-3">
            {/* Reverse the logs so the newest are at the top */}
            {[...logs].reverse().map((log, idx) => (
              <div key={idx} className="bg-slate-950 p-3 rounded border border-slate-800 flex flex-col gap-1 text-sm">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>{log.timestamp}</span>
                  <span className="text-emerald-500 flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> {log.status}</span>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <User className="w-4 h-4 text-slate-400" />
                  {log.user_id}
                </div>
                <div className="text-slate-400 text-xs flex justify-between">
                  <span>{log.action}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/> {log.geolocation}</span>
                </div>
              </div>
            ))}
            {logs.length === 0 && <p className="text-slate-500 text-center mt-10">Awaiting telemetry stream...</p>}
          </div>
        </div>

        {/* Right Column: AI Triage Incident Response */}
        <div className="lg:col-span-2 flex flex-col h-[800px]">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-rose-500" />
            <h2 className="text-xl font-bold text-white">Active AI Triage Queue</h2>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6">
            {alerts.length === 0 ? (
              <div className="bg-slate-900 border border-emerald-900/30 rounded-xl p-10 flex flex-col items-center justify-center text-center h-full">
                <ShieldCheck className="w-16 h-16 text-emerald-500 mb-4 opacity-50" />
                <h3 className="text-xl text-emerald-400 font-medium">No Active Threats</h3>
                <p className="text-slate-500 mt-2">All identity boundaries are secure.</p>
              </div>
            ) : (
              [...alerts].reverse().map((alert, idx) => (
                <div key={idx} className="bg-slate-900 border border-rose-500/40 rounded-xl shadow-xl shadow-rose-950/20 overflow-hidden">
                  {/* Alert Header */}
                  <div className="bg-rose-950/40 p-4 border-b border-rose-900/50 flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Critical</span>
                        <h3 className="text-lg font-bold text-rose-400">{alert.threat_vector}</h3>
                      </div>
                      <p className="text-sm text-slate-400">Incident ID: {alert.alert_id} | Time: {alert.timestamp}</p>
                    </div>
                    <div className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800 text-center">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500">Compromised User</p>
                      <p className="font-mono text-white font-bold">{alert.user_id}</p>
                    </div>
                  </div>
                  
                  {/* AI Triage Payload */}
                  <div className="p-5">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span>🤖 Gemini Automated Investigation Report</span>
                    </h4>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-sm leading-relaxed text-slate-300 font-mono whitespace-pre-line">
                      {alert.ai_context}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="mt-5 flex gap-3">
                      <button className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-6 rounded transition-colors text-sm">
                        Isolate Host
                      </button>
                      <button className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded border border-slate-700 transition-colors text-sm">
                        Revoke Tokens
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
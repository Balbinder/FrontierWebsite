import React, { useState, useEffect, useRef, useMemo, memo } from "react";
import {
  LayoutDashboard,
  Users,
  Search,
  Database,
  Plus,
  ChevronRight,
  CheckCircle2,
  FileText,
  BarChart3,
  Globe,
  Zap,
  Briefcase,
  Settings,
  Cpu,
  Layers,
  TrendingUp,
  BrainCircuit,
  DollarSign,
  Activity,
  Lock,
  Download,
  ChevronLeft,
  X,
  ChevronDown,
  GitMerge,
  PenTool,
  Lightbulb,
  Users2,
  ShieldCheck,
  ArrowRight,
  Network,
  GanttChartSquare,
  Shield,
  Files,
  Code,
  LayoutTemplate,
  ArrowUp,
  Calculator,
  BookOpen,
  FileCheck,
  Rocket,
  Radar,
  Crosshair,
  Brain,
  Lightbulb as LightbulbIcon,
  ScanSearch,
  Map,
  MapPin,
  Linkedin,
  Sparkles,
  Link as LinkIcon,
  Server,
  Microchip,
  Gauge,
  Award,
  Landmark,
  GraduationCap,
  Command,
  ArrowDown,
  Cloud,
  Building2,
  Share2,
  Box,
  Hexagon,
  Snowflake,
  Handshake,
  RotateCw,
  Target,
  Bot,
  User,
  Terminal,
  CircuitBoard,
  Fingerprint,
  ArrowLeft,
  Route,
  Unlock,
  AlertTriangle,
  Music4,
  GitBranch,
  Microscope,
  MessageSquare,
  Play,
  Component,
  Binary,
  RefreshCw, // Adding RefreshCw for the pivot icon
} from "lucide-react";

// --- NEW COMPONENT: SOVEREIGN BRAIN VISUAL (Anatomical Knowledge Graph) ---
const SovereignBrainVisual = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    // --- Brain Shape Generation (Side Profile) ---
    const nodes = [];
    // Increased density to define shape without outline
    const nodeCount = 180;
    let attempts = 0;

    while (nodes.length < nodeCount && attempts < 10000) {
      attempts++;
      // Generate random point in bounding box relative to center
      const x = (Math.random() - 0.5) * 300;
      const y = (Math.random() - 0.5) * 250;

      let inside = false;

      // 1. Cerebrum (Main Upper Mass) - Ellipse
      // x/a^2 + y/b^2 <= 1
      if (Math.pow((x + 10) / 90, 2) + Math.pow((y + 25) / 65, 2) < 1)
        inside = true;

      // 2. Frontal Lobe (Left bulge)
      if (Math.pow((x + 55) / 50, 2) + Math.pow((y + 5) / 45, 2) < 1)
        inside = true;

      // 3. Occipital/Temporal (Right/Lower Mass)
      if (Math.pow((x - 40) / 55, 2) + Math.pow((y + 5) / 50, 2) < 1)
        inside = true;

      // 4. Cerebellum (Back Bottom - Distinct smaller circle)
      // Positioned bottom-right relative to main mass
      if (Math.pow((x - 55) / 30, 2) + Math.pow((y - 45) / 25, 2) < 1)
        inside = true;

      // 5. Brainstem (Stem at bottom)
      // Angled rectangle logic
      if (x > -15 && x < 15 && y > 40 && y < 90) {
        // Slight taper/angle
        if (x + (y - 40) * 0.2 < 20) inside = true;
      }

      if (inside) {
        nodes.push({
          x: centerX + x,
          y: centerY + y,
          // Very subtle drift for "breathing" effect, no rotation
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          // Original anchor to constrain drift
          ox: centerX + x,
          oy: centerY + y,
          size: Math.random() * 1.5 + 0.5,
          pulse: Math.random() * Math.PI,
        });
      }
    }

    // Signals (Thoughts) traveling along edges
    const signals = [];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Update Nodes
      nodes.forEach((node) => {
        // Drift slightly
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += 0.05;

        // Tether to original position to maintain shape
        const dx = node.x - node.ox;
        const dy = node.y - node.oy;
        if (Math.sqrt(dx * dx + dy * dy) > 3) {
          // Reduced from 5 to 3 for tighter shape
          node.vx *= -1;
          node.vy *= -1;
        }
      });

      // Randomly spawn signals
      if (Math.random() > 0.92 && signals.length < 8) {
        const startIdx = Math.floor(Math.random() * nodes.length);
        // Find a neighbor to travel to
        let endIdx = -1;
        let minDist = 1000;

        for (let i = 0; i < nodes.length; i++) {
          if (i === startIdx) continue;
          const d = Math.sqrt(
            Math.pow(nodes[startIdx].x - nodes[i].x, 2) +
              Math.pow(nodes[startIdx].y - nodes[i].y, 2)
          );
          if (d < 50 && d < minDist) {
            minDist = d;
            endIdx = i;
          }
        }

        if (endIdx !== -1) {
          signals.push({
            from: startIdx,
            to: endIdx,
            progress: 0,
            speed: 0.05 + Math.random() * 0.05,
          });
        }
      }

      // Draw Connections (The Mesh)
      // We only draw lines between close neighbors to define the density shape
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);

          // Connection threshold
          if (d < 45) {
            const opacity = 1 - d / 45;
            // Bright, glowing lines (Cyan/White mix)
            ctx.strokeStyle = `rgba(165, 243, 252, ${opacity * 0.3})`; // Cyan-200
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw Signals (Active Thoughts)
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i];
        s.progress += s.speed;

        if (s.progress >= 1) {
          signals.splice(i, 1);
          continue;
        }

        const p1 = nodes[s.from];
        const p2 = nodes[s.to];
        const cx = p1.x + (p2.x - p1.x) * s.progress;
        const cy = p1.y + (p2.y - p1.y) * s.progress;

        // Glowing Signal Head
        ctx.shadowBlur = 4;
        ctx.shadowColor = "#ffffff";
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw Nodes
      nodes.forEach((node) => {
        const pulseScale = 1 + Math.sin(node.pulse) * 0.3;
        // Glowing nodes
        ctx.fillStyle = `rgba(129, 140, 248, ${
          0.6 + Math.sin(node.pulse) * 0.2
        })`; // Indigo-400
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * pulseScale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// --- NEW COMPONENT: AGENT FABRICATION LAB (PHASE 1) ---
const AgentFabricationView = () => {
  const [activeStage, setActiveStage] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  // Simulation Logic
  useEffect(() => {
    let interval;
    if (isSimulating) {
      interval = setInterval(() => {
        setActiveStage((prev) => (prev + 1) % 4);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const stages = [
    {
      id: 0,
      title: "Reasoning Chain",
      subtitle: "The Logic Core",
      icon: Network,
      color: "blue",
      desc: "Decomposing strategic tasks into recursive reasoning steps. We don't just prompt; we engineer a chain of thought that mimics a Senior Partner's deduction process.",
      details: [
        { label: "Extraction Node", val: "Parsing 10-K/Transcript" },
        { label: "Logic Node", val: "Applying 'Rule of 40'" },
        { label: "Critic Node", val: "Self-Correction Loop" },
      ],
    },
    {
      id: 1,
      title: "Domain Injection",
      subtitle: "TMT Physics",
      icon: Cpu,
      color: "indigo",
      desc: "Injecting hardcoded sector logic. The agent is pre-loaded with the economic laws of the TMT asset class, preventing hallucinations about business models.",
      details: [
        { label: "SaaS Metrics", val: "NDR / CAC / LTV" },
        { label: "Infra Logic", val: "CapEx vs OpEx" },
        { label: "Market Map", val: "Taxonomy Awareness" },
      ],
    },
    {
      id: 2,
      title: "Context Handshake",
      subtitle: "Sovereign Vault",
      icon: Database,
      color: "emerald",
      desc: "The neural wiring to your proprietary data. Secure, air-gapped retrieval (RAG) ensures the agent knows *your* firm's history and investment thesis.",
      details: [
        { label: "Deal CRM", val: "Live Pipeline Data" },
        { label: "IC Memos", val: "Historical Precedent" },
        { label: "Anti-Portfolio", val: "Missed Opportunities" },
      ],
    },
    {
      id: 3,
      title: "HIL Calibration",
      subtitle: "Partner Judgment",
      icon: User,
      color: "amber",
      desc: "The final tuning loop. Principal feedback is captured and fed back into the system instructions, permanently codifying the firm's unique judgment style.",
      details: [
        { label: "Feedback Loop", val: "Tone & Risk Adj." },
        { label: "Memory Write", val: "Heuristic Update" },
        { label: "Alignment", val: "99.8% Partner Match" },
      ],
    },
  ];

  return (
    <div className="w-full min-h-full bg-slate-50 font-sans text-slate-900 p-8 flex flex-col items-center animate-in fade-in duration-500">
      <style>{`
        @keyframes slide-right {
            0% { left: -33%; }
            100% { left: 100%; }
        }
        .animate-slide-right {
            animation: slide-right 2s linear infinite;
        }
      `}</style>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-4 shadow-sm">
          <Settings size={12} /> Engineering Lab
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
          AGENT{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
            FABRICATION.
          </span>
        </h1>
        <p className="text-lg text-slate-500 leading-relaxed font-medium">
          We don't "train" models like generic chatbots. We{" "}
          <strong className="text-slate-900">engineer reasoning</strong>. Step
          inside the lab to see how we build conviction machines.
        </p>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: The Fabrication Specs (Telemetry) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
              <Terminal size={18} className="text-slate-400" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Fabrication Specs
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  System Instructions
                </div>
                <div className="text-2xl font-black text-slate-900 tabular-nums">
                  12,450
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Words of Logic Code
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Model Routing
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 text-[10px] font-bold text-slate-600">
                    Gemini 1.5 Pro
                  </span>
                  <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 text-[10px] font-bold text-slate-600">
                    Claude 3.5
                  </span>
                  <span className="px-2 py-1 bg-indigo-50 rounded border border-indigo-100 text-[10px] font-bold text-indigo-600">
                    Custom Router
                  </span>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Safety Layers
                </div>
                <div className="text-2xl font-black text-slate-900 tabular-nums">
                  3
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Automated Critic Loops
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Fingerprint size={48} />
            </div>
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2">Sovereign Build</h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                This architecture runs entirely within your private cloud
                tenant. Zero data egress.
              </p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                <Lock size={12} /> Certified Air-Gapped
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: The Assembly Line (Interactive) */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden flex flex-col min-h-[600px]">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(#f1f5f9_1px,transparent_1px),linear-gradient(90deg,#f1f5f9_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

          {/* Toolbar */}
          <div className="relative z-10 flex justify-between items-center mb-10">
            <div className="flex gap-2">
              {stages.map((stage, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveStage(idx);
                    setIsSimulating(false);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeStage === idx
                      ? `bg-${stage.color}-50 border-${stage.color}-200 text-${stage.color}-700 shadow-sm`
                      : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                  }`}
                >
                  {stage.id + 1}. {stage.title}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                isSimulating
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {isSimulating ? (
                <RotateCw size={14} className="animate-spin" />
              ) : (
                <Zap size={14} />
              )}
              {isSimulating ? "Simulating..." : "Run Simulation"}
            </button>
          </div>

          {/* Main Visualization Stage */}
          <div className="flex-1 relative z-10 flex items-center justify-center">
            {/* STAGE 0: PROMPT CHAIN */}
            {activeStage === 0 && (
              <div className="w-full max-w-3xl animate-in zoom-in-95 duration-500">
                <div className="flex items-center justify-between relative">
                  {/* Connection Line */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -z-10"></div>

                  {[1, 2, 3].map((step, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-4 relative group"
                    >
                      <div
                        className={`w-16 h-16 rounded-2xl bg-white border-2 flex items-center justify-center shadow-lg transition-all duration-500 ${
                          i === 1
                            ? "border-blue-500 scale-110 shadow-blue-100"
                            : "border-slate-200"
                        }`}
                      >
                        {i === 0 && (
                          <FileText size={24} className="text-slate-400" />
                        )}
                        {i === 1 && (
                          <BrainCircuit
                            size={32}
                            className="text-blue-500 animate-pulse"
                          />
                        )}
                        {i === 2 && (
                          <CheckCircle2 size={24} className="text-slate-400" />
                        )}
                      </div>
                      <div className="text-center bg-white/90 p-2 rounded-lg border border-slate-100 shadow-sm">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          Step 0{step}
                        </div>
                        <div className="text-xs font-bold text-slate-800">
                          {i === 0
                            ? "Extraction"
                            : i === 1
                            ? "Reasoning"
                            : "Critic Loop"}
                        </div>
                      </div>
                      {i < 2 && (
                        <div className="absolute top-8 -right-[50%] transform translate-x-1/2">
                          <div className="flex gap-1">
                            <div
                              className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"
                              style={{ animationDelay: "0s" }}
                            ></div>
                            <div
                              className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-4 bg-blue-50 rounded-xl border border-blue-100 text-center">
                  <p className="text-sm text-blue-800 font-medium">
                    "System Prompt Deconstructed: 1. Ingest Data &rarr; 2. Apply
                    Logic &rarr; 3. Criticize Output &rarr; 4. Refine"
                  </p>
                </div>
              </div>
            )}

            {/* STAGE 1: DOMAIN INJECTION */}
            {activeStage === 1 && (
              <div className="w-full max-w-2xl animate-in zoom-in-95 duration-500 flex flex-col items-center">
                <div className="relative w-64 h-64">
                  {/* The Brain Core */}
                  <div className="absolute inset-0 bg-white rounded-full border-4 border-indigo-100 flex items-center justify-center z-10 shadow-2xl">
                    <Cpu size={64} className="text-indigo-200" />
                  </div>

                  {/* Injection Chips */}
                  {[0, 120, 240].map((deg, i) => (
                    <div
                      key={i}
                      className="absolute top-1/2 left-1/2 w-40 h-12 origin-left flex items-center justify-end"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${deg}deg)`,
                      }}
                    >
                      <div
                        className="w-24 h-10 bg-indigo-600 rounded-lg shadow-lg flex items-center justify-center gap-2 text-white animate-in slide-in-from-right duration-700"
                        style={{ transform: `rotate(-${deg}deg)` }}
                      >
                        <Database size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          {i === 0
                            ? "SaaS KPIs"
                            : i === 1
                            ? "Market Map"
                            : "Valuation"}
                        </span>
                      </div>
                      {/* Connector */}
                      <div className="absolute left-0 w-16 h-1 bg-indigo-400 animate-pulse"></div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <h3 className="text-lg font-bold text-indigo-900">
                    Injecting TMT Physics
                  </h3>
                  <p className="text-sm text-slate-500 mt-2">
                    Loading sector-specific unit economics into the reasoning
                    engine.
                  </p>
                </div>
              </div>
            )}

            {/* STAGE 2: CONTEXT HANDSHAKE */}
            {activeStage === 2 && (
              <div className="w-full max-w-3xl animate-in zoom-in-95 duration-500 flex items-center justify-between gap-8">
                {/* Agent */}
                <div className="w-32 h-32 bg-white rounded-2xl border-2 border-emerald-500 shadow-xl flex flex-col items-center justify-center z-10">
                  <Bot size={40} className="text-emerald-500 mb-2" />
                  <div className="text-xs font-bold text-slate-700">
                    The Agent
                  </div>
                </div>

                {/* The Bridge */}
                <div className="flex-1 h-2 bg-slate-100 rounded-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-emerald-400/20"></div>
                  <div className="absolute top-0 bottom-0 w-1/3 bg-emerald-500 blur-md animate-slide-right"></div>
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full border border-emerald-200 text-[10px] font-bold text-emerald-600 shadow-sm flex items-center gap-1">
                    <Lock size={8} /> Secure RAG Tunnel
                  </div>
                </div>

                {/* The Vault */}
                <div className="w-32 h-32 bg-slate-900 rounded-2xl border-2 border-slate-700 shadow-2xl flex flex-col items-center justify-center z-10 relative">
                  <div className="absolute -top-3 -right-3 bg-emerald-500 text-slate-900 text-[9px] font-bold px-2 py-1 rounded-md shadow-lg">
                    CLIENT ONLY
                  </div>
                  <Server size={40} className="text-emerald-400 mb-2" />
                  <div className="text-xs font-bold text-white">Your Vault</div>
                </div>
              </div>
            )}

            {/* STAGE 3: HIL CALIBRATION */}
            {activeStage === 3 && (
              <div className="w-full max-w-2xl animate-in zoom-in-95 duration-500 flex flex-col items-center">
                <div className="flex items-center gap-12">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center border-2 border-slate-300">
                      <User size={32} className="text-slate-400" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Principal
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-24 bg-amber-200 rounded-full"></div>
                      <ArrowRight size={16} className="text-amber-400" />
                      <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                        Feedback
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                        Better Answer
                      </span>
                      <ArrowLeft className="text-emerald-400" size={16} />
                      <div className="h-1 w-24 bg-emerald-200 rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.4)] animate-pulse">
                      <Sparkles size={32} className="text-amber-500" />
                    </div>
                    <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
                      Tuned Agent
                    </span>
                  </div>
                </div>
                <div className="mt-10 p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md text-center">
                  <p className="text-xs text-slate-600 italic">
                    "Feedback captured. Updating heuristics vector. Agent
                    alignment increased to 99.8%."
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer: Stage Details */}
          <div className="relative z-10 pt-8 border-t border-slate-100 mt-auto">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <h3
                  className={`text-xl font-bold text-${stages[activeStage].color}-600 mb-2 transition-colors`}
                >
                  {stages[activeStage].title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {stages[activeStage].desc}
                </p>
              </div>
              <div className="flex gap-4">
                {stages[activeStage].details.map((detail, i) => (
                  <div
                    key={i}
                    className="bg-slate-50 border border-slate-100 p-3 rounded-xl min-w-[120px]"
                  >
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      {detail.label}
                    </div>
                    <div className="text-xs font-bold text-slate-800">
                      {detail.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW COMPONENT: INSTITUTIONAL DNA SECTION ---
const InstitutionalDNASection = ({ onNavigate }) => {
  return (
    <section className="relative z-10 py-32 bg-slate-950/30 overflow-hidden backdrop-blur-sm">
      {/* Visual Connector from Previous Section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-slate-800 via-indigo-900 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left: Narrative */}
        <div className="relative z-10">
          <div className="text-xs font-bold text-indigo-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Database size={12} /> The Sovereign Asset
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Capture Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Strategic Soul.
            </span>
          </h2>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed font-light">
            Move from artisanal memory to institutional permanence. Frontier
            transforms your deal-making intuition into a{" "}
            <strong className="text-white">Sovereign Digital Twin</strong>
            —hosted in a dedicated private vault that you own forever.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {[
              {
                label: "Compounding Wisdom",
                desc: "Smarter with every deal.",
                icon: TrendingUp,
                color: "text-emerald-400",
              },
              {
                label: "Trace Persistence",
                desc: "Every decision logged.",
                icon: Activity,
                color: "text-cyan-400",
              },
              {
                label: "Air-Gapped Logic",
                desc: "Your IP. Your Vault.",
                icon: Lock,
                color: "text-rose-400",
              },
              {
                label: "Zero Retention",
                desc: "No public training.",
                icon: ShieldCheck,
                color: "text-indigo-400",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-slate-900/50 border border-white/5 hover:border-white/10 transition-colors"
              >
                <item.icon size={16} className={`${item.color} mb-2`} />
                <div className="text-sm font-bold text-white mb-0.5">
                  {item.label}
                </div>
                <div className="text-[10px] text-slate-500">{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Infrastructure Link */}
          <button
            onClick={() => onNavigate("sovereign-stack")}
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all"
          >
            <Server
              size={14}
              className="group-hover:text-indigo-300 transition-colors"
            />
            View Infrastructure
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        {/* Right: Sovereign Brain Visual */}
        <div className="relative h-[500px] flex items-center justify-center">
          {/* The Vault Container / Outer Line */}
          <div className="relative w-full max-w-md aspect-square bg-slate-900/30 rounded-full border border-indigo-500/40 shadow-[0_0_100px_rgba(99,102,241,0.1)] flex items-center justify-center backdrop-blur-sm group">
            {/* Institutional Memory Label - Positioned on the Outer Line */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1 rounded-full bg-slate-950 border border-indigo-500/50 z-30 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <Database size={10} className="text-indigo-400" />
              <span className="text-[10px] font-bold text-indigo-100 uppercase tracking-[0.2em]">
                Institutional Memory
              </span>
            </div>

            {/* REMOVED: Rotating Rings to keep brain shape distinct and stable */}

            {/* The Brain */}
            <div className="w-64 h-64 relative z-10">
              <SovereignBrainVisual />
            </div>

            {/* Vault Status Widget */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-indigo-500/50 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-6 whitespace-nowrap z-20">
              <div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">
                  Vault Status
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Lock size={10} /> ENCRYPTED / SOVEREIGN
                </div>
              </div>
              <div className="h-6 w-px bg-slate-800"></div>
              <div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">
                  Heuristics Captured
                </div>
                <div className="text-xs font-bold text-white tabular-nums">
                  4,285
                </div>
              </div>
            </div>

            {/* Floating Labels */}
            <div className="absolute top-20 right-0 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-white/10 text-[9px] font-bold text-indigo-300 shadow-xl animate-float">
              Sector Logic
            </div>
            <div className="absolute bottom-20 left-0 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-white/10 text-[9px] font-bold text-purple-300 shadow-xl animate-float-delayed">
              Exit Narratives
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- GLOBAL NAVIGATION HEADER (TOP - UPDATED WITH DROPDOWNS) ---
const GlobalNavHeader = ({ onNavigate }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [time, setTime] = useState(new Date());
  const timeoutRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  // Helper to render dropdown items with micro-indicator icons
  const DropdownItem = ({
    label,
    target,
    icon: Icon,
    iconColor = "text-cyan-400",
    disabled = false,
  }) => (
    <button
      onClick={() => {
        if (!disabled) {
          onNavigate(target);
          setActiveDropdown(null);
        }
      }}
      className={`block w-full text-left px-4 py-2 text-xs font-bold transition-all rounded-lg flex items-center gap-2 group ${
        disabled
          ? "text-slate-500 cursor-not-allowed opacity-60"
          : "text-slate-300 hover:text-white hover:bg-white/5"
      }`}
    >
      {Icon && (
        <Icon
          size={12}
          className={`${
            disabled ? "text-slate-600" : iconColor
          } transition-all group-hover:brightness-125`}
          strokeWidth={2.5}
        />
      )}
      {label}
    </button>
  );

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex items-center justify-between pointer-events-none">
      {/* Branding / Logo - Left */}
      <div
        className="flex items-center gap-3 pointer-events-auto cursor-pointer group"
        onClick={() => onNavigate("frontier-ai")}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
          <Command className="text-white w-6 h-6" />
        </div>
        <div className="text-xl font-black text-white tracking-tighter flex items-center gap-2 drop-shadow-lg">
          FRONTIER
        </div>
      </div>

      {/* Center Nav - Strategic Pillars (Floating Glass Pill with Dropdowns) */}
      <nav
        className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl pointer-events-auto ring-1 ring-white/5 relative"
        onMouseLeave={handleMouseLeave}
      >
        {/* 1. Agentic Workforce */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("workforce")}
        >
          <button
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 group ${
              activeDropdown === "workforce"
                ? "text-white bg-white/10"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)] group-hover:scale-125 transition-transform"></span>
            Agentic Workforce
            <ChevronDown
              size={12}
              className={`transition-transform duration-300 ${
                activeDropdown === "workforce" ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          <div
            className={`absolute top-full left-0 mt-4 w-64 p-2 rounded-2xl bg-black/90 backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-300 origin-top-left ${
              activeDropdown === "workforce"
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
          >
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 py-2 border-b border-white/5 mb-1">
              Domains
            </div>
            <DropdownItem
              label="Private Equity"
              target="mission-control"
              icon={Briefcase}
              iconColor="text-cyan-400"
            />
            <DropdownItem
              label="Corporate Strategy"
              target="gtm-agents"
              icon={Globe}
              iconColor="text-cyan-400"
            />
            <DropdownItem
              label="GCC Innovation"
              target="gcc-agents"
              icon={Lightbulb}
              iconColor="text-cyan-400"
            />
            <DropdownItem
              label="Investment Banking"
              disabled
              icon={DollarSign}
            />
            <DropdownItem
              label="Research & Consulting"
              disabled
              icon={Search}
            />
          </div>
        </div>

        <div className="w-px h-4 bg-white/10"></div>

        {/* 2. Cognitive Engine */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("engine")}
        >
          <button
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 group ${
              activeDropdown === "engine"
                ? "text-white bg-white/10"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)] group-hover:scale-125 transition-transform"></span>
            Cognitive Engine
            <ChevronDown
              size={12}
              className={`transition-transform duration-300 ${
                activeDropdown === "engine" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-2 rounded-2xl bg-black/90 backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-300 origin-top ${
              activeDropdown === "engine"
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
          >
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 py-2 border-b border-white/5 mb-1">
              Core System
            </div>
            <DropdownItem
              label="System Design"
              target="system-design"
              icon={LayoutDashboard}
              iconColor="text-indigo-400"
            />
            <DropdownItem
              label="Agent Fabrication"
              target="agent-fabrication"
              icon={Settings}
              iconColor="text-indigo-400"
            />
            <DropdownItem
              label="Intelligence Stack"
              target="intelligence-stack"
              icon={Database}
              iconColor="text-indigo-400"
            />
          </div>
        </div>

        <div className="w-px h-4 bg-white/10"></div>

        {/* 3. Transformation Hub */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("transformation")}
        >
          <button
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 group ${
              activeDropdown === "transformation"
                ? "text-white bg-white/10"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)] group-hover:scale-125 transition-transform"></span>
            Transformation Hub
            <ChevronDown
              size={12}
              className={`transition-transform duration-300 ${
                activeDropdown === "transformation" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-2 rounded-2xl bg-black/90 backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-300 origin-top ${
              activeDropdown === "transformation"
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
          >
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 py-2 border-b border-white/5 mb-1">
              Strategic Operating Model
            </div>
            <DropdownItem
              label="Partnership Models"
              target="strategic-partnering"
              icon={Handshake}
              iconColor="text-amber-400"
            />
            <DropdownItem
              label="Orchestration Hub"
              target="orchestration-hub"
              icon={Component}
              iconColor="text-amber-400"
            />
            <DropdownItem
              label="Agentic CoE"
              target="agentic-coe"
              icon={Hexagon}
              iconColor="text-amber-400"
            />
          </div>
        </div>
      </nav>

      {/* Right Action - Initialize */}
      <div className="flex items-center gap-6 pointer-events-auto">
        {/* Location Status Bar */}
        <div className="hidden xl:flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
          Abu Dhabi •{" "}
          {time.toLocaleTimeString("en-US", {
            timeZone: "Asia/Dubai",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </div>

        {/* The Firm - Aligned Right */}
        <div
          className="relative hidden lg:block"
          onMouseEnter={() => handleMouseEnter("firm")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`text-xs font-bold transition-all flex items-center gap-2 group ${
              activeDropdown === "firm"
                ? "text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            The Firm
            <ChevronDown
              size={12}
              className={`transition-transform duration-300 ${
                activeDropdown === "firm" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`absolute top-full right-0 mt-4 w-64 p-2 rounded-2xl bg-black/90 backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-300 origin-top-right ${
              activeDropdown === "firm"
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
          >
            <DropdownItem
              label="Why Us"
              target="why-us"
              icon={Sparkles}
              iconColor="text-emerald-400"
            />
            <DropdownItem
              label="Leadership"
              target="principals"
              icon={Users2}
              iconColor="text-emerald-400"
            />
            <DropdownItem
              label="Ecosystem"
              target="ecosystem"
              icon={Network}
              iconColor="text-emerald-400"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

// --- CONDUCTOR VISUALIZATION COMPONENTS ---

const ConductorGraphic = () => (
  <svg
    viewBox="0 0 400 300"
    className="w-full h-full drop-shadow-2xl overflow-visible"
  >
    <defs>
      <linearGradient id="conductorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.8" />
      </linearGradient>
      <filter id="glow-con">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Conductor Silhouette - Back to Camera, Arms Raised like an Orchestra Conductor */}
    <g transform="translate(100, 80)">
      {/* Body */}
      <path
        d="M100,220 C60,220 40,180 60,120 C70,90 90,100 100,100 C110,100 130,90 140,120 C160,180 140,220 100,220 Z"
        fill="url(#conductorGrad)"
      />
      {/* Head */}
      <circle cx="100" cy="80" r="22" fill="#4338ca" />

      {/* Left Arm - Conducting */}
      <path
        d="M65,110 Q30,120 20,90"
        stroke="url(#conductorGrad)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right Arm - Conducting with Baton */}
      <path
        d="M135,110 Q170,120 180,80"
        stroke="url(#conductorGrad)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* The Baton */}
      <line
        x1="180"
        y1="85"
        x2="200"
        y2="40"
        stroke="#fff"
        strokeWidth="2"
        className="animate-pulse"
      />
      <circle cx="200" cy="40" r="3" fill="#fff" filter="url(#glow-con)" />
    </g>
  </svg>
);

const ConductorCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    // --- ORCHESTRA CONFIGURATION ---
    const agents = [];
    const agentCount = 7;
    const streams = []; // The "Music" (Data Streams)
    let activeAgentIndex = 0; // Which agent is currently being "conducted"
    let switchTimer = 0;

    // Initialize Agents in a Semi-Circle Arc
    const initAgents = () => {
      agents.length = 0;
      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.85; // Near bottom where conductor stands
      const radius = Math.min(canvas.width, canvas.height) * 0.5;

      for (let i = 0; i < agentCount; i++) {
        const angle = Math.PI + (i / (agentCount - 1)) * Math.PI; // Semicircle from PI to 2PI
        // Spread roughly -30deg to -150deg for top arc
        const spread = Math.PI * 0.8;
        const startAngle = Math.PI + (Math.PI - spread) / 2;
        const currentAngle = startAngle + (i / (agentCount - 1)) * spread;

        agents.push({
          x: centerX + radius * Math.cos(currentAngle),
          y: centerY + radius * Math.sin(currentAngle) * 0.6, // Flattened ellipse
          baseColor: i % 2 === 0 ? "#22d3ee" : "#a78bfa",
          isActive: false,
          pulse: 0,
        });
      }
    };
    initAgents();

    let animationId;

    const animate = () => {
      if (!canvas) return;
      const width = canvas.width;
      const height = canvas.height;

      // Clear
      ctx.fillStyle = "rgba(15, 23, 42, 0.2)"; // Heavy fade for trail
      ctx.fillRect(0, 0, width, height);

      // 1. CONDUCTOR LOGIC (Switching Focus)
      switchTimer++;
      if (switchTimer > 60) {
        // Change focus every 60 frames
        activeAgentIndex = (activeAgentIndex + 1) % agentCount;
        switchTimer = 0;

        // Trigger a stream from the newly active agent
        const agent = agents[activeAgentIndex];
        streams.push({
          x: agent.x,
          y: agent.y,
          width: Math.random() * 20 + 10,
          life: 1.0,
          color: agent.baseColor,
          speed: Math.random() * 3 + 2,
        });
      }

      // 2. DRAW AGENTS (The Orchestra)
      agents.forEach((agent, index) => {
        const isActive = index === activeAgentIndex;

        // Glow Pulse
        if (isActive) {
          agent.pulse = 1.0;
        } else {
          agent.pulse *= 0.9;
        }

        // Draw Connection Line to Conductor (Visualizing Control)
        if (agent.pulse > 0.1) {
          ctx.beginPath();
          ctx.moveTo(width / 2, height * 0.85); // Conductor pos
          ctx.lineTo(agent.x, agent.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${agent.pulse * 0.2})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Draw Agent Node
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, 6 + agent.pulse * 4, 0, Math.PI * 2);
        ctx.fillStyle = agent.baseColor;
        ctx.globalAlpha = 0.3 + agent.pulse * 0.7;
        ctx.fill();

        // Inner Core
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // 3. DRAW STREAMS (The Music/Output)
      // Agents produce ordered streams upwards when conducted
      for (let i = streams.length - 1; i >= 0; i--) {
        const s = streams[i];
        s.y -= s.speed; // Move up
        s.life -= 0.01;

        if (s.life <= 0) {
          streams.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.life;

        // Draw structured data beams (Music Staff visual metaphor)
        const barCount = 3;
        const barSpacing = 6;

        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;

        for (let b = 0; b < barCount; b++) {
          ctx.beginPath();
          const offsetX = (b - barCount / 2) * barSpacing;
          // Wavy line for "Harmonic" data
          ctx.moveTo(s.x + offsetX, s.y);
          ctx.lineTo(s.x + offsetX, s.y + 60);
          ctx.stroke();
        }

        // Header symbol
        ctx.fillStyle = "#fff";
        ctx.fillRect(s.x - 10, s.y, 20, 2);

        ctx.restore();
      }

      // 4. AMBIENT CHAOS (Background Noise)
      // Small particles floating aimlessly until processed
      for (let i = 0; i < 5; i++) {
        const px = Math.random() * width;
        const py = Math.random() * height;
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.fillRect(px, py, 1, 1);
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// --- AGENTIC PE SUBTAB COMPONENTS (NEW) ---

const FluidIntelligenceBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let width, height;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    setSize();
    window.addEventListener("resize", setSize);

    // Mouse tracking for interaction
    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Neural Constellation Nodes
    const nodes = [];
    const nodeCount = 75; // Balanced particle count (60-80)
    const connectionDistance = 180; // Distance for synapse connections
    const repulsionRadius = 250; // Radius for "Parting the Sea" effect

    // Initialize Nodes
    for (let i = 0; i < nodeCount; i++) {
      let x = Math.random() * width;
      let y = Math.random() * height;

      nodes.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5, // Gentle initial drift
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1, // Depth: 1px to 3px
        // Color mix: Indigo and Cyan as requested
        color:
          Math.random() > 0.6
            ? "rgba(99, 102, 241, 0.7)"
            : "rgba(34, 211, 238, 0.7)",
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      nodes.forEach((node) => {
        // 1. Update Position
        node.x += node.vx;
        node.y += node.vy;

        // Wall bounce to keep nodes in view
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // 2. Mouse Repulsion ("Parting the Sea")
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < repulsionRadius) {
          const force = (repulsionRadius - distance) / repulsionRadius;
          const angle = Math.atan2(dy, dx);

          // Push nodes away from cursor
          const pushStrength = 4;
          node.vx += Math.cos(angle) * force * pushStrength * 0.1;
          node.vy += Math.sin(angle) * force * pushStrength * 0.1;
        }

        // 3. Friction (Damping)
        node.vx *= 0.98;
        node.vy *= 0.98;

        // Keep a minimum movement so they don't stop completely (Ambient Drift)
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed < 0.2) {
          node.vx += (Math.random() - 0.5) * 0.02;
          node.vy += (Math.random() - 0.5) * 0.02;
        }

        // 4. Draw Node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
      });

      // 5. Draw Synapse Connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            // Opacity based on proximity
            const opacity = 1 - dist / connectionDistance;
            // Slate-400 (approx rgb(148, 163, 184)) with low opacity
            ctx.strokeStyle = `rgba(148, 163, 184, ${opacity * 0.15})`;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
    />
  );
};

const OrgChartVisual = ({ stage }) => {
  // Stage 0: Fragmented (The ChatGPT Trap - Trapped Genius)
  if (stage === 0)
    return (
      <div className="h-40 relative flex items-center justify-center">
        <div className="w-24 h-24 bg-slate-900 border border-slate-700 rounded-lg relative flex items-center justify-center shadow-inner">
          {/* The Box / Cell */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),transparent_70%)]"></div>
          {/* The Genius */}
          <Bot size={32} className="text-slate-500 relative z-10" />
          {/* The Constraints */}
          <div className="absolute top-2 right-2">
            <Lock size={12} className="text-slate-600" />
          </div>
          <div className="absolute bottom-2 text-[9px] font-mono text-slate-600">
            Isolated
          </div>
        </div>
      </div>
    );

  // Stage 1: Operational (Linear Assembly Line)
  if (stage === 1)
    return (
      <div className="h-40 relative flex items-center justify-center overflow-hidden">
        <div className="flex items-center gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-800 border border-slate-600 rounded-lg flex items-center justify-center shadow-lg relative group">
                <Bot size={16} className="text-rose-400" />
                <div
                  className="absolute -bottom-1 right-[-2px] w-2 h-2 bg-rose-500 rounded-full animate-ping"
                  style={{
                    animationDuration: "2s",
                    animationDelay: `${i * 0.5}s`,
                  }}
                ></div>
              </div>
              {i < 3 && <ArrowRight size={12} className="text-slate-600" />}
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 text-[9px] font-bold text-rose-500 uppercase tracking-widest flex items-center gap-1">
          <Zap size={10} /> Linear Process
        </div>
      </div>
    );

  // Stage 2: Strategic (Hive Mind - Swarm around Alpha)
  if (stage === 2)
    return (
      <div className="h-40 relative flex items-center justify-center">
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Alpha Node */}
          <div className="absolute z-20 bg-cyan-500 p-2 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.6)] animate-pulse">
            <Sparkles size={16} className="text-white" />
          </div>

          {/* Orbiting Drones */}
          {[0, 90, 180, 270].map((deg, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2"
              style={{ transform: `translate(-50%, -50%) rotate(${deg}deg)` }}
            >
              <div
                className="w-32 h-0.5 bg-transparent flex justify-between items-center animate-spin-slow"
                style={{ animationDuration: "8s", width: "80px" }}
              >
                <div className="w-6 h-6 bg-slate-900 border border-cyan-500/50 rounded-full flex items-center justify-center shadow-lg transform -rotate-90">
                  <Bot size={10} className="text-cyan-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-2 text-[9px] font-bold text-cyan-400 uppercase tracking-widest">
          Hive Mind
        </div>
      </div>
    );

  // Stage 3: Institutional (Institutional DNA - Graph)
  return (
    <div className="h-40 relative flex items-center justify-center">
      {/* Small Knowledge Graph */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-28 h-28">
          {/* Nodes */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)] z-10"></div>

          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = 40;
            const x = Math.cos((deg * Math.PI) / 180) * rad;
            const y = Math.sin((deg * Math.PI) / 180) * rad;
            return (
              <React.Fragment key={i}>
                <div
                  className="absolute top-1/2 left-1/2 w-2 h-2 bg-purple-400 rounded-full z-10"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                ></div>
                <div
                  className="absolute top-1/2 left-1/2 h-px bg-purple-500/30 origin-left z-0"
                  style={{
                    width: `${rad}px`,
                    transform: `translateY(-0.5px) rotate(${deg}deg)`,
                  }}
                ></div>
              </React.Fragment>
            );
          })}

          {/* Outer Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none rotate-12">
            <polygon
              points="56,16 90,36 90,76 56,96 22,76 22,36"
              fill="none"
              stroke="#a855f7"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-4 text-[9px] font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1">
        <Database size={10} /> Institutional DNA
      </div>
    </div>
  );
};

const DisruptionSection = () => (
  <section className="relative z-10 py-32 px-6 bg-slate-950/80 border-y border-slate-800">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-8">
        <div className="text-xs font-bold text-cyan-500 uppercase tracking-[0.2em] mb-6">
          Agentic Disruption
        </div>
        <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
          Unlimited <br />
          Intelligence.
        </h2>
        <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-4xl">
          In the Agentic Era, the bottleneck is no longer human execution.
          Imagine hiring <strong className="text-white">Senior Partners</strong>{" "}
          who sit inside datacenters—executing 24/7 with perfect memory and
          domain-native reasoning.
        </p>
        <div className="border-t border-slate-800 pt-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-cyan-500"></div>
            <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-widest">
              The Frontier Speciality: A Winning Combination
            </h4>
          </div>
          <div className="flex flex-col md:flex-row items-stretch gap-4">
            <div className="flex-1 p-6 bg-cyan-950/20 border border-cyan-500/30 rounded-xl overflow-hidden group flex flex-col hover:bg-cyan-950/30 transition-colors relative">
              <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors"></div>
              <div className="relative z-10 flex-1">
                <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg w-min mb-4">
                  <Cpu size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-4">
                  Frontier AI
                </h5>
                <div className="space-y-4 pl-4 border-l border-cyan-500/30">
                  <div className="flex items-start gap-3">
                    <Network size={16} className="text-cyan-400 mt-0.5" />
                    <div>
                      <h6 className="font-bold text-white text-sm">
                        System of Agents
                      </h6>
                      <p className="text-xs text-cyan-100/70 mt-1">
                        Specialized agents capable of deep research and
                        synthesis.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BrainCircuit size={16} className="text-cyan-400 mt-0.5" />
                    <div>
                      <h6 className="font-bold text-white text-sm">
                        Strategy Persona
                      </h6>
                      <p className="text-xs text-cyan-100/70 mt-1">
                        Engineered for high-stakes investment decision-making.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center text-slate-600 rotate-90 md:rotate-0">
              <Plus size={24} />
            </div>
            <div className="flex-1 p-6 bg-purple-950/20 border border-purple-500/30 rounded-xl overflow-hidden group flex flex-col hover:bg-purple-950/30 transition-colors relative">
              <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition-colors"></div>
              <div className="relative z-10 flex-1">
                <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg w-min mb-4">
                  <Briefcase size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-4">
                  PE Domain Mastery
                </h5>
                <div className="space-y-4 pl-4 border-l border-purple-500/30">
                  <div className="flex items-start gap-3">
                    <Layers size={16} className="text-purple-400 mt-0.5" />
                    <div>
                      <h6 className="font-bold text-white text-sm">
                        Investment Lifecycle
                      </h6>
                      <p className="text-xs text-purple-100/70 mt-1">
                        Mechanics architected for multiple expansion.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Target size={16} className="text-blue-400 mt-0.5" />
                    <div>
                      <h6 className="font-bold text-white text-sm">
                        AI Thesis
                      </h6>
                      <p className="text-xs text-purple-100/70 mt-1">
                        AI Moat Vetting and Commercial Underwriting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="text-xs font-bold text-cyan-500 uppercase tracking-[0.2em] mb-2">
          Impact
        </div>
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500 transition-all shadow-xl">
          <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">
            Market Coverage
          </div>
          <div className="text-5xl font-black text-white mb-2 tracking-tighter">
            99%<span className="text-cyan-500">.</span>
          </div>
          <div className="text-slate-400 text-xs">vs ~15% Legacy</div>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500 transition-all shadow-xl">
          <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">
            Diligence Velocity
          </div>
          <div className="text-5xl font-black text-white mb-2 tracking-tighter">
            1 Hr<span className="text-cyan-500">.</span>
          </div>
          <div className="text-slate-400 text-xs">vs 3 Weeks Manual</div>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500 transition-all shadow-xl">
          <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">
            Exit Multiple Alpha
          </div>
          <div className="text-5xl font-black text-white mb-2 tracking-tighter">
            16x<span className="text-cyan-500">.</span>
          </div>
          <div className="text-slate-400 text-xs">From 8x Legacy</div>
        </div>
        <div className="text-right text-[10px] text-slate-500 font-medium italic mt-2">
          * Frontier case studies
        </div>
      </div>
    </div>
  </section>
);

const MaturityCurve = () => {
  const stages = [
    {
      label: "Fragmented",
      sub: "The ChatGPT Trap",
      desc: "Isolated usage of off-the-shelf tools. No context. No integration. Manual workflows remain the bottleneck.",
      color: "text-slate-500",
      borderColor: "border-slate-800",
      footerBg: "bg-slate-900/50",
      profile: "LEGACY PROFILE",
      profileColor: "text-slate-500",
      catalyst: "Commoditized Utility",
      zone: "BETA: COMMODITY",
      zoneColor: "text-slate-600",
      opacity: "opacity-60 grayscale-[0.5]",
      marketShare: "80% (Red Ocean)",
      metrics: [
        { label: "Impact", val: "None", trend: "flat" },
        { label: "ROI", val: "Negative", trend: "down" },
      ],
    },
    {
      label: "Operational",
      sub: "Faster Processing",
      desc: "Frontier AI used for speed & cost reduction. Diligence in days, not weeks. Efficiency, not Alpha.",
      color: "text-rose-400",
      borderColor: "border-rose-900/30",
      footerBg: "bg-rose-950/10",
      profile: "OPERATIONAL PARITY",
      profileColor: "text-rose-500",
      catalyst: "Cost Reduction",
      zone: "BETA: MARGIN DEFENSE",
      zoneColor: "text-rose-700",
      opacity: "opacity-80",
      marketShare: "15% (Efficiency)",
      metrics: [
        { label: "Impact", val: "OpEx Savings", trend: "up" },
        { label: "Valuation", val: "Linear", trend: "flat" },
      ],
    },
    {
      label: "Strategic",
      sub: "Thesis Invention",
      desc: "AI applied to uncover non-obvious Alpha. Pattern recognition across markets that humans miss.",
      color: "text-cyan-400",
      borderColor: "border-cyan-500/30",
      footerBg: "bg-cyan-950/20",
      profile: "STRATEGIC ALPHA",
      profileColor: "text-cyan-400",
      catalyst: "Revenue Multiples",
      zone: "ALPHA: SUPREMACY",
      zoneColor: "text-cyan-500",
      opacity: "opacity-100",
      marketShare: "4% (The Winners)",
      metrics: [
        { label: "Impact", val: "Rev Growth", trend: "up" },
        { label: "Valuation", val: "Accretive", trend: "up" },
      ],
    },
    {
      label: "Institutional",
      sub: "The Flywheel",
      desc: (
        <span>
          The Firm <em className="text-purple-300 font-bold not-italic">is</em>{" "}
          the Agent. Knowledge is captured, sovereign, and permanently accretive
          to AUM.
        </span>
      ),
      color: "text-purple-400",
      borderColor: "border-purple-500/50",
      footerBg: "bg-purple-950/30",
      profile: "SOVEREIGN ASSET",
      profileColor: "text-purple-400",
      catalyst: "Unfair Advantage",
      zone: "ALPHA: SUPREMACY",
      zoneColor: "text-purple-500",
      opacity: "opacity-100",
      marketShare: "< 1% (Frontier)",
      metrics: [
        { label: "Impact", val: "Moat Width", trend: "up" },
        { label: "Valuation", val: "Tech Multiple", trend: "up" },
      ],
    },
  ];
  return (
    <section
      id="bifurcation"
      className="relative z-10 py-32 px-6 overflow-hidden bg-slate-950/80 border-y border-slate-900"
    >
      {/* Background Valuation Curve - Increased Opacity & Height for visibility */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute bottom-0 left-0 w-full h-[80%] opacity-40"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 C 400,100 600,95 800,85 C 1000,75 1100,20 1400,0 L 1400,100 Z"
            fill="url(#valuationGrad)"
          />
          <defs>
            <linearGradient id="valuationGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0" />
              <stop offset="40%" stopColor="#1e293b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#581c87" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
        {/* Curve Line Overlay for sharpness - Increased Opacity to 80% */}
        <svg
          className="absolute bottom-0 left-0 w-full h-[80%] opacity-80"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 C 400,100 600,95 800,85 C 1000,75 1100,20 1400,0"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="4"
          />
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334155" stopOpacity="0" />
              <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#d8b4fe" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>

        {/* The Great Divide Line - Shifted Down to 30% to avoid header overlap */}
        <div className="absolute left-1/2 top-[30%] bottom-0 w-px border-l border-dashed border-white/20 hidden md:block"></div>
        <div className="absolute left-1/2 top-[30%] -translate-x-1/2 bg-slate-900 border border-white/20 text-white text-[9px] font-bold uppercase px-2 py-1 rounded hidden md:block transform -translate-y-1/2">
          The Alpha Threshold
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Layout Refactored: Legend moved to left column to clear the Curve Uptake on the right */}
        <div className="mb-16 relative z-10">
          <div className="max-w-xl">
            <div className="text-xs font-bold text-cyan-500 uppercase tracking-[0.2em] mb-4">
              Economic Reality
            </div>
            <h2 className="text-4xl font-black text-white mb-2 leading-tight">
              The Great Bifurcation
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              From{" "}
              <span className="text-rose-400 font-bold">
                Operational Utility
              </span>{" "}
              to{" "}
              <span className="text-cyan-400 font-bold">Strategic Alpha</span>.
              <br />
              The left side cuts costs. The right side expands{" "}
              <strong className="text-white">Exit Multiples</strong>.
            </p>

            {/* Alpha/Beta Legend - Now positioned here to avoid curve overlap */}
            <div className="flex gap-8 bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-xl w-fit">
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Beta Zone
                </div>
                <div className="text-xs font-bold text-rose-400">
                  P&L Optimization
                </div>
              </div>
              <div className="h-auto w-px bg-slate-700"></div>
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Alpha Zone
                </div>
                <div className="text-xs font-bold text-cyan-400">
                  Valuation Expansion
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 pt-6">
          {stages.map((stage, i) => (
            <div key={i} className="relative group flex flex-col">
              {/* Leapfrog Badge - Stage 3 (Index 2) */}
              {i === 2 && (
                <button
                  onClick={() =>
                    document
                      .getElementById("roadmap")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="absolute -top-4 right-0 bg-cyan-600 text-white text-[9px] font-black uppercase px-4 py-1.5 rounded-full whitespace-nowrap z-30 shadow-[0_0_15px_rgba(8,145,178,0.5)] border border-cyan-400 hover:scale-105 transition-transform flex items-center gap-1 cursor-pointer group/leap"
                >
                  <Rocket
                    size={10}
                    className="group-hover/leap:-translate-y-0.5 transition-transform"
                  />{" "}
                  Leapfrog Opportunity
                </button>
              )}

              {/* Frontier Goal Badge - Stage 4 (Index 3) - Right Aligned */}
              {i === 3 && (
                <div className="absolute -top-4 right-0 bg-purple-600 text-white text-[9px] font-black uppercase px-4 py-1.5 rounded-full whitespace-nowrap z-30 shadow-[0_0_15px_rgba(147,51,234,0.5)] border border-purple-400">
                  Frontier Goal
                </div>
              )}

              {/* CARD VISUAL UPGRADE: Flat background for readability, no internal clutter */}
              <div
                className={`relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden h-full ${
                  stage.borderColor
                } ${
                  i > 1
                    ? "bg-slate-900/90 shadow-2xl backdrop-blur-md"
                    : "bg-slate-950/60"
                } ${
                  stage.opacity
                } hover:opacity-100 hover:scale-[1.02] hover:z-10`}
              >
                {/* Removed Internal Zone Label for decluttering */}

                <div className="p-1 mt-4">
                  <div className="p-4">
                    <OrgChartVisual stage={i} />
                  </div>
                </div>

                <div className="px-6 pb-6 flex-1">
                  <div className="text-[10px] font-bold text-slate-600 uppercase mb-1">
                    Stage 0{i + 1}
                  </div>
                  <h4 className={`text-lg font-bold mb-1 ${stage.color}`}>
                    {stage.label}
                  </h4>

                  {/* Catalyst Tag */}
                  <div
                    className={`text-[10px] font-bold uppercase tracking-wide mb-3 px-2 py-1 rounded w-fit ${
                      i < 2
                        ? "bg-rose-950/30 text-rose-400 border border-rose-900/30"
                        : "bg-cyan-950/30 text-cyan-400 border border-cyan-900/30"
                    }`}
                  >
                    {stage.catalyst}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4 min-h-[40px]">
                    {stage.desc}
                  </p>
                </div>

                {/* Integrated Performance Floor */}
                <div
                  className={`px-6 py-4 border-t ${stage.borderColor} ${stage.footerBg} mt-auto`}
                >
                  <div
                    className={`text-[9px] font-black uppercase tracking-widest mb-3 ${stage.profileColor}`}
                  >
                    {stage.profile}
                  </div>
                  <div className="space-y-2">
                    {stage.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center text-[10px]"
                      >
                        <span className="text-slate-500 font-medium">
                          {m.label}
                        </span>
                        <span
                          className={`font-bold ${
                            i < 2 ? "text-slate-400" : "text-white"
                          }`}
                        >
                          {m.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Market Adoption - Shifted Outside Bottom */}
              <div className="mt-4 text-center">
                <div
                  className={`text-[10px] font-bold uppercase tracking-widest ${
                    i < 2 ? "text-slate-500" : "text-slate-300"
                  }`}
                >
                  Adoption: {stage.marketShare}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- NEW COMPONENT: STRATEGIC ARTIFACT HUD (IC-READY REPORTS) ---
const StrategicArtifactHUD = ({ activeStep }) => {
  const artifacts = [
    {
      type: "Sector Strategy Blueprint",
      title: "The Agentic Commerce Pivot",
      firm: "Strategy Practice",
      status: "Confidential / Thesis Phase",
      content: [
        {
          label: "Market Opportunity",
          value:
            "Disruption of legacy Retail-SaaS. Shift from 'Search' to 'Agentic Procurement'.",
        },
        {
          label: "Alpha Signal",
          value:
            "Detected 30% surge in 'Logic-Agent' API calls in stealth logistics startups.",
        },
        {
          label: "Entry Thesis",
          value:
            "Acquire legacy vertical leaders with high 'Pivot Capacity' to Agentic workflows.",
        },
      ],
      contextStack: ["Thesis Vectors"],
      color: "border-indigo-500",
      accent: "bg-indigo-500",
      text: "text-indigo-500",
    },
    {
      type: "Qualified Pipeline Dossier",
      title: "Proprietary Target Selection",
      firm: "Sourcing Desk",
      status: "Confidential / Sourcing Phase",
      content: [
        {
          label: "Target Profile",
          value:
            "Project Velocity. $40M EBITDA. High technical debt but proprietary data moat.",
        },
        {
          label: "Shadow Signals",
          value:
            "Hiring patterns show 12 senior AI researchers joined from Google/OpenAI.",
        },
        {
          label: "Sourcing Edge",
          value: "Pre-auction approach. Thesis alignment score: 98/100.",
        },
      ],
      contextStack: ["Thesis Vectors", "Target List"],
      color: "border-cyan-500",
      accent: "bg-cyan-500",
      text: "text-cyan-500",
    },
    {
      type: "IC Recommendation Memo",
      title: "Project Velocity Acquisition",
      firm: "Deal Team",
      status: "Final CDD / IC Ready",
      content: [
        {
          label: "Business Forensic",
          value:
            "Verified data logs cannot be hallucinated by open-source LLMs. Moat is structural.",
        },
        {
          label: "Underwriting Risk",
          value:
            "400bps margin expansion identified through automated back-office migration.",
        },
        {
          label: "Recommendation",
          value:
            "APPROVE. Entry at 12x EBITDA on current / 8x post-transformation.",
        },
      ],
      contextStack: ["Thesis Vectors", "Target List", "Value Creation Plan"],
      color: "border-rose-500",
      accent: "bg-rose-500",
      text: "text-rose-500",
    },
    {
      type: "Exit Equity Story",
      title: "The Sovereign Intelligence Asset",
      firm: "Portfolio Value Team",
      status: "Exit Readiness / Strategic Alpha",
      content: [
        {
          label: "Value Realized",
          value:
            "Successfully implemented Agentic Workflow. EBITDA increased 2.4x in 18 months.",
        },
        {
          label: "Exit Narrative",
          value:
            "Exiting as a 'Sovereign AI Platform' rather than a legacy 'Logistics Provider'.",
        },
        {
          label: "Target Multiple",
          value:
            "Exit target 18.0x (SaaS Benchmark) vs Entry 12.0x (Legacy Benchmark).",
        },
      ],
      contextStack: [
        "Thesis Vectors",
        "Target List",
        "Value Creation Plan",
        "Exit Alpha",
      ],
      color: "border-emerald-500",
      accent: "bg-emerald-500",
      text: "text-emerald-500",
    },
  ];

  const current = artifacts[activeStep];

  return (
    <div
      className={`w-full bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-t-[6px] ${current.color} overflow-hidden flex flex-col transition-all duration-700 h-full animate-in fade-in zoom-in-95`}
    >
      <div className="p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
              {current.type}
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 leading-tight">
              {current.title}
            </h3>
          </div>
          <div
            className={`px-2 py-1 rounded border text-[8px] font-black uppercase ${current.text} border-current bg-white shadow-sm`}
          >
            {current.status}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 bg-slate-900 rounded-sm flex items-center justify-center text-[8px] font-bold text-white">
              F
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              {current.firm}
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-300"></div>
          <div className="text-[10px] text-slate-400 font-mono">
            ID: FR-0{activeStep}-9920
          </div>
        </div>
      </div>

      <div className="flex-1 p-8 space-y-6 overflow-y-auto no-scrollbar">
        {current.content.map((item, i) => (
          <div
            key={i}
            className="animate-in fade-in slide-in-from-left-4"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <span className={`w-1 h-3 rounded-full ${current.accent}`}></span>{" "}
              {item.label}
            </h4>
            <p className="text-[13px] text-slate-700 leading-relaxed font-medium">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Context Stack Indicator */}
      <div className="p-4 bg-slate-900 text-white px-8 border-t border-white/5">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers size={10} /> Context Stack
            </span>
            <span className="text-[9px] font-bold text-emerald-400">
              100% Retained
            </span>
          </div>
          {/* Visual Stack - Compounding Blocks */}
          <div className="flex gap-1 h-2">
            {current.contextStack.map((ctx, i) => (
              <div
                key={i}
                className={`flex-1 rounded-sm ${current.accent} opacity-90 relative group cursor-help transition-all duration-500`}
                title={ctx}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black border border-white/20 text-white text-[8px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity z-50">
                  {ctx}
                </div>
              </div>
            ))}
            {[...Array(4 - current.contextStack.length)].map((_, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-slate-800 border border-white/5"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const LeapfrogRoadmap = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      phase: "Thesis Invention",
      title: "Anticipatory Intelligence",
      desc: "Inventing the counter-thesis. Identifying Agentic Commerce shifts before the consensus.",
      category: "Strategy Agents",
      passing: "Thesis Vectors",
      icon: Radar,
      color: "text-indigo-400",
      impact: "Potential Alpha",
    },
    {
      id: 1,
      phase: "Agentic Sourcing",
      title: "Proprietary Deal Flow",
      desc: "Scanning 'Shadow Signals'—talent migration & API velocity—to find non-obvious targets.",
      category: "Sourcing Agents",
      passing: "Target List",
      icon: ScanSearch,
      color: "text-cyan-400",
      impact: "Proprietary Pipeline",
    },
    {
      id: 2,
      phase: "Strategic Due Diligence",
      title: "Business Model Forensics",
      desc: "Underwriting disruption risk. Forensic stress-testing of pricing moats in the AI era.",
      category: "Diligence Agents",
      passing: "Value Creation Plan",
      icon: Activity,
      color: "text-rose-400",
      impact: "Risk Underwriting",
    },
    {
      id: 3,
      phase: "Value Creation",
      title: "Multiple Expansion",
      desc: "The Narrative Premium. Transforming the asset into a Sovereign Intelligence Factory.",
      category: "Value Creation Agents",
      passing: "Exit Narrative",
      icon: Sparkles,
      color: "text-emerald-400",
      impact: "18.0x Exit Target",
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative z-10 py-32 bg-slate-950/30 border-y border-slate-900 overflow-hidden backdrop-blur-sm"
    >
      {/* Background Flywheel Graphic */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] pointer-events-none opacity-20">
        <div className="absolute inset-0 rounded-full border border-white/5 animate-spin-slow"></div>
        <div className="absolute inset-12 rounded-full border border-white/5 animate-spin-reverse-slow"></div>
        <div
          className="absolute inset-32 rounded-full border border-dashed border-white/10 animate-spin-slow"
          style={{ animationDuration: "30s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <div className="text-xs font-bold text-cyan-500 uppercase tracking-[0.2em] mb-6">
            The Valuation Flywheel
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Leapfrog to <br />
            Agentic Parity.
          </h2>

          <p className="text-sm text-slate-400 mb-8 leading-relaxed font-medium max-w-md">
            Frontier enables you to skip years of internal R&D. We deploy our
            pre-trained{" "}
            <strong className="text-white">Agentic Workforce</strong> to execute
            the full investment lifecycle instantly.
          </p>

          <div className="space-y-4 relative mt-12 pl-4">
            {/* Vertical Context Spine (The Thread) */}
            <div className="absolute left-[27px] top-0 bottom-10 w-0.5 bg-slate-800"></div>
            <div className="absolute left-[27px] top-0 bottom-10 w-0.5 bg-cyan-900/30 shadow-[0_0_15px_rgba(6,182,212,0.4)]"></div>

            {/* Spine Label - Context Persistence - UPDATED POSITIONING */}
            <div className="absolute left-[-12px] top-4 bottom-4 w-8 flex flex-col justify-center items-center pointer-events-none">
              <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest -rotate-90 whitespace-nowrap text-center">
                Zero Context Loss
              </span>
            </div>

            {/* Glowing Pulse that travels */}
            <div
              className="absolute left-[27px] w-0.5 bg-gradient-to-b from-transparent via-cyan-400 to-transparent h-32 transition-all duration-700 ease-in-out z-20 blur-[1px]"
              style={{
                top: `${activeStep * 25}%`,
                transform: "translateY(-25%)",
                boxShadow: "0 0 15px 2px rgba(6,182,212,0.5)",
              }}
            ></div>

            {steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <div
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`relative pl-10 cursor-pointer group transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                  }`}
                >
                  {/* Orbital Icon Node */}
                  <div
                    className={`absolute left-0 top-6 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 z-10 bg-slate-950 border-2 ${
                      isActive
                        ? "border-cyan-500 scale-110 shadow-[0_0_25px_rgba(6,182,212,0.4)]"
                        : "border-slate-800 group-hover:border-slate-600"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 animate-spin-slow">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,1)]"></div>
                      </div>
                    )}
                    <step.icon
                      size={20}
                      className={`transition-colors ${
                        isActive ? "text-cyan-400" : "text-slate-500"
                      }`}
                    />
                  </div>

                  <div
                    className={`ml-6 p-5 rounded-2xl border transition-all duration-500 ${
                      isActive
                        ? "bg-slate-900 border-cyan-500/20 translate-x-2 shadow-xl"
                        : "border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div
                        className={`text-[9px] font-black uppercase tracking-widest ${
                          isActive ? "text-cyan-400" : "text-slate-500"
                        }`}
                      >
                        {step.phase}
                      </div>

                      {/* Executing Agent Category Badge */}
                      {isActive && (
                        <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded border border-white/5 shadow-sm">
                          <Bot size={12} className={`${step.color}`} />
                          <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wide">
                            {step.category}
                          </span>
                        </div>
                      )}
                    </div>
                    <h4
                      className={`text-lg font-bold mb-2 ${
                        isActive ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {step.title}
                    </h4>

                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs leading-relaxed text-slate-400 mb-2">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Explicit Handoff Labels */}
                  {i < steps.length - 1 && (
                    <div
                      className={`absolute left-[54px] -bottom-5 flex items-center gap-2 z-0 transition-all duration-500 ${
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-40 -translate-x-1"
                      }`}
                    >
                      <div
                        className={`h-px w-3 ${
                          isActive ? "bg-cyan-500" : "bg-slate-700"
                        }`}
                      ></div>
                      <div
                        className={`text-[9px] font-mono uppercase tracking-wider flex items-center gap-1 ${
                          isActive
                            ? "text-cyan-400 font-bold"
                            : "text-slate-600"
                        }`}
                      >
                        {isActive && (
                          <ArrowDown size={8} className="animate-bounce" />
                        )}{" "}
                        Passing: {step.passing}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Strategic Artifact HUD */}
        <div className="relative h-[550px] flex items-center justify-center">
          {/* Persistence Indicator */}
          <div className="absolute -top-8 left-0 right-0 flex justify-center animate-in fade-in duration-1000">
            <div className="bg-slate-900 border border-white/10 px-4 py-1.5 rounded-full text-[9px] font-black text-white uppercase tracking-[0.2em] shadow-xl flex items-center gap-2">
              <Database size={10} className="text-indigo-400" /> Strategic
              Context Live
            </div>
          </div>

          <div className="w-full max-w-[500px] h-full relative z-20">
            <StrategicArtifactHUD activeStep={activeStep} />
          </div>

          {/* Impact Metric Floating */}
          <div className="absolute -right-6 bottom-12 transform translate-x-1/2 z-30 hidden xl:block">
            <div className="bg-slate-900 border border-white/10 p-5 rounded-2xl shadow-2xl animate-float">
              <div className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-1">
                Impact Mode
              </div>
              <div className="text-2xl font-black text-white">
                {steps[activeStep].impact}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <TrendingUp size={14} className="text-emerald-500" />
                <span className="text-[9px] text-slate-400 uppercase font-bold">
                  Multiple expansion
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AgenticPE_NarrativeView = ({
  onChangePillar = (id) => console.log("Navigating to:", id),
  onNavigate,
}) => {
  return (
    <div className="min-h-full bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-white overflow-hidden relative">
      <FluidIntelligenceBackground />

      {/* Hero Section - Increased padding top to clear floating header */}
      <section className="relative z-10 min-h-[calc(100vh-120px)] flex flex-col items-center justify-center px-6 pt-40 pb-20">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge Removed Here */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-10 tracking-tighter">
            PRIVATE EQUITY <br />
            FOR THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-[length:200%_auto] animate-shimmer">
              AGENTIC ERA
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
            Artisanal deal-making has reached its structural limit. Frontier
            combines{" "}
            <strong className="text-white">Sovereign Agentic Capability</strong>{" "}
            with <strong className="text-white">PE Domain Mastery</strong> to
            architect the Exit Narratives of the future.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button
              onClick={() => onChangePillar("workforce")}
              className="bg-white text-slate-950 px-12 py-5 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-cyan-500 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              Initialize Alpha
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("bifurcation")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-transparent border border-slate-700 text-slate-400 px-12 py-5 rounded-xl font-bold text-sm uppercase tracking-widest hover:border-white hover:text-white hover:bg-white/5 transition-all active:scale-95"
            >
              Read Thesis
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <DisruptionSection />
      <MaturityCurve />
      {/* LegacyTaxSection Removed */}
      <LeapfrogRoadmap />
      <InstitutionalDNASection onNavigate={onNavigate} />

      {/* Footer Call to Action - Styled consistently with Home Page Manifesto */}
      <section className="relative z-10 py-40 px-6 min-h-[80vh] flex flex-col items-center justify-center border-t border-slate-900 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-20">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            OWN THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 animate-gradient-text">
              ERA.
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            Will you remain a laggard of manual legacy, or become the early
            adopter of unlimited intelligence? The gap is widening.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
            <button
              onClick={() => onChangePillar("workforce")}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-slate-950 text-sm font-black uppercase tracking-widest rounded-full hover:bg-cyan-50 transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <Bot
                className="group-hover:rotate-12 transition-transform"
                size={18}
              />
              Witness Workforce
            </button>
            <button
              onClick={() => onNavigate && onNavigate("principals")}
              className="pl-8 pr-10 py-5 rounded-full border border-slate-700 text-slate-300 font-bold text-sm uppercase tracking-widest hover:border-white hover:text-white transition-all flex items-center justify-center gap-4 group"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-500 group-hover:border-white transition-colors relative">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4D03AQH9AJJ2wiz6WA/profile-displayphoto-scale_400_400/B4DZruW6OgHwAg-/0/1764935577348?e=1768435200&v=beta&t=DpC9pWXfqkoGsGIIpjVZBUF-oSFeqEneD1YuLFsSCy0"
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all"
                  alt="Balbinder"
                />
              </div>
              <span>Partner: Balbinder</span>
            </button>
          </div>

          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-slate-500 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
            Institutional Grade Advisory // AUM {">"} $500M
          </div>
        </div>
      </section>

      {/* Inline Styles for specific text effects */}
      <style>{`
        @keyframes shimmer { 
            0% { background-position: 0% 50%; } 
            50% { background-position: 100% 50%; } 
            100% { background-position: 0% 50%; } 
        } 
        .animate-shimmer { 
            animation: shimmer 3s ease infinite; 
        } 
      `}</style>
    </div>
  );
};

// --- ABSTRACT AVATAR COMPONENT ---
const AbstractAvatar = ({ type = "investor", baseColor, className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;

    // Configuration
    // Use baseColor if provided, otherwise fallback to type-based defaults
    // Investor (Indigo), Operator (Emerald)
    const color = baseColor
      ? baseColor
      : type === "investor"
      ? "#818cf8"
      : "#34d399";

    const particleCount = 45;
    const rotationSpeed = 0.008;

    // 3D Points on a sphere (Fibonacci Sphere algorithm for even distribution)
    const points = [];
    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = 2.39996323 * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      // Store as UNIT sphere coordinates (Radius = 1)
      points.push({ x, y, z });
    }

    let angleX = 0;
    let angleY = 0;

    const animate = () => {
      // Resize handling
      if (!canvas.parentElement) return;
      if (
        canvas.width !== canvas.parentElement.offsetWidth ||
        canvas.height !== canvas.parentElement.offsetHeight
      ) {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      }
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // Dynamic Radius: 40% of the smallest dimension
      const sphereRadius = Math.min(width, height) * 0.4;

      ctx.clearRect(0, 0, width, height);

      // Rotate
      angleY += rotationSpeed;
      angleX += rotationSpeed * 0.3;

      // Project and Draw
      const projectedPoints = points.map((p) => {
        // Apply dynamic radius scaling here
        const px = p.x * sphereRadius;
        const py = p.y * sphereRadius;
        const pz = p.z * sphereRadius;

        // Rotation Y
        let x1 = px * Math.cos(angleY) - pz * Math.sin(angleY);
        let z1 = px * Math.sin(angleY) + pz * Math.cos(angleY);
        // Rotation X
        let y1 = py * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = py * Math.sin(angleX) + z1 * Math.cos(angleX);

        // Perspective (Adjusted for dynamic scale)
        const scale = 200 / (200 + z2);
        return {
          x: centerX + x1 * scale,
          y: centerY + y1 * scale,
          z: z2,
          scale: scale,
        };
      });

      // Draw Connections
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = color;

      // Draw Lines first (background)
      for (let i = 0; i < projectedPoints.length; i++) {
        const p1 = projectedPoints[i];
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Scale connection distance based on container size to maintain relative look
          const maxDist = sphereRadius * 1.2;

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Calculate opacity based on depth (z) and distance
            // Normalize Z depth relative to sphere radius for alpha calculation
            const depthAlpha = Math.max(
              0.1,
              (p1.z + sphereRadius) / (sphereRadius * 2)
            );
            ctx.globalAlpha = (1 - dist / maxDist) * 0.4 * depthAlpha;
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      for (let i = 0; i < projectedPoints.length; i++) {
        const p = projectedPoints[i];
        ctx.beginPath();
        const size = Math.max(0.8, 2 * p.scale);
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        const depthAlpha = Math.max(
          0.2,
          (p.z + sphereRadius) / (sphereRadius * 2)
        );
        ctx.globalAlpha = depthAlpha;
        ctx.fill();

        // Slight glow core
        if (depthAlpha > 0.6) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.globalAlpha = 0.8;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, [type, baseColor]);

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} />;
};

// --- KINETIC ICON COMPONENTS ---
const KineticIcon = ({ type }) => {
  switch (type) {
    case "Corporate Strategy":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* The Grandmaster (Chess King) */}
          <g transform="translate(0, 5)">
            {/* Cross - Bolder */}
            <path
              d="M50 15 L50 25 M45 20 L55 20"
              stroke="white"
              strokeWidth="4"
              className="animate-pulse"
            />
            {/* Crown - Bolder */}
            <path
              d="M50 25 L65 35 L60 65 L40 65 L35 35 Z"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            {/* Base - Bolder */}
            <rect
              x="35"
              y="65"
              width="30"
              height="8"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <line
              x1="30"
              y1="78"
              x2="70"
              y2="78"
              stroke="currentColor"
              strokeWidth="4"
            />
          </g>

          {/* Strategic Plots (Orbiting Logic) - More visible */}
          <path
            d="M20 50 A 30 30 0 0 1 80 50"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.6"
            className="animate-spin-slow origin-center"
            style={{ transformBox: "fill-box" }}
          />
          <path
            d="M85 50 A 35 35 0 0 1 15 50"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="2 4"
            fill="none"
            opacity="0.5"
            className="animate-spin-reverse-slow origin-center"
            style={{ transformBox: "fill-box" }}
          />

          {/* Active Move Marker */}
          <circle
            cx="20"
            cy="50"
            r="4"
            fill="white"
            className="animate-ping-slow"
          />
        </svg>
      );
    case "Venture Capital":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* Classic Rocket Shape */}
          <g transform="rotate(45 50 50)">
            {/* Body - Bolder */}
            <path
              d="M50 15 C 50 15 75 55 75 75 C 75 75 50 70 50 70 C 50 70 25 75 25 75 C 25 55 50 15 50 15 Z"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              className="animate-pulse-slow"
            />
            {/* Window - Bolder */}
            <circle
              cx="50"
              cy="45"
              r="7"
              fill="white"
              stroke="currentColor"
              strokeWidth="3"
            />
            {/* Fins - Bolder */}
            <path
              d="M25 75 L15 85 L25 80"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M75 75 L85 85 L75 80"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            {/* Thrust Flame */}
            <path
              d="M40 75 L50 95 L60 75"
              fill="currentColor"
              opacity="0.9"
              className="animate-pulse"
            >
              <animate
                attributeName="d"
                values="M40 75 L50 95 L60 75; M42 75 L50 85 L58 75; M40 75 L50 95 L60 75"
                dur="0.2s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          {/* Trajectory particles - Larger */}
          <circle
            cx="20"
            cy="80"
            r="3"
            fill="white"
            className="animate-ping-slow"
            style={{ animationDelay: "0.5s" }}
          />
          <circle
            cx="10"
            cy="90"
            r="2"
            fill="white"
            className="animate-ping-slow"
          />
        </svg>
      );
    case "M&A Strategy":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* Thicker strokes, brighter overlap */}
          <circle
            cx="35"
            cy="50"
            r="22"
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
            className="animate-merge-left"
          />
          <circle
            cx="65"
            cy="50"
            r="22"
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
            className="animate-merge-right"
          />
          <path
            d="M50,30 L50,70"
            stroke="white"
            strokeWidth="3"
            strokeDasharray="4 4"
            opacity="0.8"
          />
        </svg>
      );
    case "Private Equity":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* Higher base opacity and slightly wider */}
          <rect
            x="18"
            y="60"
            width="20"
            height="30"
            fill="currentColor"
            opacity="0.7"
            rx="2"
          />
          <rect
            x="40"
            y="40"
            width="20"
            height="50"
            fill="currentColor"
            opacity="0.9"
            rx="2"
            className="animate-grow-bar-1"
            style={{ transformBox: "fill-box" }}
          />
          <rect
            x="62"
            y="15"
            width="20"
            height="75"
            fill="white"
            opacity="1"
            rx="2"
            className="animate-grow-bar-2"
            style={{ transformBox: "fill-box" }}
          />
        </svg>
      );
    case "Innovation":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* Lightbulb Shape */}
          <g transform="translate(0, -5)">
            {/* Bulb - Bolder */}
            <path
              d="M30,40 A20,20 0 1,1 70,40 C70,55 60,65 60,75 L40,75 C40,65 30,55 30,40 Z"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            {/* Base - Solid */}
            <rect
              x="40"
              y="75"
              width="20"
              height="6"
              fill="currentColor"
              opacity="0.8"
            />
            <rect
              x="42"
              y="83"
              width="16"
              height="4"
              fill="currentColor"
              opacity="0.8"
            />
            {/* Filament - Bolder */}
            <path
              d="M42,60 L45,45 L50,55 L55,45 L58,60"
              stroke="white"
              strokeWidth="3"
              fill="none"
              className="animate-pulse"
            />
            {/* Rays - Bolder */}
            <g className="animate-pulse">
              <line
                x1="50"
                y1="10"
                x2="50"
                y2="-5"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="80"
                y1="40"
                x2="95"
                y2="40"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="20"
                y1="40"
                x2="5"
                y2="40"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="75"
                y1="15"
                x2="85"
                y2="5"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="25"
                y1="15"
                x2="15"
                y2="5"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      );
    case "Strategic Deals":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-cyan-400 overflow-visible"
        >
          {/* Left Block (Key) - Bolder */}
          <path
            d="M20,35 H45 V45 H55 V55 H45 V65 H20 Z"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            className="animate-merge-left"
          />

          {/* Right Block (Lock) - Bolder */}
          <path
            d="M80,35 H55 V45 H45 V55 H55 V65 H80 Z"
            stroke="white"
            strokeWidth="4"
            fill="none"
            className="animate-merge-right"
          />

          {/* Connection Spark */}
          <circle
            cx="50"
            cy="50"
            r="15"
            stroke="white"
            strokeWidth="2"
            className="animate-ping-slow"
            opacity="0.7"
          />
          <circle
            cx="50"
            cy="50"
            r="3"
            fill="white"
            className="animate-pulse"
          />
        </svg>
      );
    default:
      return null;
  }
};

// --- GENERATIVE TEXT COMPONENT ---
const GenerativeText = ({ text, className = "" }) => {
  const [displayedText, setDisplayedText] = useState(text);

  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let iterations = 0;

    const interval = setInterval(() => {
      setDisplayedText(
        text
          .split("")
          .map((letter, index) => {
            if (letter === " ") return " "; // Preserve spaces
            if (index < iterations) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= text.length) {
        clearInterval(interval);
      }

      iterations += 1 / 2;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{displayedText}</span>;
};

// --- THREE.JS HELPER ---
const loadThreeJS = (callback) => {
  if (window.THREE) {
    callback(window.THREE);
    return;
  }
  const existingScript = document.querySelector(
    'script[src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"]'
  );
  if (existingScript) {
    existingScript.addEventListener("load", () => callback(window.THREE));
    return;
  }
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  script.onload = () => callback(window.THREE);
  document.head.appendChild(script);
};

const CognitiveBackground = () => {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let cleanup;

    loadThreeJS((THREE) => {
      if (!containerRef.current) return;

      // 1. Setup Scene
      const scene = new THREE.Scene();
      // Add subtle fog for depth
      scene.fog = new THREE.FogExp2(0x0f172a, 0.002);

      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 30;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      containerRef.current.appendChild(renderer.domElement);

      // 2. Create Neural Particles
      // REDUCED: Lowered particle count from 700 to 350 for less visual noise
      const particleCount = 350;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];
      const originalPositions = [];

      for (let i = 0; i < particleCount; i++) {
        // Create a cloud distribution
        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 60;
        const z = (Math.random() - 0.5) * 80;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        originalPositions.push({ x, y, z });
        velocities.push({
          // REDUCED: Slowed down inherent velocity
          x: (Math.random() - 0.5) * 0.005,
          y: (Math.random() - 0.5) * 0.005,
          z: (Math.random() - 0.5) * 0.005,
        });
      }

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      // Create a soft glow texture programmatically
      const getTexture = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 32;
        canvas.height = 32;
        const context = canvas.getContext("2d");
        const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.2, "rgba(99, 102, 241, 1)"); // Indigo
        gradient.addColorStop(0.5, "rgba(6, 182, 212, 0.4)"); // Cyan
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 32, 32);
        const texture = new THREE.Texture(canvas);
        texture.needsUpdate = true;
        return texture;
      };

      const material = new THREE.PointsMaterial({
        size: 0.8,
        map: getTexture(),
        transparent: true,
        // REDUCED: Lowered opacity from 0.8 to 0.3 for a subtle "deep space" feel
        opacity: 0.3,
        vertexColors: false,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // 3. Animation Loop
      let frameId;
      const animate = () => {
        frameId = requestAnimationFrame(animate);

        const positions = particles.geometry.attributes.position.array;

        // REDUCED: Slowed down global rotation
        particles.rotation.y += 0.0003;
        particles.rotation.x += 0.0001;

        // Interaction logic
        // We project mouse 2D to 3D roughly for the "Attractor" effect
        const targetX = mouseRef.current.x * 30;
        const targetY = mouseRef.current.y * 30;

        for (let i = 0; i < particleCount; i++) {
          const ix = i * 3;
          const iy = i * 3 + 1;
          const iz = i * 3 + 2;

          // Base Drift
          // We don't actually update positions array for drift to keep it simple and performant,
          // we rely on group rotation.
          // However, let's add "breathing" or "neural pulse"

          // Mouse Reaction (Attraction/Clustering)
          const dx = positions[ix] - targetX;
          const dy = positions[iy] - targetY;
          // Simple distance approx
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 15) {
            // If close to mouse, move slightly towards it (Intelligence Gathering)
            // But retain some chaos
            positions[ix] -= dx * 0.02;
            positions[iy] -= dy * 0.02;
          } else {
            // Slowly return to original relative structure (simulated)
            // Ideally we'd interpolate back to originalPositions, but for a
            // floating effect, let's just let them float.
          }
        }

        particles.geometry.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
      };

      animate();

      // Handle Resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const handleMouseMove = (e) => {
        // Normalize mouse coordinates (-1 to 1)
        mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      window.addEventListener("resize", handleResize);
      window.addEventListener("mousemove", handleMouseMove);

      cleanup = () => {
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("mousemove", handleMouseMove);
        cancelAnimationFrame(frameId);
        if (containerRef.current && renderer.domElement) {
          containerRef.current.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
      };
    });

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
};

// --- SHARED COMPONENTS ---

const Badge = memo(({ children, type = "neutral" }) => {
  const styles = {
    neutral: "bg-slate-100 text-slate-600",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-rose-100 text-rose-700",
    blue: "bg-blue-100 text-blue-700",
    training: "bg-slate-100 text-slate-500 border border-slate-200",
  };
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}
    >
      {children}
    </span>
  );
});

// Custom Orbiting Avatar for Strategy & Sales Agents
const OrbitingAvatar = ({ size = "sm", color = "indigo" }) => {
  const isLarge = size === "lg";
  // Scale based on size prop: sm = 48px (w-12), lg = 96px (w-24)
  const containerClass = isLarge
    ? "w-24 h-24 rounded-2xl"
    : "w-12 h-12 rounded-lg";
  const iconSize = isLarge ? 48 : 24;

  // Theme definitions - Expanded for all Strategy categories
  const themes = {
    indigo: {
      icon: "text-indigo-400",
      orbits: ["bg-white", "bg-cyan-400", "bg-purple-400"],
    },
    orange: {
      icon: "text-orange-400",
      orbits: ["bg-white", "bg-amber-400", "bg-red-400"],
    },
    violet: {
      icon: "text-violet-400",
      orbits: ["bg-white", "bg-fuchsia-400", "bg-indigo-400"],
    },
    pink: {
      icon: "text-pink-400",
      orbits: ["bg-white", "bg-rose-400", "bg-purple-400"],
    },
    amber: {
      icon: "text-amber-400",
      orbits: ["bg-white", "bg-orange-400", "bg-yellow-400"],
    },
    rose: {
      icon: "text-rose-400",
      orbits: ["bg-white", "bg-red-400", "bg-pink-400"],
    },
    // Fallbacks
    emerald: {
      icon: "text-emerald-400",
      orbits: ["bg-white", "bg-teal-400", "bg-green-400"],
    },
    blue: {
      icon: "text-blue-400",
      orbits: ["bg-white", "bg-sky-400", "bg-indigo-400"],
    },
  };

  const currentTheme = themes[color] || themes.indigo;

  // Orbits scaled: roughly double the distance for large view
  const orbits = [
    {
      duration: "3s",
      x: isLarge ? "32px" : "16px",
      color: currentTheme.orbits[0],
    },
    {
      duration: "4s",
      x: isLarge ? "24px" : "12px",
      color: currentTheme.orbits[1],
    },
    {
      duration: "5s",
      x: isLarge ? "38px" : "19px",
      color: currentTheme.orbits[2],
    },
  ];

  return (
    <div
      className={`${containerClass} bg-slate-900 flex items-center justify-center relative overflow-hidden shadow-sm border border-slate-800 shrink-0`}
    >
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <Bot size={iconSize} className={`${currentTheme.icon} relative z-10`} />
      </div>

      {orbits.map((orbit, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{ animation: `orbit-${i} ${orbit.duration} linear infinite` }}
        >
          <div
            className={`absolute top-1/2 left-1/2 ${
              isLarge ? "w-1 h-1" : "w-0.5 h-0.5"
            } rounded-full ${orbit.color}`}
            style={{
              marginTop: isLarge ? "-2px" : "-1px",
              marginLeft: isLarge ? "-2px" : "-1px",
              transform: `translateX(${orbit.x})`,
            }}
          ></div>
        </div>
      ))}
      <style>{`
         @keyframes orbit-0 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
         @keyframes orbit-1 { from { transform: rotate(120deg); } to { transform: rotate(-240deg); } }
         @keyframes orbit-2 { from { transform: rotate(240deg); } to { transform: rotate(600deg); } }
      `}</style>
    </div>
  );
};

const RobotAvatar = memo(({ agent, size = "lg", className = "" }) => {
  const dims = size === "lg" ? "w-24 h-24" : "w-12 h-12";
  const fillColor = agent.fill || "fill-indigo-500";

  // Use a unique ID for the filter to avoid conflicts if multiple are rendered
  const filterId = `glow-bot-${
    agent.id || Math.random().toString(36).substr(2, 9)
  }`;

  return (
    <div
      className={`relative flex items-center justify-center bg-white/80 rounded-2xl border border-slate-200 overflow-hidden shadow-sm ${dims} ${className}`}
    >
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:8px_8px]"></div>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full p-2 relative z-10"
        fill="none"
        stroke="none"
      >
        <defs>
          <linearGradient
            id={`chassis-grad-${filterId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient
            id={`screen-grad-${filterId}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <filter id={filterId}>
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M25 85 Q20 95 15 100 H85 Q80 95 75 85 L70 75 H30 L25 85 Z"
          fill="#cbd5e1"
        />
        <rect x="38" y="65" width="24" height="15" rx="4" fill="#94a3b8" />
        <path d="M38 70 H62" stroke="#64748b" strokeWidth="1" />
        <path d="M38 75 H62" stroke="#64748b" strokeWidth="1" />
        <rect
          x="22"
          y="18"
          width="56"
          height="52"
          rx="14"
          fill={`url(#chassis-grad-${filterId})`}
          stroke="#cbd5e1"
          strokeWidth="1"
        />
        <path d="M22 32 L16 34 L16 48 L22 50 Z" fill="#cbd5e1" />
        <path d="M78 32 L84 34 L84 48 L78 50 Z" fill="#cbd5e1" />
        <circle
          cx="18"
          cy="41"
          r="2"
          className={`${fillColor} animate-pulse`}
          fillOpacity="0.8"
        />
        <circle
          cx="82"
          cy="41"
          r="2"
          className={`${fillColor} animate-pulse`}
          fillOpacity="0.8"
        />
        <rect
          x="28"
          y="28"
          width="44"
          height="28"
          rx="6"
          fill={`url(#screen-grad-${filterId})`}
          stroke="#475569"
          strokeWidth="0.5"
        />
        <g filter={`url(#${filterId})`}>
          <ellipse
            cx="40"
            cy="42"
            rx="6"
            ry="8"
            className={fillColor}
            fillOpacity="0.9"
          />
          <ellipse
            cx="60"
            cy="42"
            rx="6"
            ry="8"
            className={fillColor}
            fillOpacity="0.9"
          />
          <circle cx="40" cy="40" r="2" fill="white" opacity="0.9" />
          <circle cx="60" cy="40" r="2" fill="white" opacity="0.9" />
        </g>
        <path
          d="M44 62 Q50 64 56 62"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M50 18 V 10" stroke="#cbd5e1" strokeWidth="2" />
        <circle cx="50" cy="8" r="3" fill="#94a3b8" />
        <circle cx="50" cy="8" r="1.5" className={fillColor} />
        <path d="M35 22 H65" stroke="#cbd5e1" strokeWidth="0.5" />
      </svg>
    </div>
  );
});

const DataToolsFooter = memo(({ tools }) => (
  <div className="mt-8 pt-6 border-t border-slate-200">
    <div className="flex items-center gap-4">
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
        Data & Tools powering agents
      </span>
      <div className="flex flex-wrap gap-2">
        {tools.map((tool, idx) => (
          <span
            key={idx}
            className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-medium text-slate-600"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  </div>
));

// --- MOCK DATA ---

const AGENTS = [
  {
    id: "pe-orchestrator",
    name: "Deal Orchestrator",
    role: "Investment Process Lead",
    category: "Coordinator",
    color: "text-violet-600",
    fill: "fill-violet-600",
    bg: "bg-violet-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Workflows Managed",
    outputCount: "18",
    description:
      "Orchestrates the end-to-end deal lifecycle, ensuring seamless handoffs between Sourcing, Diligence, and Value Creation agents.",
    capabilities: ["Workflow Mgmt", "Stakeholder Align", "Deal Flow Tracking"],
    sampleType: null,
    status: "active",
    icon: GitMerge,
  },
  {
    id: "thesis-architect",
    name: "Thesis Architect",
    role: "Investment Perimeter Designer",
    category: "Sourcing",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 5: Strategic",
    outputType: "Thesis Briefs",
    outputCount: "12",
    description:
      'Defines the "Big Niche" investment perimeters by analyzing TMT physics and firm mandates before sourcing begins.',
    capabilities: [
      "Perimeter Design",
      "Macro TMT Signals",
      "Thesis Validation",
    ],
    sampleType: null,
    status: "active",
    icon: BrainCircuit,
  },
  {
    id: "market-map",
    name: "Market Map AI Agent",
    role: "Sector Specialist",
    category: "Sourcing",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 4: Strategic Visualization",
    outputType: "Market Maps",
    outputCount: "42",
    description:
      "Generates dynamic market maps to identify roll-up targets and white spaces in specific verticals.",
    capabilities: ["Taxonomy Gen", "Competitor Plotting", "Whitespace ID"],
    sampleType: "market_map",
    status: "active",
    link: "https://gemini.google.com/gem/1YuS72okl_M91ncdtn5WoR_Wef1FzsA3V?usp=sharing", // UPDATED LINK
    icon: Globe,
  },
  {
    id: "sourcing-catalyst",
    name: "Sourcing Catalyst",
    role: "Deal Origination Scout",
    category: "Sourcing",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 4: Continuous Scan",
    outputType: "Targets Screened",
    outputCount: "1,450",
    description:
      "Scans public and private signals to build high-intent target lists matching the firm's investment thesis.",
    capabilities: ["Signal Mining", "Proprietary Scoring", "Outreach Trigger"],
    sampleType: "sourcing_report",
    status: "active",
    icon: Search,
  },
  {
    id: "company-profile",
    name: "Company Profile Analyst",
    role: "Investment Analyst",
    category: "Sourcing",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 4: Analytical",
    outputType: "Tearsheets",
    outputCount: "320",
    description:
      "Instantly generates detailed 1-page investment tearsheets aggregating financials, team, and competitive moat.",
    capabilities: ["Financial Scraping", "Moat Analysis", "Key Risks"],
    sampleType: "tearsheet",
    status: "active",
    link: "https://gemini.google.com/gem/1UAAeqfKFl0Iz47kTPk2VfiAw5WSux3NY?usp=sharing", // UPDATED LINK
    icon: FileText,
  },
  {
    id: "commercial-dd",
    name: "Commercial Due Diligence Agent",
    role: "Market Researcher",
    category: "Diligence",
    color: "text-indigo-600",
    fill: "fill-indigo-600",
    bg: "bg-indigo-50",
    configLevel: "Level 5: Deep Dive",
    outputType: "DD Reports",
    outputCount: "45",
    description:
      "Validates market sizing (TAM/SAM) and conducts voice-of-customer analysis to stress-test revenue projections.",
    capabilities: ["Customer Calls", "Survey Analysis", "Market Sizing"],
    sampleType: null,
    status: "active",
    icon: BarChart3,
  },
  {
    id: "tech-dd",
    name: "AI Strategic Diligence",
    role: "AI Moat & Risk Auditor",
    category: "Diligence",
    color: "text-indigo-600",
    fill: "fill-indigo-600",
    bg: "bg-indigo-50",
    configLevel: "Level 5: Strategic Forensic",
    outputType: "AI Risk Reports",
    outputCount: "28",
    description:
      "Evaluates the durability of the target's AI moat. Assesses model dependency risks (wrapper vs. proprietary), data sovereignty, and technical debt through a strategic investment lens.",
    capabilities: [
      "Model Dependency Check",
      "Data Moat Valuation",
      "Tech Debt Audit",
    ],
    sampleType: null,
    status: "active",
    icon: CircuitBoard,
  },
  {
    id: "ai-transform",
    name: "AI Value Architect",
    role: "Transformation Lead",
    category: "Value Creation",
    color: "text-emerald-600",
    fill: "fill-emerald-600",
    bg: "bg-emerald-50",
    configLevel: "Level 5: Strategic",
    outputType: "Transformation Plans",
    outputCount: "12",
    description:
      "Identifies high-impact AI use cases within portfolio companies to drive margin expansion and revenue growth.",
    capabilities: [
      "Process Mining",
      "AI Use Case Gen",
      "Implementation Roadmap",
    ],
    sampleType: "ai_brief",
    status: "active",
    icon: BrainCircuit,
  },
  {
    id: "bolt-on-ai",
    name: "Bolt-on Scout",
    role: "M&A Analyst",
    category: "Value Creation",
    color: "text-emerald-600",
    fill: "fill-emerald-600",
    bg: "bg-emerald-50",
    configLevel: "Level 4: Continuous Scan",
    outputType: "Add-ons Identified",
    outputCount: "65",
    description:
      "Continuously monitors the market for smaller players that could be acquired to add capabilities or revenue to portcos.",
    capabilities: ["Synergy Analysis", "Add-on Screening", "Geo Expansion"],
    sampleType: null,
    status: "active",
    icon: GitMerge,
  },
  {
    id: "exit-ai",
    name: "Exit Readiness Agent",
    role: "Investment Banker",
    category: "Value Creation",
    color: "text-emerald-600",
    fill: "fill-emerald-600",
    bg: "bg-emerald-50",
    configLevel: "Level 4: Strategic",
    outputType: "Exit Materials",
    outputCount: "8",
    description:
      'Prepares the data room and draft CIMs for exit, highlighting the "Equity Story" and realized value creation.',
    capabilities: ["Equity Story", "Data Room Prep", "Buyer Universe"],
    sampleType: null,
    status: "training",
    icon: Rocket,
  },
  {
    id: "compliance-officer",
    name: "Compliance Officer",
    role: "Risk Guardian",
    category: "Governance",
    color: "text-rose-600",
    fill: "fill-rose-600",
    bg: "bg-rose-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Audits Passed",
    outputCount: "150+",
    description:
      "Ensures all deal activities and data handling comply with firm policies, ESG standards, and regulatory requirements.",
    capabilities: ["ESG Screening", "Conflict Check", "Policy Enforcement"],
    sampleType: null,
    status: "active",
    icon: ShieldCheck,
  },
];

const GTM_AGENTS = [
  {
    id: "gtm-orchestrator",
    name: "Strategy Orchestrator",
    role: "Chief of Staff Interface",
    category: "Coordinator",
    color: "text-violet-600",
    fill: "fill-violet-600",
    bg: "bg-violet-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Initiatives Managed",
    outputCount: "14",
    description:
      "Central nervous system for the Strategy Office, coordinating execution across Corp Dev, GTM, and Corp Strategy.",
    capabilities: ["Campaign Mgmt", "Resource Allocation", "KPI Tracking"],
    sampleType: null,
    status: "training",
    icon: GitMerge,
  },
  {
    id: "market-landscape",
    name: "Market Landscape AI Agent",
    role: "Market Intelligence Strategist",
    category: "Corporate Strategy Agents",
    color: "text-indigo-600",
    fill: "fill-indigo-600",
    bg: "bg-indigo-50",
    configLevel: "Level 4: Strategic Analysis",
    outputType: "Landscape Reports",
    outputCount: "15",
    description:
      "Builds the enterprise view of markets, segments, whitespace, and growth logic.",
    capabilities: [
      "Market Sizing",
      "Whitespace Mapping",
      "Strategic Implications",
    ],
    sampleType: null,
    status: "training",
    icon: Map,
  },
  {
    id: "gtm-thesis-architect",
    name: "Growth Strategy AI Agent",
    role: "Strategy Lead",
    category: "Corporate Strategy Agents",
    color: "text-indigo-600",
    fill: "fill-indigo-600",
    bg: "bg-indigo-50",
    configLevel: "Level 4: Strategic Synthesis",
    outputType: "Theses Drafted",
    outputCount: "24",
    description:
      "Develops and refines proprietary M&A and investment theses by synthesizing industry landscapes and macro trends.",
    capabilities: ["Industry Landscape", "Trends", "Investment Theses"],
    sampleType: null,
    status: "training",
    icon: Brain,
  },
  {
    id: "ma-strategist",
    name: "M&A Strategist",
    role: "Inorganic Growth Lead",
    category: "Corporate Dev Agents",
    color: "text-pink-600",
    fill: "fill-pink-600",
    bg: "bg-pink-50",
    configLevel: "Level 4: Strategic",
    outputType: "Deal Themes",
    outputCount: "8",
    description:
      "Shapes build/buy/partner logic and identifies high-fit acquisition themes aligned with corporate goals.",
    capabilities: ["Target Theme Def", "Strategic Rationale", "Deal-fit Logic"],
    sampleType: null,
    status: "training",
    icon: GitMerge,
  },
  {
    id: "gtm-strategist",
    name: "GTM AI Agent",
    role: "Enterprise GTM Strategist",
    category: "GTM Strategy Agents",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 5: Autonomous",
    outputType: "GTM Blueprints",
    outputCount: "12",
    description:
      "Designs how offerings are commercialized across segments, channels, partners, and regions.",
    capabilities: [
      "ICP & Positioning",
      "RTM & Coverage",
      "Launch-to-Scale Playbooks",
    ],
    sampleType: null,
    status: "active",
    link: "https://gemini.google.com/share/aee2df654d45",
    icon: Brain,
  },
  {
    id: "partner-screening",
    name: "Partner Screening AI Agent",
    role: "Partner Ecosystem Scout",
    category: "GTM Strategy Agents",
    color: "text-orange-600",
    fill: "fill-orange-600",
    bg: "bg-orange-50",
    configLevel: "Level 4: Predictive Signal",
    outputType: "Partner Signals",
    outputCount: "450+",
    description:
      "Transforms abstract channel strategies into actionable, data-backed lists of high-potential GTM partners, resellers, and system integrators.",
    capabilities: [
      "Partner Scanning",
      "Fit Qualification",
      "Ecosystem Mapping",
    ],
    sampleType: null,
    status: "training",
    icon: Users2,
  },
  {
    id: "pipeline-scout",
    name: "The Pipeline Scout",
    role: "The Radar",
    category: "Sales Agents",
    color: "text-amber-600",
    fill: "fill-amber-600",
    bg: "bg-amber-50",
    configLevel: "Level 4: Continuous Scan",
    outputType: "High-Intent Accounts",
    outputCount: "1,850",
    description:
      "Scans the market to separate signal from noise, generating prioritized high-intent account lists based on firmographic data.",
    capabilities: ["Market Scanning", "Intent Scoring", "Tech Stack Matching"],
    sampleType: null,
    status: "training",
    icon: Radar,
  },
  {
    id: "deal-architect",
    name: "The Deal Architect",
    role: "The Sniper",
    category: "Sales Agents",
    color: "text-amber-600",
    fill: "fill-amber-600",
    bg: "bg-amber-50",
    configLevel: "Level 4: Strategic",
    outputType: "Pursuit Dossiers",
    outputCount: "145",
    description:
      "Contextualizes the pitch for specific accounts by mapping personas and identifying strategic hooks from 10-K reports.",
    capabilities: ["Persona Mapping", "Strategic Hook ID", "Copywriting"],
    sampleType: null,
    status: "training",
    icon: Crosshair,
  },
  {
    id: "brand-guardian",
    name: "Narrative Integrity Guardian",
    role: "Commercial narrative steward",
    category: "Governance",
    color: "text-rose-600",
    fill: "fill-rose-600",
    bg: "bg-rose-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Assets Approved",
    outputCount: "4,120",
    description: "Keep market story commercially coherent.",
    capabilities: [
      "Message consistency",
      "Value narrative",
      "Executive polish",
    ],
    sampleType: null,
    status: "training",
    icon: ShieldCheck,
  },
];

const GCC_AGENTS = [
  {
    id: "gcc-orchestrator",
    name: "GCC Orchestrator",
    role: "Innovation Program Lead",
    category: "Coordinator",
    icon: GitMerge,
    color: "text-violet-600",
    fill: "fill-violet-600",
    bg: "bg-violet-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Pilots Managed",
    outputCount: "65",
    description:
      "Coordinates the end-to-end innovation lifecycle, ensuring seamless handoffs between strategy, discovery, and execution phases.",
    capabilities: [
      "Lifecycle Mgmt",
      "Stakeholder Align",
      "Resource Traffic Control",
    ],
    sampleType: null,
    status: "active",
  },
  {
    id: "compliance-sentinel",
    name: "Compliance Sentinel",
    role: "Risk & Security Guardian",
    category: "Governance",
    icon: Shield,
    color: "text-rose-600",
    fill: "fill-rose-600",
    bg: "bg-rose-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Audits Passed",
    outputCount: "210",
    description:
      'Enforces "Clean Room" protocols and enterprise security standards across all pilot environments and data exchanges.',
    capabilities: [
      "Security Audit",
      "Data Privacy Check",
      "Vendor Risk Scoring",
    ],
    sampleType: null,
    status: "active",
  },
  {
    id: "gcc-strategist",
    name: "The Strategist",
    role: "Theme Designer & Demand Agent",
    category: "Innovation Strategy Agents",
    icon: LightbulbIcon,
    color: "text-purple-600",
    fill: "fill-purple-600",
    bg: "bg-purple-50",
    configLevel: "Level 5: Strategic",
    outputType: "Innovation Themes",
    outputCount: "8",
    description:
      'Synthesizes internal "Demand Signals" with external "Market Signals" to define high-value innovation themes, ensuring alignment with HQ goals.',
    capabilities: ["Demand Mining", "Theme Clustering", "Venture Thesis Gen"],
    sampleType: null,
    status: "active",
    link: "https://gemini.google.com/share/e994777b59e7",
  },
  {
    id: "capability-mapper",
    name: "Capability Mapper",
    role: "Internal Gap Analyst",
    category: "Innovation Strategy Agents",
    icon: Layers,
    color: "text-purple-600",
    fill: "fill-purple-600",
    bg: "bg-purple-50",
    configLevel: "Level 4: Strategic",
    outputType: "Gap Analysis",
    outputCount: "12",
    description:
      'Maps current enterprise capabilities against strategic goals to identify "Build vs Partner" opportunities for the GCC.',
    capabilities: ["Skill Inventory", "Gap Analysis", "Build/Buy logic"],
    sampleType: null,
    status: "training",
  },
  {
    id: "gcc-scout",
    name: "The Scout",
    role: "Innovation Hunter",
    category: "Discovery Agents",
    icon: ScanSearch,
    color: "text-blue-600",
    fill: "fill-blue-600",
    bg: "bg-blue-50",
    configLevel: "Level 4: Continuous Scan",
    outputType: "Startups Screened",
    outputCount: "1,200+",
    description:
      'Filters the external startup ecosystem to find best-fit partners while eliminating "vaporware" through multi-source triangulation.',
    capabilities: ["Triangulation", "Vaporware Detector", "Fit Scoring"],
    sampleType: null,
    status: "active",
  },
  {
    id: "vendor-deepscan",
    name: "Vendor DeepScan",
    role: "Startup Technical Auditor",
    category: "Discovery Agents",
    icon: Code,
    color: "text-blue-600",
    fill: "fill-blue-600",
    bg: "bg-blue-50",
    configLevel: "Level 5: Autonomous",
    outputType: "Code Audits",
    outputCount: "340",
    description:
      "Performs automated technical due diligence on startup partners, analyzing API documentation, security posture, and code quality (where accessible).",
    capabilities: ["Tech Stack Audit", "Security Scanning", "API Stress Test"],
    sampleType: null,
    status: "active",
  },
  {
    id: "gcc-architect",
    name: "The Architect",
    role: "Pilot & Scale Executor",
    category: "Execution Agents",
    icon: Cpu,
    color: "text-emerald-600",
    fill: "fill-emerald-600",
    bg: "bg-emerald-50",
    configLevel: "Level 4: Operational",
    outputType: "Pilots Deployed",
    outputCount: "14",
    description:
      'Builds sandboxes, runs pilots, and engineers the path to production, solving the "Pilot Purgatory" problem.',
    capabilities: [
      "Pilot Charter Design",
      "Clean Room Setup",
      "Scale-Up Trigger",
    ],
    sampleType: null,
    status: "active",
  },
];

const WORKFLOWS = [
  {
    id: "strategy",
    title: "Investment Thesis",
    stage: "Strategy",
    icon: BrainCircuit,
    desc: 'Define "Big Niche" investment perimeters using macro TMT physics.',
    color: "bg-indigo-50 text-indigo-600",
    steps: [
      {
        agentId: "gtm-thesis-architect",
        action: "Perimeter Design",
        detail: "Defines the investment boundary.",
      },
      {
        agentId: "market-map",
        action: "Macro Signals",
        detail: "Analyzes TMT sector trends.",
      },
      {
        agentId: "commercial-dd",
        action: "Thesis Validation",
        detail: "Stress-tests against market reality.",
      },
    ],
  },
  {
    id: "sourcing",
    title: "Market Mapping",
    stage: "Sourcing",
    icon: Globe,
    desc: "Generate dynamic landscape maps to identify whitespace and targets.",
    color: "bg-orange-50 text-orange-600",
    steps: [
      {
        agentId: "market-map",
        action: "Taxonomy Gen",
        detail: "Creates custom segmentation.",
      },
      {
        agentId: "sourcing-catalyst",
        action: "Target Scan",
        detail: "Identifies long-list candidates.",
      },
      {
        agentId: "company-profile",
        action: "Cluster Analysis",
        detail: "Groups by business model.",
      },
    ],
  },
  {
    id: "diligence",
    title: "Commercial DD",
    stage: "Diligence",
    icon: Search,
    desc: "Validate market sizing, customer stickiness, and competitive moats.",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    steps: [
      {
        agentId: "commercial-dd",
        action: "Customer Calls",
        detail: "Automated expert interviews.",
      },
      {
        agentId: "market-map",
        action: "Competitor Bench",
        detail: "Feature-level comparison.",
      },
      {
        agentId: "tech-dd",
        action: "AI Moat Stress-Test",
        detail: "Wrapper risk & data durability.",
      },
    ],
  },
  {
    id: "value",
    title: "Value Creation",
    stage: "Value",
    icon: TrendingUp,
    desc: "Identify AI-driven cost-out and revenue uplift opportunities.",
    color: "bg-emerald-50 text-emerald-600",
    steps: [
      {
        agentId: "ai-transform",
        action: "Process Mining",
        detail: "Identifies automation targets.",
      },
      {
        agentId: "bolt-on-ai",
        action: "Add-on Scout",
        detail: "Finds synergistic acquisitions.",
      },
      {
        agentId: "pe-orchestrator",
        action: "Impl. Roadmap",
        detail: "Sequences the transformation.",
      },
    ],
  },
  {
    id: "exit",
    title: "Exit Readiness",
    stage: "Exit",
    icon: Rocket,
    desc: "Synthesize realized value into a high-multiple exit narrative.",
    color: "bg-rose-50 text-rose-600",
    steps: [
      {
        agentId: "company-profile",
        action: "Perf. Audit",
        detail: "Baselining realized growth.",
      },
      {
        agentId: "ai-transform",
        action: "Tech Premium",
        detail: "Quantifying AI-driven multiple.",
      },
      {
        agentId: "exit-ai",
        action: "Equity Story",
        detail: "Drafting the exit narrative.",
      },
    ],
  },
];

// --- CARD COMPONENTS ---

const ArchAgentCard = memo(({ agent, onClick }) => {
  // Logic to determine Avatar type and color
  const isSourcing = agent.category === "Sourcing";
  const isValueCreation = agent.category === "Value Creation";
  const isDiligence = agent.category === "Diligence";
  const isCoordinator = agent.category === "Coordinator";
  const isGovernance = agent.category === "Governance";

  // GCC Innovation Categories
  const isInnovationStrat = agent.category === "Innovation Strategy Agents";
  const isDiscovery = agent.category === "Discovery Agents";
  const isExecution = agent.category === "Execution Agents";

  // Strategy (GTM) Categories
  const isCorpStrategy = agent.category === "Corporate Strategy Agents";
  const isCorpDev = agent.category === "Corporate Dev Agents";
  const isGTM = agent.category === "GTM Strategy Agents";
  const isSales = agent.category === "Sales Agents";

  const useAbstract =
    isSourcing ||
    isValueCreation ||
    isDiligence ||
    isCoordinator ||
    isGovernance ||
    isInnovationStrat ||
    isDiscovery ||
    isExecution ||
    isCorpStrategy ||
    isCorpDev ||
    isGTM ||
    isSales;

  // Determine if this agent belongs to the Strategy Tab (GTM_AGENTS)
  const isStrategyTabAgent = GTM_AGENTS.some((a) => a.id === agent.id);
  // Determine if this agent belongs to the PE Tab (AGENTS)
  const isPEAgent = AGENTS.some((a) => a.id === agent.id);

  // Dynamic Color Extraction: "text-violet-600" -> "violet"
  const colorKey = agent.color ? agent.color.split("-")[1] : "indigo";

  let avatarColor = null;
  if (isSourcing) avatarColor = "#fb923c"; // Orange
  else if (isValueCreation) avatarColor = "#34d399"; // Emerald
  else if (isDiligence) avatarColor = "#818cf8"; // Indigo
  else if (isCoordinator) avatarColor = "#8b5cf6"; // Violet
  else if (isGovernance) avatarColor = "#f43f5e"; // Rose
  else if (isInnovationStrat) avatarColor = "#9333ea"; // Purple
  else if (isDiscovery) avatarColor = "#2563eb"; // Blue
  else if (isExecution) avatarColor = "#10b981"; // Emerald
  else if (isCorpStrategy)
    avatarColor = "#6366f1"; // Indigo (Corporate Strategy)
  else if (isCorpDev) avatarColor = "#ec4899"; // Pink (Corp Dev)
  else if (isGTM) avatarColor = "#f97316"; // Orange (GTM)
  else if (isSales) avatarColor = "#f59e0b"; // Amber (Sales)

  return (
    <div
      onClick={() => onClick(agent.id)}
      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-all hover:border-indigo-300 cursor-pointer group active:scale-[0.98]"
    >
      <div className="flex-shrink-0">
        {isStrategyTabAgent || isPEAgent ? (
          <OrbitingAvatar size="sm" color={colorKey} />
        ) : useAbstract ? (
          <div className="w-12 h-12 bg-slate-900 rounded-lg overflow-hidden shadow-sm border border-slate-800 relative">
            <div className="absolute inset-0">
              <AbstractAvatar baseColor={avatarColor} />
            </div>
          </div>
        ) : (
          <RobotAvatar agent={agent} size="sm" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-slate-900 truncate mb-0.5">
          {agent.name}
        </h4>
        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
          {agent.role}
        </p>
      </div>
      <div
        className={`absolute right-0 top-0 bottom-0 w-1.5 rounded-r-xl ${
          agent.bg ? agent.bg.replace("bg-", "bg-") : "bg-slate-200"
        } opacity-0 group-hover:opacity-100 transition-opacity`}
      ></div>
    </div>
  );
});

const AgentDetailCard = ({ agent, onViewSample, onClose, onNavigate }) => {
  // Logic to determine Avatar type and color
  const isSourcing = agent.category === "Sourcing";
  const isValueCreation = agent.category === "Value Creation";
  const isDiligence = agent.category === "Diligence";
  const isCoordinator = agent.category === "Coordinator";
  const isGovernance = agent.category === "Governance";

  // GCC Innovation Categories
  const isInnovationStrat = agent.category === "Innovation Strategy Agents";
  const isDiscovery = agent.category === "Discovery Agents";
  const isExecution = agent.category === "Execution Agents";

  // Strategy (GTM) Categories
  const isCorpStrategy = agent.category === "Corporate Strategy Agents";
  const isCorpDev = agent.category === "Corporate Dev Agents";
  const isGTM = agent.category === "GTM Strategy Agents";
  const isSales = agent.category === "Sales Agents";

  const useAbstract =
    isSourcing ||
    isValueCreation ||
    isDiligence ||
    isCoordinator ||
    isGovernance ||
    isInnovationStrat ||
    isDiscovery ||
    isExecution ||
    isCorpStrategy ||
    isCorpDev ||
    isGTM ||
    isSales;

  // Determine if this agent belongs to the Strategy Tab (GTM_AGENTS)
  const isStrategyTabAgent = GTM_AGENTS.some((a) => a.id === agent.id);
  // Determine if this agent belongs to the PE Tab (AGENTS)
  const isPEAgent = AGENTS.some((a) => a.id === agent.id);

  // Dynamic Color Extraction
  const colorKey = agent.color ? agent.color.split("-")[1] : "indigo";

  // Determine if button should be enabled (Active status AND has a link)
  const isActionable = agent.status === "active" && agent.link;

  let avatarColor = null;
  if (isSourcing) avatarColor = "#fb923c"; // Orange
  else if (isValueCreation) avatarColor = "#34d399"; // Emerald
  else if (isDiligence) avatarColor = "#818cf8"; // Indigo
  else if (isCoordinator) avatarColor = "#8b5cf6"; // Violet
  else if (isGovernance) avatarColor = "#f43f5e"; // Rose
  else if (isInnovationStrat) avatarColor = "#9333ea"; // Purple
  else if (isDiscovery) avatarColor = "#2563eb"; // Blue
  else if (isExecution) avatarColor = "#10b981"; // Emerald
  else if (isCorpStrategy)
    avatarColor = "#6366f1"; // Indigo (Corporate Strategy)
  else if (isCorpDev) avatarColor = "#ec4899"; // Pink (Corp Dev)
  else if (isGTM) avatarColor = "#f97316"; // Orange (GTM)
  else if (isSales) avatarColor = "#f59e0b"; // Amber (Sales)

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-200 max-w-md w-full">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>
      )}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-slate-50 rounded-bl-full -mr-6 -mt-6 pointer-events-none"></div>
      <div className="flex items-start justify-between mb-6">
        {isStrategyTabAgent || isPEAgent ? (
          <OrbitingAvatar size="lg" color={colorKey} />
        ) : useAbstract ? (
          <div className="w-24 h-24 bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 relative shrink-0">
            <AbstractAvatar baseColor={avatarColor} />
          </div>
        ) : (
          <RobotAvatar agent={agent} size="lg" className="shadow-lg" />
        )}

        <div className="text-right mt-1 flex flex-col items-end">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Generated
          </span>
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md border border-indigo-100 flex items-center gap-1">
            <Files className="w-3 h-3" /> {agent.outputCount} {agent.outputType}
          </span>
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{agent.name}</h3>
      <p className="text-sm text-indigo-600 font-medium mb-4">{agent.role}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {agent.capabilities &&
          agent.capabilities.map((cap, idx) => (
            <span
              key={idx}
              className={`text-xs px-2.5 py-1 rounded-md border ${
                agent.bg
              } border-slate-200 ${agent.color
                .replace("text-", "text-")
                .replace("600", "700")} font-medium`}
            >
              {cap}
            </span>
          ))}
      </div>
      <p className="text-sm text-slate-500 leading-relaxed mb-8 min-h-[60px]">
        {agent.description}
      </p>

      {/* Value Link - Navigation to Fabrication Lab */}
      <button
        onClick={() => {
          if (onNavigate) {
            onNavigate("agent-fabrication");
            if (onClose) onClose();
          }
        }}
        className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-widest cursor-pointer mb-6 transition-colors w-fit group/link"
      >
        <Settings
          size={12}
          className="group-hover/link:rotate-90 transition-transform"
        />
        Built in the Fabrication Lab
      </button>

      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => {
            if (isActionable) {
              window.open(agent.link, "_blank");
            }
          }}
          disabled={!isActionable}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors shadow-lg ${
            isActionable
              ? "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
              : "bg-slate-100 text-slate-400 shadow-none cursor-not-allowed border border-slate-200"
          }`}
        >
          {isActionable ? "Activate" : "Training..."}
        </button>
      </div>
    </div>
  );
};

// --- NEW VIEW: FRONTIER AI (SCROLL SNAP + HERO SHUFFLE) ---

const FrontierAIView = ({ onNavigate }) => {
  const [heroState, setHeroState] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroState((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // Increased duration slightly to let the scramble effect breathe
    return () => clearInterval(interval);
  }, []);

  const HERO_CONTENT = [
    {
      line1: "FRONTIER",
      line2: "INTELLIGENCE",
      grad: "from-indigo-400 via-purple-400 to-cyan-400",
    },
    {
      line1: "FOR STRATEGIC",
      line2: "DECISION-MAKING",
      grad: "from-cyan-400 via-emerald-400 to-indigo-400",
    },
  ];

  const currentContent = HERO_CONTENT[heroState];

  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 animate-in fade-in duration-700 relative">
      {/* GLOBAL HEADER */}
      <GlobalNavHeader onNavigate={onNavigate} />

      {/* Insert the Persistent Narrative Spine */}
      {/* <CognitiveTrace /> REMOVED as requested */}

      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes text-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }
        @keyframes border-pulse {
          0%, 100% { border-color: rgba(225, 29, 72, 1); box-shadow: 0 0 0 0 rgba(225, 29, 72, 0); }
          50% { border-color: rgba(225, 29, 72, 0.6); box-shadow: 0 0 20px 0 rgba(225, 29, 72, 0.1); }
        }
        @keyframes dust-to-dust {
          0%, 40% { opacity: 1; filter: blur(0px); letter-spacing: normal; transform: scale(1); }
          80% { opacity: 0; filter: blur(12px); letter-spacing: 0.1em; transform: scale(1.1); }
          100% { opacity: 0; filter: blur(12px); }
        }
        .animate-gradient-text {
          background-size: 200% auto;
          animation: text-shimmer 4s linear infinite;
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 12s ease-in-out infinite 2s;
        }
        .animate-pulse-slow {
          animation: pulse-glow 4s ease-in-out infinite;
        }
        .animate-border-pulse {
          animation: border-pulse 3s infinite;
        }
        .animate-extinct {
          animation: dust-to-dust 6s ease-in-out infinite;
          display: inline-block;
        }
        /* Kinetic Icon Animations - INCREASED SPEED */
        .animate-spin-slow { animation: spin 4s linear infinite; }
        .animate-spin-reverse-slow { animation: spin 6s linear infinite reverse; }
        .animate-draw-path { stroke-dasharray: 120; animation: draw 2s ease-in-out infinite alternate; }
        .animate-ping-slow { animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite; }
        .animate-merge-left { animation: merge-left 2s ease-in-out infinite; }
        .animate-merge-right { animation: merge-right 2s ease-in-out infinite; }
        .animate-grow-bar-1 { animation: grow 2s ease-in-out infinite; transform-origin: bottom; }
        .animate-grow-bar-2 { animation: grow 2s ease-in-out infinite 0.5s; transform-origin: bottom; }
        .animate-radar-spin { animation: spin 3s linear infinite; }
        
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes draw { from { stroke-dashoffset: 120; } to { stroke-dashoffset: 0; } }
        @keyframes merge-left { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(10px); } }
        @keyframes merge-right { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-10px); } }
        @keyframes grow { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.5); } }

        /* Scramble Container to prevent layout shift */
        .scramble-container {
           min-height: 200px;
           display: flex;
           flex-direction: column;
           justify-content: center;
           align-items: center;
        }
      `}</style>

      {/* Hero Section */}
      <section className="w-full h-screen snap-start relative overflow-hidden bg-slate-900 text-white flex items-center justify-center px-4 md:px-16 z-0">
        {/* Replaced static CSS background with CognitiveBackground */}
        <div className="absolute inset-0 bg-[#0f172a] z-0">
          <CognitiveBackground />
        </div>
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/80 z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10 w-full">
          {/* Generative Hero Text */}
          <div className="scramble-container">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-none">
              {/* Line 1 - Plain White */}
              <span className="block mb-2">
                <GenerativeText text={currentContent.line1} />
              </span>

              {/* Line 2 - Gradient */}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${currentContent.grad} animate-gradient-text`}
              >
                <GenerativeText text={currentContent.line2} />
              </span>
            </h1>
          </div>

          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
            <ChevronDown size={32} />
          </div>
        </div>
      </section>

      {/* 1. Structural Disruption (Paradigm Shift) */}
      <section className="w-full h-screen snap-start flex items-center justify-center bg-white z-10 border-t border-slate-100">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center px-6">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
              UNLIMITED
              <br />
              INTELLIGENCE.
            </h2>
            <div className="h-3 w-32 md:w-40 bg-indigo-600 mb-6 animate-pulse-slow"></div>
          </div>
          <div className="md:col-span-7 space-y-8 md:space-y-12">
            <p className="text-2xl md:text-4xl lg:text-5xl text-slate-800 font-bold leading-tight">
              The era of cognitive scarcity is over. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 animate-gradient-text">
                Infinite reasoning capacity
              </span>{" "}
              is now a commodity.
            </p>
            <div className="p-8 md:p-12 bg-slate-900 text-white rounded-3xl md:rounded-[2.5rem] relative overflow-hidden shadow-2xl animate-float">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20 -mr-16 -mt-16 pointer-events-none"></div>
              <h4 className="text-xl md:text-3xl font-black mb-2 relative z-10 uppercase tracking-wide opacity-80">
                The Shift
              </h4>
              <p className="text-indigo-400 text-2xl md:text-4xl lg:text-5xl font-bold relative z-10 leading-snug">
                We no longer ration analysis based on headcount. We deploy
                infinite reasoning against every hypothesis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. High-Stakes Application (Strategic Supremacy) */}
      <section className="w-full h-screen snap-start flex items-center justify-center bg-slate-900 z-20 relative overflow-hidden">
        {/* Subtle background blob */}
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center px-6 relative z-10">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
              STRATEGIC
              <br />
              SUPREMACY.
            </h2>
            <div className="h-3 w-32 md:w-40 bg-cyan-500 mb-6"></div>
          </div>
          <div className="md:col-span-7">
            <p className="text-2xl md:text-4xl lg:text-5xl text-slate-300 font-bold leading-tight mb-8 md:mb-12">
              Not for drafting emails. For the War Room.
              <br />
              <span className="text-cyan-400 animate-pulse-slow inline-block">
                High-Stakes Only.
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Corporate Strategy" },
                { title: "Venture Capital" },
                { title: "M&A Strategy" },
                { title: "Private Equity" },
                { title: "Innovation" },
                { title: "Strategic Deals" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-4 md:p-6 rounded-2xl border border-slate-700 bg-slate-800/50 flex items-center gap-4 md:gap-5 hover:bg-slate-800 transition-all hover:scale-[1.02] hover:shadow-lg hover:border-cyan-500/30 group"
                >
                  {/* UPDATED: Replaced Static Icon with KineticIcon - INCREASED SIZE TO w-16 h-16 */}
                  <div className="p-2 md:p-3 rounded-xl bg-slate-900 text-white shrink-0 group-hover:bg-cyan-900/20 transition-colors w-16 h-16 flex items-center justify-center border border-slate-700 group-hover:border-cyan-500/50">
                    <KineticIcon type={item.title} />
                  </div>
                  <span className="text-lg md:text-2xl font-bold text-white tracking-tight">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Decoupling (Bifurcation) */}
      <section className="w-full h-screen snap-start flex items-center justify-center bg-white z-30 border-t border-slate-100">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center px-6">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
              THE GREAT
              <br />
              BIFURCATION.
            </h2>
            <div className="h-3 w-32 md:w-40 bg-rose-600 mb-6"></div>
          </div>
          <div className="md:col-span-7">
            <div className="flex flex-col gap-8 md:gap-12">
              <div>
                <p className="text-2xl md:text-4xl lg:text-5xl text-slate-800 font-bold leading-tight mb-4">
                  Adopters are compounding knowledge. <br />
                  <span className="text-rose-600 animate-extinct origin-left">
                    Laggards face extinction.
                  </span>
                </p>
              </div>

              <div className="bg-rose-50 p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] border-l-[8px] md:border-l-[12px] border-rose-600 animate-border-pulse shadow-xl">
                <div className="text-xl md:text-2xl font-black text-rose-900 uppercase tracking-wide mb-2">
                  The Existential Split
                </div>
                <div className="text-xl md:text-3xl lg:text-4xl text-slate-600 font-bold">
                  AI-Natives operate at a mathematical advantage that cannot be
                  bridged by hiring more humans.
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
                <div className="text-6xl md:text-8xl lg:text-9xl font-black text-rose-600 tracking-tighter animate-pulse-slow">
                  400 bps
                </div>
                <div className="text-lg md:text-xl font-bold text-slate-900 uppercase tracking-widest leading-none">
                  Margin Erosion
                  <br />
                  For Laggards
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Human Elevation (Ascend) - THE CONDUCTOR OF CHAOS */}
      <section className="w-full h-screen snap-start flex items-center justify-center bg-slate-900 z-40 relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center px-6 relative z-10">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
              DON'T REPLACE.
              <br />
              ASCEND.
            </h2>
            <div className="h-3 w-32 md:w-40 bg-emerald-500 mb-6"></div>
            <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed max-w-md">
              When intelligence is infinite, the scarcity shifts to{" "}
              <strong>Intent</strong>. You are no longer the processor. You are
              the Architect.
            </p>
          </div>
          <div className="md:col-span-7">
            {/* CONDUCTOR VISUALIZATION CONTAINER */}
            <div className="relative w-full aspect-video md:aspect-[16/9] lg:h-[500px] bg-slate-800/50 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl backdrop-blur-sm group">
              {/* The Canvas Simulation */}
              <div className="absolute inset-0 z-0">
                <ConductorCanvas />
              </div>

              {/* The Human Silhouette Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                {/* Positioned at bottom center, scale slightly up */}
                <div className="w-64 h-64 md:w-80 md:h-80 relative top-20 opacity-90 transition-opacity duration-500">
                  <ConductorGraphic />
                </div>
              </div>

              {/* Text Overlay - Moved to Top Right to avoid animation overlap */}
              <div className="absolute top-0 right-0 p-8 text-right pointer-events-none bg-gradient-to-b from-slate-900 via-slate-900/60 to-transparent w-full z-20">
                <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-wide drop-shadow-md">
                  Orchestration
                </h4>
                <p className="text-slate-200 text-lg drop-shadow-sm">
                  You Set The Tempo.{" "}
                  <span className="text-cyan-400 font-bold animate-pulse">
                    Agents Play The Score.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Manifesto (Now separated) */}
      <section className="w-full h-screen snap-start flex items-center justify-center bg-black z-50 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black z-0">
          <CognitiveBackground />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col h-full justify-center">
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-4xl md:text-6xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
              WE ORCHESTRATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 animate-gradient-text">
                INTELLIGENCE.
              </span>
            </h3>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-16 font-light">
              Frontier Intelligence has emerged to bridge the gap between raw
              model capacity and institutional strategy.
            </p>
            <button
              onClick={() => onNavigate("why-us")}
              className="px-12 py-5 bg-white text-slate-900 font-bold rounded-full text-lg shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto uppercase tracking-wide"
            >
              <Sparkles size={20} className="text-indigo-600" />
              Discover The Frontier Advantage
            </button>
          </div>
        </div>

        {/* Footer - Copyright (Centered) - MOVED OUTSIDE MAX-W-6XL CONTAINER */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center pointer-events-none">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center pointer-events-auto">
            © 2026 Frontier Intelligence Inc. All rights reserved.
          </div>
        </div>

        {/* Footer - Social (Right Aligned) - MOVED OUTSIDE MAX-W-6XL CONTAINER */}
        <div className="absolute bottom-8 right-6 md:right-12 z-30 pointer-events-auto">
          <a
            href="https://www.linkedin.com/company/frontier-intelligence-strategy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-indigo-400 transition-colors block"
            title="Frontier Intelligence on LinkedIn"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

// 0. Combined Protocol & Architecture View
const SystemArchitectureCombined = ({
  defaultView = "overview",
  onEnter,
  hideNav = false,
}) => {
  const [view, setView] = useState(defaultView);
  const [dynamicWord, setDynamicWord] = useState("Growth Strategy");
  const [thoughtIndex, setThoughtIndex] = useState(0);

  const STRATEGIC_THOUGHTS = [
    "How to leverage Deep Think for high-stakes, strategic-level diligence?",
    "What is the 'Rule of 40' implication for a GenAI-native cost structure?",
    "How to underwrite a technical moat in a world of open-source parity?",
    "Can your investment thesis survive a 30% drop in developer seat costs?",
    "Is your GTM strategy aligned with the shift from seat-based to consumption pricing?",
    "How to automate the 'Associate' layer without losing institutional nuance?",
  ];

  // SECTOR CONFIGURATION FOR TMT COVERAGE
  const SECTOR_LAYERS = [
    {
      id: "l-front",
      title: "Frontier & Emerging",
      sub: "The Future Alpha",
      colorClass: "text-violet-700",
      icon: Sparkles,
      iconColor: "text-violet-500",
      chips: [
        "Generative AI Models",
        "Quantum Computing",
        "SpaceTech",
        "Biotech / SynBio",
        "Autonomous Systems",
        "Robotics",
        "CleanTech",
        "Web3 / Crypto",
      ],
    },
    {
      id: "l-serv",
      title: "Digital Services",
      sub: "The Human Capital",
      colorClass: "text-amber-600",
      icon: Users,
      iconColor: "text-amber-500",
      chips: [
        "IT Consulting",
        "Digital Engineering",
        "BPO / CX Services",
        "Managed Services (MSP)",
        "System Integration",
        "Data Services",
        "Cyber Security Services",
      ],
    },
    {
      id: "l-vert",
      title: "Vertical Software",
      sub: "Industry OS",
      colorClass: "text-emerald-700",
      icon: Building2,
      iconColor: "text-emerald-500",
      chips: [
        "FinTech & Payments",
        "HealthTech / RCM",
        "GovTech & Defense",
        "EdTech",
        "PropTech",
        "LegalTech",
        "InsurTech",
        "Retail / E-comm",
      ],
    },
    {
      id: "l-horiz",
      title: "Horizontal SaaS",
      sub: "The Enterprise Core",
      colorClass: "text-blue-700",
      icon: LayoutTemplate,
      iconColor: "text-blue-500",
      chips: [
        "ERP (Finance)",
        "CRM (RevOps)",
        "HCM / Payroll",
        "Supply Chain",
        "MarTech / AdTech",
        "DevOps & Developer Tools",
        "Collaboration",
        "ITSM",
      ],
    },
    {
      id: "l-cloud",
      title: "Cloud & Cyber",
      sub: "The Digital Rails",
      colorClass: "text-cyan-700",
      icon: Cloud,
      iconColor: "text-cyan-500",
      chips: [
        "Hyperscalers (IaaS)",
        "Cybersecurity (Zero Trust)",
        "Data Platforms (Lakehouse)",
        "Identity (IAM)",
        "Observability",
        "Edge Computing",
        "Private Cloud",
      ],
    },
    {
      id: "l-hard",
      title: "Industrial & Hardware",
      sub: "The Physical Backbone",
      colorClass: "text-slate-700",
      icon: Microchip,
      iconColor: "text-slate-500",
      chips: [
        "Semiconductors",
        "Data Centers",
        "Networking / 5G",
        "Energy & Power",
        "Industrial Automation",
        "IoT Hardware",
        "Supply Chain Logisitics",
      ],
    },
  ];

  useEffect(() => {
    const words = [
      "Growth Strategy",
      "GTM Strategy",
      "M&A",
      "Corporate Venture",
      "Private Equity",
      "GCC Innovation",
      "AI Transformation",
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % words.length;
      setDynamicWord(words[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setThoughtIndex((prev) => (prev + 1) % STRATEGIC_THOUGHTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full overflow-y-auto bg-[#f8fafc] flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;500;700;900&display=swap');

        :root {
            --bg-color: #f8fafc;
            --text-main: #0f172a;
            --text-muted: #64748b;
            
            /* Core Colors */
            --c-engine: #2563eb;   /* Strong Blue */
            --c-core: #d97706;     /* Deep Amber */
            --c-client: #059669;   /* Deep Emerald */
            
            --alert-color: #e11d48; /* Red */
            
            /* Arch Colors */
            --executive-gold: #D97706;
            --executive-bg: #FFFBEB;
            --tech-blue: #0284C7;
            --tech-bg: #F0F9FF;
            --infra-slate: #475569;
            --infra-bg: #F1F5F9;
            --blueprint-dark: #0F172A;
            --sector-purple: #7C3AED; 
            --moat-color: #10B981;
        }

        .protocol-body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            padding: 40px 20px 80px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            flex-grow: 1;
        }

        .main-wrapper {
            width: 100%;
            max-width: 1200px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        /* --- HERO BANNER --- */
        .context-banner {
            width: 100%;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-left: 4px solid var(--alert-color);
            border-radius: 24px;
            display: flex; 
            align-items: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.05);
            min-height: 450px;
            padding: 60px;
            margin-bottom: 30px;
        }

        .cb-content { position: relative; z-index: 10; max-width: 550px; }

        .cb-label {
            font-size: 0.75em; text-transform: uppercase; letter-spacing: 3px; font-weight: 800; color: var(--alert-color); margin-bottom: 20px; display: flex; align-items: center; gap: 10px;
        }
        .cb-label::before { content: ''; width: 6px; height: 6px; background: var(--alert-color); border-radius: 50%; box-shadow: 0 0 10px var(--alert-color); animation: blink 1s infinite; }
        @keyframes blink { 50% { opacity: 0.3; } }

        .cb-content h1 { font-size: 3em; font-weight: 900; line-height: 1.1; margin-bottom: 25px; color: var(--text-main); text-align: left; }
        .highlight-flux { color: var(--alert-color); }

        .cb-content p { font-size: 1.1em; color: var(--text-muted); line-height: 1.7; margin-bottom: 35px; text-align: left; }

        .cta-box { display: flex; align-items: center; gap: 15px; padding-top: 25px; border-top: 1px solid #e2e8f0; width: fit-content; cursor: pointer; }
        .cta-text { font-weight: 700; color: var(--text-main); font-size: 1em; }
        .cta-arrow { color: var(--c-engine); font-size: 1.3em; transition: transform 0.3s; }
        .context-banner:hover .cta-arrow { transform: translateX(5px); }

        /* --- THOUGHT TICKER --- */
        .thought-ticker {
            width: 100%;
            background: #0f172a;
            color: #f8fafc;
            padding: 24px 40px;
            border-radius: 16px;
            margin-bottom: 60px;
            display: flex;
            align-items: center;
            gap: 24px;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.1);
            position: relative;
            overflow: hidden;
            border-left: 4px solid var(--alert-color);
        }

        .tt-label {
            font-size: 0.7em;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--alert-color);
            background: rgba(225, 29, 72, 0.1);
            padding: 6px 12px;
            border-radius: 4px;
            white-space: nowrap;
        }

        .tt-content {
            font-size: 1.1em;
            font-weight: 500;
            letter-spacing: -0.2px;
            color: #e2e8f0;
            font-style: italic;
            transition: opacity 0.5s ease;
        }

        /* --- VISUAL BACKGROUND --- */
        .cb-visual { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; overflow: hidden; background: radial-gradient(circle at 80% 50%, rgba(37, 99, 235, 0.05), transparent 60%); }
        .grid-floor { position: absolute; bottom: -100px; left: -20%; width: 140%; height: 120%; background-image: linear-gradient(rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.05) 1px, transparent 1px); background-size: 60px 60px; transform: perspective(500px) rotateX(60deg); z-index: 0; opacity: 0.8; }

        .graph-container { position: absolute; width: 100%; height: 100%; top: 0; left: 0; z-index: 1; pointer-events: none; }
        .g-node { position: absolute; width: 8px; height: 8px; background: var(--alert-color); border-radius: 50%; box-shadow: 0 0 10px rgba(225, 29, 72, 0.4); animation: nodePulse 3s infinite alternate; }
        .n1 { top: 20%; right: 15%; animation-delay: 0s; width: 12px; height: 12px; }
        .n2 { top: 50%; right: 25%; animation-delay: 0.5s; background: var(--c-engine); box-shadow: 0 0 10px rgba(37, 99, 235, 0.4); width: 10px; height: 10px; }
        .n3 { top: 75%; right: 10%; animation-delay: 1s; }
        .n4 { top: 30%; right: 35%; animation-delay: 1.5s; background: var(--c-core); box-shadow: 0 0 10px rgba(217, 119, 6, 0.4); }
        .n5 { top: 15%; right: 45%; animation-delay: 0.2s; width: 4px; height: 4px; opacity: 0.5; background: #64748b; }
        .n6 { top: 85%; right: 30%; animation-delay: 0.8s; width: 5px; height: 5px; background: #64748b; }
        .n7 { top: 60%; right: 5%; animation-delay: 0.3s; width: 4px; height: 4px; opacity: 0.6; background: #64748b; }
        .n8 { top: 40%; right: 50%; animation-delay: 1.2s; width: 3px; height: 3px; background: #64748b; opacity: 0.4; }
        .n9 { top: 10%; right: 25%; animation-delay: 0.7s; width: 6px; height: 6px; background: var(--c-engine); }
        .n10 { top: 90%; right: 40%; animation-delay: 1.8s; width: 4px; height: 4px; opacity: 0.5; background: #64748b; }

        .g-link { position: absolute; height: 1px; background: linear-gradient(90deg, transparent, rgba(15, 23, 42, 0.2), transparent); transform-origin: left center; opacity: 0.6; animation: linkPulse 4s infinite; }
        .l1 { top: 21%; right: 15%; width: 200px; transform: rotate(140deg); }
        .l2 { top: 51%; right: 25%; width: 250px; transform: rotate(40deg); }
        .l3 { top: 76%; right: 10%; width: 150px; transform: rotate(-150deg); }
        .l4 { top: 31%; right: 35%; width: 180px; transform: rotate(20deg); }
        .l5 { top: 51%; right: 25%; width: 300px; transform: rotate(-160deg); opacity: 0.2; }
        .l6 { top: 16%; right: 45%; width: 220px; transform: rotate(10deg); opacity: 0.2; }

        .wave-label { position: absolute; right: 30px; bottom: 30px; font-size: 0.8em; font-weight: 800; color: #0f172a; letter-spacing: 1px; text-transform: uppercase; background: rgba(255,255,255,0.8); padding: 8px 15px; border-radius: 6px; border: 1px solid rgba(0,0,0,0.1); backdrop-filter: blur(4px); z-index: 5; display: flex; align-items: center; gap: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }
        .live-dot { width: 8px; height: 8px; background: var(--alert-color); border-radius: 50%; box-shadow: 0 0 5px var(--alert-color); }

        /* Animations */
        @keyframes fadeIn { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes nodePulse { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(1.3); opacity: 1; } }
        @keyframes linkPulse { 0% { opacity: 0.1; width: 60%; } 50% { opacity: 0.5; width: 100%; } 100% { opacity: 0.1; width: 60%; } }
        .animate-thought { animation: fadeIn 0.6s ease-out forwards; }

        /* --- STAGE MAP --- */
        .transformation-map { display: grid; grid-template-columns: 1fr 50px 1fr 50px 1fr; align-items: center; width: 100%; margin-bottom: 100px; }
        .stage-node { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 30px 20px; text-align: center; height: 420px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .map-arrow { display: flex; justify-content: center; align-items: center; font-size: 2em; color: #cbd5e1; }
        .node-engine { border-top: 4px solid var(--c-engine); background: linear-gradient(to bottom, #eff6ff, #ffffff); }
        .node-core { border-top: 4px solid var(--c-core); background: linear-gradient(to bottom, #fffbeb, #ffffff); }
        .node-client { border-top: 4px solid var(--c-client); background: linear-gradient(to bottom, #ecfdf5, #ffffff); }

        /* Shared Details */
        .solution-bridge { text-align: center; margin-bottom: 60px; max-width: 900px; }
        
        /* --- DEEP DIVE SECTION (Updated with Spine) --- */
        .deep-dive-section { 
            width: 100%; 
            max-width: 1000px; 
            display: flex; 
            flex-direction: column; 
            gap: 40px; 
            position: relative; 
            padding-left: 20px; 
            margin-bottom: 80px;
        }

        .vertical-spine {
            position: absolute;
            left: 50px;
            top: 20px;
            bottom: 50px;
            width: 2px;
            background: linear-gradient(to bottom, var(--c-engine), var(--c-core), var(--c-client));
            z-index: 0;
            opacity: 0.3;
        }

        .detail-row {
            display: flex;
            gap: 30px;
            position: relative;
            z-index: 1;
        }

        /* RENAMED: Fixed conflict with Architecture Spine */
        .dd-spine-node {
            flex-shrink: 0;
            width: 60px;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding-top: 0;
        }

        .node-circle {
            width: 40px; 
            height: 40px; 
            border-radius: 50%; 
            background: #ffffff; 
            border: 2px solid #e2e8f0;
            display: flex; 
            align-items: center; 
            justify-content: center; 
            font-size: 0.8em; 
            font-weight: 800;
            color: var(--text-muted); 
            box-shadow: 0 4px 6px rgba(0,0,0,0.05); 
            z-index: 2; 
            position: relative;
        }
        
        .nd-1 { border-color: var(--c-engine); color: var(--c-engine); }
        .nd-2 { border-color: var(--c-core); color: var(--c-core); }
        .nd-3 { border-color: var(--c-client); color: var(--c-client); }

        .detail-card { 
            flex: 1;
            background: #ffffff; 
            border: 1px solid #e2e8f0; 
            border-radius: 16px; 
            overflow: hidden; 
            box-shadow: 0 10px 30px rgba(0,0,0,0.03); 
            display: flex;
            flex-direction: column;
        }
        .card-body { padding: 30px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; }
        
        .top-bar-engine { height: 6px; background: var(--c-engine); width: 100%; }
        .top-bar-core { height: 6px; background: var(--c-core); width: 100%; }
        .top-bar-client { height: 6px; background: var(--c-client); width: 100%; }

        .narrative-col { display: flex; flex-direction: column; justify-content: center; }
        .d-header { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; }
        .d-icon { font-size: 1.8em; }
        .d-title { font-size: 1.4em; font-weight: 800; color: var(--text-main); line-height: 1.2; }
        .d-desc { font-size: 1em; color: #475569; line-height: 1.6; }

        .specs-col { background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #f1f5f9; }
        .specs-title {
            font-size: 0.75em; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; color: #94a3b8;
            margin-bottom: 15px; border-bottom: 1px dashed #e2e8f0; padding-bottom: 8px;
        }
        .spec-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
        .spec-item { display: flex; align-items: flex-start; gap: 12px; font-size: 0.9em; }
        .spec-icon { color: var(--text-main); font-size: 1.1em; margin-top: 1px; }
        .spec-content strong { display: block; color: var(--text-main); font-weight: 600; margin-bottom: 2px; }
        .spec-content span { display: block; color: #64748b; font-size: 0.9em; line-height: 1.4; }

        /* --- ARCHITECTURE SPECIFIC --- */
        .arch-wrapper {
            background: #fff;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.08); 
            overflow-x: auto;
            position: relative;
            width: 100%;
            border: 1px solid #f1f5f9;
        }

        .diagram-grid {
            display: grid;
            grid-template-columns: 100px 1fr 260px; /* Widened col 1 from 70px to 100px */
            gap: 30px;
            min-width: 1000px;
        }

        .memory-spine {
            grid-column: 1;
            grid-row: 1 / 6;
            background: #F8FAFC;
            border-radius: 16px;
            border: 1px solid #E2E8F0;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px 0;
            position: relative;
            overflow: hidden;
            box-shadow: inset 0 0 20px rgba(0,0,0,0.02);
        }

        /* Central Line through the spine */
        .memory-spine::before {
            content: '';
            position: absolute;
            top: 20px;
            bottom: 20px;
            width: 2px;
            background: #E2E8F0;
            z-index: 0;
        }

        .spine-header {
            writing-mode: vertical-rl;
            text-orientation: mixed;
            transform: rotate(180deg);
            font-weight: 800;
            font-size: 0.7em;
            color: #94A3B8;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: auto;
            margin-top: 20px;
            z-index: 1;
            background: #F8FAFC;
            padding: 10px 0;
        }

        .spine-node {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 15px 0;
            position: relative;
            z-index: 1;
            width: 100%;
        }

        .sn-dot {
            width: 10px;
            height: 10px;
            background: #8b5cf6;
            border-radius: 50%;
            position: relative;
            z-index: 2;
            box-shadow: 0 0 0 3px #fff;
        }

        .sn-pulse {
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: 100%; height: 100%;
            border-radius: 50%;
            background: rgba(139, 92, 246, 0.4);
            animation: spinePulse 2s infinite;
            z-index: 1;
        }

        .sn-label {
            margin-top: 8px;
            font-size: 0.65em;
            font-weight: 700;
            color: #64748b;
            background: #fff;
            padding: 4px 8px;
            border-radius: 6px;
            border: 1px solid #e2e8f0;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
            text-align: center;
            max-width: 80px;
            line-height: 1.2;
        }

        @keyframes spinePulse {
            0% { width: 10px; height: 10px; opacity: 0.8; }
            100% { width: 30px; height: 30px; opacity: 0; }
        }

        .layer-section { padding: 25px; border-radius: 16px; position: relative; border: 1px solid #e2e8f0; margin-bottom: 20px; transition: transform 0.2s; }
        .layer-section:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.03); }

        .layer-executive { background: linear-gradient(to bottom, #FFFBF0, #fff); border-color: #FDE68A; grid-column: 2; }
        .layer-swarm { background: linear-gradient(to bottom, #F0F9FF, #fff); border-color: #BAE6FD; grid-column: 2; }
        .layer-foundation { background: linear-gradient(to bottom, #F1F5F9, #fff); border-color: #CBD5E1; grid-column: 2 / 4; margin-top: 10px; }

        .layer-header { display: flex; align-items: center; margin-bottom: 20px; }
        .layer-desc { margin-left: auto; font-size: 0.75em; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
        .layer-badge { font-size: 0.75em; font-weight: 700; text-transform: uppercase; padding: 4px 8px; border-radius: 4px; margin-right: 10px; letter-spacing: 0.5px; }
        .badge-exec { background: #FEF3C7; color: #B45309; }
        .badge-swarm { background: #E0F2FE; color: #0369A1; }
        .badge-found { background: #E2E8F0; color: #475569; }

        .exec-group-container { display: flex; gap: 20px; }
        .exec-column { flex: 1; display: flex; flex-direction: column; gap: 10px; }
        .exec-header { font-size: 0.8em; font-weight: 800; color: #92400E; text-transform: uppercase; border-bottom: 2px solid #FDE68A; padding-bottom: 6px; margin-bottom: 8px; letter-spacing: 0.5px; }

        .agent-card { display: flex; align-items: center; padding: 12px 14px; border-radius: 8px; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.03); font-size: 0.85em; font-weight: 600; transition: all 0.2s; border: 1px solid transparent;}
        .agent-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.05); transform: translateY(-1px); }
        .card-exec { border-left: 3px solid var(--executive-gold); color: #78350F; }
        .card-exec:hover { border-color: #FEF3C7; background: #FFFBEB; }
        .card-swarm { border-left: 3px solid var(--tech-blue); color: #0C4A6E; }
        .card-swarm:hover { border-color: #E0F2FE; background: #F0F9FF; }
        .card-found { background: #fff; border: 1px solid #E2E8F0; color: #334155; justify-content: center; text-align: center; display: flex; flex-direction: column; align-items: center; padding: 15px; }
        .card-found:hover { border-color: #CBD5E1; background: #F8FAFC; }
        .icon-found { font-size: 1.5em; margin-bottom: 5px; color: #475569; margin-right: 0; }
        .found-sub { font-size: 0.75em; color: #64748B; font-weight: 400; text-transform: uppercase; margin-top: 2px;}

        .swarm-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .found-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }

        .governance-sidebar {
            grid-column: 3;
            grid-row: 1 / 5;
            background: var(--blueprint-dark);
            border-radius: 16px;
            padding: 30px 20px;
            color: #fff;
            position: relative;
            background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 20px 20px;
            display: flex; flex-direction: column; align-items: center; text-align: center;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3);
            border: 1px solid #334155;
            height: 100%;
        }
        .gov-icon-large { font-size: 2.5em; margin-bottom: 20px; background: rgba(124, 58, 237, 0.2); width: 70px; height: 70px; display: flex; align-items: center; justify-content: center; border-radius: 12px; color: #A78BFA; border: 1px solid rgba(124, 58, 237, 0.3); }
        .gov-title { font-weight: 700; font-size: 1em; margin-bottom: 15px; color: #F8FAFC; }
        .gov-desc { font-size: 0.85em; color: #94A3B8; line-height: 1.6; margin-bottom: 20px; }

        .moat-section { margin-top: 60px; background: #F8FAFC; border-radius: 16px; padding: 40px; border: 1px solid #E2E8F0; width: 100%; }
        .moat-header { text-align: center; margin-bottom: 30px; }
        .comparison-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
        .comp-col { padding: 25px; border-radius: 12px; }
        .comp-generic { background: #fff; border: 1px solid #E2E8F0; }
        .comp-moat { background: #fff; border: 2px solid var(--sector-purple); position: relative; overflow: hidden; box-shadow: 0 10px 30px rgba(124, 58, 237, 0.05); }
        .comp-moat::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 6px; background: var(--sector-purple); }
        .comp-list { list-style: none; padding: 0; margin: 0; }
        .comp-list li { padding: 15px 0; border-bottom: 1px solid #F1F5F9; font-size: 0.95em; display: grid; grid-template-columns: 24px 140px 1fr; align-items: start; gap: 15px; line-height: 1.5; }
        .comp-list li:last-child { border-bottom: none; }
        .x-mark { color: #94A3B8; font-weight: 700; }
        .check-mark { color: var(--sector-purple); font-weight: 700; }

        .nav-toggle-container {
            display: flex;
            justify-content: center;
            margin-top: 20px;
            margin-bottom: 10px;
        }
        .nav-toggle {
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 4px;
            display: flex;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }
        .nav-btn {
            padding: 8px 24px;
            border-radius: 8px;
            font-size: 0.85em;
            font-weight: 600;
            color: var(--text-muted);
            cursor: pointer;
            transition: all 0.2s;
        }
        .nav-btn.active {
            background: var(--text-main);
            color: #fff;
            shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .critic-wrapper { grid-column: 2; height: 40px; position: relative; display: flex; align-items: center; justify-content: center; }
        .critic-pill {
            background: #FEF2F2; border: 1px solid #FCA5A5; color: #DC2626;
            padding: 6px 20px; border-radius: 50px; font-weight: 700; font-size: 0.8em;
            z-index: 2; box-shadow: 0 4px 6px rgba(220, 38, 38, 0.1);
            display: flex; align-items: center; gap: 8px;
        }
        .vertical-line { position: absolute; height: 100%; width: 2px; background: #E2E8F0; z-index: 1; }
        .hidden-space { height: 30px; grid-column: 2; position: relative; }
        .hidden-space .vertical-line { left: 50%; transform: translateX(-50%); }

        /* Connectors */
        .gov-connector { position: absolute; left: -32px; width: 32px; height: 2px; background: #475569; z-index: 0; }
        .c-1 { top: 140px; } /* Points to Executive */
        .c-2 { top: 380px; } /* Points to Swarm */
        .gov-connector::before { content: '●'; color: #475569; font-size: 10px; position: absolute; left: -4px; top: -9px; }
        
        .routing-badge {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--infra-slate);
            color: #fff;
            font-size: 0.65em;
            font-weight: 700;
            padding: 3px 12px;
            border-radius: 20px;
            text-transform: uppercase;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            z-index: 10;
            display: flex;
            align-items: center;
            gap: 5px;
            letter-spacing: 0.5px;
        }

        /* NEW: Context Handshake Animation (Spine to Layer) */
        .context-handshake {
            position: absolute;
            left: -32px; /* Bridges the 30px grid gap */
            top: 50%;
            margin-top: -1px;
            width: 32px;
            height: 6px;
            display: flex;
            align-items: center;
            z-index: 10;
            pointer-events: none;
        }
        
        .ch-line {
            width: 100%;
            height: 1px;
            background: rgba(139, 92, 246, 0.3); /* Violet-400 faint track */
            position: relative;
            overflow: hidden;
        }
        
        .ch-packet {
            position: absolute;
            top: 0;
            left: 0;
            width: 15px;
            height: 100%;
            background: linear-gradient(90deg, transparent, #8b5cf6, transparent); /* Violet pulse */
            animation: flowRight 2s linear infinite;
        }
        
        .ch-dot {
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: #8b5cf6;
            position: absolute;
            left: -2px;
            box-shadow: 0 0 6px rgba(139, 92, 246, 0.8);
        }

        @keyframes flowRight {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
        }

        /* SECTOR STACK STYLES */
        .stack-container {
            display: flex;
            flex-direction: column;
            gap: 16px;
            max-width: 900px;
            width: 100%;
            margin: 0 auto;
        }
        .stack-layer {
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            display: grid;
            grid-template-columns: 200px 1fr;
            gap: 20px;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }
        .stack-layer:hover {
            transform: scale(1.02) translateY(-2px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.08);
            z-index: 10;
            border-color: #cbd5e1;
        }
        .layer-bg-icon {
            position: absolute;
            right: -20px;
            bottom: -30px;
            opacity: 0.03;
            transform: rotate(-15deg) scale(1);
            transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            pointer-events: none;
            z-index: 0;
        }
        .stack-layer:hover .layer-bg-icon {
            transform: rotate(0deg) scale(1.1) translateY(-10px);
            opacity: 0.08;
            right: 10px;
        }
        .layer-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            border-right: 1px dashed #e2e8f0;
            padding-right: 20px;
            position: relative;
            z-index: 1;
        }
        .layer-title { font-size: 0.9em; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; }
        .layer-sub { font-size: 0.75em; color: #64748b; margin-top: 4px; }
        .sector-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            position: relative;
            z-index: 1;
        }
        .sector-chip {
            font-size: 0.75em;
            font-weight: 600;
            padding: 6px 12px;
            border-radius: 6px;
            background: rgba(248, 250, 252, 0.8);
            border: 1px solid #f1f5f9;
            color: #475569;
            transition: all 0.2s;
            cursor: default;
            backdrop-filter: blur(4px);
        }
        .sector-chip:hover {
            background: #fff;
            transform: translateY(-1px) scale(1.05);
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        /* TMT STACK COLORS & HOVER GLOWS */
        .l-front { border-left: 4px solid #7c3aed; } 
        .l-front .sector-chip:hover { color: #6d28d9; border-color: #a78bfa; box-shadow: 0 0 15px rgba(124, 58, 237, 0.15); } 
        
        .l-serv { border-left: 4px solid #f59e0b; } 
        .l-serv .sector-chip:hover { color: #b45309; border-color: #fcd34d; box-shadow: 0 0 15px rgba(245, 158, 11, 0.15); } 
        
        .l-vert { border-left: 4px solid #10b981; } 
        .l-vert .sector-chip:hover { color: #047857; border-color: #34d399; box-shadow: 0 0 15px rgba(16, 185, 129, 0.15); } 
        
        .l-horiz { border-left: 4px solid #3b82f6; } 
        .l-horiz .sector-chip:hover { color: #1d4ed8; border-color: #60a5fa; box-shadow: 0 0 15px rgba(59, 130, 246, 0.15); } 
        
        .l-cloud { border-left: 4px solid #06b6d4; } 
        .l-cloud .sector-chip:hover { color: #0e7490; border-color: #22d3ee; box-shadow: 0 0 15px rgba(6, 182, 212, 0.15); } 
        
        .l-hard { border-left: 4px solid #64748b; } 
        .l-hard .sector-chip:hover { color: #334155; border-color: #94a3b8; box-shadow: 0 0 15px rgba(100, 116, 139, 0.15); } 

      `}</style>

      {/* Top Toggle Navigation - Polished Master Component Header */}
      {!hideNav && (
        <div className="pt-8 px-6 pb-2 flex flex-col items-center justify-center bg-white border-b border-slate-100 shadow-sm z-10 sticky top-0">
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2">
              <LayoutDashboard size={12} /> Master Component
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              System{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Design.
              </span>
            </h1>
          </div>

          <div className="bg-slate-100 p-1.5 rounded-xl inline-flex relative mb-6 border border-slate-200">
            {/* Animated Background Pill */}
            <div
              className={`absolute top-1.5 bottom-1.5 w-[180px] bg-white rounded-lg shadow-sm transition-all duration-300 ease-out ${
                view === "architecture" ? "left-[186px]" : "left-1.5"
              }`}
            ></div>

            <button
              onClick={() => setView("overview")}
              className={`relative z-10 w-[180px] py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
                view === "overview"
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <LayoutTemplate
                size={14}
                className={
                  view === "overview" ? "text-blue-500" : "text-slate-400"
                }
              />
              Protocol Overview
            </button>
            <button
              onClick={() => setView("architecture")}
              className={`relative z-10 w-[180px] py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
                view === "architecture"
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Cpu
                size={14}
                className={
                  view === "architecture" ? "text-indigo-500" : "text-slate-400"
                }
              />
              System Architecture
            </button>
          </div>
        </div>
      )}

      <div className="protocol-body">
        {view === "overview" ? (
          <div className="main-wrapper animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* HERO BANNER */}
            <div className="context-banner">
              <div className="cb-visual">
                <div className="grid-floor"></div>
                <div className="graph-container">
                  <div className="g-link l1"></div>
                  <div className="g-link l2"></div>
                  <div className="g-link l3"></div>
                  <div className="g-link l4"></div>
                  <div className="g-link l5"></div>
                  <div className="g-link l6"></div>

                  <div className="g-node n1"></div>
                  <div className="g-node n2"></div>
                  <div className="g-node n3"></div>
                  <div className="g-node n4"></div>
                  <div className="g-node n5"></div>
                  <div className="g-node n6"></div>
                  <div className="g-node n7"></div>
                  <div className="g-node n8"></div>
                  <div className="g-node n9"></div>
                  <div className="g-node n10"></div>
                </div>
                <div className="wave-label">
                  <div className="live-dot"></div> Live Context Flux
                </div>
              </div>
              <div className="cb-content">
                <div className="cb-label">The Orchestration Engine</div>
                <h1>
                  Frontier Intelligence. <br />
                  Native to Your Workflows.{" "}
                  <span
                    className="highlight-flux"
                    key={dynamicWord}
                    id="dynamic-word"
                  >
                    {dynamicWord}
                  </span>
                </h1>
                <p>
                  Orchestrate frontier intelligence into a strategic workforce
                  that deeply understands your domain, workflows, and DNA to
                  drive an unfair advantage.
                </p>

                <div
                  className="cta-box"
                  onClick={() => {
                    if (onEnter) onEnter();
                    else setView("architecture");
                  }}
                >
                  <div className="cta-text">Enter the Agentic System</div>
                  <div className="cta-arrow">➞</div>
                </div>
              </div>
            </div>

            {/* STRATEGIC INQUIRY TICKER */}
            <div className="thought-ticker">
              <div className="tt-label">Strategic Inquiry</div>
              <div className="tt-content animate-thought" key={thoughtIndex}>
                "{STRATEGIC_THOUGHTS[thoughtIndex]}"
              </div>
            </div>

            {/* TRANSITION: NARRATIVE BRIDGE */}
            <div className="solution-bridge">
              <h3 className="text-xl font-bold mb-4">
                Orchestration of Intelligence
              </h3>
              <p className="text-slate-500">
                Orchestrate a{" "}
                <span className="font-bold text-slate-900">
                  frontier multi-agentic system
                </span>{" "}
                → configured for{" "}
                <span className="font-bold text-slate-900">
                  strategy for tech-focused Enterprises
                </span>{" "}
                → operated on{" "}
                <span className="font-bold text-slate-900">
                  firm-specific Context
                </span>
                .
              </p>
            </div>

            {/* TOP VISUAL: 3-STAGE MAP */}
            <div className="transformation-map">
              <div className="stage-node node-engine">
                <div className="text-4xl mb-4">🧠</div>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--c-engine)" }}
                >
                  Stage 1: The Engine
                </div>
                <div className="text-xl font-black mb-6">
                  Frontier Multi-Agentic System
                </div>
                <div className="w-full space-y-2">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-left">
                    🔎 Deep Research Agent
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-left">
                    🧮 Data Analysis Agent
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-left">
                    ✍️ Visualization Agent
                  </div>
                </div>
              </div>
              <div className="map-arrow">➞</div>
              <div className="stage-node node-core">
                <div className="text-4xl mb-4">💎</div>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--c-core)" }}
                >
                  Stage 2: The Domain
                </div>
                <div className="text-xl font-black mb-6">Configured</div>
                <div className="w-full space-y-2">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm font-bold text-left">
                    1. Strategy Function Expertise
                  </div>
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm font-bold text-left">
                    2. Tech Sector Fluency
                  </div>
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm font-bold text-left">
                    3. Domain Workflows (PE)
                  </div>
                </div>
              </div>
              <div className="map-arrow">➞</div>
              <div className="stage-node node-client">
                <div className="text-4xl mb-4">🚀</div>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--c-client)" }}
                >
                  Stage 3: The Context
                </div>
                <div className="text-xl font-black mb-6">Institutional DNA</div>
                <div className="w-full space-y-2">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-medium text-left">
                    📋 Firm Mandates
                  </div>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-medium text-left">
                    ⚙️ Internal Systems
                  </div>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-medium text-left">
                    🎨 Custom Formats
                  </div>
                </div>
              </div>
            </div>

            {/* RESTORED & UPDATED: Deep Dive Details for Three Parts (Moved to Protocol Overview) */}
            <div className="deep-dive-section">
              <div className="vertical-spine"></div>

              {/* CARD 1: THE ENGINE */}
              <div className="detail-row">
                <div className="dd-spine-node">
                  <div className="node-circle nd-1">01</div>
                </div>
                <div className="detail-card">
                  <div className="top-bar-engine"></div>
                  <div className="card-body">
                    <div className="narrative-col">
                      <div className="d-header">
                        <div className="d-icon">🧠</div>
                        <div className="d-title">
                          Frontier Multi-Agentic System
                        </div>
                      </div>
                      <div className="d-desc">
                        We harness the raw power of multi-model Frontier AI.
                        Instead of a generic chatbot, we deploy a "Cognitive
                        Supply Chain"—orchestrating specialized agents that
                        route tasks to the best model for the job.
                      </div>
                    </div>
                    <div className="specs-col">
                      <div className="specs-title">SYSTEM SPECIFICATIONS</div>
                      <ul className="spec-list">
                        <li className="spec-item">
                          <span className="spec-icon">⚡</span>
                          <div className="spec-content">
                            <strong>Smart Routing</strong>
                            <span>
                              Dispatches math to Python, writing to Claude,
                              reasoning to o1.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">🛡️</span>
                          <div className="spec-content">
                            <strong>Critic/QA Loop</strong>
                            <span>
                              Hostile agent layer that fact-checks output before
                              delivery.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">📚</span>
                          <div className="spec-content">
                            <strong>Context Mastery</strong>
                            <span>
                              Synthesizes 500+ documents simultaneously.
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2: CONFIGURED DOMAIN */}
              <div className="detail-row">
                <div className="dd-spine-node">
                  <div className="node-circle nd-2">02</div>
                </div>
                <div className="detail-card">
                  <div className="top-bar-core"></div>
                  <div className="card-body">
                    <div className="narrative-col">
                      <div className="d-header">
                        <div className="d-icon">💎</div>
                        <div className="d-title">Configured Domain</div>
                      </div>
                      <div className="d-desc">
                        We discipline the AI with deep vertical logic. The
                        system comes pre-loaded with the methodology of a
                        top-tier strategy firm and the specific economic physics
                        of the Tech Sector.
                      </div>
                    </div>
                    <div className="specs-col">
                      <div className="specs-title">DOMAIN CONFIGURATION</div>
                      <ul className="spec-list">
                        <li className="spec-item">
                          <span className="spec-icon">♟️</span>
                          <div className="spec-content">
                            <strong>Strategy Problems</strong>
                            <span>
                              Market Sizing, Benchmarking, GTM Planning.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">☁️</span>
                          <div className="spec-content">
                            <strong>Tech Sector Business Models</strong>
                            <span>
                              SaaS Economics, Cloud CAPEX, AI Stack layers.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">👔</span>
                          <div className="spec-content">
                            <strong>PE/IB/GCC Domain Workflows</strong>
                            <span>
                              Diligence reports, Deal sourcing, Innovation
                              scouts.
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 3: INSTITUTIONAL DNA */}
              <div className="detail-row">
                <div className="dd-spine-node">
                  <div className="node-circle nd-3">03</div>
                </div>
                <div className="detail-card">
                  <div className="top-bar-client"></div>
                  <div className="card-body">
                    <div className="narrative-col">
                      <div className="d-header">
                        <div className="d-icon">🚀</div>
                        <div className="d-title">Institutional DNA</div>
                      </div>
                      <div className="d-desc">
                        The final activation layer. The system connects to your
                        internal data lake and risk mandates, transforming a
                        generic "good answer" into the "right answer for your
                        firm."
                      </div>
                    </div>
                    <div className="specs-col">
                      <div className="specs-title">
                        FIRM CONTEXT INTEGRATION
                      </div>
                      <ul className="spec-list">
                        <li className="spec-item">
                          <span className="spec-icon">📋</span>
                          <div className="spec-content">
                            <strong>Firm Strategic Mandates</strong>
                            <span>
                              Alignment with Growth, Innovation, &
                              Transformation goals.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">⚙️</span>
                          <div className="spec-content">
                            <strong>Internal Systems & Data</strong>
                            <span>
                              Secure connection to Deal History &
                              Anti-Portfolio.
                            </span>
                          </div>
                        </li>
                        <li className="spec-item">
                          <span className="spec-icon">🔒</span>
                          <div className="spec-content">
                            <strong>Sovereign Security</strong>
                            <span>
                              Air-gapped context that never trains the public
                              model.
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : view === "sectors" ? (
          <div className="main-wrapper animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
            {/* Re-using Sectors view for headless embedding */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 text-[#0F172A]">
                Full-Spectrum TMT{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
                  Conviction.
                </span>
              </h1>
              <p className="text-lg text-[#64748B] max-w-3xl mx-auto">
                Frontier underwrites the{" "}
                <strong>Economic Physics of Global Tech</strong>. From the CapEx
                of sub-sea cables to the LTV/CAC of vertical SaaS, our agents
                are pre-trained on the unit economics of the entire{" "}
                <strong>TMT Asset Class</strong>.
              </p>
            </div>

            <div className="stack-container">
              {SECTOR_LAYERS.map((layer) => (
                <div key={layer.id} className={`stack-layer ${layer.id}`}>
                  {/* Kinetic Background Icon */}
                  <div className={`layer-bg-icon ${layer.iconColor}`}>
                    <layer.icon size={240} strokeWidth={1} />
                  </div>

                  <div className="layer-info">
                    <div className={`layer-title ${layer.colorClass}`}>
                      {layer.title}
                    </div>
                    <div className="layer-sub">{layer.sub}</div>
                  </div>
                  <div className="sector-grid">
                    {layer.chips.map((s, i) => (
                      <div key={i} className="sector-chip">
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="main-wrapper animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
            <div className="hero text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 text-[#0F172A]">
                Agentic System for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] to-[#D97706]">
                  Intelligence Orchestration
                </span>
              </h1>
              <p className="text-lg text-[#64748B] max-w-3xl mx-auto">
                Orchestrate a <strong>frontier multi-agentic system</strong> →
                configured for <strong>deep strategy problems</strong> → for{" "}
                <strong>Tech Sector-focused Enterprises</strong> (PE/IB/GCC
                workflows) → operated on firm's{" "}
                <strong>Institutional DNA</strong>.
              </p>
            </div>

            <div className="arch-wrapper w-full">
              <div className="diagram-grid">
                {/* UPDATED: Neural Ledger Memory Spine */}
                <div className="memory-spine">
                  <div className="spine-header">Institutional Memory</div>

                  <div className="spine-node">
                    <div className="sn-dot">
                      <div className="sn-pulse"></div>
                    </div>
                    <div className="sn-label">
                      Deal
                      <br />
                      History
                    </div>
                  </div>
                  <div className="spine-node">
                    <div className="sn-dot">
                      <div
                        className="sn-pulse"
                        style={{ animationDelay: "0.5s" }}
                      ></div>
                    </div>
                    <div className="sn-label">
                      Firm
                      <br />
                      Memos
                    </div>
                  </div>
                  <div className="spine-node">
                    <div className="sn-dot">
                      <div
                        className="sn-pulse"
                        style={{ animationDelay: "1s" }}
                      ></div>
                    </div>
                    <div className="sn-label">
                      Risk
                      <br />
                      Mandates
                    </div>
                  </div>
                  <div className="spine-node">
                    <div className="sn-dot">
                      <div
                        className="sn-pulse"
                        style={{ animationDelay: "1.5s" }}
                      ></div>
                    </div>
                    <div className="sn-label">
                      SaaS
                      <br />
                      Heuristics
                    </div>
                  </div>
                  <div
                    className="spine-node"
                    style={{ marginTop: "auto", marginBottom: "20px" }}
                  >
                    <Network size={16} className="text-violet-400" />
                  </div>
                </div>

                <div className="layer-section layer-executive">
                  {/* Handshake: Injecting Context */}
                  <div className="context-handshake" style={{ top: "30%" }}>
                    <div className="ch-dot"></div>
                    <div className="ch-line">
                      <div
                        className="ch-packet"
                        style={{ animationDelay: "0s" }}
                      ></div>
                    </div>
                  </div>

                  <div className="layer-header">
                    <span className="layer-badge badge-exec">Layer 3</span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: "var(--executive-gold)",
                      }}
                    >
                      Strategic Orchestrators
                    </span>
                    <span className="layer-desc">Engagement Managers</span>
                  </div>
                  <div className="exec-group-container">
                    <div className="exec-column">
                      <div className="exec-header">Private Equity</div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">👔</span> Deal Sourcing
                      </div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">🔎</span> Due Diligence
                      </div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">📈</span> Value Creation
                      </div>
                    </div>
                    <div className="exec-column">
                      <div className="exec-header">Enterprise Strategy</div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">♟️</span> Corp. Strategy
                      </div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">🚀</span> GTM Strategy
                      </div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">🤝</span> M&A Principal
                      </div>
                    </div>
                    <div className="exec-column">
                      <div className="exec-header">GCC & Innovation</div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">💡</span> Innovation Hub
                      </div>
                      <div className="agent-card card-exec">
                        <span className="icon-exec">🧪</span> Pilot Execution
                      </div>
                    </div>
                  </div>
                </div>

                <div className="governance-sidebar">
                  <div className="gov-connector c-1"></div>
                  <div className="gov-connector c-2"></div>

                  <div className="gov-icon-large">🛠️</div>
                  <div className="gov-title">Meta-Agent</div>
                  <div className="gov-desc">
                    Agents that create, evaluate, and modify other agents.
                  </div>

                  <div className="tmt-frameworks text-left w-full">
                    <div style={{ marginBottom: "12px" }}>
                      <h5 style={{ marginBottom: "2px" }}>Fabrication</h5>
                      <div
                        style={{
                          fontSize: "0.75em",
                          color: "#CBD5E1",
                          lineHeight: "1.4",
                        }}
                      >
                        Compiles specialized agents on-demand.
                      </div>
                    </div>

                    <div style={{ marginBottom: "12px" }}>
                      <h5 style={{ marginBottom: "2px" }}>
                        Enforced Logic (DNA)
                      </h5>
                      <div
                        style={{
                          fontSize: "0.75em",
                          color: "#CBD5E1",
                          marginBottom: "4px",
                          lineHeight: "1.4",
                        }}
                      >
                        Injects mandatory governance protocols.
                      </div>
                      <ul className="text-slate-400 text-xs list-disc pl-4">
                        <li>Sector: SaaS & AI Stack business logic</li>
                        <li>Risk: Firm mandates and guardrails</li>
                        <li>UX: Standardization of output & design</li>
                      </ul>
                    </div>

                    <div>
                      <h5 style={{ marginBottom: "2px" }}>Live Refactoring</h5>
                      <div
                        style={{
                          fontSize: "0.75em",
                          color: "#CBD5E1",
                          lineHeight: "1.4",
                        }}
                      >
                        Propagates model upgrades across the stack.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="critic-wrapper">
                  <div className="vertical-line"></div>
                  <div className="critic-pill">
                    ⚡ Logic & Metric Validity Loop
                  </div>
                </div>

                <div className="layer-section layer-swarm">
                  {/* Handshake: Injecting Context */}
                  <div className="context-handshake">
                    <div className="ch-dot"></div>
                    <div className="ch-line">
                      <div
                        className="ch-packet"
                        style={{ animationDelay: "0.8s" }}
                      ></div>
                    </div>
                  </div>

                  <div className="layer-header">
                    <span className="layer-badge badge-swarm">Layer 2</span>
                    <span
                      style={{ fontWeight: 700, color: "var(--tech-blue)" }}
                    >
                      Functional Expert Swarm
                    </span>
                    <span className="layer-desc">Parallel Execution Units</span>
                  </div>
                  <div className="swarm-grid">
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">📊</span> Market Sizing
                    </div>
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">⚔️</span> Competitive
                      Benchmarking
                    </div>
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">🏢</span> Company Profiling
                    </div>
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">🛡️</span> Commercial DD
                    </div>
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">🧩</span> M&A Synergy
                    </div>
                    <div className="agent-card card-swarm">
                      <span className="icon-swarm">🖥️</span> Dashboard UI
                    </div>
                  </div>
                </div>

                <div className="hidden-space">
                  <div className="vertical-line"></div>
                </div>

                <div className="layer-section layer-foundation">
                  {/* Handshake: Injecting Context */}
                  <div className="context-handshake">
                    <div className="ch-dot"></div>
                    <div className="ch-line">
                      <div
                        className="ch-packet"
                        style={{ animationDelay: "1.5s" }}
                      ></div>
                    </div>
                  </div>

                  <div className="routing-badge">⚙️ Smart Routing Engine</div>
                  <div className="layer-header">
                    <span className="layer-badge badge-found">Layer 1</span>
                    <span
                      style={{ fontWeight: 700, color: "var(--infra-slate)" }}
                    >
                      Task-Optimized Intelligence Grid
                    </span>
                    <span className="layer-desc">
                      Smart Routing: Generative • Predictive • Analytical
                    </span>
                  </div>
                  <div className="found-grid">
                    <div className="agent-card card-found">
                      <span className="icon-found">🧠</span>
                      <strong>Deep Research</strong>
                      <span className="found-sub">
                        Synthesis Engine (Agentic)
                      </span>
                    </div>
                    <div className="agent-card card-found">
                      <span className="icon-found">🧮</span>
                      <strong>Data Analysis</strong>
                      <span className="found-sub">
                        Quant Engine (Predictive)
                      </span>
                    </div>
                    <div className="agent-card card-found">
                      <span className="icon-found">✍️</span>
                      <strong>Content Gen</strong>
                      <span className="found-sub">
                        Creative Engine (Generative)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* REMOVED: Moat Section (The Cognitive Advantage) as requested */}
          </div>
        )}
      </div>
    </div>
  );
};

// --- NEW COMPONENT: INTELLIGENCE STACK VIEW (CONSOLIDATION A) ---
const IntelligenceStackView = () => {
  const [activeTab, setActiveTab] = useState("sector-intelligence"); // 'sector-intelligence' | 'sovereign-stack'

  return (
    <div className="w-full h-full flex flex-col bg-slate-50">
      {/* Header / Toggle Container */}
      <div className="pt-8 px-6 pb-2 flex flex-col items-center justify-center bg-white border-b border-slate-100 shadow-sm z-10 sticky top-0">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2">
            <Database size={12} /> Master Component
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Intelligence{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
              Stack.
            </span>
          </h1>
        </div>

        <div className="bg-slate-100 p-1.5 rounded-xl inline-flex relative mb-6 border border-slate-200">
          {/* Animated Background Pill */}
          <div
            className={`absolute top-1.5 bottom-1.5 w-[160px] bg-white rounded-lg shadow-sm transition-all duration-300 ease-out ${
              activeTab === "sovereign-stack" ? "left-[166px]" : "left-1.5"
            }`}
          ></div>

          <button
            onClick={() => setActiveTab("sector-intelligence")}
            className={`relative z-10 w-[160px] py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
              activeTab === "sector-intelligence"
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <GanttChartSquare
              size={14}
              className={
                activeTab === "sector-intelligence"
                  ? "text-violet-500"
                  : "text-slate-400"
              }
            />
            Sector Intelligence
          </button>
          <button
            onClick={() => setActiveTab("sovereign-stack")}
            className={`relative z-10 w-[160px] py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
              activeTab === "sovereign-stack"
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Server
              size={14}
              className={
                activeTab === "sovereign-stack"
                  ? "text-emerald-500"
                  : "text-slate-400"
              }
            />
            Sovereign Stack
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        {activeTab === "sector-intelligence" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 h-full">
            {/* Reusing SystemArchitectureCombined in headless mode for Sectors */}
            <SystemArchitectureCombined defaultView="sectors" hideNav={true} />
          </div>
        )}

        {activeTab === "sovereign-stack" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <SovereignStackView />
          </div>
        )}
      </div>
    </div>
  );
};

// --- PRIVATE EQUITY PRACTICE: PILLAR 3 (EXECUTION) ---
// REFACTORED: Formerly MissionControl
const PE_ControlPlane = ({ onViewSample, onWorkflowClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);
  const [cardMetrics, setCardMetrics] = useState({ width: 0, gap: 20 });
  const [visibleCards, setVisibleCards] = useState(1);

  // Measure card width and visible count on mount/resize
  useEffect(() => {
    const updateMetrics = () => {
      if (scrollContainerRef.current) {
        const containerWidth = scrollContainerRef.current.offsetWidth;
        // Determine visible cards based on breakpoints (approximate)
        let visible = 1;
        if (window.innerWidth >= 768) visible = 2; // Adjusted tablet to 2 for better spacing
        if (window.innerWidth >= 1200) visible = 4; // Adjusted desktop to 4 as requested

        // Calculate card width: (Container Width - (Gap * (Visible - 1))) / Visible
        const gap = 20; // 20px gap (gap-5)
        const width = (containerWidth - gap * (visible - 1)) / visible;

        setCardMetrics({ width, gap });
        setVisibleCards(visible);
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const maxIndex = Math.max(0, WORKFLOWS.length - visibleCards);

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Strategic Ledger Data (Institutional Memory)
  const STRATEGIC_LEDGER = [
    {
      id: 8,
      asset: "PLM Landscape and Cosmetics R&D",
      stage: "Sourcing",
      status: "Ready for Review",
      hilAction: "Review",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Jan 12",
      agents: ["market-map", "sourcing-catalyst"],
      link: "https://gemini.google.com/share/9b17bae72de7",
      artifact: "Vendor Landscape Assessment",
    },
    {
      id: 7,
      asset: "Next-gen Defense",
      stage: "Strategy",
      status: "Ready for Review",
      hilAction: "Approve Thesis",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Jan 03",
      agents: ["market-map", "sourcing-catalyst"],
      link: "https://gemini.google.com/share/b7ee80ec733f",
      artifact: "Thesis Brief",
    },
    {
      id: 3,
      asset: "Agentic Commerce",
      stage: "Strategy",
      status: "Needs Context",
      hilAction: "Confirm TAM Assumptions",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Jan 01",
      agents: ["commercial-dd", "tech-dd"],
      artifact: "Sector Playbook",
    },
    {
      id: 6,
      asset: "Cloudera",
      stage: "Diligence",
      status: "Assumptions Validated",
      hilAction: "Validation Complete",
      statusColor: "text-emerald-600",
      dotColor: "bg-emerald-500",
      date: "Dec 24",
      agents: ["commercial-dd", "tech-dd"],
      link: "https://gemini.google.com/share/ff5734fd29ec",
      artifact: "Draft IC Memo",
    },
    {
      id: 2,
      asset: "Utility Tech",
      stage: "Strategy",
      status: "Ready for Review",
      hilAction: "Approve Thesis",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Dec 19",
      agents: ["market-map", "sourcing-catalyst"],
      link: "https://gemini.google.com/share/04b56b506565",
      artifact: "Market Map & Landscape",
    },
    {
      id: 201,
      asset: "Utility Tech",
      stage: "Sourcing",
      status: "Needs Context",
      hilAction: "Review Target List",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Dec 19",
      agents: ["market-map"],
      link: "https://gemini.google.com/share/92257f35484b",
      artifact: "Target List (Long)",
    },
    {
      id: 1,
      asset: "Concentrix",
      stage: "Value",
      status: "Needs Context",
      hilAction: "Select Synergy Targets",
      statusColor: "text-blue-600",
      dotColor: "bg-blue-500",
      date: "Dec 17",
      agents: ["commercial-dd", "ai-transform"],
      artifact: "Value Creation Plan",
    },
    {
      id: 4,
      asset: "Getty Images",
      stage: "Diligence",
      status: "Trace Codified",
      hilAction: "Log Archived",
      statusColor: "text-slate-500",
      dotColor: "bg-slate-400",
      date: "Dec 08",
      agents: ["tech-dd", "compliance-officer"],
      artifact: "Transformation Blueprint",
    },
    {
      id: 5,
      asset: "JetBrains",
      stage: "Exit",
      status: "Assumptions Validated",
      hilAction: "Validation Complete",
      statusColor: "text-emerald-600",
      dotColor: "bg-emerald-500",
      date: "Dec 01",
      agents: ["ai-transform", "exit-ai"],
      link: "https://gemini.google.com/share/49236fdfa40c",
      artifact: "Equity Story",
    },
  ];

  const getStageStyle = (stage) => {
    switch (stage) {
      case "Strategy":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Sourcing":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "Diligence":
        return "bg-violet-50 text-violet-700 border-violet-200";
      case "Value":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Exit":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-600">
              <Rocket size={20} />
            </div>
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
              Launch Workstream
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`p-2 rounded-full border transition-all ${
                currentIndex === 0
                  ? "border-slate-100 text-slate-300 cursor-not-allowed"
                  : "border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm hover:border-slate-300"
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className={`p-2 rounded-full border transition-all ${
                currentIndex >= maxIndex
                  ? "border-slate-100 text-slate-300 cursor-not-allowed"
                  : "border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm hover:border-slate-300"
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="overflow-hidden" ref={scrollContainerRef}>
          <div
            className="flex gap-5 transition-transform duration-500 ease-out will-change-transform"
            style={{
              transform: `translateX(-${
                currentIndex * (cardMetrics.width + cardMetrics.gap)
              }px)`,
            }}
          >
            {WORKFLOWS.map((wf) => (
              <div
                key={wf.id}
                onClick={() => onWorkflowClick && onWorkflowClick(wf)}
                style={{ width: `${cardMetrics.width}px`, flex: "0 0 auto" }}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all flex flex-col h-full min-h-[240px] relative shrink-0 cursor-pointer group hover:border-indigo-300 hover:shadow-md active:scale-[0.98]"
              >
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`p-3 rounded-lg bg-slate-50 transition-colors ${
                      wf.color.split(" ")[1] || ""
                    }`}
                  >
                    <wf.icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                  {wf.stage}
                </div>
                <h3 className="font-bold text-slate-900 mb-2 text-base">
                  {wf.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Bars */}
        <div className="flex justify-center gap-2 mt-8">
          {WORKFLOWS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-8 bg-slate-800" : "w-2 bg-slate-200"
              }`}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-600">
              <BookOpen size={20} />
            </div>
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
              Strategic Decision Ledger
            </h2>
          </div>
          <button className="text-xs font-medium text-slate-400 hover:text-indigo-600 transition-colors">
            View Full Archive
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4 font-bold w-[20%]">Target Asset</th>
                <th className="px-6 py-4 font-bold w-[15%]">Workstream</th>
                <th className="px-6 py-4 font-bold w-[15%]">Agents Used</th>
                <th className="px-6 py-4 font-bold w-[25%]">
                  Partner Alignment (HIL)
                </th>
                <th className="px-6 py-4 font-bold text-right w-[25%]">
                  Strategic Artifact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STRATEGIC_LEDGER.map((item, index) => {
                // Removed isUrgent / isLive logic to standardize appearance

                return (
                  <tr
                    key={item.id}
                    className="transition-all duration-200 group cursor-pointer hover:bg-slate-50"
                  >
                    <td className="px-6 py-4">
                      <span className="font-bold text-sm text-slate-900">
                        {item.asset}
                      </span>
                      <span className="block text-[10px] mt-0.5 text-slate-400">
                        {item.date}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded border ${getStageStyle(
                          item.stage
                        )}`}
                      >
                        {item.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex -space-x-2">
                        {item.agents.map((agentId, i) => {
                          // Use the hydration helper to get the exact agent configuration
                          const agent = getAgentById(agentId);
                          return (
                            <div
                              key={i}
                              className={`w-7 h-7 rounded-lg ${agent.bg} border border-white flex items-center justify-center shadow-sm relative z-10 hover:z-20 hover:scale-110 transition-transform cursor-help`}
                              title={agent.name}
                            >
                              <Bot
                                size={14}
                                className={agent.color.replace(
                                  "text-",
                                  "text-"
                                )}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {item.isProcessing ? (
                        <span className="text-[10px] font-bold text-indigo-500 flex items-center gap-1.5 animate-pulse">
                          <Activity className="w-3 h-3 animate-spin" /> Live
                          Processing...
                        </span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`}
                          ></div>
                          <span
                            className={`text-xs font-bold ${item.statusColor} tracking-tight`}
                          >
                            {item.hilAction || item.status}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.artifact ? (
                          <a
                            href={item.link || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center justify-end gap-3 group/link ${
                              !item.link
                                ? "pointer-events-none opacity-50"
                                : "hover:opacity-100"
                            }`}
                          >
                            <span className="text-xs font-bold transition-colors text-right text-slate-500 group-hover/link:text-indigo-600">
                              {item.artifact}
                            </span>
                            <div className="p-1.5 rounded-md border transition-all shadow-sm bg-white border-slate-200 text-slate-400 group-hover/link:border-indigo-200 group-hover/link:text-indigo-600 group-hover/link:bg-indigo-50">
                              <FileText size={14} />
                            </div>
                          </a>
                        ) : (
                          <div className="w-8"></div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

// --- HELPER: AGENT HYDRATION ---
// Resolves raw Agent IDs (e.g., 'market-map') to full Agent objects from the registry
const getAgentById = (id) => {
  return (
    AGENTS.find((a) => a.id === id) || {
      name: "System Agent",
      role: "Automated Process",
      category: "System",
      color: "text-slate-500",
      bg: "bg-slate-100",
      fill: "fill-slate-500",
    }
  );
};

// --- NEW COMPONENT: WORKSTREAM DETAIL MODAL ---
const WorkstreamDetailModal = ({ workflow, onClose }) => {
  const [mandate, setMandate] = useState("");
  const [status, setStatus] = useState("idle"); // idle, processing, active
  const [isDragging, setIsDragging] = useState(false);
  const [dataRoomAccess, setDataRoomAccess] = useState(false);

  if (!workflow) return null;

  // Extract color theme from workflow props (e.g., "bg-indigo-50 text-indigo-600")
  const themeColorClass = workflow.color
    ? workflow.color.split(" ")[1]
    : "text-slate-600"; // "text-indigo-600"
  const themeBgClass = workflow.color
    ? workflow.color.split(" ")[0]
    : "bg-slate-50";
  const themeBorderClass = themeBgClass
    .replace("bg-", "border-")
    .replace("50", "200");

  // Get unique agents assigned to this workflow
  const uniqueAgentIds = [...new Set(workflow.steps.map((s) => s.agentId))];
  const assignedAgents = uniqueAgentIds.map((id) => getAgentById(id));

  const handleInitialize = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("active");
    }, 1500);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    // Visual feedback only for prototype
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div
              className={`p-3 rounded-xl border ${themeBorderClass} ${themeBgClass} ${themeColorClass} shadow-sm h-fit`}
            >
              <workflow.icon size={24} />
            </div>
            <div>
              <div
                className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${themeColorClass}`}
              >
                {workflow.stage} Mandate
              </div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">
                {workflow.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {status === "active" ? (
            <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 relative">
                <div className="absolute inset-0 border-2 border-emerald-500 rounded-full animate-ping-slow opacity-20"></div>
                <CheckCircle2 size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Swarm Activated
              </h3>
              <p className="text-sm text-slate-500 max-w-xs mb-6">
                Context injected. Agents are now executing the{" "}
                <span className="font-bold text-slate-700">
                  {workflow.title}
                </span>{" "}
                mandate.
              </p>
              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-100 text-slate-600 font-bold text-sm rounded-lg hover:bg-slate-200 transition-colors"
              >
                View Live Ledger
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* 1. Context Input & File Drop */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-2 block flex items-center gap-2">
                  <PenTool size={12} className="text-indigo-500" /> Strategic
                  Context
                </label>
                <div className="relative mb-3">
                  <textarea
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none h-32 mb-3"
                    placeholder="Describe the deal context, investment thesis, and key dynamics. The swarm will align to your strategic angle..."
                    value={mandate}
                    onChange={(e) => setMandate(e.target.value)}
                  ></textarea>

                  {/* File Drop Zone */}
                  <div
                    className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isDragging
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                  >
                    <div className="flex items-center gap-2 text-slate-400">
                      <Files size={16} />
                      <span className="text-xs font-medium">
                        Drop IMs or Excel models here
                      </span>
                    </div>
                  </div>
                </div>

                {/* Data Room Access Toggle */}
                <div
                  onClick={() => setDataRoomAccess(!dataRoomAccess)}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group ${
                    dataRoomAccess
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg transition-colors ${
                        dataRoomAccess
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-slate-100 text-slate-400 group-hover:text-slate-500"
                      }`}
                    >
                      <Database size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={`text-xs font-bold transition-colors ${
                          dataRoomAccess ? "text-emerald-900" : "text-slate-700"
                        }`}
                      >
                        Data Room Access
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Allow swarm to crawl VDR
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-9 h-5 rounded-full relative transition-colors duration-300 ${
                      dataRoomAccess ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                        dataRoomAccess ? "left-5" : "left-1"
                      }`}
                    ></div>
                  </div>
                </div>
              </div>

              {/* 2. Auto-Assign Section (Compact) */}
              <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Bot size={12} /> Auto-Assigned Swarm
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    {assignedAgents.length} Specialized Agents
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {assignedAgents.map((agent, i) => (
                    <div key={i} className="group relative">
                      <div
                        className={`w-8 h-8 rounded-lg ${agent.bg} border border-slate-100 flex items-center justify-center text-slate-600 hover:scale-110 transition-transform cursor-help`}
                      >
                        <Bot
                          size={14}
                          className={agent.color.replace("text-", "text-")}
                        />
                      </div>
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-[9px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                        {agent.name}
                      </div>
                    </div>
                  ))}
                  <div className="w-px h-6 bg-slate-200 mx-2"></div>
                  <div className="text-[10px] text-slate-400 italic">
                    optimized for {workflow.stage}
                  </div>
                </div>
              </div>

              {/* 3. Action */}
              <button
                onClick={handleInitialize}
                disabled={!mandate || status === "processing"}
                className={`w-full py-3 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-slate-800 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 ${
                  !mandate || status === "processing"
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {status === "processing" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>{" "}
                    Provisioning...
                  </>
                ) : (
                  <>
                    <Zap size={16} /> Initialize Mandate
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- PRIVATE EQUITY PRACTICE VIEW (THE CONTAINER) ---
const PrivateEquityPracticeView = ({
  onViewSample,
  onNavigate,
  initialPillar = "narrative",
}) => {
  const [activePillar, setActivePillar] = useState(initialPillar); // Default to narrative (Agentic PE) for Phase 1/2
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);

  const onAgentClick = (id) => setSelectedAgent(id);
  const peTools = [
    "CRM / Deal Cloud",
    "VDR / Datasite",
    "PitchBook / CapIQ",
    "News / Sanctions / ESG",
    "Portfolio ERP / HR",
    "O365 / GWS / Email",
  ];

  const coordinators = AGENTS.filter((a) => a.category === "Coordinator");
  const sourcing = AGENTS.filter((a) => a.category === "Sourcing");
  const diligence = AGENTS.filter((a) => a.category === "Diligence");
  const valueCreation = AGENTS.filter((a) => a.category === "Value Creation");
  const governance = AGENTS.filter((a) => a.category === "Governance");

  const isDark = activePillar === "narrative";

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col">
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto relative">
        {/* Floating Control Island - Reverted to Top Absolute Positioning */}
        <div className="absolute top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
          <div
            className={`pointer-events-auto p-1.5 rounded-full border flex items-center backdrop-blur-xl transition-all duration-500 ${
              isDark
                ? "bg-black/40 border-white/10"
                : "bg-white/80 border-slate-200 shadow-xl"
            }`}
          >
            {/* Tabs */}
            <div
              className={`flex rounded-full p-1 transition-colors duration-500 ${
                isDark ? "bg-white/5" : "bg-slate-100"
              }`}
            >
              {[
                {
                  id: "narrative",
                  label: "Agentic Private Equity",
                  icon: BookOpen,
                },
                { id: "workforce", label: "Agent Roster", icon: Users },
                { id: "execution", label: "Control Plane", icon: Activity },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePillar(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                    activePillar === tab.id
                      ? isDark
                        ? "bg-white/20 text-white shadow-sm"
                        : "bg-white text-indigo-600 shadow-sm"
                      : isDark
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <tab.icon size={12} />{" "}
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {activePillar === "narrative" && (
          <AgenticPE_NarrativeView
            onChangePillar={setActivePillar}
            onNavigate={onNavigate}
          />
        )}

        {activePillar === "workforce" && (
          <div className="min-h-[calc(100vh-140px)] flex flex-col justify-center p-6 pt-32 max-w-7xl mx-auto animate-in fade-in duration-500">
            <div className="flex flex-col items-center mb-10 text-center">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
                AI Agent Workforce for{" "}
                <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Private Equity
                </span>
              </h1>
            </div>

            <div className="flex gap-6 items-stretch relative">
              <div className="flex-1 flex flex-col gap-8 relative">
                {/* 1. COORDINATOR LAYER */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative z-10">
                  <div className="bg-violet-50/50 px-6 py-3 border-b border-violet-100 flex items-center gap-3">
                    <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg">
                      <GitMerge className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                        Coordinator Agents
                      </h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {coordinators.map((agent) => (
                        <ArchAgentCard
                          key={agent.id}
                          agent={agent}
                          onClick={onAgentClick}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. EXECUTION COLUMNS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 relative z-10">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full group hover:border-orange-300 transition-colors">
                    <div className="bg-orange-50/50 px-4 py-3 border-b border-orange-100 flex items-center gap-2">
                      <div className="p-1 bg-orange-100 text-orange-600 rounded-md">
                        <Search className="w-3 h-3" />
                      </div>
                      <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                        Thesis & Sourcing Agents
                      </h3>
                    </div>
                    <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                      {sourcing.map((agent) => (
                        <ArchAgentCard
                          key={agent.id}
                          agent={agent}
                          onClick={onAgentClick}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full group hover:border-indigo-300 transition-colors">
                    <div className="bg-indigo-50/50 px-4 py-3 border-b border-indigo-100 flex items-center gap-2">
                      <div className="p-1 bg-indigo-100 text-indigo-600 rounded-md">
                        <FileText className="w-3 h-3" />
                      </div>
                      <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                        Diligence Agents
                      </h3>
                    </div>
                    <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                      {diligence.map((agent) => (
                        <ArchAgentCard
                          key={agent.id}
                          agent={agent}
                          onClick={onAgentClick}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full group hover:border-emerald-300 transition-colors">
                    <div className="bg-emerald-50/50 px-4 py-3 border-b border-emerald-100 flex items-center gap-2">
                      <div className="p-1 bg-emerald-100 text-emerald-600 rounded-md">
                        <TrendingUp className="w-3 h-3" />
                      </div>
                      <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                        Value & Exit Agents
                      </h3>
                    </div>
                    <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                      {valueCreation.map((agent) => (
                        <ArchAgentCard
                          key={agent.id}
                          agent={agent}
                          onClick={onAgentClick}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-72 flex flex-col flex-shrink-0 relative z-10">
                <div className="bg-white rounded-2xl border border-rose-200 shadow-sm h-full flex flex-col sticky top-4">
                  <div className="bg-rose-50/50 px-6 py-3 border-b border-rose-100 flex items-center gap-3">
                    <div className="p-1.5 bg-rose-100 text-rose-600 rounded-lg">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                        Governance Agents
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 space-y-4 flex-1 bg-rose-50/10">
                    {governance.map((agent) => (
                      <ArchAgentCard
                        key={agent.id}
                        agent={agent}
                        onClick={onAgentClick}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <DataToolsFooter tools={peTools} />
          </div>
        )}

        {activePillar === "execution" && (
          <div className="pt-28">
            <PE_ControlPlane
              onViewSample={onViewSample}
              onWorkflowClick={setSelectedWorkflow}
            />
          </div>
        )}
      </div>

      {selectedAgent && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAgent(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
            <AgentDetailCard
              agent={AGENTS.find((a) => a.id === selectedAgent)}
              onViewSample={onViewSample}
              onClose={() => setSelectedAgent(null)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}

      {selectedWorkflow && (
        <WorkstreamDetailModal
          workflow={selectedWorkflow}
          onClose={() => setSelectedWorkflow(null)}
        />
      )}
    </div>
  );
};

const StrategicPartnershipView = () => {
  const [segment, setSegment] = useState("growth"); // 'growth' | 'enterprise'
  const [managedScope, setManagedScope] = useState("single"); // 'single' | 'full'
  const [osScope, setOsScope] = useState("single"); // 'single' | 'full'

  const advice = {
    growth:
      "Strategy Advisor: Start with Managed to validate a live deal in 72 hours. Upgrade to Sovereign to codify your firm's unique Investment DNA into a permanent asset.",
    enterprise:
      "Strategy Advisor: Use Managed for high-stakes Board Sprints and 'Shadow Strategy.' Deploy Sovereign for full integration with your Palantir/G42 stack and absolute data residency.",
  };

  const content = {
    growth: {
      managed: {
        single: {
          toggleLabel: "The Verdict",
          subtitle: "Outcome-as-a-Service",
          price: "$15k",
          period: "/ verdict",
          desc: "The 'Consulting Killer.' We run a specific workflow (e.g., Commercial DD) on our infrastructure and deliver a high-fidelity decision verdict.",
          features: [
            "72-Hour Turnaround",
            "Analyst Validated",
            "No Tech Setup",
          ],
          readiness: "Zero Tech Setup / 15-min Onboarding",
        },
        full: {
          toggleLabel: "The Strategy Office",
          subtitle: "Outcome-as-a-Service",
          price: "$150k",
          period: "/ year",
          desc: "Strategic Utility. We act as your always-on strategy department. Unlimited verdicts across all agents, managed by us.",
          features: [
            "Dedicated Engagement Mgr",
            "Unlimited Verdicts",
            "Full Agent Access",
          ],
          readiness: "Zero Tech Setup / 15-min Onboarding",
        },
      },
      os: {
        single: {
          toggleLabel: "The Pilot Module",
          subtitle: "Institutional Engine",
          price: "$50k",
          period: "ARR",
          desc: "Deploy one specific high-value agent (e.g., Sourcing Catalyst) into your own secure cloud environment to build initial DNA.",
          features: ["Your Data Context", "Single Tenant", "Standard Support"],
          readiness: "Azure UAE or G42 Tenant Required",
        },
        full: {
          toggleLabel: "The Firm OS",
          subtitle: "Institutional Engine",
          price: "$250k",
          period: "ARR",
          desc: "The complete Frontier Intelligence workforce deployed in your environment. Operating leverage for the whole firm.",
          features: [
            "Full Governance Suite",
            "Custom Integration",
            "Unlimited Compute",
          ],
          readiness: "Azure UAE or G42 Tenant Required",
        },
      },
    },
    enterprise: {
      managed: {
        single: {
          toggleLabel: "Board Sprint",
          subtitle: "Outcome-as-a-Service",
          price: "$50k",
          period: "/ sprint",
          desc: "A bespoke, multi-agent strategic sprint for board-level questions. Rigor comparable to top-tier consulting.",
          features: [
            "Board-Ready Deck",
            "Multi-Source Truth",
            "Partner-Level Review",
          ],
          readiness: "Zero Tech Setup / 15-min Onboarding",
        },
        full: {
          toggleLabel: "Global Watchtower",
          subtitle: "Outcome-as-a-Service",
          price: "$500k+",
          period: "/ year",
          desc: "Continuous monitoring of global competitors and trends across all business units. The 'eyes and ears' of the C-Suite.",
          features: [
            "Global Taxonomy",
            "Real-Time Alerts",
            "Executive Dashboard",
          ],
          readiness: "Zero Tech Setup / 15-min Onboarding",
        },
      },
      os: {
        single: {
          toggleLabel: "Departmental Bot",
          subtitle: "Institutional Engine",
          price: "$120k",
          period: "ARR",
          desc: "Empower a specific function (e.g., Corp Dev or Marketing) with a dedicated, sovereign agentic tool.",
          features: ["SSO & RBAC", "Audit Logging", "SLA Guarantee"],
          readiness: "Enterprise G42/Palantir Stack Integration",
        },
        full: {
          toggleLabel: "Sovereign Intelligence Grid",
          subtitle: "Institutional Engine",
          price: "$1M+",
          period: "ARR",
          desc: "An air-gapped, on-premise deployment of the full Frontier Intelligence system. Total data sovereignty.",
          features: [
            "Air-Gapped Option",
            "Source Code Escrow",
            "Custom LLM Fine-tuning",
          ],
          readiness: "Enterprise G42/Palantir Stack Integration",
        },
      },
    },
  };

  const current = content[segment];

  return (
    <div className="max-w-7xl mx-auto p-8 animate-in fade-in duration-500 min-h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
          Partnership{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
            Models.
          </span>
        </h1>
        <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
          Two distinct engagement paths for the Agentic Enterprise. Partner with
          Frontier as a{" "}
          <span className="text-slate-900 font-bold">Managed Service</span> to
          accelerate insight, or deploy as a{" "}
          <span className="text-slate-900 font-bold">Sovereign Platform</span>{" "}
          to build institutional leverage.
        </p>
      </div>

      {/* Segment Toggle */}
      <div className="flex justify-center mb-8">
        <div className="bg-slate-100 p-1.5 rounded-xl inline-flex relative">
          <div
            className={`absolute top-1.5 bottom-1.5 w-[180px] bg-white rounded-lg shadow-sm transition-all duration-300 ${
              segment === "enterprise" ? "left-[190px]" : "left-1.5"
            }`}
          ></div>
          <button
            onClick={() => setSegment("growth")}
            className={`relative z-10 w-[180px] py-3 text-sm font-bold transition-colors ${
              segment === "growth"
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Growth Firm
          </button>
          <button
            onClick={() => setSegment("enterprise")}
            className={`relative z-10 w-[180px] py-3 text-sm font-bold transition-colors ${
              segment === "enterprise"
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Enterprise
          </button>
        </div>
      </div>

      {/* SAGE ADVICE BANNER */}
      <div className="flex justify-center mb-12">
        <div className="bg-indigo-50 border border-indigo-100 px-6 py-3 rounded-full text-xs md:text-sm font-medium text-indigo-800 shadow-sm flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
          <Lightbulb size={16} className="text-indigo-600 flex-shrink-0" />
          <span>{advice[segment]}</span>
        </div>
      </div>

      {/* Main Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto w-full px-4 mb-16">
        {/* COLUMN 1: MANAGED INTELLIGENCE */}
        <div className="relative flex flex-col h-full">
          <div
            className={`flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm transition-all duration-300 h-full`}
          >
            <div className="bg-slate-50 p-8 border-b border-slate-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
              <div className="inline-flex p-3 bg-white border border-slate-200 rounded-xl mb-4 shadow-sm text-indigo-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Managed Intelligence
              </h2>
              <p className="text-xs font-bold text-indigo-600 mt-2 uppercase tracking-widest">
                {current.managed[managedScope].subtitle}
              </p>
              <p className="text-slate-500 text-sm mt-4 leading-relaxed px-4">
                The "Consulting Killer." Zero overhead. We run the agentic
                swarms on our infrastructure and deliver high-fidelity strategic
                verdicts.
              </p>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              {/* Inner Toggle */}
              <div className="flex bg-slate-100 p-1 rounded-lg mb-8">
                <button
                  onClick={() => setManagedScope("single")}
                  className={`flex-1 py-2 text-[10px] md:text-xs font-bold rounded-md transition-all ${
                    managedScope === "single"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  {current.managed.single.toggleLabel}
                </button>
                <button
                  onClick={() => setManagedScope("full")}
                  className={`flex-1 py-2 text-[10px] md:text-xs font-bold rounded-md transition-all ${
                    managedScope === "full"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  {current.managed.full.toggleLabel}
                </button>
              </div>

              {/* Content Card */}
              <div className="border border-indigo-100 bg-indigo-50/50 rounded-2xl p-6 flex-1 flex flex-col relative overflow-hidden group hover:border-indigo-200 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Sparkles className="w-24 h-24 text-indigo-600" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2 relative z-10">
                  {current.managed[managedScope].toggleLabel}
                </h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed min-h-[60px] relative z-10">
                  {current.managed[managedScope].desc}
                </p>

                <div className="mt-auto relative z-10">
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-slate-900 tracking-tight">
                      {current.managed[managedScope].price}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {current.managed[managedScope].period}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {current.managed[managedScope].features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />{" "}
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Readiness Badge */}
                  <div className="mb-6 p-3 bg-white/60 rounded-lg border border-indigo-100 flex items-center gap-2">
                    <Zap size={14} className="text-indigo-500" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wide">
                      Requires: {current.managed[managedScope].readiness}
                    </span>
                  </div>

                  <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 active:scale-[0.98]">
                    Start Engagement
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 2: SOVEREIGN OS */}
        <div className="relative flex flex-col h-full">
          <div
            className={`flex flex-col bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl text-white h-full transition-all duration-300`}
          >
            <div className="bg-slate-800/50 p-8 border-b border-slate-700 text-center relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              <div className="inline-flex p-3 bg-slate-800 border border-slate-700 rounded-xl mb-4 shadow-sm text-emerald-400">
                <Cpu className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-black text-white uppercase tracking-tight">
                Sovereign Strategy OS
              </h2>
              <p className="text-xs font-bold text-emerald-400 mt-2 uppercase tracking-widest">
                {current.os[osScope].subtitle}
              </p>
              <p className="text-slate-400 text-sm mt-4 leading-relaxed px-4">
                Institutional Asset. The full Frontier Intelligence agentic
                workforce deployed within your secure cloud environment.
              </p>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              {/* Inner Toggle */}
              <div className="flex bg-slate-800 p-1 rounded-lg mb-8 border border-slate-700">
                <button
                  onClick={() => setOsScope("single")}
                  className={`flex-1 py-2 text-[10px] md:text-xs font-bold rounded-md transition-all ${
                    osScope === "single"
                      ? "bg-slate-700 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-300"
                  }`}
                >
                  {current.os.single.toggleLabel}
                </button>
                <button
                  onClick={() => setOsScope("full")}
                  className={`flex-1 py-2 text-[10px] md:text-xs font-bold rounded-md transition-all ${
                    osScope === "full"
                      ? "bg-slate-700 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-300"
                  }`}
                >
                  {current.os.full.toggleLabel}
                </button>
              </div>

              {/* Content Card */}
              <div className="border border-emerald-500/20 bg-emerald-900/10 rounded-2xl p-6 flex-1 flex flex-col relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Cpu className="w-24 h-24 text-emerald-400" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 relative z-10">
                  {current.os[osScope].toggleLabel}
                </h3>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed min-h-[60px] relative z-10">
                  {current.os[osScope].desc}
                </p>

                <div className="mt-auto relative z-10">
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-white tracking-tight">
                      {current.os[osScope].price}
                    </span>
                    <span className="text-sm font-medium text-slate-400">
                      {current.os[osScope].period}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {current.os[osScope].features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />{" "}
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Readiness Badge */}
                  <div className="mb-6 p-3 bg-slate-800/60 rounded-lg border border-emerald-500/20 flex items-center gap-2">
                    <Lock size={14} className="text-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Requires: {current.os[osScope].readiness}
                    </span>
                  </div>

                  <button className="w-full py-3 rounded-xl bg-emerald-500 text-slate-900 font-bold text-sm hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-900/20 active:scale-[0.98]">
                    Deploy Infrastructure
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PATH TO MASTERY FOOTER */}
      <div className="mt-auto border-t border-slate-200 pt-8 text-center hidden md:block">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
          The Path to Mastery
        </h4>
        <div className="flex items-center justify-center gap-4 max-w-3xl mx-auto">
          <div className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-xl text-center opacity-70 hover:opacity-100 transition-opacity">
            <div className="text-xs font-bold text-slate-900 mb-1">1. Test</div>
            <div className="text-[10px] text-slate-500">
              Get one $15k Verdict (Managed)
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-300" />
          <div className="flex-1 p-4 bg-white border border-indigo-200 shadow-sm rounded-xl text-center transform scale-105">
            <div className="text-xs font-bold text-indigo-700 mb-1">
              2. Scale
            </div>
            <div className="text-[10px] text-slate-500">
              Move to Strategy Office (Managed)
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-300" />
          <div className="flex-1 p-4 bg-slate-900 border border-slate-800 rounded-xl text-center text-white opacity-70 hover:opacity-100 transition-opacity">
            <div className="text-xs font-bold text-emerald-400 mb-1">
              3. Codify
            </div>
            <div className="text-[10px] text-slate-400">
              Deploy Sovereign Engine (OS)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- AGENT WORKFORCE VIEWS ---

const GTMAgentsView = ({ onViewSample, onNavigate }) => {
  const [selectedAgent, setSelectedAgent] = useState(null);

  const onAgentClick = (id) => setSelectedAgent(id);
  const gtmTools = [
    "Capital IQ / PitchBook",
    "AlphaSense / Tegus",
    "CRM (Salesforce)",
    "ZoomInfo / LinkedIn",
    "Gartner / Forrester",
    "Board / Anaplan",
  ];

  const GTMAgentArchitectureView = () => {
    const coordinators = GTM_AGENTS.filter((a) => a.category === "Coordinator");
    const corpStrategyAgents = GTM_AGENTS.filter(
      (a) => a.category === "Corporate Strategy Agents"
    );
    const corpDevAgents = GTM_AGENTS.filter(
      (a) => a.category === "Corporate Dev Agents"
    );
    const revenueSalesAgents = GTM_AGENTS.filter((a) =>
      ["GTM Strategy Agents", "Sales Agents"].includes(a.category)
    );
    const governance = GTM_AGENTS.filter((a) => a.category === "Governance");

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 p-4">
        <div className="flex gap-6 items-stretch">
          <div className="flex-1 flex flex-col gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-violet-50/50 px-6 py-3 border-b border-violet-100 flex items-center gap-3">
                <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg">
                  <GitMerge className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                    Coordinator Agents
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {coordinators.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-indigo-50/50 px-4 py-3 border-b border-indigo-100 flex items-center gap-2">
                  <div className="p-1 bg-indigo-100 text-indigo-600 rounded-md">
                    <Globe className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Corporate Strategy
                  </h3>
                </div>
                <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                  {corpStrategyAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-pink-50/50 px-4 py-3 border-b border-pink-100 flex items-center gap-2">
                  <div className="p-1 bg-pink-100 text-pink-600 rounded-md">
                    <GitMerge className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Corporate Dev & Ventures
                  </h3>
                </div>
                <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                  {corpDevAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-orange-50/50 px-4 py-3 border-b border-orange-100 flex items-center gap-2">
                  <div className="p-1 bg-orange-100 text-orange-600 rounded-md">
                    <TrendingUp className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Revenue & Sales Strategy
                  </h3>
                </div>
                <div className="p-4 space-y-3 bg-slate-50/30 flex-1">
                  {revenueSalesAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="w-72 flex flex-col flex-shrink-0">
            <div className="bg-white rounded-2xl border border-rose-200 shadow-sm h-full flex flex-col sticky top-4">
              <div className="bg-rose-50/50 px-6 py-3 border-b border-rose-100 flex items-center gap-3">
                <div className="p-1.5 bg-rose-100 text-rose-600 rounded-lg">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                    Governance Agents
                  </h3>
                </div>
              </div>
              <div className="p-4 space-y-4 flex-1 bg-rose-50/10">
                {governance.map((agent) => (
                  <ArchAgentCard
                    key={agent.id}
                    agent={agent}
                    onClick={onAgentClick}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <DataToolsFooter tools={gtmTools} />
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
          AI Agent Workforce for{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            Strategy
          </span>
        </h1>
      </div>

      <GTMAgentArchitectureView />

      {selectedAgent && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAgent(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
            <AgentDetailCard
              agent={GTM_AGENTS.find((a) => a.id === selectedAgent)}
              onViewSample={onViewSample}
              onClose={() => setSelectedAgent(null)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}
    </div>
  );
};

const GCCAgentsView = ({ onViewSample, onNavigate }) => {
  const [selectedAgent, setSelectedAgent] = useState(null);

  const onAgentClick = (id) => setSelectedAgent(id);
  const gccTools = [
    "Jira / Azure DevOps",
    "GitHub / GitLab",
    "Miro / Figma",
    "Slack / Teams",
    "AWS / Azure Cloud",
    "ServiceNow",
  ];

  const GCCAgentArchitectureView = () => {
    const coordinators = GCC_AGENTS.filter((a) => a.category === "Coordinator");
    const strategyAgents = GCC_AGENTS.filter(
      (a) => a.category === "Innovation Strategy Agents"
    );
    const discoveryAgents = GCC_AGENTS.filter(
      (a) => a.category === "Discovery Agents"
    );
    const executionAgents = GCC_AGENTS.filter(
      (a) => a.category === "Execution Agents"
    );
    const governance = GCC_AGENTS.filter((a) => a.category === "Governance");

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 p-4">
        <div className="flex gap-6 items-stretch">
          <div className="flex-1 flex flex-col gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-violet-50/50 px-6 py-3 border-b border-violet-100 flex items-center gap-3">
                <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg">
                  <GitMerge className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                    Coordinator Agents
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {coordinators.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-purple-50/50 px-4 py-3 border-b border-purple-100 flex items-center gap-2">
                  <div className="p-1 bg-purple-100 text-purple-600 rounded-md">
                    <Lightbulb className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Innovation Strategy
                  </h3>
                </div>
                <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                  {strategyAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-blue-50/50 px-4 py-3 border-b border-blue-100 flex items-center gap-2">
                  <div className="p-1 bg-blue-100 text-blue-600 rounded-md">
                    <ScanSearch className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Discovery & Scan
                  </h3>
                </div>
                <div className="p-4 space-y-3 flex-1 bg-slate-50/30">
                  {discoveryAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
                <div className="bg-emerald-50/50 px-4 py-3 border-b border-emerald-100 flex items-center gap-2">
                  <div className="p-1 bg-emerald-100 text-emerald-600 rounded-md">
                    <Rocket className="w-3 h-3" />
                  </div>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                    Pilot & Execution
                  </h3>
                </div>
                <div className="p-4 space-y-3 bg-slate-50/30 flex-1">
                  {executionAgents.map((agent) => (
                    <ArchAgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={onAgentClick}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="w-72 flex flex-col flex-shrink-0">
            <div className="bg-white rounded-2xl border border-rose-200 shadow-sm h-full flex flex-col sticky top-4">
              <div className="bg-rose-50/50 px-6 py-3 border-b border-rose-100 flex items-center gap-3">
                <div className="p-1.5 bg-rose-100 text-rose-600 rounded-lg">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                    Governance Agents
                  </h3>
                </div>
              </div>
              <div className="p-4 space-y-4 flex-1 bg-rose-50/10">
                {governance.map((agent) => (
                  <ArchAgentCard
                    key={agent.id}
                    agent={agent}
                    onClick={onAgentClick}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <DataToolsFooter tools={gccTools} />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
          AI Agent Workforce for{" "}
          <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            GCC Innovation
          </span>
        </h1>
      </div>

      <GCCAgentArchitectureView />

      {selectedAgent && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAgent(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
            <AgentDetailCard
              agent={GCC_AGENTS.find((a) => a.id === selectedAgent)}
              onViewSample={onViewSample}
              onClose={() => setSelectedAgent(null)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}
    </div>
  );
};

const EcosystemPartnersView = () => {
  const [viewMode, setViewMode] = useState("client"); // 'client' | 'partner'

  return (
    <div className="w-full h-full overflow-y-auto bg-[#0f172a] animate-in fade-in duration-500 p-6 md:p-12 font-sans text-slate-50">
      <style>{`
            .eco-wrapper {
                max-width: 1200px;
                margin: 0 auto;
            }

            .matrix-grid {
                display: grid;
                grid-template-columns: 1fr 1.2fr 1fr;
                gap: 20px;
                align-items: stretch;
                margin-bottom: 40px;
                position: relative;
            }

            /* Central Hub */
            .hub-column {
                display: flex;
                flex-direction: column;
                gap: 20px;
                justify-content: center;
                z-index: 10;
            }

            .frontier-hub {
                background: rgba(15, 23, 42, 0.9);
                border: 2px solid #6366f1;
                border-radius: 24px;
                padding: 30px;
                text-align: center;
                box-shadow: 0 0 50px rgba(99, 102, 241, 0.2);
                position: relative;
                overflow: hidden;
            }
            
            .hub-glow {
                position: absolute;
                top: 50%; left: 50%;
                width: 150%; height: 150%;
                background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
                transform: translate(-50%, -50%);
                animation: pulse-hub 4s infinite;
                z-index: 0;
            }
            
            @keyframes pulse-hub {
                0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
                50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            }

            .hub-content { position: relative; z-index: 1; }

            /* Side Columns */
            .side-column {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .pillar-card {
                background: rgba(30, 41, 59, 0.4);
                border: 1px solid rgba(148, 163, 184, 0.1);
                border-radius: 16px;
                padding: 20px;
                backdrop-filter: blur(10px);
                transition: all 0.3s ease;
                display: flex;
                flex-direction: column;
                height: 100%;
            }
            .pillar-card:hover {
                background: rgba(30, 41, 59, 0.6);
                border-color: rgba(255,255,255,0.1);
                transform: translateY(-2px);
            }

            .pillar-header {
                font-size: 0.75em;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 12px;
                display: flex;
                align-items: center;
                gap: 8px;
                padding-bottom: 12px;
                border-bottom: 1px solid rgba(255,255,255,0.05);
            }

            .partner-row {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            .p-chip {
                background: rgba(255,255,255,0.03);
                border: 1px solid transparent;
                border-radius: 8px;
                padding: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
                transition: all 0.2s;
            }
            .p-chip:hover {
                background: rgba(255,255,255,0.08);
                border-color: rgba(255,255,255,0.1);
            }

            .p-icon-sm { font-size: 1.1em; width: 24px; text-align: center; }
            .p-name-sm { font-size: 0.85em; font-weight: 700; color: #e2e8f0; }
            .p-role-xs { font-size: 0.65em; color: #64748b; text-transform: uppercase; margin-left: auto; letter-spacing: 0.5px;}

            /* Connectors */
            .glue-line-left {
                position: absolute;
                top: 50%; left: 28%; right: 50%;
                height: 2px;
                background: linear-gradient(90deg, rgba(236,72,153,0.3), rgba(99,102,241,0.5));
                z-index: 0;
            }
            .glue-line-right {
                position: absolute;
                top: 50%; left: 50%; right: 28%;
                height: 2px;
                background: linear-gradient(90deg, rgba(99,102,241,0.5), rgba(16,185,129,0.3));
                z-index: 0;
            }

            /* Footer - Value Exchange */
            .exchange-bar {
                background: linear-gradient(90deg, rgba(30,41,59,0.5), rgba(15,23,42,0.8));
                border: 1px solid rgba(255,255,255,0.05);
                border-radius: 20px;
                padding: 24px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 40px;
            }
            .ex-stat { text-align: center; }
            .ex-val { font-size: 1.5em; font-weight: 900; color: #fff; line-height: 1; margin-bottom: 4px; }
            .ex-lbl { font-size: 0.7em; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }

            @media (max-width: 1024px) {
                .matrix-grid { grid-template-columns: 1fr; }
                .glue-line-left, .glue-line-right { display: none; }
                .exchange-bar { flex-direction: column; gap: 20px; text-align: center; }
            }
       `}</style>

      <div className="eco-wrapper">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-4">
            <Network size={12} /> The Agentic Glue
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            The Strategic{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Ecosystem.
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Orchestrating the Intelligence Supply Chain. We don't replace your
            silos; we bridge them. Frontier is the{" "}
            <strong className="text-white">Cognitive Link</strong> connecting
            your Data Fuel, Institutional Memory, and Sovereign Vault into a
            single decision engine.
          </p>
        </div>

        {/* THE MATRIX VISUAL */}
        <div className="matrix-grid">
          <div className="glue-line-left"></div>
          <div className="glue-line-right"></div>

          {/* LEFT COLUMN: INPUTS (Fuel & Memory) */}
          <div className="side-column">
            {/* 1. Strategic Fuel */}
            <div className="pillar-card border-pink-500/20">
              <div className="pillar-header text-pink-400">
                <Database size={14} /> Strategic Fuel (BYO-License)
              </div>
              <div className="partner-row">
                <div className="p-chip">
                  <div className="p-icon-sm">📊</div>
                  <div className="p-name-sm">PitchBook</div>
                  <div className="p-role-xs">Market Data</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🧠</div>
                  <div className="p-name-sm">AlphaSense</div>
                  <div className="p-role-xs">Expert Intel</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">⚡</div>
                  <div className="p-name-sm">Tegus</div>
                  <div className="p-role-xs">Transcripts</div>
                </div>
              </div>
            </div>

            {/* 2. Institutional Memory (SORs) */}
            <div className="pillar-card border-orange-500/20">
              <div className="pillar-header text-orange-400">
                <Layers size={14} /> Enterprise Systems (Native Connectors)
              </div>
              <div className="partner-row">
                <div className="p-chip">
                  <div className="p-icon-sm">💼</div>
                  <div className="p-name-sm">DealCloud</div>
                  <div className="p-role-xs">PE CRM</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">☁️</div>
                  <div className="p-name-sm">Salesforce</div>
                  <div className="p-role-xs">Corp Strat</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🔒</div>
                  <div className="p-name-sm">Datasite</div>
                  <div className="p-role-xs">VDR / Diligence</div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: THE BRAIN */}
          <div className="hub-column">
            <div className="frontier-hub">
              <div className="hub-glow"></div>
              <div className="hub-content">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/40 mb-6 mx-auto">
                  <Command className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">
                  FRONTIER
                </h3>
                <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">
                  The Decision Engine
                </div>
                <p className="text-xs text-slate-300 leading-relaxed px-4">
                  Ingests Fuel + Memory.
                  <br />
                  Applies Sovereign Judgment.
                  <br />
                  Writes to the Vault.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INFRA & DELIVERY */}
          <div className="side-column">
            {/* 3. The Sovereign Vault */}
            <div className="pillar-card border-emerald-500/20">
              <div className="pillar-header text-emerald-400">
                <ShieldCheck size={14} /> Host Infrastructure (In-Tenant)
              </div>
              <div className="partner-row">
                <div className="p-chip">
                  <div className="p-icon-sm">🇦🇪</div>
                  <div className="p-name-sm">G42 Cloud</div>
                  <div className="p-role-xs">Sovereign Infra</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🔮</div>
                  <div className="p-name-sm">Palantir</div>
                  <div className="p-role-xs">Context Graph Host</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🧠</div>
                  <div className="p-name-sm">Google Vertex</div>
                  <div className="p-role-xs">Reasoning Engine</div>
                </div>
              </div>
            </div>

            {/* 4. Domain Delivery (Advisory) */}
            <div className="pillar-card border-cyan-500/20">
              <div className="pillar-header text-cyan-400">
                <Handshake size={14} /> Domain Delivery
              </div>
              <div className="partner-row">
                <div className="p-chip">
                  <div className="p-icon-sm">🏔️</div>
                  <div className="p-name-sm">Holland Mtn.</div>
                  <div className="p-role-xs">PE Data Ops</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🌏</div>
                  <div className="p-name-sm">Zinnov</div>
                  <div className="p-role-xs">GCC Strategy</div>
                </div>
                <div className="p-chip">
                  <div className="p-icon-sm">🛠️</div>
                  <div className="p-name-sm">Nexus Systems</div>
                  <div className="p-role-xs">Integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VALUE EXCHANGE BAR */}
        <div className="exchange-bar">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-full border border-white/10">
              <Users size={20} className="text-indigo-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Ecosystem Value Exchange
              </div>
              <div className="text-xs text-slate-400">
                How the "Glue" creates mutuality.
              </div>
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden md:block"></div>
          <div className="ex-stat">
            <div className="ex-val text-pink-400">10x</div>
            <div className="ex-lbl">Data Liquidity</div>
          </div>
          <div className="ex-stat">
            <div className="ex-val text-indigo-400">100%</div>
            <div className="ex-lbl">Decision Audit</div>
          </div>
          <div className="ex-stat">
            <div className="ex-val text-emerald-400">Zero</div>
            <div className="ex-lbl">Data Egress</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PrincipalsView = ({ onNavigate }) => {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Helper to generate company logo styles
  const getCompanyStyle = (name) => {
    const n = name.toLowerCase();
    // Banks & Strategy
    if (n.includes("goldman"))
      return { bg: "bg-[#7399C6]", text: "text-white", label: "GS" };
    if (n.includes("morgan"))
      return { bg: "bg-slate-900", text: "text-white", label: "MS" };
    if (n.includes("evercore"))
      return { bg: "bg-emerald-900", text: "text-white", label: "EVR" };
    if (n.includes("accenture"))
      return { bg: "bg-[#A100FF]", text: "text-white", label: ">" };
    if (n.includes("boston"))
      return { bg: "bg-red-800", text: "text-white", label: "BA" };

    // Tech & AI
    if (n.includes("google"))
      return { bg: "bg-[#4285F4]", text: "text-white", label: "G" };
    if (n.includes("microsoft"))
      return { bg: "bg-[#00A4EF]", text: "text-white", label: "MS" };
    if (n.includes("palantir"))
      return { bg: "bg-slate-900", text: "text-white", label: "PL" };
    if (n.includes("g42"))
      return { bg: "bg-orange-600", text: "text-white", label: "G42" };
    if (n.includes("darktrace"))
      return { bg: "bg-indigo-600", text: "text-white", label: "DT" };
    if (n.includes("espalier"))
      return { bg: "bg-emerald-600", text: "text-white", label: "AI" };
    if (n.includes("citrix"))
      return { bg: "bg-slate-700", text: "text-white", label: "Ci" };
    if (n.includes("infosys"))
      return { bg: "bg-[#007CC3]", text: "text-white", label: "IN" };

    // Default
    return {
      bg: "bg-slate-100",
      text: "text-slate-500",
      label: <Building2 size={10} />,
    };
  };

  const PRACTICES = [
    {
      id: "bb",
      name: "Balbinder Singh Bhatia",
      role: "Private Equity & Consulting",
      location: "Abu Dhabi",
      linkedin: "https://www.linkedin.com/in/bal1der",
      dna: "Deal Partner + Agentic Architect",
      philosophy:
        "The Alpha isn't in the data. It's in the courage to underwrite the exception.",
      metrics: [
        { label: "AUM Agentized", value: "$2.4B" },
        { label: "Deal Velocity", value: "5x" },
      ],
      liveStatus: "Reviewing 'Counter-Thesis' for Series BIC...",
      specialty: "Private Equity & M&A",
      initials: "BB",
      image:
        "https://media.licdn.com/dms/image/v2/D4D03AQH9AJJ2wiz6WA/profile-displayphoto-scale_400_400/B4DZruW6OgHwAg-/0/1764935577348?e=1768435200&v=beta&t=DpC9pWXfqkoGsGIIpjVZBUF-oSFeqEneD1YuLFsSCy0",
      bio: (
        <span>
          The definition of a <strong>Full-Stack Principal</strong>. Balbinder
          doesn't just advise on strategy; he architects the digital workforce
          that executes it. He owns the entire lifecycle: codifying high-stakes
          investment heuristics, deploying the sourcing swarms, and refining the
          'Critic Agents' based on Investment Committee feedback.
        </span>
      ),
      career: ["Accenture Strategy", "Espalier.ai", "Boston Analytics"],
      expertise: [
        "Deal Underwriting",
        "Sovereign AI Architecture",
        "IC Governance",
      ],
      education: ["MBA, Hult International", "CAIO Program, NVIDIA & ADSM"],
    },
    {
      id: "mv",
      name: "Marcus Vance",
      role: "Investment Banking",
      location: "New York",
      linkedin: "#",
      dna: "Capital Markets + Data Liquidity",
      philosophy:
        "Liquidity follows clarity. We use agents to clear the fog of valuation.",
      metrics: [
        { label: "Deals Closed", value: "$850M" },
        { label: "Spread Tightening", value: "15bps" },
      ],
      liveStatus: "Simulating 'Buyer Universe' for Tech IPO...",
      specialty: "Capital Markets & IB",
      initials: "MV",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=300&h=300&q=80",
      bio: (
        <span>
          Marcus brings Wall Street rigor to the Agentic Stack. As the lead for{" "}
          <strong>Investment Banking</strong>, he designs the 'Valuation Swarms'
          that automate the tedious 80% of a pitch book, allowing bankers to
          focus purely on the narrative and the close. He bridges the gap
          between traditional NY finance and AI-native execution.
        </span>
      ),
      career: ["Goldman Sachs (TMT)", "Morgan Stanley", "Evercore"],
      expertise: ["Capital Markets", "Valuation Logic", "Deal Structuring"],
      education: ["MBA, Wharton", "BA Economics, Columbia"],
    },
    {
      id: "md",
      name: "Maheshwar Damojipurapu",
      role: "Corporate Strategy & GCC",
      location: "Bengaluru",
      linkedin: "https://www.linkedin.com/in/maheshwardamojipurapu/",
      dna: "CSO + Innovation Engineer",
      philosophy:
        "Innovation without sovereignty is just theater. We build engines that own the IP.",
      metrics: [
        { label: "Decision Traces", value: "12k+" },
        { label: "Time-to-Pilot", value: "-60%" },
      ],
      liveStatus: "Calibrating 'Product Velocity' Agents...",
      specialty: "Corporate Strategy & GCC",
      initials: "MD",
      image:
        "https://media.licdn.com/dms/image/v2/C4D03AQFY-tELuwhX_Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1516511274427?e=1769040000&v=beta&t=OnB6ymUgzh__xQWq1-kwZHqL7kqISBMcISlxiKgOpek",
      bio: (
        <span>
          Maheshwar leads the <strong>Corporate Velocity Practice</strong>. He
          helps C-Suites transition from 'Slide-Decks' to 'Live Models.' His
          expertise lies in the 'Adoption Loop'—embedding agents into corporate
          workflows (RevOps, Product, R&D) and ensuring that the institutional
          DNA captures the nuances of 0-to-1 innovation.
        </span>
      ),
      career: ["CSG", "Citrix", "EdgeVerve", "Infosys"],
      expertise: ["Corp Dev", "Innovation Logic", "Product Strategy"],
      education: ["MBA, Hult International", "B.Tech, JNTU"],
    },
  ];

  const PLATFORM = [
    {
      id: "at",
      name: "Dr. Aris Thorne",
      role: "Sovereign Infrastructure",
      location: "London / Remote",
      linkedin: "#",
      dna: "Sovereign Cloud + Ontology Integration",
      philosophy:
        "The Brain (Frontier) must securely handshake with the Body (The Ontology).",
      metrics: [
        { label: "Clean Rooms", value: "Air-Gapped" },
        { label: "Audit Traces", value: "Immutable" },
      ],
      liveStatus: "Connecting Agentic Layer to Client Foundry...",
      specialty: "Platform Architecture",
      initials: "AT",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=300&h=300&q=80",
      bio: "The Guardian of the <strong>Sovereign Vault</strong>. Aris ensures that Frontier's reasoning engines execute strictly within the client's G42 or Azure perimeter. He bridges the gap between the Principal's strategic intent and the CIO's security mandate, managing the delicate 'Write-Back' to Palantir Foundry.",
      career: ["Google Cloud (Core Infra)", "Palantir", "Darktrace"],
      expertise: ["Sovereign Cloud", "Ontology Write-Back", "Zero-Trust"],
      education: ["PhD CompSci, Imperial College", "MSc, ETH Zurich"],
    },
    {
      id: "ma",
      name: "Maryam AlSeraidy",
      isPartner: true,
      role: "Regional Execution Partner",
      location: "Abu Dhabi HQ",
      linkedin: "https://www.linkedin.com/in/maryam-alseraidy-26080327/",
      dna: "G42 Cloud Certified + Cyber Defense",
      philosophy:
        "Frontier designs the mind. We wire the brain. Regional execution without the red tape.",
      metrics: [
        { label: "Deployments", value: "45+" },
        { label: "Clearance", value: "Top Tier" },
      ],
      liveStatus: "Provisioning Vertex endpoints in Client VPC...",
      specialty: "Last-Mile Delivery",
      initials: "MA",
      image:
        "https://media.licdn.com/dms/image/v2/D4D35AQG22ptsIaY9pA/profile-framedphoto-shrink_400_400/B4DZnoiWsoJEAc-/0/1760542944442?e=1768291200&v=beta&t=EAXqDWB5xBIJavbhuui6ZHrFE8lVXpz5o3avgAuCHoY",
      bio: (
        <span>
          Maryam represents <strong>Nexus Sovereign Systems</strong>, our elite
          regional integration partner. While Frontier architects the logic,
          Maryam provides the white-glove technical implementation within
          sovereign perimeters (G42/Azure UAE). Deep expertise in VPC
          configuration, air-gapped networking, and zero-trust policy
          enforcement.
        </span>
      ),
      career: ["G42 Cloud / Injazat", "DarkMatter", "Accenture Digital"],
      expertise: [
        "Sovereign Landing Zones",
        "Air-Gapped Ops",
        "K8s Orchestration",
      ],
      education: ["Google Cloud Premier Partner", "Microsoft Gold Partner"],
    },
  ];

  const ArchitectCard = ({ arch, color }) => {
    const isFlipped = flippedCards[arch.id];

    // Standardized fallback for broken images
    const handleImageError = (e) => {
      e.target.onerror = null;
      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
        arch.name
      )}&background=f8fafc&color=64748b&size=200`;
    };

    return (
      <div
        onClick={() => toggleCard(arch.id)}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden relative cursor-pointer min-h-[340px] h-full"
        style={{ perspective: "1000px" }}
      >
        <div
          className={`h-1.5 w-full bg-${color}-500 absolute top-0 left-0 right-0 z-20`}
        ></div>

        <div
          className="relative w-full h-full transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* FRONT */}
          <div
            className="relative h-full p-6 flex flex-col bg-white"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(0deg)" }}
          >
            <div className="flex items-start gap-4 mb-6">
              {/* AVATAR IMAGE - UPDATED FOR CONSISTENCY */}
              <div className="flex-shrink-0 relative">
                {/* Subtle colored tint overlay for 'High-Tech' Duotone feel */}
                <div
                  className={`absolute inset-0 bg-${color}-500/10 mix-blend-multiply rounded-xl z-10 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none`}
                ></div>

                <img
                  src={arch.image}
                  alt={arch.name}
                  onError={handleImageError}
                  className={`w-24 h-24 rounded-xl object-cover border-2 border-${color}-100 shadow-sm filter grayscale contrast-[1.15] brightness-[0.95] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 transition-all duration-500`}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h4 className="font-bold text-slate-900 text-lg leading-tight">
                    {arch.name}
                  </h4>
                  {arch.isPartner && (
                    <span className="px-2 py-0.5 rounded bg-cyan-100 text-cyan-700 text-[9px] font-bold uppercase tracking-wider border border-cyan-200">
                      Partner
                    </span>
                  )}
                  {arch.linkedin && (
                    <a
                      href={arch.linkedin}
                      onClick={(e) => e.stopPropagation()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-[#0077b5] transition-colors"
                    >
                      <Linkedin size={16} />
                    </a>
                  )}
                </div>
                <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <MapPin size={10} /> {arch.location}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <span
                className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-600 border border-slate-200`}
              >
                {arch.dna}
              </span>
              <div className={`mt-2 text-xs font-bold text-${color}-600`}>
                {arch.role}
              </div>
            </div>

            <div
              className={`relative pl-3 border-l-2 border-${color}-200 mb-auto`}
            >
              <p className="text-sm italic text-slate-600 font-serif leading-relaxed">
                "{arch.philosophy}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 mt-6">
              {arch.metrics.map((m, i) => (
                <div
                  key={i}
                  className="bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 group-hover:border-slate-200 transition-colors"
                >
                  <div className="text-lg font-black text-slate-900 leading-none mb-1">
                    {m.value}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-slate-900 rounded-lg p-2.5 flex-1 flex items-center gap-3 shadow-inner overflow-hidden">
                <div className="relative flex h-2 w-2 shrink-0">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${color}-400 opacity-75`}
                  ></span>
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 bg-${color}-500`}
                  ></span>
                </div>
                <span className="text-[9px] font-mono text-slate-300 truncate">
                  {arch.liveStatus}
                </span>
              </div>
              <button
                className="p-2.5 rounded-lg bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
                title="View Bio"
              >
                <RotateCw size={14} />
              </button>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 p-6 flex flex-col bg-slate-50"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={arch.image}
                  alt={arch.name}
                  onError={handleImageError}
                  className="w-14 h-14 rounded-full object-cover border border-slate-300 filter grayscale"
                />
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
                    Full-Stack Principal
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">
                    {arch.name}
                  </h4>
                </div>
              </div>
              <button className="p-1.5 rounded-full bg-white text-slate-400 hover:text-slate-600 shadow-sm border border-slate-200">
                <X size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-4 no-scrollbar">
              <div className="text-xs text-slate-600 leading-relaxed font-medium">
                {arch.bio}
              </div>

              <div>
                <div
                  className={`text-[9px] font-bold text-${color}-600 uppercase tracking-widest mb-2 border-b border-${color}-200 pb-1`}
                >
                  Previous Experience
                </div>
                <div className="flex flex-wrap gap-2">
                  {arch.career.map((c, i) => {
                    const style = getCompanyStyle(c);
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-2 pr-3 pl-1.5 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center text-[8px] font-black ${style.bg} ${style.text}`}
                        >
                          {style.label}
                        </div>
                        <span className="text-[10px] font-bold text-slate-700">
                          {c}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div
                  className={`text-[9px] font-bold text-${color}-600 uppercase tracking-widest mb-2 border-b border-${color}-200 pb-1`}
                >
                  Core Expertise
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {arch.expertise.map((e, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"
                    >
                      <div
                        className={`w-1 h-1 rounded-full bg-${color}-400`}
                      ></div>{" "}
                      {e}
                    </div>
                  ))}
                </div>
              </div>

              {arch.education && (
                <div>
                  <div
                    className={`text-[9px] font-bold text-${color}-600 uppercase tracking-widest mb-2 border-b border-${color}-200 pb-1`}
                  >
                    Education
                  </div>
                  <div className="space-y-1">
                    {arch.education.map((edu, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-[10px] text-slate-500"
                      >
                        <GraduationCap size={10} className="mt-0.5 shrink-0" />
                        <span>{edu}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full font-sans animate-in fade-in duration-500 pb-24">
      {/* Branding Header - Top Left */}
      <div
        className="flex items-center gap-3 mb-10 cursor-pointer group w-fit"
        onClick={() => {
          if (onNavigate) {
            onNavigate("frontier-ai");
            document
              .querySelector("main")
              ?.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
          <Command className="text-white w-6 h-6" />
        </div>
        <div className="text-xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors">
          FRONTIER
        </div>
      </div>

      {/* Main Content Header */}
      <div className="flex flex-col items-center justify-center mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4">
          <Users size={12} /> Firm Leadership
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
          FIRM{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
            LEADERSHIP.
          </span>
        </h1>
        <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
          The Human Judgment Layer of the Sovereign Strategy Office. Managing
          the recursive loop between{" "}
          <strong className="text-slate-700">Strategic Intent</strong> and{" "}
          <strong className="text-slate-700">Agentic Execution</strong>.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        {/* CLUSTER A: STRATEGIC PRACTICE LEADERS */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-600">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">
                Strategic Practice Leaders
              </h2>
              <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">
                The Outcome Owners
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRACTICES.map((arch) => (
              <ArchitectCard key={arch.id} arch={arch} color="indigo" />
            ))}
          </div>
        </div>

        {/* CLUSTER B: SOVEREIGN PLATFORM INTELLIGENCE */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2 bg-cyan-50 border border-cyan-100 rounded-lg text-cyan-600">
              <Server size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">
                Sovereign Platform Intelligence
              </h2>
              <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">
                The Fortress Owners
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLATFORM.map((arch) => (
              <ArchitectCard key={arch.id} arch={arch} color="cyan" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StackConnector = ({ color = "indigo", icon: Icon }) => {
  const colors = {
    emerald: {
      bg: "bg-emerald-500",
      border: "border-emerald-500",
      text: "text-emerald-600",
      via: "via-emerald-400",
    },
    indigo: {
      bg: "bg-indigo-500",
      border: "border-indigo-500",
      text: "text-indigo-600",
      via: "via-indigo-400",
    },
    slate: {
      bg: "bg-slate-500",
      border: "border-slate-500",
      text: "text-slate-600",
      via: "via-slate-400",
    },
  };
  const c = colors[color] || colors.indigo;

  return (
    <div className="hidden lg:flex absolute left-[66.666%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-32 h-32 items-center justify-center pointer-events-none">
      <div
        className={`absolute w-full h-[2px] bg-gradient-to-r from-transparent ${c.via} to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out`}
      ></div>
      <div
        className={`relative w-12 h-12 bg-white border-2 ${c.border} rounded-full flex items-center justify-center shadow-xl scale-0 group-hover:scale-100 transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) opacity-0 group-hover:opacity-100`}
      >
        <div
          className={`absolute inset-0 rounded-full ${c.bg} opacity-20 animate-ping`}
        ></div>
        <Icon size={20} className={c.text} />
      </div>
    </div>
  );
};

const SovereignStackView = () => (
  <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500 pb-20">
    {/* Header */}
    <div className="text-center mb-16">
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
        Sovereign{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
          Agentic Stack.
        </span>
      </h1>
      <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
        The architectural blueprint for high-stakes strategic decision-making.
        We have curated the optimal stack across every layer to ensure{" "}
        <span className="text-slate-900 font-bold">sovereignty</span>,{" "}
        <span className="text-slate-900 font-bold">reasoning depth</span>, and{" "}
        <span className="text-slate-900 font-bold">seamless integration</span>.
      </p>
    </div>

    <div className="max-w-6xl mx-auto flex flex-col gap-4 relative">
      {/* Visual Spine (Background) - Kept for reference but loop is the new focus */}
      <div className="absolute left-[33%] top-12 bottom-12 w-0.5 bg-gradient-to-b from-emerald-200 via-indigo-300 to-slate-200 -z-10 hidden lg:block border-l border-dashed border-slate-300 opacity-50"></div>

      {/* FEEDBACK LOOP VISUAL (Recursive DNA) */}
      <div className="hidden xl:block absolute -left-[3.5rem] top-[14%] bottom-[14%] w-16 pointer-events-none z-0">
        <svg
          className="w-full h-full overflow-visible"
          viewBox="0 0 64 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="dnaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />{" "}
              {/* Emerald */}
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.5" />{" "}
              {/* Indigo */}
              <stop offset="100%" stopColor="#64748b" stopOpacity="0.8" />{" "}
              {/* Slate */}
            </linearGradient>
          </defs>
          {/* The Path: Squared bracket style (90 degree lines) */}
          <path
            d="M 64,0 H 2 V 100 H 58"
            fill="none"
            stroke="url(#dnaGradient)"
            strokeWidth="3"
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
            className="opacity-70"
          />
          {/* Arrowhead at bottom right end - Pulled back slightly */}
          <path
            d="M 48,96 L 58,100 L 48,104"
            fill="none"
            stroke="#64748b"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />

          {/* Animated Data Bead */}
          <ellipse rx="4" ry="0.7" fill="#6366f1" className="drop-shadow-md">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M 64,0 H 2 V 100 H 58"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="linear"
            />
          </ellipse>
        </svg>

        {/* Loop Label */}
        <div className="absolute top-1/2 left-[-5.5rem] -translate-y-1/2 -rotate-90 whitespace-nowrap pointer-events-auto z-20">
          <div
            className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full border border-indigo-200 shadow-lg text-[9px] font-bold text-indigo-700 uppercase tracking-widest flex items-center gap-2 transform hover:scale-105 transition-transform cursor-help shadow-indigo-100/50"
            title="Capturing Principal judgment to update the Foundation"
          >
            <GitMerge size={10} className="rotate-90 text-emerald-500" />
            Heuristic Capture Loop
          </div>
        </div>
      </div>

      {/* --- COLUMN HEADERS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-2">
        <div className="lg:col-span-2 hidden lg:block"></div>
        <div className="lg:col-span-1 flex justify-center lg:justify-start">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest shadow-md transform -translate-y-2">
            <Command size={12} /> Frontier Selection
          </div>
        </div>
      </div>

      {/* --- ROW 1: AGENTIC WORKFORCE LAYER --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative group hover:z-10">
        <StackConnector color="emerald" icon={LinkIcon} />

        {/* Left: Stack Component */}
        <div className="lg:col-span-2 transition-all duration-500 group-hover:lg:-translate-x-3 group-hover:scale-[1.01] origin-right">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm group-hover:shadow-lg group-hover:border-emerald-200 transition-all relative overflow-hidden h-full z-10 flex flex-col justify-center bg-[linear-gradient(110deg,#ffffff,45%,#f0fdf4,55%,#ffffff)] bg-[length:200%_100%] hover:bg-[position:100%_0] duration-1000 ease-in-out">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>

            {/* Frontier Managed Badge - ADDED */}
            <div className="absolute top-0 left-0 bg-emerald-600 text-white text-[9px] font-bold px-3 py-1.5 rounded-br-xl shadow-lg z-20 uppercase tracking-widest border-r border-b border-emerald-500">
              Frontier Managed
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="w-full sm:w-32 flex-shrink-0 text-left sm:text-right">
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  Agentic Workforce
                </h3>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1 block">
                  Strategy & Investment Specialists
                </span>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 hover:bg-emerald-50 transition-colors group/item cursor-default">
                  <div className="p-2 bg-white rounded-lg border border-emerald-100 shadow-sm text-emerald-600 group-hover/item:scale-110 group-hover/item:rotate-3 transition-transform duration-300">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Strategic Memos
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 hover:bg-emerald-50 transition-colors group/item cursor-default">
                  <div className="p-2 bg-white rounded-lg border border-emerald-100 shadow-sm text-emerald-600 group-hover/item:scale-110 group-hover/item:rotate-3 transition-transform duration-300">
                    <BarChart3 size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Live Dashboards
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 hover:bg-emerald-50 transition-colors group/item cursor-default">
                  <div className="p-2 bg-white rounded-lg border border-emerald-100 shadow-sm text-emerald-600 group-hover/item:scale-110 group-hover/item:rotate-3 transition-transform duration-300">
                    <Database size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Decision-Grade Models
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Frontier Choice (Boxed for Alignment) */}
        <div className="lg:col-span-1 transition-all duration-500 group-hover:lg:translate-x-3 group-hover:scale-[1.02] origin-left">
          <div className="bg-white border border-emerald-100 rounded-xl p-5 shadow-sm relative overflow-hidden group-hover:border-emerald-300 group-hover:shadow-emerald-500/10 transition-all h-full flex flex-col justify-center group/choice">
            <div className="absolute top-0 right-0 p-3 opacity-5">
              <ShieldCheck className="w-16 h-16 text-emerald-600" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <FileCheck
                    size={14}
                    className="text-slate-400 group-hover/choice:text-emerald-600 transition-colors"
                  />
                  <span className="text-sm font-bold text-slate-900">
                    Decision Standards
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-100 text-[9px] font-bold text-emerald-700 uppercase tracking-tight">
                  <ShieldCheck size={8} className="mb-[1px]" /> Meta-Agent
                  Governance
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-snug pl-6">
                Artifacts are engineered for{" "}
                <span className="font-bold text-emerald-700">
                  Institutional-Grade
                </span>{" "}
                decision confidence, validated to withstand Investment Committee
                scrutiny.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Connector (Removed Arrow) */}
      <div className="py-2"></div>

      {/* --- ROW 2: AGENTIC LAYER (The Core) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative group hover:z-10">
        <StackConnector color="indigo" icon={Zap} />

        {/* Left: Stack Component */}
        <div className="lg:col-span-2 transition-all duration-500 group-hover:lg:-translate-x-3 group-hover:scale-[1.01] origin-right">
          <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-white h-full z-10 flex flex-col justify-center border border-slate-800 group-hover:border-indigo-500/50 group-hover:shadow-indigo-500/20 transition-all group/card">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-900 to-slate-900 pointer-events-none"></div>
            {/* Subtle Pulse Overlay */}
            <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 animate-pulse-slow pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500"></div>

            {/* Frontier Managed Badge - MOVED LEFT */}
            <div className="absolute top-0 left-0 bg-indigo-600 text-white text-[9px] font-bold px-3 py-1.5 rounded-br-xl shadow-lg z-20 uppercase tracking-widest border-r border-b border-indigo-500">
              Frontier Managed
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch gap-8 h-full">
              <div className="w-full sm:w-32 flex-shrink-0 text-left sm:text-right flex flex-col justify-center">
                <h3 className="text-base font-bold text-white leading-tight">
                  Agentic Layer
                </h3>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1 block">
                  Reasoning & Orchestration
                </span>
              </div>

              <div className="flex-1 w-full flex flex-col gap-3 justify-center">
                {/* 1. Orchestration (Top) */}
                <div className="bg-slate-800/80 rounded-xl p-3 border border-indigo-500/30 flex items-center gap-4 backdrop-blur-sm group hover:border-indigo-400/50 transition-colors group/item">
                  <div className="p-2 bg-indigo-500/20 rounded-lg shrink-0 border border-indigo-500/20 group-hover/item:scale-110 group-hover/item:text-indigo-300 transition-all duration-300">
                    <GitMerge className="text-indigo-400" size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      Orchestration
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Planning, Routing, & Multi-Agent Coordination.
                    </p>
                  </div>
                </div>

                {/* 2. Cognitive (Middle) */}
                <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700 flex items-center gap-4 hover:bg-slate-800 transition-colors group/item">
                  <div className="p-2 bg-slate-700/50 rounded-lg shrink-0 group-hover/item:scale-110 transition-transform duration-300">
                    <BrainCircuit className="text-cyan-400" size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      Cognitive Services
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Context Memory (RAG) & Observability (Guardrails).
                    </p>
                  </div>
                </div>

                {/* 3. Foundational Intelligence (Bottom) */}
                <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-700 flex items-center gap-4 hover:bg-slate-800 transition-colors group/item">
                  <div className="p-2 bg-slate-700/50 rounded-lg shrink-0 group-hover/item:scale-110 transition-transform duration-300">
                    <Sparkles className="text-purple-400" size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      Foundational Intelligence
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Models as Reasoning Engines (Multi-modal).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Frontier Choice */}
        <div className="lg:col-span-1 transition-all duration-500 group-hover:lg:translate-x-3 group-hover:scale-[1.02] origin-left">
          <div className="bg-white border border-indigo-200 rounded-xl p-5 shadow-lg shadow-indigo-500/5 relative overflow-hidden group-hover:border-indigo-400 group-hover:shadow-indigo-500/15 transition-all h-full flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-3 opacity-5">
              <Sparkles className="w-16 h-16 text-indigo-600" />
            </div>

            {/* Header Removed - Now redundant due to top column badge */}

            <div className="space-y-6 relative z-10">
              {/* Platform Choice (Aligns with Orchestration) */}
              <div className="group/choice">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Cpu
                      size={14}
                      className="text-slate-400 group-hover/choice:text-indigo-500 transition-colors"
                    />
                    <span className="text-sm font-bold text-slate-900">
                      Google Vertex AI
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-100 text-[9px] font-bold text-indigo-700 uppercase tracking-tight">
                    <Lock size={8} className="mb-[1px]" /> Air-Gapped
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-snug pl-6">
                  Deployed{" "}
                  <span className="font-bold text-slate-700">In-Tenant</span>.
                  Reasoning logic executes entirely within your sovereign cloud
                  perimeter (e.g., G42/Azure UAE).
                </p>
              </div>

              {/* Model Choice (Aligns with Foundational) */}
              <div className="group/choice">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Brain
                      size={14}
                      className="text-slate-400 group-hover/choice:text-indigo-500 transition-colors"
                    />
                    <span className="text-sm font-bold text-slate-900">
                      Google Gemini 3.0
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-100 text-[9px] font-bold text-emerald-700 uppercase tracking-tight">
                    <CheckCircle2 size={8} className="mb-[1px]" /> No Finetuning
                  </div>
                </div>
                <div className="pl-6 space-y-2">
                  <p className="text-xs text-slate-500 leading-snug">
                    Selected for{" "}
                    <span className="font-bold text-indigo-600">
                      unlimited context
                    </span>{" "}
                    (1M+) and multi-modal reasoning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connector (Removed Arrow) */}
      <div className="py-2"></div>

      {/* --- ROW 3: FOUNDATION LAYER (Infrastructure) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative group hover:z-10">
        <StackConnector color="slate" icon={ShieldCheck} />

        {/* Left: Stack Component */}
        <div className="lg:col-span-2 transition-all duration-500 group-hover:lg:-translate-x-3 group-hover:scale-[1.01] origin-right">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-inner relative overflow-hidden z-10 h-full flex flex-col justify-center group-hover:bg-white group-hover:shadow-lg transition-all bg-[linear-gradient(110deg,#f8fafc,45%,#e2e8f0,55%,#f8fafc)] bg-[length:200%_100%] hover:bg-[position:100%_0] duration-1000 ease-in-out">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-400"></div>

            {/* Client Owned Badge - MOVED LEFT */}
            <div className="absolute top-0 left-0 bg-slate-200 text-slate-600 text-[9px] font-bold px-3 py-1.5 rounded-br-xl z-20 uppercase tracking-widest border-r border-b border-slate-300">
              Client Owned
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-8 h-full">
              <div className="w-full sm:w-32 flex-shrink-0 text-left sm:text-right flex flex-col justify-center">
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  The Foundation
                </h3>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 block">
                  Your Infrastructure
                </span>
              </div>

              <div className="flex-1 flex flex-col gap-3 justify-center">
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between group/item">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-slate-50 rounded-md group-hover/item:scale-110 transition-transform duration-300">
                      <Share2 size={14} className="text-slate-500" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      Data Mesh
                    </span>
                  </div>
                  <div className="flex gap-2 opacity-60 grayscale hover:grayscale-0 transition-all">
                    <Snowflake size={14} className="text-cyan-500" />
                    <Hexagon size={14} className="text-rose-500" />
                  </div>
                </div>
                {/* Palantir Mapping Update: Replaced Systems of Record with Enterprise Ontology */}
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between group/item">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-slate-50 rounded-md group-hover/item:scale-110 transition-transform duration-300">
                      <Network size={14} className="text-slate-500" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-700 block">
                        Enterprise Ontology
                      </span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">
                        Palantir Foundry • Databricks • Snowflake
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between group/item">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-slate-50 rounded-md group-hover/item:scale-110 transition-transform duration-300">
                      <Cloud size={14} className="text-slate-500" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-700 block">
                        Sovereign Cloud Compute
                      </span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">
                        G42 (UAE) • Azure Sovereign • Google Distributed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Frontier Choice */}
        <div className="lg:col-span-1 transition-all duration-500 group-hover:lg:translate-x-3 group-hover:scale-[1.02] origin-left">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-lg shadow-slate-200/50 relative overflow-hidden group-hover:border-slate-400 group-hover:shadow-slate-400/20 transition-all h-full flex flex-col justify-center group/choice">
            <div className="absolute top-0 right-0 p-3 opacity-5">
              <ShieldCheck className="w-16 h-16 text-slate-600" />
            </div>

            <div className="space-y-4 relative z-10">
              {/* Cloud Choice */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Cloud
                    size={14}
                    className="text-slate-400 group-hover/choice:text-slate-600 transition-colors"
                  />
                  <span className="text-sm font-bold text-slate-900">
                    Cloud Credit Activation
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-snug pl-6">
                  Frontier activates your idle cloud credits by converting raw
                  compute (G42/Azure) into strategic reasoning assets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SOVEREIGN DEPLOYMENT FOOTER --- */}
      <div className="mt-8 flex justify-center">
        <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500 shadow-inner">
          <span className="flex items-center gap-2">
            <Lock size={10} /> Sovereign Deployment Certification
          </span>
          <span className="w-px h-3 bg-slate-300"></span>
          <span>In-Tenant Execution</span>
          <span className="w-px h-3 bg-slate-300"></span>
          <span>Regional Compliance (UAE)</span>
        </div>
      </div>
    </div>
  </div>
);

// --- NEW COMPONENT: TRINITY LIVE VISUAL (REPLACES SIEVE CANVAS) ---
const TrinityLiveVisual = ({ activeTiers }) => {
  // Tiers: 1=System (Top/Blue), 2=Strategy (Right/Indigo), 3=Physics (Left/Emerald)
  // Mapping to Visual Positions:
  // Top: Tier 1 (Agentic Systems)
  // Bottom Right: Tier 2 (High-stake Strategy) - Adjusted to standard Trinity position
  // Bottom Left: Tier 3 (AI Thesis)

  const isActive = (id) => activeTiers.includes(id);
  const allActive = activeTiers.length === 3;
  const activeCount = activeTiers.length;

  // COMPLEXITY MULTIPLIER HUD LOGIC
  let hudConfig = {
    label: "System Idle",
    metric: "0x",
    desc: "Select pillars to configure engine",
    barWidth: "0%",
    barColor: "bg-slate-800",
    textColor: "text-slate-500",
    shadow: "",
    pulse: false,
  };

  if (activeCount === 1) {
    hudConfig = {
      label: "Linear Processing",
      metric: "1x",
      desc: "Standard Utility",
      barWidth: "15%", // Low
      barColor: "bg-emerald-500",
      textColor: "text-emerald-400",
      shadow: "shadow-[0_0_10px_rgba(16,185,129,0.3)]",
      pulse: false,
    };
  } else if (activeCount === 2) {
    hudConfig = {
      label: "Domain Collision",
      metric: "10x",
      desc: "High-Friction Complexity",
      barWidth: "50%", // Jump to mid
      barColor: "bg-amber-500",
      textColor: "text-amber-400",
      shadow: "shadow-[0_0_15px_rgba(245,158,11,0.4)]",
      pulse: true,
    };
  } else if (activeCount === 3) {
    hudConfig = {
      label: "Sovereign Synthesis",
      metric: "100x",
      desc: "Exponential Reasoning Depth",
      barWidth: "100%", // Full capacity
      barColor: "bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400",
      textColor: "text-cyan-400",
      shadow: "shadow-[0_0_30px_rgba(34,211,238,0.6)]",
      pulse: true,
    };
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-slate-900/30 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="relative w-[400px] h-[400px] flex items-center justify-center">
        {/* RING 1: AGENTIC SYSTEMS (TOP) */}
        <div
          className={`absolute w-48 h-48 rounded-full border-2 transition-all duration-1000 ease-in-out mix-blend-screen z-20
                ${
                  isActive(1)
                    ? "top-[15%] left-1/2 -translate-x-1/2 border-blue-500 bg-blue-500/10 shadow-[0_0_50px_rgba(59,130,246,0.3)] scale-100"
                    : "top-0 left-1/2 -translate-x-1/2 border-slate-700 bg-slate-800/50 scale-75 opacity-40"
                }`}
        >
          <div
            className={`absolute top-4 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
              isActive(1) ? "opacity-100" : "opacity-0"
            } text-blue-300 font-bold text-xs uppercase tracking-widest whitespace-nowrap`}
          >
            The System
          </div>
        </div>

        {/* RING 2: STRATEGY (BOTTOM RIGHT) */}
        <div
          className={`absolute w-48 h-48 rounded-full border-2 transition-all duration-1000 ease-in-out mix-blend-screen z-20
                ${
                  isActive(2)
                    ? "bottom-[15%] right-[10%] border-indigo-500 bg-indigo-500/10 shadow-[0_0_50px_rgba(99,102,241,0.3)] scale-100"
                    : "bottom-0 right-0 border-slate-700 bg-slate-800/50 scale-75 opacity-40"
                }`}
        >
          <div
            className={`absolute bottom-6 right-6 transition-opacity duration-500 ${
              isActive(2) ? "opacity-100" : "opacity-0"
            } text-indigo-300 font-bold text-xs uppercase tracking-widest whitespace-nowrap`}
          >
            The Soul
          </div>
        </div>

        {/* RING 3: PHYSICS (BOTTOM LEFT) */}
        <div
          className={`absolute w-48 h-48 rounded-full border-2 transition-all duration-1000 ease-in-out mix-blend-screen z-20
                ${
                  isActive(3)
                    ? "bottom-[15%] left-[10%] border-emerald-500 bg-emerald-500/10 shadow-[0_0_50px_rgba(16,185,129,0.3)] scale-100"
                    : "bottom-0 left-0 border-slate-700 bg-slate-800/50 scale-75 opacity-40"
                }`}
        >
          <div
            className={`absolute bottom-6 left-6 transition-opacity duration-500 ${
              isActive(3) ? "opacity-100" : "opacity-0"
            } text-emerald-300 font-bold text-xs uppercase tracking-widest whitespace-nowrap`}
          >
            The Physics
          </div>
        </div>

        {/* INTERSECTIONS (DEFICIT LABELS) */}
        {/* 1+3 (Left Side Overlap) -> System + Physics = Data Utility (No Strategy) */}
        <div
          className={`absolute left-[20%] top-[40%] text-center transition-all duration-1000 z-10 ${
            isActive(1) && isActive(3) && !allActive
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
            Data Utility
          </div>
          <div className="text-[8px] text-rose-400 mt-1">Lacks Judgment</div>
        </div>

        {/* 1+2 (Right Side Overlap) -> System + Strategy = Generalist AI (No TMT Physics) */}
        <div
          className={`absolute right-[20%] top-[40%] text-center transition-all duration-1000 z-10 ${
            isActive(1) && isActive(2) && !allActive
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
            Generalist AI
          </div>
          <div className="text-[8px] text-rose-400 mt-1">Hallucinates Tech</div>
        </div>

        {/* 2+3 (Bottom Overlap) -> Strategy + Physics = Legacy Partner (No System) */}
        <div
          className={`absolute bottom-[20%] left-1/2 -translate-x-1/2 text-center transition-all duration-1000 z-10 ${
            isActive(2) && isActive(3) && !allActive
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
            Legacy Partner
          </div>
          <div className="text-[8px] text-rose-400 mt-1">Unscalable</div>
        </div>

        {/* THE CORE (ALL 3) */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-all duration-1000 z-30 ${
            allActive ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white blur-xl opacity-50 animate-pulse"></div>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(255,255,255,0.8)] relative z-10">
              <Command className="text-slate-950 w-8 h-8" />
            </div>
          </div>
          <div className="mt-4 text-center">
            <div className="text-xs font-black text-white uppercase tracking-[0.2em] mb-1 text-shadow-glow">
              Frontier
            </div>
            <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/50 shadow-lg">
              Strategy OS
            </div>
          </div>
        </div>
      </div>

      {/* COMPLEXITY MULTIPLIER HUD (BOTTOM) */}
      <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
        <div className="flex items-end justify-between mb-2">
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mb-1 flex items-center gap-2">
              <Activity size={10} /> Reasoning Load
            </div>
            <div
              className={`text-sm font-black uppercase tracking-wide ${hudConfig.textColor} transition-colors duration-500`}
            >
              {hudConfig.label}
            </div>
          </div>
          <div className="text-right">
            <div
              className={`text-2xl font-black ${hudConfig.textColor} tabular-nums leading-none transition-colors duration-500 text-shadow-sm`}
            >
              {hudConfig.metric}
            </div>
            <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">
              {hudConfig.desc}
            </div>
          </div>
        </div>

        {/* The Meter Bar */}
        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5 relative">
          {/* Grid lines for scale */}
          <div className="absolute inset-0 flex justify-between px-1 z-10 opacity-30">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-px h-full bg-slate-900"></div>
            ))}
          </div>

          {/* The Fill */}
          <div
            className={`h-full transition-all duration-700 ease-out ${hudConfig.barColor} ${hudConfig.shadow} relative`}
            style={{ width: hudConfig.barWidth }}
          >
            {/* Glow effect at tip */}
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 blur-[2px]"></div>
          </div>
        </div>

        {/* The Hard Truth Niche Statement */}
        <div
          className={`mt-3 text-center transition-all duration-700 transform ${
            allActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <span className="text-[10px] text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full shadow-lg backdrop-blur-sm">
            Frontier spends 80% of R&D at this intersection. Most firms stop at
            the perimeter.
          </span>
        </div>
      </div>
    </div>
  );
};

const WhyUsView = ({ onNavigate }) => {
  const [viewState, setViewState] = useState("intro");
  // CHANGED: expandedTier (single) -> activeTiers (array) to allow multi-select
  const [activeTiers, setActiveTiers] = useState([]);
  const [activeShot, setActiveShot] = useState(null);

  useEffect(() => {
    if (viewState !== "sieve") {
      setActiveTiers([]);
    }
  }, [viewState]);

  const toggleTier = (id) => {
    if (activeTiers.includes(id)) {
      setActiveTiers(activeTiers.filter((t) => t !== id));
    } else {
      setActiveTiers([...activeTiers, id]);
    }
  };

  const Tiers = [
    {
      id: 1,
      title: "Agentic Systems",
      subtitle: "The Scalable Engine",
      color: "blue",
      darkColor: "bg-blue-950",
      accent: "text-blue-400",
      border: "border-blue-500/30",
      icon: Network,
      potentialTitle: "Infinite Associate",
      potentialDesc:
        "Scale research bandwidth to 24/7 infinity. No sleep, no churn.",
      complexityTitle: "The Limitation",
      complexityDesc:
        "Without Domain Logic, it's just a fast hallucination machine.",
      moatTitle: "Architected Stacks",
      moatDesc: "We don't build Chatbots. We build Reasoning Engines.",
    },
    {
      id: 2,
      title: "High-stake Strategy",
      subtitle: "Institutional DNA", // UPDATED: Explicit link to PE Tab narrative
      color: "indigo",
      darkColor: "bg-indigo-950",
      accent: "text-indigo-400",
      border: "border-indigo-500/30",
      icon: Briefcase,
      potentialTitle: "$1B+ Verdicts",
      potentialDesc:
        "Applying infinite intel to Sector Entry & Asset Selection.",
      complexityTitle: "The Limitation",
      complexityDesc:
        "Without the System, it's unscalable. Without Physics, it's generic.",
      moatTitle: "Encoded Heuristics",
      moatDesc: "Your firm's unique judgment codified into a Sovereign Asset.", // UPDATED: Focus on Client Asset
    },
    {
      id: 3,
      title: "TMT Physics",
      subtitle: "The Economic Map",
      color: "emerald",
      darkColor: "bg-emerald-950",
      accent: "text-emerald-400",
      border: "border-emerald-500/30",
      icon: ScanSearch,
      potentialTitle: "Unit Economics",
      potentialDesc:
        "Knowing with certainty if an asset is an AI-Winner or Victim.",
      complexityTitle: "The Limitation",
      complexityDesc: "Without the System, it's just a static report.",
      moatTitle: "Sovereign Orchestration",
      moatDesc: "The only engine underwriting the Quantum Physics of AI.",
    },
  ];

  // --- NEW SUB-COMPONENT: THE STRATEGIC COMBINATION LOCK ---
  const StrategicCombinationLock = ({ onNext, onBack }) => {
    // True = Frontier Choice (Aligned), False = Deviation (Generic)
    const [tumblers, setTumblers] = useState(Array(9).fill(true));
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const isAligned = tumblers.every(Boolean);

    const toggleTumbler = (index) => {
      const newTumblers = [...tumblers];
      newTumblers[index] = !newTumblers[index];
      setTumblers(newTumblers);
    };

    // RE-ORDERED INTO 3 GROUPS: STRATEGY, TECH, ENABLEMENT
    const COMBINATION_POINTS = [
      // GROUP 1: BUSINESS STRATEGY
      {
        id: 0,
        label: "Industry",
        icon: Briefcase,
        frontier: "PE / IB / Strat",
        deviation: "General Admin",
        risk: "Low-Value Context",
        group: "Business Strategy",
        color: "indigo",
      },
      {
        id: 1,
        label: "Problem",
        icon: TrendingUp,
        frontier: "Revenue / Alpha",
        deviation: "Cost / Efficiency",
        risk: "Commodity Value",
        group: "Business Strategy",
        color: "indigo",
      },
      {
        id: 2,
        label: "Sector",
        icon: Activity,
        frontier: "Tech / TMT",
        deviation: "Generalist",
        risk: "Shallow Logic",
        group: "Business Strategy",
        color: "indigo",
      },

      // GROUP 2: TECH / AI STACK
      {
        id: 3,
        label: "Architecture",
        icon: Network,
        frontier: "Multi-Agent Swarm",
        deviation: "Single Model",
        risk: "No Critic Loop",
        group: "Tech Stack",
        color: "cyan",
      },
      {
        id: 4,
        label: "Capability",
        icon: Layers,
        frontier: "Multi-modal",
        deviation: "Text-Only",
        risk: "Data Blindspots",
        group: "Tech Stack",
        color: "cyan",
      },
      {
        id: 5,
        label: "Model",
        icon: Cpu,
        frontier: "Gemini 3.0",
        deviation: "Generic LLM",
        risk: "Context Limit",
        group: "Tech Stack",
        color: "cyan",
      },

      // GROUP 3: ENABLEMENT & ADOPTION
      {
        id: 6,
        label: "Security",
        icon: Lock,
        frontier: "Sovereign Cloud",
        deviation: "Public API",
        risk: "Data Leakage",
        group: "Enablement",
        color: "emerald",
      },
      {
        id: 7,
        label: "Output",
        icon: FileText,
        frontier: "Board Memo",
        deviation: "Chat Response",
        risk: "Draft Quality",
        group: "Enablement",
        color: "emerald",
      },
      {
        id: 8,
        label: "Model",
        icon: Handshake,
        frontier: "Managed Service",
        deviation: "DIY Tool",
        risk: "Adoption Failure",
        group: "Enablement",
        color: "emerald",
      },
    ];

    return (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto animate-in slide-in-from-bottom-10 fade-in duration-700">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Settings size={12} /> System Configuration
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-2">
            The Strategic Combination
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Frontier is a 9-digit combination lock. Every choice is engineered
            for conviction. <br />
            <span className="text-slate-500 italic">
              Click a tumbler to see what happens when you deviate.
            </span>
          </p>
        </div>

        {/* STATUS BAR */}
        <div
          className={`w-full max-w-3xl mb-8 border rounded-xl p-4 flex items-center justify-between transition-all duration-500 shadow-2xl ${
            isAligned
              ? "bg-emerald-950/40 border-emerald-500/50 shadow-emerald-900/20"
              : "bg-rose-950/40 border-rose-500/50 shadow-rose-900/20"
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center border-2 transition-all duration-500 ${
                isAligned
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                  : "bg-rose-500/20 border-rose-500 text-rose-400"
              }`}
            >
              {isAligned ? <Unlock size={24} /> : <AlertTriangle size={24} />}
            </div>
            <div>
              <div
                className={`text-[10px] font-black uppercase tracking-widest mb-1 ${
                  isAligned ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {isAligned ? "SYSTEM STATUS" : "SYSTEM ALERT"}
              </div>
              <div
                className={`text-xl font-bold leading-none ${
                  isAligned ? "text-white" : "text-white"
                }`}
              >
                {isAligned
                  ? "REALM: STRATEGIC ALPHA UNLOCKED"
                  : "REALM SHIFTED: GENERIC UTILITY"}
              </div>
            </div>
          </div>
          {!isAligned && (
            <div className="text-right hidden sm:block">
              <div className="text-[10px] text-rose-300 font-bold uppercase tracking-wider mb-1">
                Conviction Lost
              </div>
              <div className="text-xs text-rose-200">
                IC-Readiness Compromised
              </div>
            </div>
          )}
        </div>

        {/* GROUP HEADERS (Desktop Visual Guide) */}
        <div className="hidden md:grid grid-cols-3 gap-6 w-full max-w-5xl mb-2 px-1">
          <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 pl-1 border-b border-indigo-500/30 pb-2">
            Business Strategy
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 pl-1 border-b border-cyan-500/30 pb-2">
            AI Stack
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 pl-1 border-b border-emerald-500/30 pb-2">
            Enablement
          </div>
        </div>

        {/* THE LOCK (9 HORIZONTAL TUMBLERS) */}
        <div className="grid grid-cols-3 md:grid-cols-9 gap-2 w-full max-w-5xl mb-12 perspective-1000">
          {COMBINATION_POINTS.map((point, i) => (
            <div
              key={i}
              onClick={() => toggleTumbler(i)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative h-48 rounded-xl border cursor-pointer transition-all duration-500 transform-style-3d group ${
                tumblers[i]
                  ? `bg-slate-900/40 border-${point.color}-500/30 hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.2)]`
                  : "bg-rose-950/20 border-rose-500/40 hover:border-rose-400"
              }`}
            >
              {/* Tumbler Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-between p-4">
                {/* Top Label */}
                <div
                  className={`text-[9px] font-bold uppercase tracking-widest mb-2 ${
                    tumblers[i] ? `text-${point.color}-300` : "text-rose-400"
                  }`}
                >
                  {point.label}
                </div>

                {/* Icon */}
                <div
                  className={`transition-all duration-500 ${
                    tumblers[i]
                      ? "scale-100 opacity-100"
                      : "scale-90 opacity-50 grayscale"
                  }`}
                >
                  <point.icon
                    size={24}
                    className={
                      tumblers[i] ? `text-${point.color}-400` : "text-rose-500"
                    }
                  />
                </div>

                {/* Value (Rotating Text) */}
                <div className="text-center mt-auto">
                  <div
                    className={`text-[10px] md:text-xs font-bold leading-tight transition-all duration-300 ${
                      tumblers[i] ? "text-white" : "text-rose-300"
                    }`}
                  >
                    {tumblers[i] ? point.frontier : point.deviation}
                  </div>
                  {!tumblers[i] && (
                    <div className="text-[8px] font-bold text-rose-500 uppercase tracking-wide mt-2 bg-rose-950/50 px-1 py-0.5 rounded border border-rose-900/50 hidden md:block">
                      {point.risk}
                    </div>
                  )}
                </div>

                {/* Connection Line (Visual) */}
                <div
                  className={`absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent -z-10 transition-opacity ${
                    tumblers[i] ? "opacity-100" : "opacity-0"
                  }`}
                ></div>
              </div>

              {/* Hover Glow */}
              {tumblers[i] && (
                <div
                  className={`absolute inset-0 bg-${point.color}-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none`}
                ></div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="px-8 py-3 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider"
          >
            Back
          </button>
          <button
            onClick={onNext}
            className={`px-8 py-3 rounded-full border text-xs font-bold uppercase tracking-widest transition-all shadow-lg ${
              isAligned
                ? "bg-emerald-500 text-slate-900 border-emerald-400 hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                : "bg-transparent border-slate-700 text-slate-500 hover:text-slate-300 hover:border-slate-500"
            }`}
          >
            {isAligned
              ? "Proceed to Competition"
              : "Reset Combination to Proceed"}
          </button>
        </div>
      </div>
    );
  };

  const KillShots = [
    {
      id: "legacy",
      competitor: "Pure Strategy Firms",
      logos: (
        <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
          <div
            className="w-10 h-10 rounded-full bg-[#051c2c] text-white flex items-center justify-center font-serif font-black text-sm border-2 border-slate-800 shadow-lg z-30"
            title="McKinsey"
          >
            M
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#CC0000] text-white flex items-center justify-center font-serif font-black text-sm border-2 border-slate-800 shadow-lg z-20"
            title="Bain"
          >
            B
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#2d6a4f] text-white flex items-center justify-center font-serif font-black text-sm border-2 border-slate-800 shadow-lg z-10"
            title="BCG"
          >
            B
          </div>
        </div>
      ),
      player: "MBB (McKinsey, Bain, BCG)",
      deficit: "The System Gap",
      deficitDesc:
        "World-class judgment trapped in biological bottlenecks. They can't scale the 'Partner Mind' to 24/7 execution.",
      killShot: "The Scalable System",
      killShotDesc:
        "We codify the 'Partner Mind' into an Agentic Workforce. Judgment becomes scalable software, not billable hours.",
      icon: Bot,
      color: "blue",
    },
    {
      id: "tech",
      competitor: "Implementation & Tech",
      logos: (
        <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
          <div
            className="w-10 h-10 rounded-full bg-[#A100FF] text-white flex items-center justify-center font-bold text-sm border-2 border-slate-800 shadow-lg z-30"
            title="Accenture"
          >
            {">"}
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#D04A02] text-white flex items-center justify-center font-serif font-bold text-[10px] border-2 border-slate-800 shadow-lg z-20 italic"
            title="PwC"
          >
            pwc
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#FFE600] text-black flex items-center justify-center font-bold text-sm border-2 border-slate-800 shadow-lg z-10 tracking-tighter"
            title="EY"
          >
            EY
          </div>
        </div>
      ),
      player: "Accenture / Big 4",
      deficit: "The Soul Gap",
      deficitDesc:
        "They build the 'Body' (Cloud/Data Infra) but lack the 'Strategic Soul' to make high-stakes decisions. Passive plumbing.",
      killShot: "The Strategic Soul",
      killShotDesc:
        "We provide the 'Active Brain' that runs on their infrastructure. We don't just move data; we underwrite verdicts.",
      icon: BrainCircuit,
      color: "indigo",
    },
    {
      id: "internal",
      competitor: "Generalist AI / Internal",
      logos: (
        <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
          <div
            className="w-10 h-10 rounded-full bg-[#10a37f] text-white flex items-center justify-center font-bold text-[10px] border-2 border-slate-800 shadow-lg z-30"
            title="OpenAI"
          >
            GPT
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#24292e] text-white flex items-center justify-center font-bold text-[10px] border-2 border-slate-800 shadow-lg z-20"
            title="Internal"
          >
            In
          </div>
          <div
            className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px] border-2 border-slate-800 shadow-lg z-10"
            title="Generic"
          >
            LLM
          </div>
        </div>
      ),
      player: "Generalist AI / Internal",
      deficit: "The Physics Gap",
      deficitDesc:
        "General models don't know TMT unit economics. They hallucinate strategy because they lack the 'Economic Map.'",
      killShot: "TMT Physics",
      killShotDesc:
        "Our agents are pre-trained on the specific laws of TMT value creation (SaaS Metrics, AI CapEx). We calculate, we don't guess.",
      icon: Calculator,
      color: "emerald",
    },
  ];

  const renderStack = () => {
    return (
      <div className="flex flex-col-reverse gap-3 w-96 items-center transition-all duration-500 mx-auto">
        {[0, 1, 2].map((index) => {
          const tierData = Tiers[index];

          return (
            <div
              key={index}
              className={`w-full rounded-xl border-2 p-5 flex flex-col justify-center transition-all duration-700 transform relative overflow-hidden h-28 ${tierData.darkColor} ${tierData.border} shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:scale-105`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`p-2 rounded-lg bg-white/10 ${tierData.accent}`}
                >
                  {React.createElement(tierData.icon, { size: 20 })}
                </div>
                <span
                  className={`text-xs font-bold uppercase tracking-widest ${tierData.accent}`}
                >
                  Layer {index + 1}
                </span>
              </div>
              <div className="text-xl font-black text-white uppercase tracking-tight leading-none">
                {tierData.moatTitle}
              </div>
            </div>
          );
        })}
        <div className="w-full h-1 bg-slate-800/50 rounded-full mt-4"></div>
        <div className="text-[10px] text-slate-600 uppercase tracking-[0.3em] font-bold mt-1">
          Frontier Strategic Stack
        </div>
      </div>
    );
  };

  return (
    <div className="w-full min-h-full bg-slate-950 text-white font-sans overflow-hidden relative selection:bg-indigo-500/30">
      <style>{`
            @keyframes pulse-slow {
                0%, 100% { transform: scale(1); opacity: 0.5; }
                50% { transform: scale(1.05); opacity: 0.8; }
            }
            @keyframes ping-slow {
                75%, 100% { transform: scale(2); opacity: 0; }
            }
            @keyframes text-shimmer {
                0% { background-position: -200% center; }
                100% { background-position: 200% center; }
            }
            .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
            .animate-ping-slow { animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite; }
            .animate-gradient-text {
                background-size: 200% auto;
                animation: text-shimmer 4s linear infinite;
            }
        `}</style>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10 flex flex-col min-h-screen justify-center">
        {viewState === "intro" && (
          <div className="text-center animate-in fade-in zoom-in-95 duration-700 flex flex-col items-center max-w-5xl mx-auto">
            {/* TRINITY VISUAL - UPDATED ALIGNMENT */}
            <div className="relative w-48 h-40 mb-10 flex items-center justify-center">
              {/* Top Ring - Kept at aligned position */}
              <div className="absolute top-3 left-[28%] -translate-x-1/2 w-24 h-24 rounded-full border-2 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.4)] animate-pulse-slow mix-blend-screen bg-indigo-500/20 z-10"></div>

              {/* Bottom Left Ring - Fixed at left-4 */}
              <div
                className="absolute bottom-0 left-4 w-24 h-24 rounded-full border-2 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.4)] animate-pulse-slow mix-blend-screen bg-cyan-500/20 z-10"
                style={{ animationDelay: "1s" }}
              ></div>

              {/* Bottom Right Ring - Fixed at right-4 */}
              <div
                className="absolute bottom-0 right-4 w-24 h-24 rounded-full border-2 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.4)] animate-pulse-slow mix-blend-screen bg-emerald-500/20 z-10"
                style={{ animationDelay: "2s" }}
              ></div>

              {/* Center Core - Fine-tuned alignment (50%, 58%) */}
              <div className="absolute top-[58%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_50px_rgba(255,255,255,1)] z-20 animate-ping-slow"></div>
              <div className="absolute top-[58%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full z-30"></div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 shadow-sm">
              <Command size={12} className="text-white" /> The Winning
              Combination
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-none">
              THE ARCHITECTURE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 animate-gradient-text">
                OF CONVICTION.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
              Pure AI is too general. Pure consulting is too slow.{" "}
              <br className="hidden md:block" />
              Frontier is the only Strategy OS built at the intersection of{" "}
              <strong className="text-white">Agentic Intelligence</strong>,{" "}
              <strong className="text-white">Strategic Heuristics</strong>, and{" "}
              <strong className="text-white">TMT Physics</strong>.
            </p>

            <button
              onClick={() => setViewState("sieve")}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-950 text-sm font-black uppercase tracking-widest rounded-full hover:bg-indigo-50 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              Explore The Trinity
              <ArrowDown
                size={16}
                className="group-hover:translate-y-1 transition-transform"
              />
            </button>
          </div>
        )}

        {viewState === "sieve" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center animate-in slide-in-from-bottom-10 fade-in duration-700 h-full">
            <div className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center lg:h-[600px] border-r border-white/5 pr-8 relative">
              {/* Market Reality Stat - INCREASED WIDTH */}
              <div className="absolute top-0 left-0 bg-rose-950/30 border border-rose-500/30 px-4 py-3 rounded-xl backdrop-blur-md z-30 max-w-[220px] animate-float-delayed">
                <div className="text-[9px] font-bold text-rose-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Activity size={10} /> Market Reality
                </div>
                <div className="text-white text-xs leading-snug">
                  <strong className="text-rose-400">92%</strong> of TMT deals
                  fail to realize AI-uplift due to the Reasoning Gap.
                </div>
              </div>

              <div className="absolute inset-0 rounded-3xl overflow-hidden bg-slate-900/30 border border-white/5">
                {/* UPDATED: Using TrinityLiveVisual instead of SieveCanvas */}
                <TrinityLiveVisual activeTiers={activeTiers} />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-black text-white tracking-tight mb-1">
                    The Trinity of Conviction
                  </h2>
                  <p className="text-sm text-slate-400">
                    Combine the 3 Pillars to reveal the Frontier Advantage.
                  </p>
                </div>
                {/* NAVIGATION FIXED: Points to Combination Lock */}
                <button
                  onClick={() => setViewState("combination")}
                  className={`px-6 py-2 rounded-full border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest hover:bg-emerald-500/10 transition-all ${
                    activeTiers.length === 3
                      ? "opacity-100 animate-pulse"
                      : "opacity-50"
                  }`}
                >
                  Next: System Configuration →
                </button>
              </div>

              <div className="space-y-4">
                {Tiers.map((tier) => {
                  const isOpen = activeTiers.includes(tier.id);
                  return (
                    <div
                      key={tier.id}
                      className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
                        isOpen
                          ? `${tier.darkColor} ${tier.border} bg-opacity-40`
                          : "bg-white/5 border-white/10 hover:border-white/20"
                      }`}
                    >
                      <button
                        onClick={() => toggleTier(tier.id)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-2 rounded-lg bg-slate-950 border border-white/10 ${
                              tier.accent
                            } ${
                              isOpen
                                ? "shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                                : ""
                            }`}
                          >
                            {React.createElement(tier.icon, { size: 20 })}
                          </div>
                          <div>
                            <div
                              className={`text-[10px] font-bold uppercase tracking-widest mb-0.5 ${
                                isOpen ? tier.accent : "text-slate-500"
                              }`}
                            >
                              Pillar 0{tier.id}
                            </div>
                            <h3
                              className={`text-xl font-bold ${
                                isOpen ? "text-white" : "text-slate-300"
                              }`}
                            >
                              {tier.title}
                            </h3>
                          </div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                            isOpen
                              ? `bg-${tier.color}-500 border-${tier.color}-500`
                              : "border-slate-600 group-hover:border-slate-400"
                          }`}
                        >
                          {isOpen && (
                            <CheckCircle2 size={14} className="text-white" />
                          )}
                        </div>
                      </button>

                      <div
                        className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${
                          isOpen
                            ? "max-h-[600px] opacity-100 pb-6"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pt-2 border-t border-white/5">
                          <p className="text-base text-slate-300 mb-6 leading-relaxed">
                            {tier.subtitle}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="p-4 rounded-xl bg-slate-950/50 border border-emerald-500/20">
                              <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Zap size={12} /> The Potential
                              </div>
                              <div className="text-sm font-bold text-white mb-1">
                                {tier.potentialTitle}
                              </div>
                              <div className="text-xs text-slate-400 leading-relaxed">
                                {tier.potentialDesc}
                              </div>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-950/50 border border-rose-500/20">
                              <div className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Activity size={12} /> The Deficit
                              </div>
                              <div className="text-sm font-bold text-white mb-1">
                                {tier.complexityTitle}
                              </div>
                              <div className="text-xs text-slate-400 leading-relaxed">
                                {tier.complexityDesc}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* NEW STATE: COMBINATION LOCK */}
        {viewState === "combination" && (
          <StrategicCombinationLock
            onBack={() => setViewState("sieve")}
            onNext={() => setViewState("killshots")}
          />
        )}

        {viewState === "killshots" && (
          <div className="flex flex-col items-center justify-center h-full animate-in slide-in-from-bottom-10 fade-in duration-700 max-w-6xl mx-auto">
            <div className="flex items-center justify-between w-full mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold uppercase tracking-widest mb-2">
                  <Crosshair size={12} /> Competitive Positioning
                </div>
                <h2 className="text-4xl font-black text-white tracking-tight mb-2">
                  The "Kill Shots"
                </h2>
                <p className="text-[11px] text-slate-500 font-medium bg-slate-900/50 px-3 py-1.5 rounded-lg border border-white/5 inline-block">
                  * Comparison refers specifically to{" "}
                  <span className="text-slate-400">Strategy & Investment</span>{" "}
                  practices.
                </p>
              </div>
              <button
                onClick={() => setViewState("verdict")}
                className="px-6 py-2 rounded-full border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest hover:bg-emerald-500/10 transition-all"
              >
                The Verdict →
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-start">
              {KillShots.map((shot) => {
                const isActive = activeShot === shot.id;
                return (
                  <div
                    key={shot.id}
                    className={`bg-slate-900/50 border rounded-2xl p-6 flex flex-col transition-all duration-500 group relative overflow-hidden cursor-pointer ${
                      isActive
                        ? "border-white/30 bg-slate-900 shadow-2xl scale-[1.02] z-10"
                        : "border-white/10 hover:border-white/20"
                    }`}
                    onMouseEnter={() => setActiveShot(shot.id)}
                    onMouseLeave={() => setActiveShot(null)}
                    onClick={() => setActiveShot(isActive ? null : shot.id)}
                  >
                    <div className="relative z-20">
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`text-xs font-bold text-${shot.color}-400 uppercase tracking-widest`}
                        >
                          {shot.competitor}
                        </div>
                        {React.createElement(shot.icon, {
                          size: 16,
                          className: `text-${shot.color}-400`,
                        })}
                      </div>
                      <div className="h-12 flex items-center mb-2">
                        {shot.logos}
                      </div>
                      <div
                        className={`text-lg font-bold text-white transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-70"
                        }`}
                      >
                        {shot.player}
                      </div>
                    </div>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isActive
                          ? "max-h-[500px] opacity-100 mt-6"
                          : "max-h-0 opacity-0 mt-0"
                      }`}
                    >
                      <div className="mb-4 p-4 rounded-xl bg-slate-950/80 border border-rose-500/20">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                          <ArrowDown size={10} className="text-rose-500" />{" "}
                          Their Deficit
                        </div>
                        <div className="text-sm font-bold text-slate-300 mb-1">
                          {shot.deficit}
                        </div>
                        <div className="text-xs text-slate-500 leading-relaxed">
                          {shot.deficitDesc}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-indigo-950/50 border border-indigo-500/30">
                        <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                          <Zap size={10} className="text-indigo-400" /> Frontier
                          Kill Shot
                        </div>
                        <div className="text-sm font-bold text-white mb-1">
                          {shot.killShot}
                        </div>
                        <div className="text-xs text-indigo-200 leading-relaxed">
                          {shot.killShotDesc}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t border-white/5 flex justify-center transition-all duration-300 ${
                        isActive
                          ? "opacity-0 h-0 p-0 overflow-hidden border-0"
                          : "opacity-100"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-2 group-hover:text-slate-400">
                        <Activity size={10} /> Hover to Analyze
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className={`mt-6 w-full bg-slate-900/50 border rounded-2xl p-6 flex flex-col transition-all duration-500 group relative overflow-hidden cursor-pointer ${
                activeShot === "ecosystem"
                  ? "border-indigo-500/50 bg-slate-900 shadow-2xl scale-[1.01] z-10"
                  : "border-white/10 hover:border-white/20"
              }`}
              onMouseEnter={() => setActiveShot("ecosystem")}
              onMouseLeave={() => setActiveShot(null)}
              onClick={() =>
                setActiveShot(activeShot === "ecosystem" ? null : "ecosystem")
              }
            >
              <div className="relative z-20 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                      Ecosystem Partners
                    </span>
                    <Network size={16} className="text-indigo-400" />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Foundational Models / Enterprise Ontology / Market
                    Intelligence / Cloud Hyperscalers
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-slate-800 shadow-lg z-40 p-2">
                      <svg viewBox="0 0 24 24" className="w-full h-full">
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          fill="#EA4335"
                        />
                      </svg>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#10a37f] flex items-center justify-center border-2 border-slate-800 shadow-lg z-30 p-2 text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-full h-full"
                        fill="currentColor"
                      >
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1195 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.453l-.142.0805L8.704 5.4599a.7948.7948 0 0 0-.3927.6813zm1.09-1.1069l2.4054 1.3886 2.391-1.3886v-2.7709l-2.4054-1.3933-2.391 1.3933z" />
                      </svg>
                    </div>
                    {/* Palantir */}
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-[8px] border-2 border-slate-800 shadow-lg z-20 tracking-tighter uppercase">
                      PLTR
                    </div>
                    {/* Microsoft */}
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-slate-800 shadow-lg z-10 p-2.5">
                      <svg viewBox="0 0 23 23" className="w-full h-full">
                        <path fill="#f35325" d="M1 1h10v10H1z" />
                        <path fill="#81bc06" d="M12 1h10v10H12z" />
                        <path fill="#05a6f0" d="M1 12h10v10H1z" />
                        <path fill="#ffba08" d="M12 12h10v10H12z" />
                      </svg>
                    </div>
                    {/* Pitchbook */}
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-[9px] border-2 border-slate-800 shadow-lg z-0">
                      PB
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  activeShot === "ecosystem"
                    ? "max-h-[300px] opacity-100 mt-6"
                    : "max-h-0 opacity-0 mt-0"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-rose-500/20">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <ArrowDown size={10} className="text-rose-500" /> The
                      Integration Gap
                    </div>
                    <div className="text-sm font-bold text-slate-300 mb-1">
                      Passive Infrastructure
                    </div>
                    <div className="text-xs text-slate-500 leading-relaxed">
                      Great Systems of Record, but they lack the 'Strategic
                      Chef' to cook the data. They provide the body; we provide
                      the brain.
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-950/50 border border-indigo-500/30 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Zap size={10} className="text-indigo-400" /> Frontier
                        Role
                      </div>
                      <div className="text-sm font-bold text-white mb-1">
                        The Sovereign Handshake
                      </div>
                      <div className="text-xs text-indigo-200 leading-relaxed mb-4">
                        We act as the 'Strategic Brain' while leveraging the
                        'Foundation' of G42 and Microsoft for security
                        cover-fire.
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate("ecosystem");
                      }}
                      className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      View Ecosystem Network <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>

              <div
                className={`absolute bottom-6 right-6 transition-all duration-300 ${
                  activeShot === "ecosystem" ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="text-[10px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-2 group-hover:text-slate-400">
                  <Activity size={10} /> Analyze Partnership
                </span>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <button
                onClick={() => setViewState("combination")}
                className="px-8 py-3 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {viewState === "verdict" && (
          <div className="text-center animate-in fade-in zoom-in-95 duration-1000 flex flex-col items-center w-full max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
              <CheckCircle2 size={14} /> The Strategic Partner
            </div>

            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
              BUILT FOR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                PERMANENCE.
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl leading-relaxed mb-16">
              Beyond the strategic monopoly, Frontier is designed from the
              ground up for the AI Era.{" "}
              <strong className="text-white">Zero Legacy Baggage.</strong> We
              don't just deliver answers; we build your long-term cognitive
              asset.
            </p>

            {/* REDESIGNED VERDICT CARDS: Strategic Artifact Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-16 text-left">
              {/* Card 1 */}
              <div className="bg-slate-900 border-t-4 border-indigo-500 rounded-xl p-6 shadow-2xl hover:-translate-y-1 transition-transform duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] font-mono text-slate-500">
                    ART-01
                  </div>
                  <BrainCircuit
                    size={20}
                    className="text-indigo-400 group-hover:text-indigo-300 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  Sovereign <br />
                  Digital Twin
                </h3>
                <div className="h-px w-8 bg-indigo-500/30 mb-3"></div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  A permanent cognitive asset. We capture your{" "}
                  <span className="text-indigo-300">"Strategic Soul"</span> into
                  a model that compounds wisdom with every deal.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-slate-900 border-t-4 border-emerald-500 rounded-xl p-6 shadow-2xl hover:-translate-y-1 transition-transform duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] font-mono text-slate-500">
                    ART-02
                  </div>
                  <ShieldCheck
                    size={20}
                    className="text-emerald-400 group-hover:text-emerald-300 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  Air-Gapped <br />
                  Vault
                </h3>
                <div className="h-px w-8 bg-emerald-500/30 mb-3"></div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Absolute data dignity. Your reasoning engine runs{" "}
                  <span className="text-emerald-300">In-Tenant</span>. Zero
                  training on public models. Zero egress.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-slate-900 border-t-4 border-amber-500 rounded-xl p-6 shadow-2xl hover:-translate-y-1 transition-transform duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] font-mono text-slate-500">
                    ART-03
                  </div>
                  <Award
                    size={20}
                    className="text-amber-400 group-hover:text-amber-300 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  Decision-Grade <br />
                  Verdicts
                </h3>
                <div className="h-px w-8 bg-amber-500/30 mb-3"></div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  We don't sell hours; we sell the{" "}
                  <span className="text-amber-300">Strategic Verdict</span>.
                  Engineered for the $1B+ call, not the slide deck.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-slate-900 border-t-4 border-blue-500 rounded-xl p-6 shadow-2xl hover:-translate-y-1 transition-transform duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] font-mono text-slate-500">
                    ART-04
                  </div>
                  <RotateCw
                    size={20}
                    className="text-blue-400 group-hover:text-blue-300 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  End-to-End <br />
                  Orchestration
                </h3>
                <div className="h-px w-8 bg-blue-500/30 mb-3"></div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Strategy → Build → Adoption. We bridge the gap between{" "}
                  <span className="text-blue-300">Architecting</span> the mind
                  and <span className="text-blue-300">Operating</span> the
                  hands.
                </p>
              </div>
            </div>

            <div className="mb-12 opacity-80 animate-in fade-in duration-1000 delay-500">
              <div className="w-24 h-24 mx-auto border-2 border-emerald-500/30 rounded-full flex items-center justify-center relative">
                <div className="absolute inset-0 border border-emerald-500/10 rounded-full animate-ping-slow"></div>
                <div className="text-center">
                  <div className="text-[8px] uppercase tracking-widest text-emerald-500 font-bold mb-1">
                    Certified
                  </div>
                  <ShieldCheck size={24} className="text-emerald-400 mx-auto" />
                  <div className="text-[8px] uppercase tracking-widest text-emerald-500 font-bold mt-1">
                    Sovereign
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setViewState("killshots")}
                className="px-8 py-4 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider"
              >
                Back
              </button>
              <button
                onClick={() => {
                  if (onNavigate) {
                    onNavigate("principals");
                    document
                      .querySelector("main")
                      ?.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="px-12 py-4 bg-emerald-500 text-slate-950 font-black uppercase tracking-widest rounded-full hover:bg-emerald-400 transition-all hover:scale-105 shadow-[0_0_40px_rgba(16,185,129,0.3)] flex items-center gap-3"
              >
                <Zap size={18} fill="currentColor" /> Initialize Partnership
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const [isWorkforceOpen, setIsWorkforceOpen] = useState(true);
  const [isPlatformOpen, setIsPlatformOpen] = useState(true);
  const [isTransformationOpen, setIsTransformationOpen] = useState(true);
  const [isFirmOpen, setIsFirmOpen] = useState(true);

  // Auto-expand if activeTab matches group
  useEffect(() => {
    if (["mission-control", "gtm-agents", "gcc-agents"].includes(activeTab)) {
      setIsWorkforceOpen(true);
    }
    // Updated Logic for System Design & Intelligence Stack
    if (
      ["system-design", "agent-fabrication", "intelligence-stack"].includes(
        activeTab
      )
    ) {
      setIsPlatformOpen(true);
    }
    if (
      [
        "enterprise-adoption",
        "strategic-partnering",
        "orchestration-hub",
        "agentic-coe",
      ].includes(activeTab)
    ) {
      setIsTransformationOpen(true);
    }
    if (["why-us", "principals", "ecosystem"].includes(activeTab)) {
      setIsFirmOpen(true);
    }
  }, [activeTab]);

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0 transition-all duration-300 relative z-20`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-9 bg-white border border-slate-200 rounded-full p-1 text-slate-400 hover:text-slate-600 shadow-sm z-30 focus:outline-none"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Logo Section */}
      <div
        className={`p-6 border-b border-slate-100 ${
          !isOpen && "flex justify-center px-2"
        }`}
      >
        <div
          className="flex items-center gap-3 mb-1 overflow-hidden group cursor-pointer"
          onClick={() => setActiveTab("frontier-ai")}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
            <Command className="text-white w-6 h-6" />
          </div>
          <span
            className={`font-bold text-slate-800 text-xl tracking-tight whitespace-nowrap transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-0 w-0"
            }`}
          >
            Frontier
          </span>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-4 space-y-2 flex flex-col overflow-y-auto no-scrollbar">
        {/* GROUP 1: WORKFORCE (Prioritized Top) */}
        <div>
          {isOpen ? (
            <button
              onClick={() => setIsWorkforceOpen(!isWorkforceOpen)}
              className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors mb-1 mt-2"
            >
              <span>Agent Workforce</span>
              {isWorkforceOpen ? (
                <ChevronDown size={12} />
              ) : (
                <ChevronRight size={12} />
              )}
            </button>
          ) : (
            <div className="flex justify-center py-2">
              <Users className="w-4 h-4 text-slate-300" />
            </div>
          )}

          <div
            className={`${
              !isWorkforceOpen && isOpen ? "hidden" : "block"
            } space-y-1`}
          >
            <button
              onClick={() => setActiveTab("mission-control")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "mission-control"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Private Equity"
            >
              <Briefcase className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Private Equity</span>}
            </button>

            <button
              onClick={() => setActiveTab("gtm-agents")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "gtm-agents"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Strategy"
            >
              <Rocket className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Strategy</span>}
            </button>

            <button
              onClick={() => setActiveTab("gcc-agents")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "gcc-agents"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="GCC Innovation"
            >
              <Globe className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>GCC Innovation</span>}
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-100 mx-2 my-2"></div>

        {/* GROUP 2: COGNITIVE ENGINE */}
        <div>
          {isOpen ? (
            <button
              onClick={() => setIsPlatformOpen(!isPlatformOpen)}
              className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors mb-1 mt-2"
            >
              <span>Cognitive Engine</span>
              {isPlatformOpen ? (
                <ChevronDown size={12} />
              ) : (
                <ChevronRight size={12} />
              )}
            </button>
          ) : (
            <div className="flex justify-center py-2">
              <Cpu className="w-4 h-4 text-slate-300" />
            </div>
          )}
          <div
            className={`${
              !isPlatformOpen && isOpen ? "hidden" : "block"
            } space-y-1`}
          >
            <button
              onClick={() => setActiveTab("system-design")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "system-design"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="System Design"
            >
              <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>System Design</span>}
            </button>

            <button
              onClick={() => setActiveTab("agent-fabrication")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "agent-fabrication"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Agent Fabrication"
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Agent Fabrication</span>}
            </button>

            <button
              onClick={() => setActiveTab("intelligence-stack")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "intelligence-stack"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Intelligence Stack"
            >
              <Database className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Intelligence Stack</span>}
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-100 mx-2 my-2"></div>

        {/* GROUP 3: TRANSFORMATION HUB */}
        <div>
          {isOpen ? (
            <button
              onClick={() => setIsTransformationOpen(!isTransformationOpen)}
              className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors mb-1 mt-2"
            >
              <span>Transformation Hub</span>
              {isTransformationOpen ? (
                <ChevronDown size={12} />
              ) : (
                <ChevronRight size={12} />
              )}
            </button>
          ) : (
            <div className="flex justify-center py-2">
              <GraduationCap className="w-4 h-4 text-slate-300" />
            </div>
          )}
          <div
            className={`${
              !isTransformationOpen && isOpen ? "hidden" : "block"
            } space-y-1`}
          >
            <button
              onClick={() => setActiveTab("strategic-partnering")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "strategic-partnering"
                  ? "bg-amber-500 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Partnership Models"
            >
              <Handshake className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Partnership Models</span>}
            </button>

            <button
              onClick={() => setActiveTab("orchestration-hub")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "orchestration-hub"
                  ? "bg-amber-500 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Orchestration Hub"
            >
              <Component className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Orchestration Hub</span>}
            </button>

            <button
              onClick={() => setActiveTab("agentic-coe")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "agentic-coe"
                  ? "bg-amber-500 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Agentic CoE"
            >
              <Hexagon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Agentic CoE</span>}
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-100 mx-2 my-2"></div>

        {/* GROUP 4: THE FIRM */}
        <div>
          {isOpen ? (
            <button
              onClick={() => setIsFirmOpen(!isFirmOpen)}
              className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors mb-1 mt-2"
            >
              <span>The Firm</span>
              {isFirmOpen ? (
                <ChevronDown size={12} />
              ) : (
                <ChevronRight size={12} />
              )}
            </button>
          ) : (
            <div className="flex justify-center py-2">
              <Building2 className="w-4 h-4 text-slate-300" />
            </div>
          )}
          <div
            className={`${
              !isFirmOpen && isOpen ? "hidden" : "block"
            } space-y-1`}
          >
            <button
              onClick={() => setActiveTab("why-us")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "why-us"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Why Us"
            >
              <Sparkles className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Why Us</span>}
            </button>

            <button
              onClick={() => setActiveTab("principals")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "principals"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Leadership"
            >
              <Users2 className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Leadership</span>}
            </button>

            <button
              onClick={() => setActiveTab("ecosystem")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "ecosystem"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50"
              } ${!isOpen ? "justify-center px-2" : ""}`}
              title="Ecosystem"
            >
              <Network className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>Ecosystem</span>}
            </button>
          </div>
        </div>
      </nav>
      {/* Bottom Profile Section Removed as requested */}
    </div>
  );
};

// --- ORCHESTRATION STUDIO COMPONENTS ---

// --- VISUAL COMPONENT: COMMAND & CONTROL MAP (Hero Visual) ---
const CommandControlMap = () => {
  return (
    <div className="relative w-full aspect-[4/3] max-w-[600px] flex items-center justify-center">
      {/* Central Node (The Orchestrator) */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-white relative z-20 group cursor-default">
          {/* Inner Ring Pulse */}
          <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30 animate-ping-slow"></div>
          <User
            size={32}
            className="text-white group-hover:scale-110 transition-transform"
          />
        </div>
        <div className="mt-4 bg-white border border-slate-200 px-4 py-2 rounded-lg shadow-lg text-center z-20 relative">
          <div className="text-xs font-bold text-slate-900 uppercase tracking-widest">
            Orchestrator Command
          </div>
          <div className="text-[10px] text-slate-500">Director's HUD</div>
          {/* Connector to top */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4 bg-slate-200"></div>
        </div>
      </div>

      {/* Radiant Lines & Return Pulses */}
      <svg
        className="absolute inset-0 w-full h-full z-10 overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>{/* Markers can be added here if needed */}</defs>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 50 + 40 * Math.cos(rad);
          const y2 = 50 + 40 * Math.sin(rad);
          return (
            <g key={i}>
              {/* Base Line */}
              <line
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="#e2e8f0"
                strokeWidth="0.5"
                strokeDasharray="2 2"
              />
              {/* Outward Pulse (Command) - Indigo - Reduced frequency (Even rays only) */}
              {i % 2 === 0 && (
                <circle r="1" fill="#6366f1" opacity="0.8">
                  <animateMotion
                    dur={`${4 + i * 0.5}s`}
                    repeatCount="indefinite"
                    path={`M50,50 L${x2},${y2}`}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="linear"
                  />
                </circle>
              )}
              {/* Inward Pulse (Synthesis/Return) - Emerald - Reduced frequency (Odd rays only) */}
              {i % 2 !== 0 && (
                <circle r="0.8" fill="#10b981" opacity="0.6">
                  <animateMotion
                    dur={`${4 + i * 0.5}s`}
                    repeatCount="indefinite"
                    path={`M${x2},${y2} L50,50`}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="linear"
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Orbiting Clusters (The Autonomous Deal Team) */}
      {/* Node 1: Sourcing */}
      <div className="absolute top-[5%] left-[10%] p-3 bg-white border border-indigo-100 rounded-xl shadow-lg flex items-center gap-3 animate-[float_6s_ease-in-out_infinite] z-20">
        <div className="relative">
          <OrbitingAvatar size="sm" color="indigo" />
          {/* Artifact Badge */}
          <div
            className="absolute -right-2 -top-2 bg-white border border-slate-100 p-1 rounded-md shadow-sm"
            title="Target List Artifact"
          >
            <FileText size={8} className="text-slate-400" />
          </div>
        </div>
        <div>
          <div className="text-[10px] font-bold text-slate-900">
            Sourcing Agents
          </div>
          <div className="text-[9px] text-slate-500">
            Scanning Private Signals
          </div>
        </div>
      </div>

      {/* Node 2: Thesis Agents */}
      <div className="absolute bottom-[10%] right-[10%] p-3 bg-white border border-emerald-100 rounded-xl shadow-lg flex items-center gap-3 animate-[float_8s_ease-in-out_infinite_1s] z-20">
        <div className="relative">
          <OrbitingAvatar size="sm" color="emerald" />
          <div
            className="absolute -right-2 -top-2 bg-white border border-slate-100 p-1 rounded-md shadow-sm"
            title="Market Model Artifact"
          >
            <LayoutTemplate size={8} className="text-slate-400" />
          </div>
        </div>
        <div>
          <div className="text-[10px] font-bold text-slate-900">
            Thesis Agents
          </div>
          <div className="text-[9px] text-slate-500">
            Validating Revenue Quality
          </div>
        </div>
      </div>

      {/* Node 3: Diligence Agents */}
      <div className="absolute top-[10%] right-[10%] p-3 bg-white border border-rose-100 rounded-xl shadow-lg flex items-center gap-3 animate-[float_7s_ease-in-out_infinite_0.5s] z-20">
        <div className="relative">
          <OrbitingAvatar size="sm" color="rose" />
          <div
            className="absolute -right-2 -top-2 bg-white border border-slate-100 p-1 rounded-md shadow-sm"
            title="Risk Audit Artifact"
          >
            <ShieldCheck size={8} className="text-slate-400" />
          </div>
        </div>
        <div>
          <div className="text-[10px] font-bold text-slate-900">
            Diligence Agents
          </div>
          <div className="text-[9px] text-slate-500">Auditing AI Moat</div>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
      `}</style>
    </div>
  );
};

// --- NEW COMPONENT: STRATEGIC SKILLSET PIVOT (Replaces Bandwidth Bar) ---
const StrategicSkillsetPivot = () => {
  const pivots = [
    {
      domain: "Information Mining",
      legacy: { label: "Manual Synthesis", sub: "Scrubbing 10-Ks" },
      future: { label: "Hypothesis Injection", sub: "Strategic Spark Design" },
      icon: ScanSearch,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      domain: "Analytical Rigor",
      legacy: { label: "Linear Modeling", sub: "Static Excel Pivots" },
      future: { label: "Critical Interrogation", sub: "Red-Teaming Logic" },
      icon: ShieldCheck,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
      border: "border-indigo-100",
    },
    {
      domain: "Output Production",
      legacy: { label: "PPT Engineering", sub: "Formatting Decks" },
      future: { label: "Artifact Orchestration", sub: "Live Digital Twins" },
      icon: LayoutTemplate,
      color: "text-fuchsia-500",
      bg: "bg-fuchsia-50",
      border: "border-fuchsia-100",
    },
    {
      domain: "Professional Role",
      legacy: { label: "Strategy Processor", sub: "Biological Bottleneck" },
      future: { label: "Workforce Architect", sub: "Director of Swarms" },
      icon: Users2,
      color: "text-violet-500",
      bg: "bg-violet-50",
      border: "border-violet-100",
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
            The Strategic Skillset Pivot
          </h3>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            The Orchestrator's Rebirth. We don't reduce headcount; we expand
            judgment. Shifting the Associate mandate from{" "}
            <span className="text-slate-400 line-through decoration-slate-400">
              Manual Synthesis
            </span>{" "}
            to{" "}
            <span className="text-indigo-600 font-bold">
              High-Fidelity Command
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 relative">
          {/* Central Divider Line (Desktop) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-slate-100 -translate-x-1/2 z-0"></div>

          {/* Headers */}
          <div className="hidden md:grid grid-cols-2 gap-12 mb-4 px-4 relative z-10">
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Sunset (Legacy Debt)
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                Rise (Frontier Capability)
              </span>
            </div>
          </div>

          {pivots.map((item, i) => (
            <div key={i} className="group relative z-10">
              <div className="bg-white border border-slate-200 rounded-2xl p-2 shadow-sm hover:shadow-md transition-all duration-300 md:grid md:grid-cols-2 md:gap-12 flex flex-col items-center relative overflow-hidden group-hover:border-slate-300">
                {/* Central Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center z-20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <div className={`p-2 rounded-full ${item.bg}`}>
                    <item.icon size={18} className={item.color} />
                  </div>
                </div>

                {/* Left: Legacy (Fading) */}
                <div className="w-full p-6 text-center md:text-right transition-all duration-300 group-hover:opacity-50 group-hover:grayscale">
                  <h4 className="text-lg font-bold text-slate-500 mb-1">
                    {item.legacy.label}
                  </h4>
                  <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded inline-block">
                    {item.legacy.sub}
                  </span>
                </div>

                {/* Right: Future (Active) */}
                <div className="w-full p-6 text-center md:text-left relative">
                  {/* Active Background highlight on hover */}
                  <div
                    className={`absolute inset-0 ${item.bg} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                  ></div>
                  <h4 className="text-lg font-black text-slate-900 mb-1 relative z-10">
                    {item.future.label}
                  </h4>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${item.color} relative z-10 flex items-center justify-center md:justify-start gap-1`}
                  >
                    <ArrowUp size={10} strokeWidth={3} /> {item.future.sub}
                  </span>
                </div>
              </div>

              {/* Mobile Arrow (Hidden on Desktop) */}
              <div className="md:hidden flex justify-center -my-3 relative z-20">
                <div className="bg-slate-100 p-1 rounded-full border border-slate-200">
                  <ArrowDown size={14} className="text-slate-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg">
            <RefreshCw size={14} className="animate-spin-slow" /> The Transition
            is Now
          </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT: THE STRATEGY OPERATING SYSTEM ---
const StrategyOSLoop = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: 0,
      title: "Context & Hypothesis Injection",
      subtitle: "The Handoff",
      icon: Settings,
      color: "indigo",
      desc: "The Elite Orchestrator provides the 'Strategic Spark'—nuances, hunches, and forensic context. The skill is being an 'AI Whisperer': knowing how to inject firm DNA before the swarm launches.",
    },
    {
      id: 1,
      title: "The Elite Orchestrator Intercept",
      subtitle: "The Intercept",
      icon: Activity,
      color: "rose",
      desc: "Moving beyond proofreading. The Orchestrator uses 'Critical Synthesis' to interrogate the agent's reasoning, find logic gaps, and demand counter-narratives (Bear vs Bull) for board-level rigor.",
    },
    {
      id: 2,
      title: "Institutional Tribal Memory",
      subtitle: "The Asset",
      icon: Database,
      color: "emerald",
      desc: "Transforming deal experience into permanent rules. The Orchestrator acts as an 'Institutional Architect,' codifying why a deal worked or failed so the system never repeats an error.",
    },
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case "indigo":
        return "bg-indigo-50 border-indigo-200 text-indigo-700";
      case "rose":
        return "bg-rose-50 border-rose-200 text-rose-700";
      case "emerald":
        return "bg-emerald-50 border-emerald-200 text-emerald-700";
      default:
        return "bg-slate-50 border-slate-200 text-slate-700";
    }
  };

  return (
    <section
      id="agent-native-cadence"
      className="relative w-full py-24 px-6 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Agentic Orchestration.
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            Re-engineering Strategic Rituals. Moving the firm from a cadence of
            manual synthesis to a lifecycle of executive orchestration—from
            deal-flow nuance to institutional permanence.
          </p>
        </div>

        {/* Navigation Stepper */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
            {stages.map((stage, i) => (
              <button
                key={i}
                onClick={() => setActiveStage(i)}
                className={`px-6 py-2.5 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeStage === i
                    ? `bg-slate-900 text-white shadow-md`
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <stage.icon size={14} />
                <span className="hidden sm:inline">
                  {stage.id + 1}. {stage.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          {/* Left: Narrative Context */}
          <div
            className="lg:col-span-4 space-y-6 animate-in slide-in-from-left-4 duration-500"
            key={activeStage}
          >
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${getColorClasses(
                stages[activeStage].color
              )}`}
            >
              {stages[activeStage].subtitle}
            </div>
            <h3 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">
              {stages[activeStage].title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed border-l-2 border-slate-200 pl-4 font-medium">
              {stages[activeStage].desc}
            </p>

            <div className="pt-6">
              {activeStage === 0 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <GitBranch size={16} className="text-indigo-600" />{" "}
                    <span className="font-bold text-slate-700">Action:</span>{" "}
                    Strategic Hunch Injection
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Route size={16} className="text-indigo-600" />{" "}
                    <span className="font-bold text-slate-700">Skill:</span> AI
                    Whispering (Firm DNA Transfer)
                  </li>
                </ul>
              )}
              {activeStage === 1 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <AlertTriangle size={16} className="text-rose-600" />{" "}
                    <span className="font-bold text-slate-700">Action:</span>{" "}
                    Agentic Red-Teaming
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <User size={16} className="text-rose-600" />{" "}
                    <span className="font-bold text-slate-700">Skill:</span>{" "}
                    Critical Synthesis (Logic Gap Detection)
                  </li>
                </ul>
              )}
              {activeStage === 2 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <MessageSquare size={16} className="text-emerald-600" />{" "}
                    <span className="font-bold text-slate-700">Action:</span>{" "}
                    Tribal Codification
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Database size={16} className="text-emerald-600" />{" "}
                    <span className="font-bold text-slate-700">Skill:</span>{" "}
                    Institutional Architecture (Asset Building)
                  </li>
                </ul>
              )}
            </div>
          </div>

          {/* Right: The Visual Stage */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-8 shadow-xl relative overflow-hidden flex items-center justify-center h-full min-h-[450px]">
            {/* STAGE 0: VERDICT WATERFALL VISUAL */}
            {activeStage === 0 && (
              <div className="w-full max-w-md animate-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center gap-6">
                  <div className="p-4 bg-white border border-indigo-200 rounded-xl text-center w-64 shadow-lg">
                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                      Strategic Hunch
                    </div>
                    <div className="text-sm font-medium text-slate-900 font-sans">
                      "Asset undervalued due to AI-Moat?"
                    </div>
                  </div>
                  <div className="w-px h-8 bg-slate-300"></div>
                  <div className="relative w-full flex justify-between">
                    {/* Lines */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-slate-300"></div>
                    <div className="absolute top-0 left-[10%] w-px h-6 bg-slate-300"></div>
                    <div className="absolute top-0 right-[10%] w-px h-6 bg-slate-300"></div>
                    <div className="absolute top-0 left-1/2 w-px h-6 bg-slate-300"></div>

                    {/* Nodes */}
                    <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-lg w-28 text-center shadow-sm">
                      <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                        Agent 01
                      </div>
                      <div className="text-xs font-bold text-slate-700">
                        Valuation Check
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-lg w-28 text-center shadow-sm">
                      <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                        Agent 02
                      </div>
                      <div className="text-xs font-bold text-slate-700">
                        Moat Audit
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-lg w-28 text-center shadow-sm">
                      <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                        Agent 03
                      </div>
                      <div className="text-xs font-bold text-slate-700">
                        Risk Scan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STAGE 1: DECISION TRACE HUD VISUAL */}
            {activeStage === 1 && (
              <div className="w-full max-w-md bg-slate-50 rounded-xl border border-slate-200 p-5 relative shadow-lg animate-in zoom-in-95 duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-orange-500"></div>
                <div className="flex justify-between items-center mb-6">
                  <div className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2">
                    <Activity size={12} className="text-rose-500" /> Agentic
                    Red-Teaming
                  </div>
                  <div className="text-[9px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                    ACTIVE
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                    <div className="w-full">
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                        Primary Thesis
                      </div>
                      <div className="text-xs text-slate-700 bg-white border border-emerald-100 p-2 rounded">
                        "Strong Buy. Margins indicate pricing power."
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5"></div>
                    <div className="w-full">
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                        Counter-Narrative (Bear)
                      </div>
                      <div className="text-xs text-slate-700 bg-white border border-rose-100 p-2 rounded">
                        "Weak Moat. Margins inflated by one-off divestiture."
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 pt-3 border-t border-slate-200">
                    <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 flex items-center gap-2">
                      <User size={10} /> Elite Orchestrator Intercept
                    </div>
                    <div className="text-xs text-indigo-900 font-medium italic">
                      "Run sensitivity analysis on churn without the
                      divestiture. Update Board Memo tone to 'Cautious'."
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STAGE 2: DNA SPIRAL VISUAL */}
            {activeStage === 2 && (
              <div className="relative w-64 h-64 flex items-center justify-center animate-in zoom-in-95 duration-500">
                <div
                  className="absolute inset-0 border-2 border-dashed border-slate-200 rounded-full animate-spin-slow"
                  style={{ animationDuration: "20s" }}
                ></div>
                <div className="absolute inset-4 border border-slate-100 rounded-full"></div>
                <div className="w-20 h-20 bg-white border border-emerald-500 rounded-full flex items-center justify-center shadow-2xl z-20">
                  <Fingerprint size={32} className="text-emerald-500" />
                </div>
                <div className="absolute top-0 left-0 bg-white px-3 py-1.5 rounded text-[9px] text-emerald-600 font-bold border border-emerald-100 shadow-lg animate-bounce">
                  Encoded Moat Logic
                </div>
                <div
                  className="absolute bottom-0 right-0 bg-white px-3 py-1.5 rounded text-[9px] text-emerald-600 font-bold border border-emerald-100 shadow-lg animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                >
                  Pricing Power Lessons
                </div>
                <div
                  className="absolute bottom-8 left-[-10px] bg-white px-3 py-1.5 rounded text-[9px] text-emerald-600 font-bold border border-emerald-100 shadow-lg animate-bounce"
                  style={{ animationDelay: "1s" }}
                >
                  Sector Tribal Knowledge
                </div>
                <div className="absolute top-[-10px] right-[20px] bg-emerald-50 px-2 py-1 rounded text-[8px] text-emerald-700 font-bold border border-emerald-200 shadow-sm animate-pulse-slow">
                  Orchestrator Wisdom
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT: FOOTER CTA ---
const OrchestrationFooter = ({ onLaunch, onMeetTeam }) => {
  return (
    <section className="py-24 bg-white border-t border-slate-100 text-center px-6 relative overflow-hidden">
      {/* Background gradient hint */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-white pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-8">
          Ready to become an{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Elite Orchestrator?
          </span>
        </h2>
        <p className="text-xl text-slate-500 mb-12 font-medium leading-relaxed max-w-2xl mx-auto">
          The Strategy Office is evolving. Don't just implement AI—orchestrate
          it. Set up your firm's Orchestration Hub and lead the transition to
          Agent-Native strategy.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={onLaunch}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white text-sm font-black uppercase tracking-widest rounded-full hover:bg-indigo-600 transition-all hover:scale-105 shadow-xl"
          >
            <Play
              size={16}
              className="fill-white group-hover:scale-110 transition-transform"
            />{" "}
            Initialize Your Orchestration Hub
          </button>
          <button
            onClick={onMeetTeam}
            className="group inline-flex items-center gap-2 px-8 py-5 bg-white border border-slate-200 text-slate-600 text-sm font-bold uppercase tracking-widest rounded-full hover:border-slate-400 hover:text-slate-900 transition-all"
          >
            <Users2
              size={16}
              className="group-hover:text-indigo-600 transition-colors"
            />{" "}
            Meet the Elite Orchestrators
          </button>
        </div>
      </div>
    </section>
  );
};

// --- NEW COMPONENT: AGENTIC COE VIEW (THE FOUNDRY) ---

const SkillsetPivot = () => {
  const pivots = [
    {
      domain: "Data Engineering",
      legacy: { label: "Manual ETL Pipelines", sub: "Cleaning Rows" },
      future: { label: "Enterprise Ontology", sub: "Mapping Relationships" },
      icon: Database,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      domain: "Operations",
      legacy: { label: "Static Dashboarding", sub: "Reporting History" },
      future: { label: "AgentOps Observability", sub: "Monitoring Reasoning" },
      icon: Activity,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
      border: "border-indigo-100",
    },
    {
      domain: "Infrastructure",
      legacy: { label: "General Cloud Ops", sub: "Provisioning Compute" },
      future: { label: "Sovereign Vault", sub: "Securing Context" },
      icon: Lock,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      domain: "Strategy Support",
      legacy: { label: "Ad-Hoc SQL Queries", sub: "Answering Tickets" },
      future: { label: "Recursive DNA Capture", sub: "Codifying Wisdom" },
      icon: Fingerprint,
      color: "text-purple-500",
      bg: "bg-purple-50",
      border: "border-purple-100",
    },
  ];

  return (
    <section
      id="coe-leverage"
      className="w-full py-24 px-6 bg-white border-t border-slate-100"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
            The Skillset Pivot
          </h3>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            The Departmental Rebirth. We don't hire more analysts; we build more
            reasoning capability. Shifting the D&AI mandate from{" "}
            <span className="text-slate-400 line-through decoration-slate-400">
              Legacy Maintenance
            </span>{" "}
            to{" "}
            <span className="text-indigo-600 font-bold">
              Sovereign Architecture
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 relative">
          {/* Central Divider Line (Desktop) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-slate-100 -translate-x-1/2 z-0"></div>

          {/* Headers */}
          <div className="hidden md:grid grid-cols-2 gap-12 mb-4 px-4 relative z-10">
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Sunset (Legacy Debt)
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                Rise (Frontier Capability)
              </span>
            </div>
          </div>

          {pivots.map((item, i) => (
            <div key={i} className="group relative z-10">
              <div className="bg-white border border-slate-200 rounded-2xl p-2 shadow-sm hover:shadow-md transition-all duration-300 md:grid md:grid-cols-2 md:gap-12 flex flex-col items-center relative overflow-hidden group-hover:border-slate-300">
                {/* Central Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center z-20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <div className={`p-2 rounded-full ${item.bg}`}>
                    <item.icon size={18} className={item.color} />
                  </div>
                </div>

                {/* Left: Legacy (Fading) */}
                <div className="w-full p-6 text-center md:text-right transition-all duration-300 group-hover:opacity-50 group-hover:grayscale">
                  <h4 className="text-lg font-bold text-slate-500 mb-1">
                    {item.legacy.label}
                  </h4>
                  <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded inline-block">
                    {item.legacy.sub}
                  </span>
                </div>

                {/* Right: Future (Active) */}
                <div className="w-full p-6 text-center md:text-left relative">
                  {/* Active Background highlight on hover */}
                  <div
                    className={`absolute inset-0 ${item.bg} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                  ></div>
                  <h4 className="text-lg font-black text-slate-900 mb-1 relative z-10">
                    {item.future.label}
                  </h4>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${item.color} relative z-10 flex items-center justify-center md:justify-start gap-1`}
                  >
                    <ArrowUp size={10} strokeWidth={3} /> {item.future.sub}
                  </span>
                </div>
              </div>

              {/* Mobile Arrow (Hidden on Desktop) */}
              <div className="md:hidden flex justify-center -my-3 relative z-20">
                <div className="bg-slate-100 p-1 rounded-full border border-slate-200">
                  <ArrowDown size={14} className="text-slate-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg">
            <RefreshCw size={14} className="animate-spin-slow" /> Transformation
            in Progress
          </div>
        </div>
      </div>
    </section>
  );
};

const FoundryOSLoop = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: 0,
      title: "Knowledge Hydration",
      subtitle: "The Ingest",
      icon: Share2,
      color: "indigo",
      desc: "Activating the Data Mesh. Moving from siloed SaaS data to a unified Knowledge Graph. Ingesting proprietary firm context so agents 'know' your history.",
    },
    {
      id: 1,
      title: "AgentOps & Reliability",
      subtitle: "The Operation",
      icon: Gauge,
      color: "rose",
      desc: "The Control Room. Managing the 'Decision Traces' of the workforce Frontier has deployed. Monitoring for logic drift, managing reasoning costs, and enforcing guardrails.",
    },
    {
      id: 2,
      title: "Recursive DNA Capture",
      subtitle: "The Asset",
      icon: Fingerprint,
      color: "emerald",
      desc: "Building the Multi-Generational Asset. Capturing the human feedback from the Orchestration Hub and writing it back into the firm's permanent logic library.",
    },
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case "indigo":
        return "bg-indigo-50 border-indigo-200 text-indigo-700";
      case "rose":
        return "bg-rose-50 border-rose-200 text-rose-700";
      case "emerald":
        return "bg-emerald-50 border-emerald-200 text-emerald-700";
      default:
        return "bg-slate-50 border-slate-200 text-slate-700";
    }
  };

  return (
    <section className="relative w-full py-24 px-6 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            The Foundry Operating System.
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            The AgentOps Lifecycle. A continuous technical loop of hydration,
            operational reliability, and recursive memory capture.
          </p>
        </div>

        {/* Navigation Stepper */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
            {stages.map((stage, i) => (
              <button
                key={i}
                onClick={() => setActiveStage(i)}
                className={`px-6 py-2.5 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeStage === i
                    ? `bg-slate-900 text-white shadow-md`
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <stage.icon size={14} />
                <span className="hidden sm:inline">
                  {stage.id + 1}. {stage.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          {/* Left: Narrative Context */}
          <div
            className="lg:col-span-4 space-y-6 animate-in slide-in-from-left-4 duration-500"
            key={activeStage}
          >
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${getColorClasses(
                stages[activeStage].color
              )}`}
            >
              {stages[activeStage].subtitle}
            </div>
            <h3 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">
              {stages[activeStage].title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed border-l-2 border-slate-200 pl-4 font-medium">
              {stages[activeStage].desc}
            </p>

            <div className="pt-6">
              {activeStage === 0 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Database size={16} className="text-indigo-600" />{" "}
                    <span className="font-bold text-slate-700">Ingest:</span>{" "}
                    Data Lake Connectivity
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Network size={16} className="text-indigo-600" />{" "}
                    <span className="font-bold text-slate-700">Map:</span>{" "}
                    Ontology Engineering
                  </li>
                </ul>
              )}
              {activeStage === 1 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Activity size={16} className="text-rose-600" />{" "}
                    <span className="font-bold text-slate-700">Monitor:</span>{" "}
                    Logic Drift Detection
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <ShieldCheck size={16} className="text-rose-600" />{" "}
                    <span className="font-bold text-slate-700">Guard:</span>{" "}
                    Safety Protocols
                  </li>
                </ul>
              )}
              {activeStage === 2 && (
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <MessageSquare size={16} className="text-emerald-600" />{" "}
                    <span className="font-bold text-slate-700">Capture:</span>{" "}
                    Feedback Loop Integration
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <Binary size={16} className="text-emerald-600" />{" "}
                    <span className="font-bold text-slate-700">Write:</span>{" "}
                    Logic Library Update
                  </li>
                </ul>
              )}
            </div>
          </div>

          {/* Right: The Visual Stage */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-8 shadow-xl relative overflow-hidden flex items-center justify-center h-full min-h-[450px]">
            {/* STAGE 0: KNOWLEDGE GRAPH VISUAL */}
            {activeStage === 0 && (
              <div className="w-full max-w-md animate-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center gap-6">
                  {/* Source Data */}
                  <div className="flex gap-4">
                    <div className="p-3 bg-slate-100 rounded-lg text-slate-400 border border-slate-200">
                      <FileText size={20} />
                    </div>
                    <div className="p-3 bg-slate-100 rounded-lg text-slate-400 border border-slate-200">
                      <Database size={20} />
                    </div>
                    <div className="p-3 bg-slate-100 rounded-lg text-slate-400 border border-slate-200">
                      <Cloud size={20} />
                    </div>
                  </div>

                  {/* Transformation Arrow */}
                  <div className="h-10 w-px bg-gradient-to-b from-slate-200 to-indigo-500"></div>

                  {/* The Knowledge Graph */}
                  <div className="w-64 h-48 bg-slate-900 rounded-xl border border-indigo-500/30 relative overflow-hidden shadow-lg flex items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.15),transparent_70%)]"></div>
                    <div className="relative z-10 grid grid-cols-2 gap-8 text-center">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)] animate-pulse"></div>
                        <div className="w-px h-8 bg-indigo-500/50"></div>
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <div className="flex flex-col items-center pt-4">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                        <div className="w-px h-8 bg-indigo-500/50"></div>
                        <div className="w-3 h-3 bg-indigo-400 rounded-full"></div>
                      </div>
                      {/* Cross connection */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <line
                          x1="30%"
                          y1="30%"
                          x2="70%"
                          y2="70%"
                          stroke="rgba(99,102,241,0.4)"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>
                    <div className="absolute bottom-2 right-2 text-[8px] text-indigo-300 font-mono">
                      ONTOLOGY_ACTIVE
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Status
                    </div>
                    <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      Context Hydrated
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STAGE 1: AGENTOPS HUD VISUAL */}
            {activeStage === 1 && (
              <div className="w-full max-w-md bg-slate-900 rounded-xl border border-slate-700 p-5 relative shadow-2xl animate-in zoom-in-95 duration-500 text-white">
                <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
                  <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-2">
                    <Activity size={12} className="text-rose-500" /> Live Agent
                    Ops
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <div className="text-[9px] font-bold text-emerald-400">
                      MONITORING
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                    <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">
                      Reasoning Latency
                    </div>
                    <div className="text-xl font-mono font-bold text-white">
                      1.2s{" "}
                      <span className="text-[9px] text-emerald-500">-5%</span>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                    <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">
                      Compute Cost
                    </div>
                    <div className="text-xl font-mono font-bold text-white">
                      $0.04{" "}
                      <span className="text-[9px] text-slate-500">/ query</span>
                    </div>
                  </div>
                </div>

                <div className="bg-rose-950/30 border border-rose-500/20 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-bold text-rose-400 uppercase">
                      Drift Alert
                    </span>
                    <span className="text-[9px] text-slate-400">12:42 PM</span>
                  </div>
                  <div className="text-xs text-rose-200 font-mono">
                    &gt; Agent 04 deviated from Safety Protocol B.
                    <br />
                    &gt; Action: Automated Rollback initiated.
                  </div>
                </div>
              </div>
            )}

            {/* STAGE 2: SOVEREIGN ASSET VISUAL */}
            {activeStage === 2 && (
              <div className="relative w-full max-w-sm flex items-center justify-center animate-in zoom-in-95 duration-500">
                <div className="w-full bg-white border border-emerald-100 rounded-2xl shadow-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>

                  <div className="relative z-10 text-center mb-6">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600 shadow-sm">
                      <Fingerprint size={24} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">
                      Institutional Memory
                    </h4>
                    <p className="text-xs text-slate-500">
                      Sovereign Data Twin
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="text-xs font-mono text-slate-400">01</div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-slate-700">
                          Deal Heuristic #429
                        </div>
                        <div className="text-[9px] text-slate-500">
                          "Prioritize NDR &gt; 120% for Infra SaaS"
                        </div>
                      </div>
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="text-xs font-mono text-slate-400">02</div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-slate-700">
                          Risk Rule #108
                        </div>
                        <div className="text-[9px] text-slate-500">
                          "Flag any CapEx &gt; 15% of Rev"
                        </div>
                      </div>
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                    <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest flex items-center justify-center gap-1">
                      <Database size={10} /> Saved to Vault
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const CoEToHubBridge = ({ onNavigate }) => {
  return (
    <section className="w-full py-24 px-6 bg-slate-50 border-t border-slate-200 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">
          <LinkIcon size={12} /> The Bridge
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
          The Strategic Handshake
        </h2>
        <p className="text-xl text-slate-500 max-w-3xl mx-auto mb-20 font-medium leading-relaxed">
          "The CoE builds the engine; the Strategy Hub drives the car."
        </p>

        <div className="relative h-[300px] md:h-[200px] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-32">
          {/* Left Node: CoE (Hexagon) */}
          <div className="relative z-20 group">
            <div className="w-32 h-32 bg-white rounded-2xl border-2 border-slate-200 shadow-xl flex flex-col items-center justify-center relative z-20">
              <Hexagon
                size={40}
                className="text-slate-700 mb-2"
                strokeWidth={1.5}
              />
              <div className="text-xs font-bold text-slate-900">
                Agentic CoE
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mt-1">
                Fabrication
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute inset-0 bg-slate-100 rounded-2xl transform rotate-6 -z-10 group-hover:rotate-12 transition-transform"></div>
          </div>

          {/* The Bridge Animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[100px] md:w-[400px] md:h-[2px] bg-slate-200 z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center">
              {/* Moving Package (The Configured Agent) */}
              <div className="absolute bg-indigo-600 text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-2 z-10 animate-[shuttle_4s_ease-in-out_infinite]">
                <Bot size={12} className="text-indigo-200" /> Configured Agent
              </div>
            </div>
          </div>

          {/* Right Node: Orchestration Hub (Component) */}
          <div
            className="relative z-20 group cursor-pointer"
            onClick={() => onNavigate("orchestration-hub")}
          >
            <div className="w-32 h-32 bg-indigo-600 rounded-2xl border-2 border-indigo-500 shadow-2xl shadow-indigo-200 flex flex-col items-center justify-center relative z-20 hover:scale-105 transition-transform">
              <Component
                size={40}
                className="text-white mb-2"
                strokeWidth={1.5}
              />
              <div className="text-xs font-bold text-white">Strategy Hub</div>
              <div className="text-[10px] text-indigo-200 uppercase tracking-wider font-bold mt-1">
                Execution
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute inset-0 bg-indigo-500/30 rounded-2xl transform -rotate-6 -z-10 group-hover:-rotate-12 transition-transform"></div>

            {/* Click Hint */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-white border border-indigo-100 px-2 py-1 rounded-md shadow-sm">
                Enter Cockpit
              </span>
            </div>
          </div>
        </div>

        <style>{`
            @keyframes shuttle {
                0% { transform: translateX(-140px); opacity: 0; }
                20% { opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translateX(140px); opacity: 0; }
            }
            @media (max-width: 768px) {
                @keyframes shuttle {
                    0% { transform: translateY(-80px); opacity: 0; }
                    20% { opacity: 1; }
                    80% { opacity: 1; }
                    100% { transform: translateY(80px); opacity: 0; }
                }
            }
          `}</style>
      </div>
    </section>
  );
};

const AgenticCoEView = ({ onNavigate }) => {
  return (
    <div className="w-full min-h-full bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 relative overflow-y-auto animate-in fade-in duration-500">
      {/* Background Ambience - Technical/Foundry Feel */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-slate-200/50 via-slate-50 to-white pointer-events-none z-0"></div>
      <div
        className="fixed inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="relative z-10">
        {/* SECTION A: THE HERO (IDENTITY TRANSFORMATION) */}
        <section className="min-h-[85vh] flex flex-col items-center justify-center px-6 pt-32 pb-20 relative">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Narrative */}
            <div className="text-left space-y-8 animate-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-white text-[10px] font-bold uppercase tracking-widest shadow-sm">
                <ShieldCheck size={12} /> The Capability Foundry
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                  Architecting the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 via-indigo-800 to-slate-900">
                    Sovereign Data Twin.
                  </span>
                </h1>
                <h2 className="text-xl md:text-2xl text-slate-500 font-light tracking-wide font-sans">
                  Promoting the Data Office to the{" "}
                  <span className="text-slate-900 font-bold">
                    Custodians of the Firm's Strategic Soul.
                  </span>
                </h2>
              </div>
              <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-xl border-l-2 border-slate-300 pl-6 font-medium">
                The role of D&AI has changed. Your task is no longer to provide
                "dashboards" for humans. It is to engineer{" "}
                <strong>Context Sovereignty</strong> and{" "}
                <strong>Reasoning Safety</strong> for Agents. You are the
                builders of the firm's permanent institutional memory.
              </p>

              <div className="flex items-center gap-6 pt-4">
                <button
                  onClick={() =>
                    document
                      .getElementById("coe-leverage")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-8 py-4 rounded-full bg-indigo-600 text-white font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all hover:scale-105 shadow-xl flex items-center gap-2 group"
                >
                  <Hexagon size={14} className="fill-white/20" /> Enter The
                  Foundry
                </button>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                  Perimeter Secure
                </div>
              </div>
            </div>

            {/* Hero Visual: The Foundry Core (Placeholder for now) */}
            <div className="flex items-center justify-center relative">
              <div className="w-[500px] h-[500px] bg-slate-100 rounded-full border border-slate-200 shadow-2xl flex items-center justify-center relative overflow-hidden animate-in zoom-in-95 duration-1000">
                {/* Rotating Rings */}
                <div className="absolute inset-0 border-[40px] border-slate-50 rounded-full"></div>
                <div
                  className="absolute inset-[60px] border border-slate-200 rounded-full animate-spin-slow"
                  style={{ animationDuration: "60s" }}
                ></div>
                <div
                  className="absolute inset-[100px] border border-dashed border-slate-300 rounded-full animate-spin-reverse-slow"
                  style={{ animationDuration: "40s" }}
                ></div>

                {/* Core */}
                <div className="w-48 h-48 bg-slate-900 rounded-2xl flex flex-col items-center justify-center shadow-2xl z-10 border border-slate-700 relative group">
                  <div className="absolute -top-3 px-3 py-1 bg-indigo-600 text-white text-[9px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                    Data Twin
                  </div>
                  <Hexagon
                    size={48}
                    className="text-white mb-2"
                    strokeWidth={1.5}
                  />
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                    Sovereign
                  </div>
                  <div className="text-[10px] text-slate-500">Active</div>
                </div>

                {/* Orbiting Capabilities */}
                {[0, 120, 240].map((deg, i) => (
                  <div
                    key={i}
                    className="absolute w-full h-full animate-spin-slow"
                    style={{
                      animationDuration: "30s",
                      animationDelay: `-${i * 10}s`,
                    }}
                  >
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white border border-slate-200 p-3 rounded-xl shadow-lg flex items-center gap-3 transform -rotate-[0deg]">
                      <div className="p-1.5 bg-slate-50 rounded text-slate-600">
                        {i === 0 ? (
                          <Database size={16} />
                        ) : i === 1 ? (
                          <ShieldCheck size={16} />
                        ) : (
                          <Code size={16} />
                        )}
                      </div>
                      <div className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                        {i === 0
                          ? "Ontology"
                          : i === 1
                          ? "Governance"
                          : "Fabrication"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-30">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
              The Foundry Shift
            </span>
            <ArrowDown size={14} className="text-slate-400" />
          </div>
        </section>

        {/* SECTION B: SKILLSET PIVOT */}
        <SkillsetPivot />

        {/* SECTION C: THE FOUNDRY OS (REPLACED PILLARS & SUPPLY CHAIN) */}
        <FoundryOSLoop />

        {/* SECTION E: BRIDGE TO ORCHESTRATION */}
        <CoEToHubBridge onNavigate={onNavigate} />
      </div>
    </div>
  );
};

// --- MAIN VIEW: ORCHESTRATION HUB (EXECUTIVE REFACTOR) ---
const OrchestrationHubView = ({ onLaunch, onMeetTeam }) => {
  return (
    <div className="w-full min-h-full bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 relative overflow-y-auto animate-in fade-in duration-500">
      {/* Background Ambience - Light */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white pointer-events-none z-0"></div>

      {/* Context Flux Background Pattern */}
      <div
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      ></div>

      <div className="relative z-10">
        {/* Screen 1: Hero */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32 pb-20 relative">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Narrative */}
            <div className="text-left space-y-8 animate-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                <Component size={12} /> Strategic Evolution{" "}
                <span className="ml-1 bg-indigo-600 text-white px-1.5 py-0.5 rounded text-[8px] tracking-tight">
                  v2.0
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                  Orchestrate Your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
                    Agentic Strategy Workforce.
                  </span>
                </h1>
                <h2 className="text-xl md:text-2xl text-slate-500 font-light tracking-wide font-sans">
                  Leverage Agentic Scale for{" "}
                  <span className="text-indigo-600 font-bold">
                    Unfair Alpha.
                  </span>
                </h2>
              </div>
              <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-xl border-l-2 border-indigo-200 pl-6 font-medium">
                Strategic intuition is no longer a bottleneck. Elevate your role
                from <strong>Processor</strong> to{" "}
                <strong>Elite Orchestrator</strong>. Direct specialized{" "}
                <strong>Digital Labor</strong> to interrogate your strategic
                hunches—transforming ephemeral deal-flow into a permanent,
                high-fidelity engine of conviction.
              </p>
              <div className="flex items-center gap-6 pt-4">
                <button
                  onClick={() =>
                    document
                      .getElementById("agent-native-cadence")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-8 py-4 rounded-full bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all hover:scale-105 shadow-xl flex items-center gap-2 group"
                >
                  <Zap
                    size={14}
                    className="text-indigo-400 group-hover:fill-indigo-400 transition-colors"
                  />{" "}
                  Agentic Orchestration
                </button>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                  Agents Ready
                </div>
              </div>
            </div>

            {/* Right: Command Map Visual */}
            <div className="flex items-center justify-center">
              <CommandControlMap />
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-30">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
              The Leverage Shift
            </span>
            <ArrowDown size={14} className="text-slate-400" />
          </div>
        </section>

        {/* Bipartite Shift (Skillset Pivot) */}
        <StrategicSkillsetPivot />

        {/* Strategy OS Loop */}
        <StrategyOSLoop />

        {/* Footer */}
        <OrchestrationFooter onLaunch={onLaunch} onMeetTeam={onMeetTeam} />
      </div>
    </div>
  );
};

export default function VirtualFirmDashboard() {
  const [activeTab, setActiveTab] = useState("frontier-ai");
  const [activeSample, setActiveSample] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [peInitPillar, setPeInitPillar] = useState("narrative");
  const mainContentRef = useRef(null);

  // Scroll to top whenever the active tab changes
  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  const launchPeSprint = () => {
    setPeInitPillar("execution");
    setActiveTab("mission-control");
  };

  const navigateToPrincipals = () => {
    setActiveTab("principals");
    // Scroll handled by useEffect now
  };

  useEffect(() => {
    if (["mission-control", "gtm-agents", "gcc-agents"].includes(activeTab)) {
      // Ensure sidebar state logic is handled in Sidebar component, this is just a backup if needed
    }
  }, [activeTab]);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <main
        ref={mainContentRef}
        className={`flex-1 relative ${
          activeTab === "frontier-ai"
            ? "overflow-y-auto snap-y snap-mandatory scroll-smooth"
            : "overflow-y-auto"
        }`}
      >
        {activeTab === "frontier-ai" && (
          <FrontierAIView onNavigate={setActiveTab} />
        )}
        {activeTab === "agent-fabrication" && <AgentFabricationView />}

        {/* Orchestration Hub View */}
        {activeTab === "orchestration-hub" && (
          <OrchestrationHubView
            onLaunch={launchPeSprint}
            onMeetTeam={navigateToPrincipals}
          />
        )}

        {/* Agentic CoE View */}
        {activeTab === "agentic-coe" && (
          <AgenticCoEView onNavigate={setActiveTab} />
        )}

        {/* CONSOLIDATED B: SYSTEM DESIGN */}
        {activeTab === "system-design" && (
          <SystemArchitectureCombined defaultView="overview" />
        )}

        {/* CONSOLIDATED A: INTELLIGENCE STACK */}
        {activeTab === "intelligence-stack" && <IntelligenceStackView />}

        {/* Legacy Routes (Kept for fallback or direct links, but removed from sidebar) */}
        {activeTab === "protocol-overview" && (
          <SystemArchitectureCombined defaultView="overview" />
        )}
        {activeTab === "architecture" && (
          <SystemArchitectureCombined defaultView="architecture" />
        )}
        {activeTab === "sector-intelligence" && (
          <SystemArchitectureCombined defaultView="sectors" />
        )}
        {activeTab === "sovereign-stack" && <SovereignStackView />}

        {activeTab === "why-us" && <WhyUsView onNavigate={setActiveTab} />}
        {/* REFACTORED: Pointing mission-control to the new Practice View */}
        {activeTab === "mission-control" && (
          <PrivateEquityPracticeView
            onViewSample={(type) => setActiveSample(type)}
            onNavigate={setActiveTab}
            initialPillar={peInitPillar}
          />
        )}
        {activeTab === "gtm-agents" && (
          <GTMAgentsView
            onViewSample={(type) => setActiveSample(type)}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === "gcc-agents" && (
          <GCCAgentsView
            onViewSample={(type) => setActiveSample(type)}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === "strategic-partnering" && <StrategicPartnershipView />}
        {activeTab === "ecosystem" && <EcosystemPartnersView />}
        {activeTab === "principals" && (
          <PrincipalsView onNavigate={setActiveTab} />
        )}
      </main>
    </div>
  );
}

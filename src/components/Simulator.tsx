import React, { useState } from "react";
import { Plus, Trash, Play, AlertCircle, RefreshCw, Eye, BookOpen, Smartphone, Shield, Sparkles } from "lucide-react";
import { SimulationRule, MockNotification, SimulationLog } from "../types";
import { DEFAULT_RULES, PRESET_NOTIFICATIONS } from "../data";

export function Simulator() {
  const [rules, setRules] = useState<SimulationRule[]>(DEFAULT_RULES);
  const [logs, setLogs] = useState<SimulationLog[]>([
    {
      id: "log-seed-1",
      notification: {
        id: "seed-notif",
        appName: "Slack",
        appPackage: "com.slack",
        sender: "Jane",
        message: "Hey! The self-recovery updates are compiled.",
        timestamp: "06:45 PM"
      },
      status: "ALLOWED_BY_DEFAULT",
      explanation: "Bypassed filter. No active rules registered targeting Package ID 'com.slack'.",
      timestamp: "06:45:10 PM"
    }
  ]);

  // Form states for creating a new custom rules
  const [newRuleApp, setNewRuleApp] = useState("com.whatsapp");
  const [newRuleField, setNewRuleField] = useState<"SENDER" | "MESSAGE" | "GROUP_NAME" | "ANY">("MESSAGE");
  const [newRuleType, setNewRuleType] = useState<"EXACT" | "CONTAINS" | "ANY">("CONTAINS");
  const [newRulePattern, setNewRulePattern] = useState("");
  const [newRuleBehavior, setNewRuleBehavior] = useState<"BLOCK" | "ALLOW" | "SILENCE" | "WHITELISTED" | any>("BLOCK");

  // Custom simulation notification fields
  const [simApp, setSimApp] = useState("WhatsApp");
  const [simPackage, setSimPackage] = useState("com.whatsapp");
  const [simSender, setSimSender] = useState("John Doe");
  const [simMessage, setSimMessage] = useState("Buy cheap dogecoin tokens now");
  const [simGroup, setSimGroup] = useState("");

  const appPackageMapping: Record<string, string> = {
    "WhatsApp": "com.whatsapp",
    "Telegram": "org.telegram.messenger",
    "Slack": "com.slack",
    "Messenger": "com.facebook.orca",
    "SMS Alert": "com.google.android.apps.messaging"
  };

  const handleAppChange = (appName: string) => {
    setSimApp(appName);
    setSimPackage(appPackageMapping[appName] || "com.unknown.app");
  };

  const addCustomRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRulePattern.trim()) return;

    const rule: SimulationRule = {
      id: `rule-${Date.now()}`,
      appPackage: newRuleApp,
      matchField: newRuleField,
      matchType: newRuleType,
      pattern: newRulePattern,
      behavior: newRuleBehavior,
      isActive: true
    };

    setRules(prev => [rule, ...prev]);
    setNewRulePattern("");
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  const toggleRuleActive = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  const loadPreset = (preset: typeof PRESET_NOTIFICATIONS[number]) => {
    setSimApp(preset.appName);
    setSimPackage(preset.appPackage);
    setSimSender(preset.sender);
    setSimMessage(preset.message);
    setSimGroup(preset.groupName || "");
  };

  const handleSimulate = () => {
    const notif: MockNotification = {
      id: `notif-${Date.now()}`,
      appName: simApp,
      appPackage: simPackage,
      sender: simSender,
      message: simMessage,
      groupName: simGroup.trim() ? simGroup : undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Evaluate intercept parameters against SQLite style Room rules
    let matchedRule: SimulationRule | undefined;
    let description = "";
    let status: SimulationLog["status"] = "ALLOWED_BY_DEFAULT";
    let explanation = "Notification passed. No active blocking rules found for " + notif.appName + " (" + notif.appPackage + ").";

    // Filter rules active for this package or ANY package rules
    const activeRules = rules.filter(r => r.isActive && (r.appPackage === notif.appPackage || r.appPackage === "ANY"));

    for (const rule of activeRules) {
      let textToInspect = "";
      if (rule.matchField === "SENDER") textToInspect = notif.sender;
      else if (rule.matchField === "MESSAGE") textToInspect = notif.message;
      else if (rule.matchField === "GROUP_NAME") textToInspect = notif.groupName || "";
      else if (rule.matchField === "ANY") textToInspect = `${notif.sender} ${notif.message} ${notif.groupName || ""}`;

      // Support comma-separated matching values
      const patternItems = rule.pattern.split(",").map(p => p.trim().toLowerCase());
      const cleanInspectText = textToInspect.toLowerCase();

      let isMatch = false;
      let matchedWord = "";

      if (rule.matchType === "EXACT") {
        isMatch = patternItems.some(pattern => {
          if (cleanInspectText === pattern) {
            matchedWord = pattern;
            return true;
          }
          return false;
        });
      } else if (rule.matchType === "CONTAINS") {
        isMatch = patternItems.some(pattern => {
          if (cleanInspectText.includes(pattern)) {
            matchedWord = pattern;
            return true;
          }
          return false;
        });
      } else if (rule.matchType === "ANY") {
        isMatch = true;
      }

      if (isMatch) {
        matchedRule = rule;
        const matchedStr = matchedWord ? ` matching pattern '${matchedWord}'` : "";

        if (rule.behavior === "WHITELISTED") {
          status = "WHITELISTED";
          explanation = `🛡️ EXEMPT: Bypassed filters due to Whitelist Rule matching ${rule.matchField}${matchedStr}.`;
        } else if (rule.behavior === "BLOCK") {
          status = "BLOCKED_BY_RULE";
          explanation = `🔴 BLOCKED: Intercepted payload matching criteria '${rule.matchField}'${matchedStr} inside ${notif.appName}. Alert canceled.`;
        } else if (rule.behavior === "SILENCE") {
          status = "SILENCED_BY_TIME"; // Silence behavior mapped
          explanation = `📳 SILENCED: Hushed notification sounds & vibration on match '${rule.matchField}'${matchedStr}. Notification stays in folder quietly.`;
        }
        break; // Break on first high-priority match
      }
    }

    const logEntry: SimulationLog = {
      id: `log-${Date.now()}`,
      notification: notif,
      matchedRuleId: matchedRule?.id,
      matchedRuleDescription: matchedRule ? `${matchedRule.matchField} matcher (${matchedRule.behavior})` : undefined,
      status,
      explanation,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

    setLogs(prev => [logEntry, ...prev]);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <section id="simulator" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header content styling */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/10 rounded-full text-xs font-semibold text-emerald-400">
            <Smartphone size={12} />
            <span>Try It Yourself</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">Interactive Rule Intercept Lab</h2>
          <p className="text-zinc-400 font-light text-sm">
            Test the advanced on-device matching engine before downloading! Set up custom blocklists below, inject mock notification payloads, and analyze the logic evaluations in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Rules Database Configuration Panel (Left side 5 cols) */}
          <div className="lg:col-span-5 bg-[#111] border border-white/10 rounded-2xl p-5 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-white flex items-center justify-between">
                <span>Rule Database Configuration</span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#a7f3d0]">Local DB Status: OK</span>
              </h3>
              <p className="text-[11px] text-zinc-500 mt-0.5">Mocking on-device SQLite database schema</p>
            </div>

            {/* Quick custom rule generation form */}
            <form onSubmit={addCustomRule} className="p-3.5 bg-black/45 rounded-xl border border-white/5 grid grid-cols-1 gap-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-500 font-medium mb-1">Target Application</label>
                  <select
                    value={newRuleApp}
                    onChange={(e) => setNewRuleApp(e.target.value)}
                    className="w-full bg-black text-zinc-300 border border-white/10 rounded p-1.5 focus:border-emerald-500 outline-none"
                  >
                    <option value="com.whatsapp">WhatsApp</option>
                    <option value="org.telegram.messenger">Telegram</option>
                    <option value="com.slack">Slack</option>
                    <option value="com.facebook.orca">Messenger</option>
                    <option value="com.google.android.apps.messaging">SMS Alert</option>
                    <option value="ANY">Any App (*)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-500 font-medium mb-1">Trigger Match Field</label>
                  <select
                    value={newRuleField}
                    onChange={(e) => setNewRuleField(e.target.value as any)}
                    className="w-full bg-black text-zinc-300 border border-white/10 rounded p-1.5 focus:border-emerald-500 outline-none"
                  >
                    <option value="MESSAGE">Message Text</option>
                    <option value="SENDER">Sender / Title</option>
                    <option value="GROUP_NAME">Group Chat Room</option>
                    <option value="ANY">Any Content</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-500 font-medium mb-1">Match Algorithm</label>
                  <select
                    value={newRuleType}
                    onChange={(e) => setNewRuleType(e.target.value as any)}
                    className="w-full bg-black text-zinc-300 border border-white/10 rounded p-1.5 focus:border-emerald-500 outline-none"
                  >
                    <option value="CONTAINS">Contains keyword</option>
                    <option value="EXACT">Strict Equal Match</option>
                    <option value="ANY">Catch-All (Wildcard)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-500 font-medium mb-1">Intercept Action</label>
                  <select
                    value={newRuleBehavior}
                    onChange={(e) => setNewRuleBehavior(e.target.value as any)}
                    className="w-full bg-black text-zinc-300 border border-white/10 rounded p-1.5 focus:border-emerald-500 outline-none"
                  >
                    <option value="BLOCK">Block notification</option>
                    <option value="SILENCE">Mute Alert only</option>
                    <option value="WHITELISTED">Force Whitelist (Allow)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 font-medium mb-1 flex justify-between">
                  <span>Match Words (Comma-Separated)</span>
                  <span className="text-[10px] text-emerald-400">e.g. key, token, alert</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newRulePattern}
                    onChange={(e) => setNewRulePattern(e.target.value)}
                    placeholder="Enter targeted text..."
                    className="flex-1 bg-black text-zinc-200 border border-white/10 rounded p-1.5 focus:border-emerald-500 outline-none placeholder-zinc-700"
                  />
                  <button
                    type="submit"
                    className="px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={16} />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </form>

            {/* List of active rules in SQLite mock */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex justify-between">
                <span>Active Database Registers</span>
                <span>{rules.length} Rules loaded</span>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-1 select-none">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`p-3 bg-black border ${rule.isActive ? 'border-white/5' : 'border-white/5 opacity-40'} rounded-xl flex items-center justify-between gap-3 text-xs`}
                  >
                    <div className="space-y-1">
                      <div className="flex gap-1.5 items-center">
                        <span className="font-mono text-[9px] px-1 bg-zinc-900 rounded text-zinc-400 border border-white/5">
                          {rule.appPackage === "ANY" ? "All Apps" : rule.appPackage.replace("com.", "")}
                        </span>
                        <span className="text-[11px] font-semibold text-zinc-300">
                          Inspects {rule.matchField}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        {rule.matchType === "ANY" ? "(*) Catch All" : `"${rule.pattern}"`}
                      </div>
                    </div>

                    <div className="flex gap-1.5 items-center">
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                        rule.behavior === "BLOCK" ? "bg-red-500/10 text-red-400 border-red-500/10" :
                        rule.behavior === "SILENCE" ? "bg-amber-500/10 text-amber-400 border-amber-500/10" :
                        "bg-emerald-500/10 text-emerald-400 border-emerald-500/10"
                      }`}>
                        {rule.behavior}
                      </span>

                      {/* Toggle rules state */}
                      <input
                        type="checkbox"
                        checked={rule.isActive}
                        onChange={() => toggleRuleActive(rule.id)}
                        className="w-3.5 h-3.5 bg-black border-white/10 rounded accent-emerald-505 cursor-pointer"
                        title="Toggle active rule state"
                      />

                      <button
                        onClick={() => deleteRule(rule.id)}
                        className="p-1 hover:bg-zinc-900 text-zinc-500 hover:text-red-400 rounded transition cursor-pointer"
                        title="Delete rule"
                      >
                        <Trash size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Simulated Mobile Device and Console output (Right side 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-[#111] border border-white/10 rounded-2xl p-5 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <Play size={16} className="text-emerald-400" />
                  <span>Payload Generator Screen</span>
                </h3>
                <p className="text-xs text-zinc-500">Inject parameters to evaluate real-time matching logic instantly</p>
              </div>

              {/* Presets picker label */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest">Select Simulation Presets</span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_NOTIFICATIONS.map((preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => loadPreset(preset)}
                      className="px-2.5 py-1 text-xs bg-black hover:bg-zinc-900 border border-white/10 rounded-lg text-zinc-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles size={11} className="text-amber-500" />
                      <span>{preset.appName} {preset.sender === "Boss" ? "Whitelist" : "Spam"}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live form inputs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-zinc-550 font-medium mb-1">Source Application</label>
                  <select
                    value={simApp}
                    onChange={(e) => handleAppChange(e.target.value)}
                    className="w-full bg-black border border-white/10 text-zinc-300 rounded p-1.5 outline-none focus:border-emerald-500"
                  >
                    <option value="WhatsApp">WhatsApp (com.whatsapp)</option>
                    <option value="Telegram">Telegram (org.telegram.messenger)</option>
                    <option value="Slack">Slack (com.slack)</option>
                    <option value="Messenger">Messenger (com.facebook.orca)</option>
                    <option value="SMS Alert">SMS Alert (com.google.android.apps.messaging)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-550 font-medium mb-1">Sender Profile (Title)</label>
                  <input
                    type="text"
                    value={simSender}
                    onChange={(e) => setSimSender(e.target.value)}
                    className="w-full bg-black border border-white/10 text-zinc-200 rounded p-1.5 outline-none focus:border-emerald-500 placeholder-zinc-700"
                  />
                </div>

                <div>
                  <label className="block text-zinc-550 font-medium mb-1 flex justify-between">
                    <span>Group Name (Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={simGroup}
                    onChange={(e) => setSimGroup(e.target.value)}
                    placeholder="e.g. Crypto Traders (or empty)"
                    className="w-full bg-black border border-white/10 text-zinc-200 rounded p-1.5 outline-none focus:border-emerald-500 placeholder-zinc-700"
                  />
                </div>

                <div>
                  <label className="block text-zinc-550 font-medium mb-1">Message Content payload</label>
                  <input
                    type="text"
                    value={simMessage}
                    onChange={(e) => setSimMessage(e.target.value)}
                    className="w-full bg-black border border-white/10 text-zinc-200 rounded p-1.5 outline-none focus:border-emerald-500 placeholder-zinc-700"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSimulate}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <Play size={16} />
                  <span>Trigger Notification</span>
                </button>
              </div>
            </div>

            {/* Simulated Live evaluation logs inside micro-terminal */}
            <div className="bg-black border border-white/10 rounded-2xl overflow-hidden p-5 space-y-4">
              <div className="flex justify-between items-center text-xs border-b border-white/5 pb-3 font-mono">
                <span className="text-zinc-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Local Evaluation Buffer logs
                </span>
                <button
                  onClick={clearLogs}
                  className="text-zinc-650 hover:text-zinc-455 font-mono text-[10px] uppercase tracking-wider flex items-center gap-0.5 hover:underline transition cursor-pointer"
                >
                  <RefreshCw size={10} />
                  <span>Flush Trace Buffer</span>
                </button>
              </div>

              <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                {logs.length === 0 ? (
                  <div className="text-center py-6 text-zinc-650 font-mono text-xs space-y-1">
                    <p>Log Buffer is empty.</p>
                    <p className="text-[10px]">Click 'Trigger Notification' above to stream evaluation trace values.</p>
                  </div>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="font-mono text-xs border-b border-zinc-950 pb-3.5 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start gap-2">
                        <div className="space-y-0.5 text-zinc-300">
                          <span className="text-zinc-500 text-[10px] mr-2">[{log.timestamp}]</span>
                          <span className="font-bold text-zinc-200">
                            {log.notification.appName} Ping
                          </span>
                          <span className="text-zinc-500 text-[11px] ml-1">
                            (Title: "{log.notification.sender}"
                            {log.notification.groupName ? ` | Group: "${log.notification.groupName}"` : ""})
                          </span>
                        </div>

                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                          log.status === "BLOCKED_BY_RULE" ? "bg-red-500/10 text-red-400 border-red-500/10" :
                          log.status === "SILENCED_BY_TIME" ? "bg-amber-400/10 text-amber-400 border-amber-400/10" :
                          log.status === "WHITELISTED" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" :
                          "bg-zinc-900 text-zinc-400 border-white/5"
                        }`}>
                          {log.status === "BLOCKED_BY_RULE" ? "CANCEL SIGNAL" :
                           log.status === "SILENCED_BY_TIME" ? "HUSH SIGNAL" :
                           log.status === "WHITELISTED" ? "FORCE PASS" : "DEFAULT PASS"}
                        </span>
                      </div>

                      <div className="text-zinc-500 text-[10px] mt-1 pr-1 bg-zinc-950/70 p-1.5 rounded border border-white/5">
                        Msg: "{log.notification.message}"
                      </div>

                      <div className={`text-[11px] mt-1.5 ${
                        log.status === "BLOCKED_BY_RULE" ? "text-red-400" :
                        log.status === "SILENCED_BY_TIME" ? "text-amber-400/90" :
                        log.status === "WHITELISTED" ? "text-emerald-400" : "text-zinc-400"
                      }`}>
                        ↳ {log.explanation}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

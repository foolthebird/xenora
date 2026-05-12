import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { MessageSquare, Send } from "lucide-react";

/** Shipped transcript so the channel never looks empty offline. */
const DEMO_COMMS = [
  {
    id: "demo-1",
    username: "NEXUS_CORE",
    message: "Relay online. Handshake with johnson.alwaysdata.net when available.",
  },
  {
    id: "demo-2",
    username: "FIELD_OPS",
    message: "Copy. Hardware shelf is manual-only—no ghost SKUs in the manifest.",
  },
  {
    id: "demo-3",
    username: "SIGNAL_7",
    message: "Anyone tried the new OLED panel listing? CDN thumbnail looked crispy.",
  },
  {
    id: "demo-4",
    username: "NEXUS_CORE",
    message: "Use cart + checkout for orders. Bird Brain is local-only if the API hiccups.",
  },
  {
    id: "demo-5",
    username: "GUEST_NODE",
    message: "Signing in persists user JSON in localStorage—logout from account chip.",
  },
  {
    id: "demo-6",
    username: "FIELD_OPS",
    message: "Underground is outbound links only. Read the warning modal before you bounce.",
  },
];

const NexusChat = ({ user }) => {
  const [remoteMessages, setRemoteMessages] = useState([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  const fetchMessages = () => {
    axios
      .get("http://johnson.alwaysdata.net/api/chat")
      .then((res) => setRemoteMessages(Array.isArray(res.data) ? res.data : []))
      .catch(() => setRemoteMessages([]));
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const allMessages = [...DEMO_COMMS, ...remoteMessages];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [allMessages.length, remoteMessages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      await axios.post("http://johnson.alwaysdata.net/api/chat", {
        username: user ? user.username : "Guest_" + Math.floor(Math.random() * 1000),
        message: input,
      });
      setInput("");
      fetchMessages();
    } catch {
      setInput("");
    }
  };

  return (
    <div className="mt-12 flex h-[75vh] flex-col px-2">
      <div className="mb-6 flex items-center gap-4 text-left">
        <MessageSquare className="text-nexus-blue" size={28} />
        <div>
          <h3 className="font-orbitron text-xl font-bold uppercase tracking-widest text-white">
            Global Comms
          </h3>
          <p className="mt-1 max-w-md font-mono text-[11px] text-zinc-500">
            Demo transcript below + live relay when the server answers. For an offline guide, use
            the <strong className="text-[var(--xp-signal)]">Bird Brain</strong> button.
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="custom-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0a0a0c] p-6"
      >
        {allMessages.map((msg, i) => (
          <div
            key={msg.id ?? `remote-${i}-${msg.username}-${String(msg.message).slice(0, 24)}`}
            className="mb-4 text-left"
          >
            <span className="text-xs font-bold text-nexus-blue">[{msg.username}] </span>
            <span className="text-sm text-gray-300">{msg.message}</span>
          </div>
        ))}
      </div>

      <form
        onSubmit={sendMessage}
        className="flex gap-4 rounded-b-3xl border-t border-white/5 bg-[#111] p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Broadcast a message..."
          className="flex-1 rounded-xl border border-white/10 bg-transparent px-4 text-white transition-colors focus:border-nexus-blue focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-nexus-blue p-3 text-black transition-colors hover:bg-white"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default NexusChat;

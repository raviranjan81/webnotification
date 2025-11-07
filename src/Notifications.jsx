import React, { useEffect, useState } from "react";
import { Trash2, CheckSquare, Square, Bell, ExternalLink } from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:6001");

    socket.onopen = () => {
      console.log("✅ Connected to WebSocket");
      setIsConnected(true);
      showToast("Connected to live notifications", "success");
    };

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      console.log("📨 New message:", msg);

      if (msg.event === "order_created") {
        const order = msg.data;

        setNotifications((prev) => [
          { ...order, timestamp: new Date().toLocaleTimeString() },
          ...prev
        ]);

        showToast(`New order #${order.id} from ${order.user}`, "info");

        const audio = new Audio("/alert.mp3");
        audio.play().catch(() => { });

        if (Notification.permission === "granted") {
          new Notification("🛒 New Order", {
            body: `${order.user} placed order #${order.id}`,
          });
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission();
        }
      }
    };

    socket.onclose = () => {
      console.log("❌ WebSocket disconnected");
      setIsConnected(false);
      showToast("Disconnected from notifications", "error");
    };

    return () => socket.close();
  }, []);

  const toggleSelectAll = () => {
    if (selectedIds.size === notifications.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(notifications.map((_, i) => i)));
    }
  };

  const toggleSelect = (index) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedIds(newSelected);
  };

  const deleteSelected = () => {
    if (selectedIds.size === 0) {
      showToast("No items selected", "error");
      return;
    }

    const newNotifications = notifications.filter((_, i) => !selectedIds.has(i));
    setNotifications(newNotifications);
    setSelectedIds(new Set());
    showToast(`Deleted ${selectedIds.size} notification(s)`, "success");
  };

  const deleteAll = () => {
    if (notifications.length === 0) return;
    if (window.confirm(`Delete all ${notifications.length} notifications?`)) {
      setNotifications([]);
      setSelectedIds(new Set());
      showToast("All notifications cleared", "success");
    }
  };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl transform transition-all duration-300 ${toast.type === "success" ? "bg-green-500" :
            toast.type === "error" ? "bg-red-500" : "bg-blue-500"
          } text-white font-medium flex items-center gap-2 animate-[slideIn_0.3s_ease-out]`}>
          <Bell className="w-5 h-5" />
          {toast.message}
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-7 h-7 text-white" />
              <h2 className="text-2xl font-bold text-white">Live Notifications</h2>
              <span className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
            </div>
            <div className="flex gap-2">
              <button
                onClick={deleteSelected}
                disabled={selectedIds.size === 0}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete ({selectedIds.size})
              </button>
              <button
                onClick={deleteAll}
                disabled={notifications.length === 0}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all"
              >
                Clear All
              </button>
            </div>
          </div>

          {notifications.length === 0 ? (
            <div className="text-center py-20 text-white/60">
              <Bell className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-xl">No notifications yet...</p>
              <p className="text-sm mt-2">Waiting for new orders</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black/30">
                  <tr className="text-left text-white/90">
                    <th className="px-6 py-4 w-12">
                      <button onClick={toggleSelectAll} className="hover:scale-110 transition-transform">
                        {selectedIds.size === notifications.length ? (
                          <CheckSquare className="w-5 h-5 text-purple-400" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-4 font-semibold">Order ID</th>
                    <th className="px-6 py-4 font-semibold">Customer</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Time</th>
                    <th className="px-6 py-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((n, i) => (
                    <tr
                      key={i}
                      className={`border-t border-white/10 hover:bg-white/5 transition-colors ${selectedIds.has(i) ? "bg-purple-500/20" : ""
                        }`}
                    >
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleSelect(i)}
                          className="hover:scale-110 transition-transform"
                        >
                          {selectedIds.has(i) ? (
                            <CheckSquare className="w-5 h-5 text-purple-400" />
                          ) : (
                            <Square className="w-5 h-5 text-white/60" />
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono font-bold text-purple-300">#{n.id}</span>
                      </td>
                      <td className="px-6 py-4 text-white/90">{n.user}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-green-400">₹{n.total}</span>
                      </td>
                      <td className="px-6 py-4 text-white/70 text-sm">{n.timestamp}</td>
                      <td className="px-6 py-4">
                        <a
                          href={n.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                          View
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {notifications.length > 0 && (
            <div className="bg-black/20 px-6 py-3 text-white/60 text-sm">
              Total: {notifications.length} notification{notifications.length !== 1 ? "s" : ""}
              {selectedIds.size > 0 && ` | ${selectedIds.size} selected`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
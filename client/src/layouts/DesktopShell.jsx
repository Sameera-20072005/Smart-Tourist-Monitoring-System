import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/desktop/Sidebar";
import TopNavbar from "../components/desktop/TopNavbar";
import FloatingSOS from "../components/desktop/FloatingSOS";
import { useAuth } from "../context/AuthContext";
import { useUi } from "../context/UiContext";
import { socket } from "../services/socket";
import { toast } from "react-toastify";

export default function DesktopShell() {
  const { user } = useAuth();
  const { sidebarCollapsed } = useUi();
  const navigate = useNavigate();
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;
    socket.connect();
    socket.emit("join-user", user.id);
    if (user.role === "admin") socket.emit("join-admin");

    const onAny = (label) => () => {
      setNotifCount((c) => c + 1);
      toast.info(label, { position: "top-right" });
    };

    socket.on("newSOS", onAny("New SOS alert"));
    socket.on("notification", onAny("New notification"));
    socket.on("incidentUpdate", onAny("Incident updated"));

    return () => {
      socket.off("newSOS");
      socket.off("notification");
      socket.off("incidentUpdate");
      socket.disconnect();
    };
  }, [user?.id, user?.role]);

  const mainPad = sidebarCollapsed ? "pl-[72px]" : "pl-64";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Sidebar />
      <div className={`min-h-screen transition-[padding] duration-300 ${mainPad}`}>
        <TopNavbar
          notificationCount={notifCount}
          onOpenNotifications={() => {
            navigate("/notifications");
            setNotifCount(0);
          }}
        />
        <main className="p-4 md:p-6">
          <div className="mx-auto max-w-[1400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={user?.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-12 gap-4"
              >
                <div className="col-span-12">
                  <Outlet />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
      {user?.role !== "admin" ? <FloatingSOS /> : null}
    </div>
  );
}

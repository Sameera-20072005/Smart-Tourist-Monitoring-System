import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import api from "../../services/api";
import Modal from "./Modal";

export default function FloatingSOS() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    setLoading(true);
    try {
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
          () => reject(new Error("Location denied"))
        );
      });
      await api.post("/sos", pos);
      toast.success("Emergency alert sent. Help is on the way.");
      setOpen(false);
    } catch {
      toast.error("Could not send SOS. Check location permission.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label="Emergency SOS"
        className="fixed bottom-8 right-8 z-[150] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-700 text-sm font-bold text-white shadow-[0_0_40px_rgba(239,68,68,0.55)]"
        animate={{ scale: [1, 1.06, 1], boxShadow: ["0 0 30px rgba(239,68,68,0.4)", "0 0 50px rgba(239,68,68,0.65)", "0 0 30px rgba(239,68,68,0.4)"] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
      >
        SOS
      </motion.button>
      <Modal
        open={open}
        onClose={() => !loading && setOpen(false)}
        title="Confirm emergency SOS"
        footer={
          <>
            <button type="button" className="rounded-xl px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </button>
            <button type="button" className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50" onClick={send} disabled={loading}>
              {loading ? "Sending…" : "Send SOS"}
            </button>
          </>
        }
      >
        <p className="text-sm">This will alert administrators with your live location and emergency contacts.</p>
      </Modal>
    </>
  );
}

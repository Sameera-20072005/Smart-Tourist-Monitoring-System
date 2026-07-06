export default function DeviceFrame({ children }) {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-[2.2rem] p-3 bg-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.45)] border border-slate-700">
      <div className="h-6 w-28 mx-auto rounded-b-2xl bg-slate-800 mb-2" />
      <div className="relative rounded-[1.8rem] overflow-hidden bg-gradient-to-br from-slate-950 to-slate-900 min-h-[740px]">
        {children}
      </div>
    </div>
  );
}

/** Two soft blue glows drifting slowly behind the page, so the black is never flat. */
const Ambient = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div className="ambient-a absolute w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full bg-[#1400F6]/[0.14] dark:bg-[#1400F6]/[0.16] blur-[140px]" />
    <div className="ambient-b absolute w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] rounded-full bg-[#6f8cff]/[0.10] dark:bg-[#4f6bff]/[0.10] blur-[120px]" />
  </div>
);

export default Ambient;

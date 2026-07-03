import { ROADMAP_STEPS } from "@/app/utils/app.const";


export default function Stepper() {
  return (
    <section className="">
  <p className="text-5xl font-bold text-[#141B2B] text-center mb-16">
    Our Execution Roadmap
  </p>
  
  {/* Roadmap Container */}
  <div className="relative">
    
    {/* Connecting Horizontal Line (Changed -z-10 to z-0 and darkened to bg-slate-300 for visibility) */}
    <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-slate-300 z-0" />

    {/* Steps Grid */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
      {ROADMAP_STEPS.map((step) => (
        <div key={step.id} className="flex flex-col items-center text-center group">
          
          {/* Step Number Badge (Removed duplicate bg-white, added z-10) */}
          <div className="w-20 h-20 flex items-center justify-center bg-[#f0f2fa] border border-[#dbe0f5] rounded-2xl text-xl font-bold text-slate-700 shadow-sm mb-6 relative z-10">
            {step.id}
          </div>

          {/* Step Title */}
          <h3 className="text-3xl font-semibold text-[#141B2B] mb-3 tracking-tight">
            {step.title}
          </h3>

          {/* Step Description */}
          <p className="text-sm leading-relaxed text-slate-500 max-w-60">
            {step.description}
          </p>
          
        </div>
      ))}
    </div>
  </div>
</section>
  );
}
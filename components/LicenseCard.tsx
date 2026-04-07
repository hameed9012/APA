import LogoMark from "./LogoMark";

export default function LicenseCard() {
  return (
    <div className="w-full max-w-[380px] border-2 border-gold bg-navy-md rounded-none overflow-hidden">
      {/* Gold header bar */}
      <div className="bg-gold px-4 py-2 flex items-center justify-between">
        <div>
          <p className="text-navy font-bold text-sm">DRIVER&apos;S LICENSE</p>
          <p className="text-navy text-[9px] font-medium tracking-wider">
            CIVILIAN OPERATIONS &middot; PARP
          </p>
        </div>
        <LogoMark variant="reversed" size={36} />
      </div>

      {/* Body */}
      <div className="p-4 flex gap-4">
        {/* Photo placeholder */}
        <div className="w-20 h-24 bg-navy-lt border border-navy-lt flex items-center justify-center shrink-0">
          <span className="text-steel text-[10px] font-medium">PHOTO</span>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-1.5 text-[11px] w-full">
          <div>
            <span className="text-steel">Name</span>
            <p className="text-white font-semibold">John Doe</p>
          </div>
          <div>
            <span className="text-steel">License No.</span>
            <p className="text-gold font-semibold">ADA-0001</p>
          </div>
          <div className="flex gap-4">
            <div>
              <span className="text-steel">Issue Date</span>
              <p className="text-white font-medium">01/01/2026</p>
            </div>
            <div>
              <span className="text-steel">Class</span>
              <p className="text-white font-medium">Standard</p>
            </div>
          </div>
          <div>
            <span className="text-steel">Assessed By</span>
            <p className="text-white font-medium">Instructor Name</p>
          </div>
          <div>
            <span className="text-steel">Modules</span>
            <div className="flex gap-1 mt-0.5">
              {["M1", "M2", "M3", "FINAL"].map((m) => (
                <span
                  key={m}
                  className="bg-gold text-navy text-[9px] font-bold px-1.5 py-0.5 rounded-none"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-navy-dk px-4 py-2 flex justify-between text-[10px]">
        <div>
          <span className="text-steel">Issued By</span>
          <p className="text-white font-medium">Apex Driving Academy</p>
        </div>
        <div className="text-right">
          <span className="text-steel">Grade</span>
          <p className="text-gold font-bold">Distinction</p>
        </div>
        <div className="text-right">
          <span className="text-steel">Score</span>
          <p className="text-white font-bold">95%</p>
        </div>
      </div>
    </div>
  );
}

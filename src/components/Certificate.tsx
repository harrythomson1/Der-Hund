
export default function Certificate() {
  return (
    <div
      id="certificate"
      className="border-2 border-[#B49A60]
        bg-[#FFFEF8] p-2 text-center"
    >
      <div className="space-y-6 border
        border-[#D6C7A3] px-5 py-8 sm:px-10">

        <div className="mx-auto flex h-16 w-16
          flex-col items-center justify-center gap-1
          rounded-full border-4 border-double
          border-[#B49A60]">

          <div className="h-4 w-6 overflow-hidden">
            <div className="h-1/3 bg-black" />
            <div className="h-1/3 bg-red-600" />
            <div className="h-1/3 bg-yellow-400" />
          </div>

          <span className="font-serif text-lg
            text-amber-800">
            HT
          </span>
        </div>

        <p className="text-[10px] font-semibold
          uppercase tracking-widest text-amber-800">
          Harry Thomson Institute of German Excellence
        </p>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl
            text-stone-900 sm:text-3xl">
            Certificate of Proficiency
          </h2>

          <p className="font-serif text-sm italic
            text-amber-700">
            Deutsches Sprachzertifikat
          </p>
        </div>

        <p className="text-xs text-stone-500">
          This prestigious qualification is awarded to
        </p>

        <div className="border-b border-amber-700/30
          pb-4">
          <h3 className="font-serif text-3xl italic
            text-stone-900 sm:text-4xl">
            Chloe Dickenson
          </h3>
        </div>

        <p className="text-sm leading-relaxed
          text-stone-600">
          Merry Christmas, Chloe and family!
          I'm happy that I met you this year Chloe and hope you have the best day x
        </p>

        <div className="mx-auto flex h-24 w-24
          flex-col items-center justify-center
          rounded-full border-4 border-double
          border-amber-100 bg-[#B49A60]
          text-white shadow-sm">

          <span className="text-[9px] tracking-widest">
            CERTIFIED
          </span>

          <span className="font-serif text-4xl">
            C2
          </span>

          <span className="text-[9px] tracking-widest">
            DEUTSCH
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div>
            <p className="border-b border-amber-700/30
              pb-2 font-serif italic">
              Harry Thomson
            </p>

            <p className="mt-2 text-[10px]
              text-stone-500">
              Founder & Chief Examiner
            </p>
          </div>

          <div>
            <p className="border-b border-amber-700/30
              pb-2 font-serif">
              Christmas 2026
            </p>

            <p className="mt-2 text-[10px]
              text-stone-500">
              Date of qualification
            </p>
          </div>
        </div>

        <p className="pt-2 text-[10px] italic
          text-amber-700">
          Duck, Duck, Goose.
        </p>
      </div>
    </div>
  );
}

const hours = Array.from({ length: 24 });
const month = Array.from({ length: 31 });

export default function Scheduler() {
  return (
    <>
      <div>panel</div>
      <div className="w-full h-[80vh] overflow-auto">
        <div className="w-[1780px] h-[963px] flex" style={{ border: "5px solid red" }}>
          <div className="sticky left-0 z-20 flex-1 border border-gray-300 bg-white">
            <div className="sticky top-0 z-30 h-6 px-1 text-xs border-b border-gray-300 bg-white">
              ч
            </div>
            <div className="flex flex-col h-[calc(100%-24px)]">
              {hours.map((_, h) => (
                <div key={h} className="flex-1 border-b border-gray-300">
                  h{h}
                </div>
              ))}
            </div>
          </div>

          {month.map((_, m_i) => (
            <div className="flex-1 border border-gray-300" key={m_i}>
              <div className="sticky top-0 z-10 h-6 px-1 text-xs border-b border-gray-300 bg-white">
                день {m_i + 1}
              </div>
              <div className="flex flex-col h-[calc(100%-24px)]">
                {hours.map((_, h) => (
                  <div key={h} className="flex-1 border-b border-gray-300" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
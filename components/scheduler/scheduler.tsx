const month = Array.from({ length: 31 });
const hours = Array.from({ length: 24 });

export default function Scheduler() {
  return (
    <>
      <div>panel</div>
      <div
        className="w-[1780px] h-[963px] flex"
        style={{ border: "5px solid red" }}
      >
        <div className="flex-1 border border-gray-300">
          <div className="h-6 px-1 text-xs border-b border-gray-300" />
          <div className="flex flex-col h-[calc(100%-24px)]">
            {/* <div className="flex-1 border-b border-gray-300" /> */}
            {hours.map((_, h) => (
              <div key={h} className="flex-1 border-b border-gray-300">
                h{h}
              </div>
            ))}
          </div>
        </div>
        {month.map((_, m_i) => (
          <div className="flex-1 border border-gray-300" key={m_i}>
            <div className="h-6 px-1 text-xs border-b border-gray-300">
              день {m_i + 1}
            </div>
            <div className="flex flex-col h-[calc(100%-24px)]">
              {hours.map((_, h) => (
                <div key={h} className="flex-1 border-b border-gray-300">
                  {/* час {h} */}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

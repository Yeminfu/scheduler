const hours = Array.from({ length: 24 });
const month = Array.from({ length: 31 });

export default function Scheduler() {
  return (
    <>
      <div>panel</div>
      <div className="w-full overflow-auto">
        <div
          className="w-[11780px] h-[963px] flex"
          style={{ border: "5px solid red" }}
        >
          <div className="sticky left-0 z-20 flex-0.5 min-w-0 border border-gray-900 bg-white">
            <div className="sticky top-0 z-30 h-6 px-1 text-xs border-b border-gray-300 bg-white">
              ч
            </div>
            <div className="flex flex-col h-[calc(100%-24px)]">
              {hours.map((_, h) => (
                <div
                  key={h}
                  className="flex-1 border-b border-gray-900"
                >
                  h{h}
                </div>
              ))}
            </div>
          </div>

          {month.map((_, m_i) => (
            <div className="flex-1 min-w-0 border border-gray-900" key={m_i}>
              <div className="sticky top-0 z-10 h-6 px-1 text-xs border-b border-gray-300 bg-white">
                день {m_i + 1}
              </div>
              <div className="flex flex-col h-[calc(100%-24px)]">
                {hours.map((_, h) => (
                  <div
                    key={h}
                    className="relative flex-1 min-h-0 border-b border-gray-900"
                  >
                    <p
                      lang="ru"
                      className="break-words line-clamp-2 overflow-hidden hyphens-auto hover:absolute hover:top-0 hover:left-0 hover:z-50 hover:line-clamp-none hover:overflow-visible hover:bg-white hover:max-w-[300px] hover:p-4 hover:shadow-lg"
                    >
                      {h} Господа, консультация с широким активом говорит о
                      возможностях поставленных обществом задач. Банальные, но
                      неопровержимые выводы, а также элементы политического
                      процесса указаны как претенденты на роль ключевых
                      факторов. Как принято считать, реплицированные с
                      зарубежных источников, современные исследования и по сей
                      день остаются уделом либералов, которые жаждут быть в
                      равной степени предоставлены сами себе.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

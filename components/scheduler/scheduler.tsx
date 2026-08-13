"use client";

import dayjs from "dayjs";
import { useState } from "react";

const hours = Array.from({ length: 24 });
const month = Array.from({ length: 31 });

const cards = mockCards();

const currentMonthIndex = 7;
const currentYear = 2026;

const dates = Array.from(
  { length: dayjs(`${currentYear}-${currentMonthIndex + 1}`).daysInMonth() },
  (_, i) => dayjs(`${currentYear}-${currentMonthIndex + 1}-${i + 1}`),
);

export default function Scheduler() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) =>
    setExpanded((prev) => (prev === id ? null : id));

  return (
    <>
      <div
        onClick={() => {
          console.log({ cards, dates});
        }}
      >
        panel
      </div>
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
                <div key={h} className="flex-1 border-b border-gray-900">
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
                {hours.map((_, h) => {
                  const id = `${m_i}-${h}`;
                  const isOpen = expanded === id;
                  return (
                    <div
                      key={h}
                      className={`relative flex-1 min-h-0 border-b border-gray-900 ${expanded ? "" : "overflow-hidden"}`}
                      onClick={() => {
                        toggle(id);
                      }}
                    >
                      <p
                        lang="ru"
                        className={
                          isOpen
                            ? "absolute top-0 left-0 z-50 line-clamp-none overflow-visible bg-white max-w-[100%] p-4 shadow-lg break-words hyphens-auto"
                            : "break-words line-clamp-2 overflow-hidden hyphens-auto"
                        }
                      >
                        {h}
                        {/* Господа, консультация с широким активом говорит о
                        возможностях поставленных обществом задач. Банальные, но
                        неопровержимые выводы, а также элементы политического
                        процесса указаны как претенденты на роль ключевых
                        факторов. Как принято считать, реплицированные с
                        зарубежных источников, современные исследования и по сей
                        день остаются уделом либералов, которые жаждут быть в
                        равной степени предоставлены сами себе. */}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function mockCards() {
  const card = {
    tateTimeFrom: "12.08.2026 10:00:00",
    tateTimeTo: "12.08.2026 10:00:00",
    title: "Направление ",
    description: "",
  };
  return Array.from({ length: 10 }).fill(card);
}

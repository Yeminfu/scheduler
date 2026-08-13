"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { formatDate } from "@fullcalendar/core";
import type {
  DateSelectArg,
  EventApi,
  EventClickArg,
  EventInput,
} from "@fullcalendar/core";
import { useRef, useState, type FormEvent } from "react";
import dayjs from "dayjs";
import "dayjs/locale/ru";

dayjs.locale("ru");

const SNAP_MIN = 5;
const MIN_DURATION = 15;

const COLORS = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#65a30d",
];

const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

interface CurrentEvent {
  id: string;
  title: string;
  start: Date | null;
  end: Date | null;
  backgroundColor?: string;
}

interface Draft {
  id: string | null;
  title: string;
  start: Date;
  end: Date;
  color: string;
}

function buildInitialEvents(): EventInput[] {
  const mon = dayjs().startOf("week").add(1, "day");
  const spec = [
    { day: 0, start: "09:00", end: "10:30", title: "Разбор заявок" },
    { day: 0, start: "11:00", end: "12:15", title: "Планёрка отряда" },
    { day: 1, start: "08:30", end: "09:15", title: "Утренний выезд" },
    { day: 2, start: "14:00", end: "16:00", title: "Поиск: район Кедровка" },
    { day: 2, start: "15:30", end: "16:30", title: "Расклейка ориентировок" },
    { day: 3, start: "18:00", end: "19:30", title: "Обучение новичков" },
    { day: 4, start: "09:10", end: "09:50", title: "Совещание с ЦУКС" },
    { day: 4, start: "13:25", end: "13:40", title: "Пятиминутка (5 мин!)" },
  ];
  return spec.map((s, i) => {
    const d = mon.add(s.day, "day").format("YYYY-MM-DD");
    return {
      id: `m-${i}`,
      title: s.title,
      start: `${d}T${s.start}:00`,
      end: `${d}T${s.end}:00`,
      backgroundColor: COLORS[i % COLORS.length],
    };
  });
}

export default function Calendar() {
  const calRef = useRef<FullCalendar>(null);
  const [currentEvents, setCurrentEvents] = useState<CurrentEvent[]>([]);
  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(30);
  const [color, setColor] = useState(randomColor());

  const openCreate = (start: Date) => {
    setTitle("");
    setDuration(30);
    setColor(randomColor());
    setDraft({
      id: null,
      title: "",
      start,
      end: new Date(start.getTime() + 30 * 60 * 1000),
      color: randomColor(),
    });
  };

  const handleSelect = (arg: DateSelectArg) => {
    openCreate(arg.start);
    arg.view.calendar.unselect();
  };

  const handleEventClick = (arg: EventClickArg) => {
    const ev = arg.event;
    if (!ev.start) return;
    const end = ev.end ?? new Date(ev.start.getTime() + 30 * 60 * 1000);
    setTitle(ev.title);
    setDuration(Math.max(MIN_DURATION, Math.round((end.getTime() - ev.start.getTime()) / 60000)));
    setColor(ev.backgroundColor ?? COLORS[0]);
    setDraft({
      id: ev.id,
      title: ev.title,
      start: ev.start,
      end,
      color: ev.backgroundColor ?? COLORS[0],
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const api = calRef.current?.getApi();
    if (!api) return;
    const dur = Math.max(MIN_DURATION, Math.round(duration / SNAP_MIN) * SNAP_MIN);
    const end = new Date(draft.start.getTime() + dur * 60 * 1000);
    const nextTitle = title.trim() || "Без названия";
    if (draft.id) {
      const ev = api.getEventById(draft.id);
      ev?.setProp("title", nextTitle);
      ev?.setProp("backgroundColor", color);
      ev?.setStart(draft.start);
      ev?.setEnd(end);
    } else {
      api.addEvent({
        id: `e-${Date.now()}`,
        title: nextTitle,
        start: draft.start,
        end,
        allDay: false,
        backgroundColor: color,
      });
    }
    setDraft(null);
  };

  const remove = () => {
    if (!draft?.id) return;
    calRef.current?.getApi().getEventById(draft.id)?.remove();
    setDraft(null);
  };

  const toggleWeekends = () => setWeekendsVisible((prev) => !prev);

  const sidebarBtn =
    "rounded-lg px-3 py-1.5 text-sm font-medium transition";

  return (
    <div className="flex h-[calc(100vh-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <aside className="flex w-64 flex-col gap-4 overflow-y-auto border-r border-slate-200 bg-slate-50 p-4">
        <button
          type="button"
          onClick={() => openCreate(dayjs().toDate())}
          className={`${sidebarBtn} bg-blue-600 text-white hover:bg-blue-700`}
        >
          Создать
        </button>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <h2 className="mb-2 text-xs font-semibold uppercase text-slate-400">
            Инструкции
          </h2>
          <ul className="space-y-1.5 text-xs leading-5 text-slate-600">
            <li>Выделите участок сетки, чтобы создать событие</li>
            <li>Перетащите событие — изменится время</li>
            <li>Потяните нижнюю кромку — изменится длительность</li>
            <li>Кликните событие, чтобы изменить или удалить его</li>
          </ul>
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={weekendsVisible}
            onChange={toggleWeekends}
            className="h-4 w-4 accent-blue-600"
          />
          Показывать выходные
        </label>

        <div className="flex-1">
          <h2 className="mb-2 text-xs font-semibold uppercase text-slate-400">
            Все события ({currentEvents.length})
          </h2>
          <ul className="space-y-2">
            {currentEvents.map((ev) => (
              <li
                key={ev.id}
                className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-2 text-xs"
              >
                <span
                  className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: ev.backgroundColor ?? COLORS[0] }}
                />
                <div className="min-w-0">
                  <div className="truncate font-medium text-slate-800">{ev.title}</div>
                  <div className="text-slate-500">
                    {formatDate(ev.start!, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                    {", "}
                    {formatDate(ev.start!, { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="flex-1 p-3">
        <FullCalendar
          ref={calRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          initialEvents={buildInitialEvents()}
          eventsSet={handleEvents}
          locale="ru"
          firstDay={1}
          weekends={weekendsVisible}
          allDaySlot={false}
          nowIndicator
          selectable
          selectMirror
          editable
          dayMaxEvents
          height="auto"
          slotMinTime="00:00:00"
          slotMaxTime="24:00:00"
          slotDuration="00:05:00"
          slotLabelInterval="00:30:00"
          snapDuration="00:05:00"
          select={handleSelect}
          eventClick={handleEventClick}
        />
      </div>

      {draft && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setDraft(null)}
        >
          <form
            onSubmit={submit}
            onClick={(e) => e.stopPropagation()}
            className="w-80 space-y-3 rounded-2xl bg-white p-5 shadow-xl"
          >
            <div className="text-xs text-slate-500">
              {draft.id ? "Редактирование" : "Новое событие"} ·{" "}
              {dayjs(draft.start).format("dddd, D MMMM, HH:mm")} —{" "}
              {dayjs(draft.start)
                .add(Math.max(MIN_DURATION, Math.round(duration / SNAP_MIN) * SNAP_MIN), "minute")
                .format("HH:mm")}
            </div>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название события"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
            <label className="flex items-center justify-between gap-3 text-sm text-slate-600">
              <span>Длительность, мин</span>
              <input
                type="number"
                min={MIN_DURATION}
                max={24 * 60}
                step={SNAP_MIN}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-24 rounded-lg border border-slate-300 px-2 py-1.5 text-right text-sm outline-none focus:border-blue-500"
              />
            </label>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-600">Цвет</span>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-6 w-6 rounded-full transition ${
                      color === c ? "scale-110 ring-2 ring-slate-400 ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-between gap-2">
              {draft.id ? (
                <button
                  type="button"
                  onClick={remove}
                  className="rounded-lg bg-red-50 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100"
                >
                  Удалить
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {draft.id ? "Сохранить" : "Добавить"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );

  function handleEvents(events: EventApi[]) {
    setCurrentEvents(
      events.map((ev) => ({
        id: ev.id,
        title: ev.title,
        start: ev.start,
        end: ev.end,
        backgroundColor: ev.backgroundColor,
      })),
    );
  }
}
"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Status = "todo" | "progress" | "done";
type Filter = "all" | Status;
type Task = { id: number; title: string; note: string; due: string; status: Status; priority: "Low" | "Medium" | "High" };

const seed: Task[] = [
  { id: 1, title: "ออกแบบหน้า Dashboard", note: "สรุปโครงสร้างและองค์ประกอบหลัก", due: "2026-08-04", status: "progress", priority: "High" },
  { id: 2, title: "เตรียม API endpoints", note: "กำหนดรูปแบบข้อมูลสำหรับงาน", due: "2026-08-06", status: "todo", priority: "Medium" },
  { id: 3, title: "สร้างระบบกรองงาน", note: "กรองตามสถานะและค้นหาชื่องาน", due: "2026-08-02", status: "done", priority: "Low" },
];

const statusText: Record<Status, string> = { todo: "ต้องทำ", progress: "กำลังทำ", done: "เสร็จแล้ว" };

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(seed);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");

  useEffect(() => {
    const saved = localStorage.getItem("taskflow-tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const visible = useMemo(() => tasks.filter((task) =>
    (filter === "all" || task.status === filter) &&
    (task.title.toLowerCase().includes(query.toLowerCase()) || task.note.toLowerCase().includes(query.toLowerCase()))
  ), [tasks, filter, query]);

  const done = tasks.filter((task) => task.status === "done").length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  function resetForm() {
    setTitle(""); setNote(""); setDue(""); setPriority("Medium"); setEditing(null); setOpen(false);
  }

  function editTask(task: Task) {
    setEditing(task); setTitle(task.title); setNote(task.note); setDue(task.due); setPriority(task.priority); setOpen(true);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    if (editing) {
      setTasks(tasks.map((task) => task.id === editing.id ? { ...task, title: title.trim(), note: note.trim(), due, priority } : task));
    } else {
      setTasks([{ id: Date.now(), title: title.trim(), note: note.trim(), due, priority, status: "todo" }, ...tasks]);
    }
    resetForm();
  }

  function advance(task: Task) {
    const next: Record<Status, Status> = { todo: "progress", progress: "done", done: "todo" };
    setTasks(tasks.map((item) => item.id === task.id ? { ...item, status: next[item.status] } : item));
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-[#172033]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-violet-600 text-xl text-white">✓</span><span className="text-xl font-extrabold">TaskFlow</span></div>
          <div className="flex items-center gap-3 text-sm text-slate-500"><span className="hidden sm:inline">บันทึกอัตโนมัติในอุปกรณ์นี้</span><span className="grid size-9 place-items-center rounded-full bg-violet-100 font-bold text-violet-700">TF</span></div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="mb-2 font-semibold text-violet-600">พื้นที่ทำงานของฉัน</p><h1 className="text-3xl font-black tracking-tight sm:text-4xl">จัดการงานให้เป็นเรื่องง่าย</h1><p className="mt-2 text-slate-500">วางแผน ติดตาม และทำทุกเป้าหมายให้สำเร็จในที่เดียว</p></div>
          <button onClick={() => setOpen(true)} className="rounded-xl bg-violet-600 px-5 py-3 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700">＋ เพิ่มงานใหม่</button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Stat label="งานทั้งหมด" value={tasks.length} tone="violet" icon="▦" />
          <Stat label="กำลังดำเนินการ" value={tasks.filter(t => t.status === "progress").length} tone="amber" icon="◷" />
          <Stat label="เสร็จเรียบร้อย" value={done} tone="green" icon="✓" />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div><h2 className="text-xl font-extrabold">รายการงาน</h2><p className="text-sm text-slate-500">{done} จาก {tasks.length} งานเสร็จแล้ว</p></div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3"><span className="text-slate-400">⌕</span><input value={query} onChange={e => setQuery(e.target.value)} className="w-full bg-transparent px-2 py-2.5 text-sm outline-none" placeholder="ค้นหางาน..." /></label>
              <div className="flex rounded-xl bg-slate-100 p-1">
                {(["all", "todo", "progress", "done"] as Filter[]).map(item => <button key={item} onClick={() => setFilter(item)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition ${filter === item ? "bg-white text-violet-700 shadow-sm" : "text-slate-500"}`}>{item === "all" ? "ทั้งหมด" : statusText[item]}</button>)}
              </div>
            </div>
          </div>

          <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${progress}%` }} /></div>

          <div className="space-y-3">
            {visible.map(task => (
              <article key={task.id} className="group flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-violet-200 hover:shadow-md sm:flex-row sm:items-center">
                <button aria-label="เปลี่ยนสถานะ" onClick={() => advance(task)} className={`grid size-7 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${task.status === "done" ? "border-emerald-500 bg-emerald-500 text-white" : task.status === "progress" ? "border-amber-400 bg-amber-50 text-amber-500" : "border-slate-300 text-transparent"}`}>✓</button>
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className={`font-bold ${task.status === "done" ? "text-slate-400 line-through" : ""}`}>{task.title}</h3><span className={`rounded-full px-2 py-1 text-[10px] font-extrabold uppercase ${task.priority === "High" ? "bg-rose-50 text-rose-600" : task.priority === "Medium" ? "bg-amber-50 text-amber-600" : "bg-sky-50 text-sky-600"}`}>{task.priority}</span></div><p className="mt-1 truncate text-sm text-slate-500">{task.note || "ไม่มีรายละเอียดเพิ่มเติม"}</p></div>
                <div className="flex items-center gap-2 text-xs text-slate-500"><span>{task.due ? `◷ ${new Date(task.due).toLocaleDateString("th-TH", { day: "numeric", month: "short" })}` : "ไม่กำหนดวัน"}</span><span className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-semibold">{statusText[task.status]}</span><button onClick={() => editTask(task)} className="rounded-lg px-2 py-1.5 hover:bg-violet-50 hover:text-violet-600">แก้ไข</button><button onClick={() => setTasks(tasks.filter(item => item.id !== task.id))} className="rounded-lg px-2 py-1.5 hover:bg-rose-50 hover:text-rose-600">ลบ</button></div>
              </article>
            ))}
            {!visible.length && <div className="py-16 text-center"><div className="mb-3 text-4xl">☁</div><h3 className="font-bold">ยังไม่พบงาน</h3><p className="mt-1 text-sm text-slate-500">ลองเปลี่ยนคำค้นหา หรือเพิ่มงานใหม่</p></div>}
          </div>
        </div>
      </section>

      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm" onMouseDown={e => e.target === e.currentTarget && resetForm()}>
        <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-black">{editing ? "แก้ไขงาน" : "เพิ่มงานใหม่"}</h2><button type="button" onClick={resetForm} className="size-8 rounded-full bg-slate-100">×</button></div>
          <label className="mb-4 block text-sm font-bold">ชื่องาน<input autoFocus required value={title} onChange={e => setTitle(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100" placeholder="เช่น เตรียมสไลด์นำเสนอ" /></label>
          <label className="mb-4 block text-sm font-bold">รายละเอียด<textarea value={note} onChange={e => setNote(e.target.value)} className="mt-2 min-h-24 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-violet-500" placeholder="เพิ่มรายละเอียดสั้น ๆ" /></label>
          <div className="mb-6 grid grid-cols-2 gap-3"><label className="text-sm font-bold">กำหนดส่ง<input type="date" value={due} onChange={e => setDue(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal" /></label><label className="text-sm font-bold">ความสำคัญ<select value={priority} onChange={e => setPriority(e.target.value as Task["priority"])} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"><option>Low</option><option>Medium</option><option>High</option></select></label></div>
          <button className="w-full rounded-xl bg-violet-600 py-3 font-bold text-white hover:bg-violet-700">{editing ? "บันทึกการแก้ไข" : "เพิ่มลงในรายการ"}</button>
        </form>
      </div>}
    </main>
  );
}

function Stat({ label, value, tone, icon }: { label: string; value: number; tone: "violet" | "amber" | "green"; icon: string }) {
  const colors = { violet: "bg-violet-100 text-violet-700", amber: "bg-amber-100 text-amber-700", green: "bg-emerald-100 text-emerald-700" };
  return <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className={`grid size-12 place-items-center rounded-xl text-xl font-bold ${colors[tone]}`}>{icon}</span><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="text-2xl font-black">{value}</p></div></div>;
}

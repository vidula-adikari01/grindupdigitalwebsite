"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, Inbox, Plus, Send, ShoppingCart, Wrench, X } from "lucide-react";
import { systemColors } from "../data/site";
import { sendEnquiry } from "../lib/send-enquiry";

const options = [
  { id: "catch", title: "Catch", text: "Lead CRM & unified inbox", icon: Inbox },
  { id: "garageos", title: "GarageOS", text: "Workshop & spare parts management", icon: Wrench },
  { id: "counterpos", title: "CounterPOS", text: "Point of sale system", icon: ShoppingCart },
  { id: "custom", title: "Something else", text: "Custom build or AI automation", icon: Plus },
];

const field = "rounded-xl border border-zinc-800 bg-zinc-950 px-4 text-white placeholder:text-zinc-600";

export function DemoRequestForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  // /contact/demo?system=garageos arrives with GarageOS already ticked.
  const preset = useSearchParams().get("system");
  const [selected, setSelected] = useState<string[]>(() => options.filter((o) => o.id === preset).map((o) => o.id));

  const toggle = (id: string) =>
    setSelected((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  return (
    <form
      className="mt-8"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const value = (key: string) => String(form.get(key) ?? "");
        const systems = options.filter((o) => selected.includes(o.id)).map((o) => o.title);
        const subject = `Demo request${systems.length ? `: ${systems.join(", ")}` : ""}`;
        const body = [
          "New demo request",
          "",
          `Name: ${value("name")}`,
          `Email: ${value("email")}`,
          `Business: ${value("business") || "Not given"}`,
          `Interested in: ${systems.join(", ") || "Not specified"}`,
          "",
          "What they want:",
          value("message"),
        ].join("\n");

        const element = event.currentTarget;
        setSending(true);
        setStatus("Sending…");
        const result = await sendEnquiry({ subject, name: String(form.get("name")), email: String(form.get("email")), message: body, botcheck: form.has("botcheck") });
        setSending(false);
        setStatus(result.status);
        if (result.sent) {
          element.reset();
          setSelected([]);
        }
      }}
    >
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <fieldset>
        <legend className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          What do you need? Pick one or more
        </legend>
        <div className="grid max-w-[38rem] grid-cols-2 gap-3 max-sm:max-w-[19rem] sm:grid-cols-4">
          {options.map(({ id, title, text, icon: Icon }) => {
            const checked = selected.includes(id);
            return (
              <label
                key={id}
                className={`relative flex aspect-square cursor-pointer flex-col justify-between rounded-2xl p-3 transition hover:scale-[1.02] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white sm:p-6 ${
                  systemColors[id]
                    ? `bg-gradient-to-br ${systemColors[id]}`
                    : "border border-dashed border-zinc-600 bg-zinc-900"
                } ${checked ? "ring-2 ring-white ring-offset-4 ring-offset-zinc-950" : ""}`}
              >
                <input type="checkbox" checked={checked} onChange={() => toggle(id)} className="sr-only" />
                <span className="flex items-start justify-between">
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                      checked ? "border-white bg-white text-zinc-950" : "border-white/50"
                    }`}
                  >
                    {checked ? <Check className="h-4 w-4" /> : null}
                  </span>
                </span>
                <span>
                  <span className="block text-sm font-semibold leading-tight text-white">{title}</span>
                  <span className="mt-1 block text-[11px] leading-[14px] text-white/80">{text}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 backdrop-blur sm:grid-cols-3">
          <div className="grid gap-2 text-sm font-medium text-zinc-300 sm:col-span-3">
            <label htmlFor="demo-message">What do you want?</label>
            {/* A pill for every ticked card; click one to take it off. */}
            <div aria-live="polite" className="flex flex-wrap gap-2 empty:hidden">
              {options
                .filter((o) => selected.includes(o.id))
                .map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => toggle(o.id)}
                    aria-label={`Remove ${o.title}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white transition hover:opacity-80 ${
                      systemColors[o.id] ? `bg-gradient-to-br ${systemColors[o.id]}` : "bg-zinc-700"
                    }`}
                  >
                    {o.title}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
            </div>
            <textarea
              id="demo-message"
              required
              name="message"
              rows={3}
              placeholder="Tell us about your business and what the system should do"
              className={`${field} py-3`}
            />
          </div>
          <label className="grid gap-2 text-sm font-medium text-zinc-300">
            Name
            <input required name="name" autoComplete="name" placeholder="Your name" className={`${field} h-12`} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-zinc-300">
            Email
            <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={`${field} h-12`} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-zinc-300">
            Business (optional)
            <input name="business" autoComplete="organization" placeholder="Business name" className={`${field} h-12`} />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="shimmer-btn disabled:opacity-60 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200 sm:col-span-3"
          >
            Ask for a demo <Send size={17} aria-hidden="true" />
          </button>
          <p aria-live="polite" className="text-sm font-medium text-lime empty:hidden sm:col-span-3">
            {status}
          </p>
      </div>
    </form>
  );
}

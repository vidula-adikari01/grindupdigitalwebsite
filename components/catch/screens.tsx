import { BarChart3, Inbox, Repeat, Users } from "lucide-react";
import { ChannelIcon, type Channel } from "./channels";

// Catch product screens. Every name, message and number is sample data.
export const screens = [
  { key: "inbox", tab: "Inbox", icon: Inbox, caption: "WhatsApp, Messenger and Instagram enquiries in one list, with their status." },
  { key: "followups", tab: "Follow-ups", icon: Repeat, caption: "Set the messages once. Catch sends them when a lead goes quiet." },
  { key: "pipeline", tab: "Pipeline", icon: Users, caption: "See who is new, who is waiting and who is ready to buy." },
  { key: "reports", tab: "Reports", icon: BarChart3, caption: "Check how many leads came in, got a reply and became sales." },
] as const;

export type ScreenKey = (typeof screens)[number]["key"];

const chats = [
  { name: "Amaya Fernando", channel: "messenger" as Channel, last: "කළු පාටින් තියෙනවද?", tag: "New", tone: "bg-sky-100 text-sky-800" },
  { name: "Ruwan Dias", channel: "whatsapp" as Channel, last: "මම බලලා කියන්නම්", tag: "Follow up", tone: "bg-amber-100 text-amber-800" },
  { name: "Ishara Silva", channel: "instagram" as Channel, last: "Can someone call me?", tag: "With sales", tone: "bg-violet-100 text-violet-800" },
  { name: "Kavindu Perera", channel: "whatsapp" as Channel, last: "Payment done, thank you", tag: "Won", tone: "bg-emerald-100 text-emerald-800" },
  { name: "Dilani Jay", channel: "messenger" as Channel, last: "කීයටද කඩේ අරින්නේ?", tag: "New", tone: "bg-sky-100 text-sky-800" },
];

function Bubble({ out, small, children, note }: { out?: boolean; small?: boolean; children: React.ReactNode; note?: string }) {
  return (
    <div className={`max-w-[80%] ${out ? "self-end" : "self-start"}`}>
      <p
        className={`rounded-2xl px-3 py-2 ${small ? "text-[11px] leading-4" : "text-[13px] leading-5"} ${
          out ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm border border-zinc-200 bg-white text-zinc-800"
        }`}
      >
        {children}
      </p>
      {note ? <p className={`mt-1 text-[10px] text-zinc-500 ${out ? "text-right" : ""}`}>{note}</p> : null}
    </div>
  );
}

function InboxScreen({ compact }: { compact: boolean }) {
  return (
    <div className="flex h-full">
      <div className={`border-r border-zinc-200 ${compact ? "w-[200px]" : "w-[250px]"}`}>
        {chats.map((chat, index) => (
          <div key={chat.name} className={`border-b border-zinc-100 px-4 py-3 ${index === 0 ? "bg-violet-50" : ""}`}>
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-900">
              <ChannelIcon channel={chat.channel} className="h-4 w-4" />
              <span className="truncate">{chat.name}</span>
            </p>
            <p className="truncate text-[11px] text-zinc-500">{chat.last}</p>
            <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${chat.tone}`}>
              {chat.tag}
            </span>
          </div>
        ))}
      </div>
      <div className={`flex flex-1 flex-col justify-end bg-zinc-50 ${compact ? "gap-2 p-3" : "gap-3 p-4"}`}>
        <Bubble small={compact}>Hi, I saw your ad. How much is the leather bag?</Bubble>
        <Bubble out small={compact} note="Automatic reply, 9:42 pm">
          Hi Amaya! It is Rs. 8,500 with free delivery in Colombo. Which colour would you like?
        </Bubble>
        <Bubble small={compact}>කළු පාටින් තියෙනවද?</Bubble>
        <Bubble out small={compact} note="Automatic reply, 9:43 pm">
          ඔව්, කළු පාට තියෙනවා. ඔයාට එකක් වෙන් කරලා තියන්නද?
        </Bubble>
      </div>
      {compact ? null : (
        <div className="w-[190px] border-l border-zinc-200 p-4 text-[12px]">
          <p className="text-[14px] font-semibold text-zinc-900">Amaya Fernando</p>
          {[
            ["Came from", "Messenger"],
            ["Interested in", "Leather bag"],
            ["Status", "New"],
            ["Next step", "Follow up tomorrow"],
          ].map(([term, value]) => (
            <div key={term} className="mt-4">
              <p className="text-[11px] text-zinc-500">{term}</p>
              <p className="font-medium text-zinc-800">{value}</p>
            </div>
          ))}
          <div className="mt-6 rounded-lg bg-zinc-900 py-2 text-center font-semibold text-white">Hand to sales</div>
        </div>
      )}
    </div>
  );
}

function FollowUpScreen({ compact }: { compact: boolean }) {
  const sequence = [
    { when: "Right away", text: "Thanks for your message! Here are the details you asked for." },
    { when: "After 1 day", text: "හායි, ඒ ගැන තව මොනවා හරි දැනගන්න ඕනද?" },
    { when: "After 3 days", text: "We still have it in stock. Would you like us to keep one for you?" },
  ];
  return (
    <div className={`h-full ${compact ? "p-5" : "px-10 py-7"}`}>
      <div className="flex items-center justify-between">
        <p className="text-[18px] font-semibold text-zinc-900">Price enquiry follow-up</p>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-800">On</span>
      </div>
      <p className="mt-1 text-[12px] text-zinc-500">Stops as soon as the lead replies.</p>
      <div className="mt-4">
        {sequence.map((step, index) => (
          <div key={step.when} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="mt-4 h-3 w-3 rounded-full bg-brand" />
              {index < sequence.length - 1 ? <span className="w-px flex-1 bg-zinc-300" /> : null}
            </div>
            <div className="mb-3 flex-1 rounded-xl border border-zinc-200 px-4 py-3">
              <p className="text-[12px] font-semibold text-brand">{step.when}</p>
              <p className="text-[13px] text-zinc-700">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PipelineScreen({ compact }: { compact: boolean }) {
  const columns = [
    { title: "New", leads: [["Amaya F.", "Leather bag"], ["Dilani J.", "Opening hours"], ["Nuwan K.", "Bulk order"]] },
    { title: "Follow up", leads: [["Ruwan D.", "Wallet"], ["Sachi M.", "Gift set"]] },
    { title: "With sales", leads: [["Ishara S.", "Wants a call"], ["Tharindu W.", "Custom size"]] },
    { title: "Won", leads: [["Kavindu P.", "Paid"], ["Hiruni A.", "Paid"]] },
  ];
  return (
    <div className={`grid h-full gap-3 bg-zinc-50 p-4 ${compact ? "grid-cols-3" : "grid-cols-4"}`}>
      {columns.slice(compact ? 1 : 0).map((column) => (
        <div key={column.title} className="rounded-xl bg-zinc-100 p-2.5">
          <p className="mb-2 px-1 text-[12px] font-semibold text-zinc-700">{column.title}</p>
          {column.leads.map(([name, about]) => (
            <div key={name} className="mb-2 rounded-lg border border-zinc-200 bg-white p-3">
              <p className="text-[13px] font-semibold text-zinc-900">{name}</p>
              <p className="text-[11px] text-zinc-500">{about}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ReportScreen({ compact }: { compact: boolean }) {
  const days = [
    ["Mon", 45], ["Tue", 62], ["Wed", 54], ["Thu", 78], ["Fri", 70], ["Sat", 96], ["Sun", 58],
  ] as const;
  return (
    <div className={`flex h-full flex-col ${compact ? "p-5" : "px-8 py-6"}`}>
      <p className="text-[18px] font-semibold text-zinc-900">This week</p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {[
          ["Leads in", "128"],
          ["Replied", "128"],
          ["Sales", "23"],
        ].map(([title, value]) => (
          <div key={title} className="rounded-xl border border-zinc-200 p-3">
            <p className="text-[12px] text-zinc-500">{title}</p>
            <p className="text-[24px] font-semibold text-zinc-900">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] font-semibold text-zinc-700">Leads by day</p>
      <div className="mt-2 flex min-h-0 flex-1 items-end gap-3 border-b border-zinc-200">
        {days.map(([day, height]) => (
          <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <div className="w-full rounded-t-md bg-brand/80" style={{ height: `${height - 12}%` }} />
            <span className="text-[11px] text-zinc-500">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppScreen({ active, compact }: { active: ScreenKey; compact: boolean }) {
  return (
    <div className="flex h-full bg-white text-zinc-900">
      <div className={`flex flex-col gap-1 border-r border-zinc-200 bg-zinc-50 p-2 ${compact ? "w-[48px]" : "w-[150px]"}`}>
        {compact ? null : <p className="mb-3 px-2 pt-1 text-[16px] font-bold">Catch</p>}
        {screens.map(({ key, tab, icon: Icon }) => (
          <div
            key={key}
            className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium ${
              active === key ? "bg-brand text-white" : "text-zinc-600"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {compact ? null : tab}
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        {active === "inbox" ? <InboxScreen compact={compact} /> : null}
        {active === "followups" ? <FollowUpScreen compact={compact} /> : null}
        {active === "pipeline" ? <PipelineScreen compact={compact} /> : null}
        {active === "reports" ? <ReportScreen compact={compact} /> : null}
      </div>
    </div>
  );
}

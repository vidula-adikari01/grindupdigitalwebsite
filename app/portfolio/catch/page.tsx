import type { Metadata } from "next";
import Link from "next/link";
import { BellRing, Inbox, ListChecks, MessageCircle, Plus, Settings, UserCheck } from "lucide-react";
import { ChannelIcon, FloatingChannels, type FloatingIcon } from "../../../components/catch/channels";
import { Reveal } from "../../../components/catch/reveal";
import { Showcase } from "../../../components/catch/showcase";
import { Footer } from "../../../components/footer";
import { Navbar } from "../../../components/navbar";

export const metadata: Metadata = {
  title: "Catch: Sales Automation & Lead Follow-up",
  alternates: { canonical: "/portfolio/catch" },
  description: "All your inboxes in one place, with automatic replies and follow-ups. WhatsApp, Messenger, Instagram and more.",
};

// One lead, from first message to sale. Sample story.
const journey = [
  { when: "Monday, 9:42 pm", title: "A lead asks a price", text: "Your shop is closed. Catch saves the lead from Messenger and replies straight away.", chat: "How much is the leather bag?" },
  { when: "Tuesday", title: "They go quiet", text: "Catch sends a friendly follow-up, so you don't have to remember.", chat: "Hi Amaya, any questions about the bag?" },
  { when: "Wednesday", title: "They want to buy", text: "The chat goes to your team with everything already said.", chat: "ඔව්, මට කළු එක ඕන." },
  { when: "Thursday", title: "Sale made", text: "The lead is marked as won and shows up in your report.", chat: "Order confirmed. Thank you!" },
];

const features = [
  { icon: MessageCircle, title: "One inbox for everything", text: "WhatsApp, Messenger, Instagram and more, saved as leads in one place." },
  { icon: Inbox, title: "Auto-replies", text: "Instant answers to common questions, day or night." },
  { icon: BellRing, title: "Follow-up sequences", text: "Timed messages so no lead is forgotten." },
  { icon: ListChecks, title: "Lead tracking", text: "See who is new, waiting, in talks or won." },
  { icon: UserCheck, title: "Sales handover", text: "Pass a ready lead to the right person." },
  { icon: Settings, title: "Setup and support", text: "We set it up around how you sell." },
];

const businesses = [
  { title: "Retail and online shops", text: "Price, colour and delivery questions." },
  { title: "Education and courses", text: "Intake dates, fees and registrations." },
  { title: "Real estate", text: "Listing enquiries and viewing requests." },
  { title: "Service businesses", text: "Quotes, bookings and call-backs." },
];

const faqs = [
  { q: "What is Catch?", a: "A sales automation and lead follow-up system. It brings all your inboxes into one place and replies automatically." },
  { q: "Can I use it for my business?", a: "Yes. We custom build Catch around your products, your replies and your specific use case." },
  { q: "How do we start?", a: "Send us an enquiry. We audit how you handle leads today, then plan the setup that fits." },
  { q: "Can it be changed to work differently?", a: "Yes. Tell us what your team needs and we design the follow-ups, stages and handover to match." },
];

const heroIcons: FloatingIcon[] = [
  { channel: "whatsapp", className: "left-[7%] top-40 h-24 w-24 -rotate-12", x: -160, y: -40, delay: 0.1 },
  { channel: "messenger", className: "right-[8%] top-36 h-24 w-24 rotate-12", x: 160, y: -50, delay: 0.2 },
  { channel: "instagram", className: "left-[12%] top-[25rem] h-16 w-16 rotate-6", x: -150, y: 60, delay: 0.3 },
  { channel: "facebook", className: "right-[13%] top-[24rem] h-16 w-16 -rotate-6", x: 150, y: 60, delay: 0.4 },
];

// Who does what. The business chooses these rules during setup.
const automatic = [
  "Common questions about price, stock, hours and delivery",
  "Follow-ups when someone goes quiet",
  "Saving each lead and sorting it by stage",
];
const human = [
  "A customer asks to talk to a person",
  "Discounts, custom orders and complaints",
  "A buyer is ready to pay",
  "Anything Catch is not sure about",
];

const overnight: { channel: "whatsapp" | "messenger" | "instagram"; time: string; ask: string; answer: string }[] = [
  { channel: "whatsapp", time: "11:48 pm", ask: "මහනුවරට ඩිලිවරි තියෙනවද?", answer: "ඔව්, දවස් 2-3කින් ලැබෙනවා." },
  { channel: "messenger", time: "2:15 am", ask: "කළු එක තියෙනවද?", answer: "ඔව්, තියෙනවා. එකක් වෙන් කරන්නද?" },
  { channel: "instagram", time: "5:30 am", ask: "Price please?", answer: "Rs. 8,500, delivery included." },
];

const heading = `copy-balance text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl`;

function EnquireButton() {
  return (
    <Link
      href="/contact/demo?system=catch"
      className="inline-flex h-14 items-center justify-center rounded-full bg-brand px-8 text-base font-bold !text-white transition hover:bg-brand-deep"
    >
      Enquire about Catch
    </Link>
  );
}

export default function CatchPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <Navbar light />

      <section className="relative bg-gradient-to-b from-violet-100/80 via-violet-50/40 to-white px-4 pb-20 pt-32 text-center sm:pt-40">
        <div className="hidden lg:block">
          <FloatingChannels icons={heroIcons} />
        </div>
        <div className="rise-in mb-6 flex justify-center gap-3 lg:hidden">
          {(["whatsapp", "messenger", "instagram", "facebook"] as const).map((channel) => (
            <ChannelIcon key={channel} channel={channel} className="h-10 w-10" />
          ))}
        </div>
        <h1 className="rise-in [animation-delay:100ms] copy-balance mx-auto max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          All your inboxes in one place, replying for you.
        </h1>
        <p className="rise-in [animation-delay:250ms] mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Catch brings WhatsApp, Messenger, Instagram and your other inboxes together and answers automatically. While you
          sleep or get on with your day, your sales engine keeps working.
        </p>
        <div className="rise-in [animation-delay:400ms] mb-16 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <EnquireButton />
          <a href="#how" className="inline-flex h-14 items-center rounded-full border border-zinc-300 bg-white px-8 font-bold transition hover:border-zinc-500">
            See how it works
          </a>
        </div>
        <div className="rise-in [animation-delay:550ms]">
          <Showcase />
        </div>
      </section>

      <section id="how" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-20">
        <Reveal>
          <h2 className={`${heading} text-center`}>One lead, from hello to sold</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-5">
            {journey.map((step, index) => (
              <li key={step.when} className="flex flex-col border-t-2 border-violet-200 pt-5">
                <p className="text-sm font-semibold text-brand">{step.when}</p>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mb-5 mt-2 text-sm leading-6 text-zinc-600">{step.text}</p>
                <p
                  className={`mt-auto w-fit max-w-full rounded-2xl px-4 py-2.5 text-sm ${
                    index % 2 === 0 ? "rounded-bl-sm bg-zinc-100" : "rounded-br-sm bg-brand text-white md:ml-auto"
                  }`}
                >
                  {step.chat}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <Reveal>
          <h2 className={`${heading} text-center`}>You decide when a person steps in</h2>
          <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-zinc-600">
            Set the rules once. Catch handles the routine and organises every chat, and your team gets the ones that need them.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              { title: "Catch handles it", items: automatic, tone: "bg-violet-50" },
              { title: "Your team takes over", items: human, tone: "bg-zinc-100" },
            ].map((column) => (
              <div key={column.title} className={`rounded-3xl p-8 ${column.tone}`}>
                <h3 className="text-2xl font-bold">{column.title}</h3>
                <ul className="mt-5 divide-y divide-zinc-200">
                  {column.items.map((item) => (
                    <li key={item} className="py-3 text-zinc-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-8">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-3xl bg-zinc-950 px-6 py-14 text-white sm:px-10">
            <h2 className="copy-balance mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight sm:text-5xl">
              You sleep. Your sales engine keeps working.
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {overnight.map((message) => (
                <li key={message.time} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <ChannelIcon channel={message.channel} className="h-9 w-9" />
                    <span className="text-sm text-zinc-400">{message.time}</span>
                  </div>
                  <p className="mt-4 w-fit rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2 text-sm">{message.ask}</p>
                  <p className="ml-auto mt-2 w-fit rounded-2xl rounded-br-sm bg-brand px-4 py-2 text-sm">{message.answer}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="bg-zinc-50 px-4 py-20">
        <Reveal>
          <div className="mx-auto max-w-5xl">
            <h2 className={heading}>What you get</h2>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-12 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon className="mb-4 h-7 w-7 text-brand" aria-hidden="true" />
                  <h3 className="text-base font-bold leading-snug sm:text-xl">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <Reveal>
          <h2 className="copy-balance text-2xl font-bold tracking-tight text-zinc-950 sm:text-5xl">Made for businesses that sell in chat</h2>
          <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 sm:mt-10">
            {businesses.map((business) => (
              <li key={business.title} className="grid gap-0.5 py-3 sm:grid-cols-2 sm:items-baseline sm:gap-1 sm:py-5">
                <h3 className="text-base font-bold sm:text-2xl">{business.title}</h3>
                <p className="text-sm text-zinc-600 sm:text-base">{business.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <Reveal>
          <h2 className={`${heading} text-center`}>Questions</h2>
          <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="h-5 w-5 shrink-0 transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-xl leading-7 text-zinc-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-20">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-3xl bg-violet-100 px-6 py-16 text-center">
            <h2 className={heading}>Stop losing leads in your chats</h2>
            <p className="mx-auto mb-8 mt-4 max-w-md text-zinc-600">Contact us and we will audit how you handle leads today, then build Catch to fit.</p>
            <EnquireButton />
          </div>
        </Reveal>
      </section>

      <Footer light />
    </main>
  );
}

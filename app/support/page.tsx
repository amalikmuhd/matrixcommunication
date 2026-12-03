import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT } from "@/lib/links";

export const metadata: Metadata = {
  title: "Support — Matrix",
  description:
    "Get help with Matrix. Email hello@goafrica.tech or call 0700 BITO NG, 8am–10pm daily.",
};

const contacts = [
  {
    label: "Email us",
    value: SUPPORT.email,
    hint: "Token stuck, wallet credit missing, wrong meter — we reply fast.",
    href: `mailto:${SUPPORT.email}`,
    cta: "Send an email",
  },
  {
    label: "Call us",
    value: SUPPORT.phoneLabel,
    hint: "Talk to a human. 8am – 10pm daily.",
    href: SUPPORT.phoneHref,
    cta: "Call now",
  },
];

export default function SupportPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary1">
        <div className="container flex min-h-[420px] flex-col items-center justify-center px-4 py-28 text-center lg:px-12">
          <p className="font-graphik text-lg font-black text-black">SUPPORT</p>
          <h1 className="mt-4 max-w-[900px] font-agrandir text-5xl font-bold text-black lg:text-[70px]">
            Need help? Reach out.
          </h1>
          <p className="mt-6 max-w-[640px] font-graphik text-xl text-black/80">
            Token delayed, wallet top-up missing, wrong meter — write or call.
            A human replies in about two minutes during support hours.
          </p>
        </div>
      </section>

      <section className="container px-4 py-16 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[960px] gap-6 md:grid-cols-2">
          {contacts.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col gap-4 rounded-[28px] bg-[#C7C7C715] p-8 transition hover:bg-[#031B1C]/5"
            >
              <p className="font-graphik text-sm font-semibold uppercase tracking-wide text-[#F2640E]">
                {item.label}
              </p>
              <h2 className="font-agrandir text-3xl font-bold text-[#031B1C] md:text-4xl">
                {item.value}
              </h2>
              <p className="font-graphik text-lg text-[#374640]">{item.hint}</p>
              <span className="mt-auto pt-4 font-graphik text-base font-semibold text-[#031B1C] underline">
                {item.cta}
              </span>
            </a>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-[960px] rounded-[28px] bg-[#031B1C] p-8 text-white md:p-10">
          <h2 className="font-agrandir text-3xl font-bold md:text-4xl">Support hours</h2>
          <p className="mt-3 max-w-[560px] font-graphik text-lg text-white/80">
            8am – 10pm daily. Outside those hours, email still works — we pick
            it up first thing.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-[720px] text-center">
          <h3 className="font-agrandir text-2xl font-bold text-[#031B1C] md:text-3xl">
            Looking for something else?
          </h3>
          <p className="mt-3 font-graphik text-lg text-[#374640]">
            Common answers live on the homepage FAQ. Privacy and terms are linked
            in the footer.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#faq"
              className="rounded-[14px] bg-[#031B1C] px-5 py-3 font-graphik text-base font-bold text-white"
            >
              Read the FAQ
            </Link>
            <Link
              href="/about-us"
              className="rounded-[14px] border border-[#031B1C] px-5 py-3 font-graphik text-base font-bold text-[#031B1C]"
            >
              About Matrix
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

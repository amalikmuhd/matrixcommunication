import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT } from "@/lib/links";

export const metadata: Metadata = {
  title: "Support — Matrix",
  description:
    "Get help with Matrix. Email hello@goafrica.tech or call 0700 BITO NG, 8am–10pm daily.",
};

export default function SupportPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary1">
        <div className="container flex min-h-[420px] flex-col items-center justify-center px-4 py-28 text-center lg:px-12">
          <p className="font-graphik text-lg font-black text-black">SUPPORT</p>
          <h1 className="mt-6 max-w-[920px] font-graphik text-5xl font-bold text-black lg:text-[70px]">
            Token stuck? Wallet missing? Talk to us.
          </h1>
        </div>
      </section>

      <section className="container flex flex-col items-start justify-between gap-10 px-4 py-16 md:px-12 md:py-20 lg:flex-row lg:gap-16">
        <div className="max-w-[360px]">
          <h2 className="font-graphik text-4xl font-bold text-black">Reach us</h2>
          <p className="mt-4 font-graphik text-lg font-normal text-primary3">
            A person answers. We chase the biller when something fails — you
            don&apos;t have to.
          </p>
        </div>

        <div className="flex w-full max-w-[640px] flex-col">
          <a
            href={`mailto:${SUPPORT.email}`}
            className="border-b border-black/10 py-7 transition hover:opacity-70"
          >
            <p className="font-graphik text-base text-primary3">Email</p>
            <p className="mt-1 font-graphik text-2xl font-medium text-black md:text-3xl">
              {SUPPORT.email}
            </p>
          </a>

          <a
            href={SUPPORT.phoneHref}
            className="border-b border-black/10 py-7 transition hover:opacity-70"
          >
            <p className="font-graphik text-base text-primary3">Phone</p>
            <p className="mt-1 font-graphik text-2xl font-medium text-black md:text-3xl">
              {SUPPORT.phoneLabel}
            </p>
            <p className="mt-1 font-graphik text-base text-primary3">
              0700 248 664
            </p>
          </a>

          <div className="py-7">
            <p className="font-graphik text-base text-primary3">Hours</p>
            <p className="mt-1 font-graphik text-2xl font-medium text-black md:text-3xl">
              8am – 10pm daily
            </p>
            <p className="mt-2 font-graphik text-base text-primary3">
              Outside those hours, email still works. We pick it up in the morning.
            </p>
          </div>
        </div>
      </section>

      <section className="container px-4 pb-20 md:px-12">
        <div className="flex flex-col gap-3 border-t border-black/10 pt-10 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <p className="font-graphik text-lg text-primary3">
            Common questions are on the{" "}
            <Link href="/#faq" className="font-medium text-black underline">
              FAQ
            </Link>
            .
          </p>
          <p className="font-graphik text-lg text-primary3">
            Prefer the app? Open Help inside Matrix — same team.
          </p>
        </div>
      </section>
    </>
  );
}

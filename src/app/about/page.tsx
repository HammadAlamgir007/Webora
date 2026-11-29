import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Webora helps you find websites by what you want to do, with official links and no paid rankings.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Webora",
    description: "Find websites by what you want to do.",
    url: "/about",
  },
};

const STEPS = [
  { title: "Say what you need", body: "For example: compress a PDF file." },
  { title: "See matching websites", body: "Check what each one offers and what it costs." },
  { title: "Compare", body: "Choose the one that suits you." },
  { title: "Visit", body: "Go straight to the official website." },
];

const RULES = [
  "No paid rankings.",
  "Links go to official websites.",
  "Only legal services are listed.",
  "Listings that have not been checked say so.",
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-14">
      <h1 className="text-display-hero text-[#141416] mb-5">About Webora</h1>
      <p className="text-body-lg text-[#42424a]">
        The internet has millions of websites. Finding the right one takes time,
        it is hard to know which to trust, and good alternatives stay hidden.
        Webora lets you search by what you want to do, without needing to know a
        website&rsquo;s name.
      </p>

      <h2 className="text-headline-lg text-[#141416] mt-12 mb-5">How it works</h2>
      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-[20px] border border-black/[0.07] bg-white p-5">
            <h3 className="text-headline-md text-[#141416] mb-1">
              {index + 1}. {step.title}
            </h3>
            <p className="text-body-sm text-[#42424a]">{step.body}</p>
          </li>
        ))}
      </ol>

      <h2 className="text-headline-lg text-[#141416] mt-12 mb-5">Our rules</h2>
      <ul className="list-disc pl-5 space-y-2 text-body-md text-[#42424a]">
        {RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </div>
  );
}

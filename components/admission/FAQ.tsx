"use client";

import { useState } from "react";
import { Plus, Minus, MessageSquare } from "lucide-react";
import { faqs } from "@/data/admission";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-8">
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-[52px] font-semibold text-[#232323]">FAQs</h2>

          <p className="mt-5 text-[18px] leading-8 text-[#666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.
          </p>
        </div>

        {/* Accordion */}

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const active = open === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded border transition-all duration-300
                ${
                  active
                    ? "border-[#D3A267] bg-[#FDF4EC]"
                    : "border-[#D8D8D8] bg-white"
                }`}
              >
                <button
                  onClick={() => setOpen(active ? -1 : index)}
                  className="flex w-full items-center justify-between px-7 py-5 text-left"
                >
                  <span
                    className={`text-[17px] ${
                      active ? "text-[#C7955D]" : "text-[#333]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  {active ? (
                    <Minus size={18} className="text-[#C7955D]" />
                  ) : (
                    <Plus size={18} className="text-[#666]" />
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    active ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-7 pb-6">
                    <p className="text-[15px] leading-7 text-[#666]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact */}

        <div className="mt-24 text-center">
          <h3 className="text-[38px] font-semibold text-[#232323]">
            Still have a question?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-7 text-[#666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <button
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              rounded
              bg-[#C8A06B]
              px-7
              py-3
              text-sm
              text-white
              transition
              hover:bg-[#b78f5c]
            "
          >
            <MessageSquare size={16} />
            Contact us
          </button>
        </div>
      </div>
    </section>
  );
}

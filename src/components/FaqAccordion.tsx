"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/site-data";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="border-t border-[#D4CFC5]">
      {FAQ_ITEMS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="border-b border-[#D4CFC5]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8F5E3F] font-semibold mb-1">
                  {faq.category}
                </span>
                <span className="font-display text-lg font-medium text-[#141517] group-hover:text-[#8F5E3F] transition-colors">
                  {faq.question}
                </span>
              </div>
              <span className="w-9 h-9 rounded-full border border-[#D4CFC5] flex items-center justify-center shrink-0">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-[#D89A3C]" />
                ) : (
                  <Plus className="w-4 h-4 text-[#141517]" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm text-[#6B6862] leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

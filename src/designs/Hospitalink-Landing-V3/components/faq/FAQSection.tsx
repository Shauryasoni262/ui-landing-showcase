import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "../../data/landingData";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import type { FAQItem } from "../../types/landing";
import { Plus, Minus, MoveRight } from "lucide-react";

/**
 * FAQSection — Ultra-minimalist editorial design with clean typography,
 * smooth expansions, and thin line separators.
 */
export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="bg-white py-24 lg:py-32 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">

          {/* Left: Sticky Header */}
          <ScrollReveal direction="left" className="lg:w-1/3">
            <div className="lg:sticky lg:top-32">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-50 text-secondary-900 font-semibold text-sm tracking-wide mb-6 border border-secondary-200">
                Support
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-secondary-900 tracking-tight leading-[1.1] mb-6">
                Got questions? <br /> We've got answers.
              </h2>
              <p className="text-lg text-secondary-600 font-medium leading-relaxed mb-10">
                Everything you need to know about Spodia and how it works.
                Can't find an answer? Feel free to reach out to our team.
              </p>
              <a 
                href="#contact"
                className="group inline-flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors text-lg"
              >
                Contact Support
                <MoveRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right: Minimalist Accordion */}
          <ScrollReveal direction="right" className="lg:w-2/3 lg:pt-4">
            <div className="flex flex-col border-t border-secondary-200">
              {FAQ_ITEMS.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <FAQAccordionItem
                    item={item}
                    isOpen={openId === item.id}
                    onToggle={() => toggle(item.id)}
                  />
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-secondary-200 group">
      <button
        id={`faq-trigger-${item.id}`}
        className="w-full flex items-center justify-between py-8 text-left cursor-pointer"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
      >
        <span className={`text-[19px] md:text-xl font-semibold transition-colors pr-8 ${
          isOpen ? "text-primary-600" : "text-secondary-900 group-hover:text-primary-600"
        }`}>
          {item.question}
        </span>

        <span className={`flex-shrink-0 transition-colors duration-300 ${
          isOpen ? "text-primary-600" : "text-secondary-400 group-hover:text-primary-600"
        }`}>
          {isOpen ? <Minus className="w-6 h-6" strokeWidth={1.5} /> : <Plus className="w-6 h-6" strokeWidth={1.5} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
            role="region"
            aria-labelledby={`faq-trigger-${item.id}`}
          >
            <div className="pb-8 pr-8 lg:pr-16">
              <p className="text-secondary-600 leading-relaxed text-lg font-medium">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { trackEvent } from '../utils/analytics';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Common Questions
          </div>
          <h2
            id="faq-heading"
            className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
          >
            Full Stack Java Course{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              FAQs
            </span>
          </h2>
          <p className="text-lg text-gray-600 font-medium">
            Quick answers about duration, placement, prerequisites, curriculum, fees, and free demo classes.
          </p>
        </div>

        <div className="space-y-3" role="list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-orange-100 bg-orange-50/40 overflow-hidden"
                role="listitem"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-gray-900 hover:bg-orange-50 transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      const nextOpen = isOpen ? null : index;
                      setOpenIndex(nextOpen);
                      if (nextOpen !== null) {
                        trackEvent('faq_open', { faq_index: index });
                      }
                    }}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-orange-600 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-4 text-gray-600 font-medium leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

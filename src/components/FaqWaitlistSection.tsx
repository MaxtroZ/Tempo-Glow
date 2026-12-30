import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'battery',
    question: 'How long does the battery last on a single charge?',
    answer:
      'Tempo-Glow runs for approximately 4 to 6 weeks of everyday focus sessions on one USB-C charge. It charges with a braided USB-C cable and wakes immediately after charging—no need to keep it plugged into your desk.',
  },
  {
    id: 'heat',
    question: 'Does the stone body warm up during long sessions?',
    answer:
      'No. Tempo-Glow is completely heat-free. Because there is no backlit screen, processor loop, or high-draw lamp, the LED base ring stays cool to the touch even during back-to-back 60-minute sessions.',
  },
  {
    id: 'no-screen',
    question: 'Why leave out a screen and digital countdown?',
    answer:
      'Watching seconds tick down pulls attention away from the work itself. With fixed numbers on the matte top and a flush rotating ring, you glance at your chosen block once, double-press the center button, and trust the green glow to call you back.',
  },
  {
    id: 'offline',
    question: 'Does it require the phone app or Bluetooth to run?',
    answer:
      'Never. Tempo-Glow works completely offline out of the box with its default pulsing green glow and balanced vibration. You only open the companion app over Bluetooth Low Energy when you want to adjust LED color, brightness, or haptic feel.',
  },
  {
    id: 'vibration',
    question: 'How quiet is the vibration on a wooden desk?',
    answer:
      'The stone base sits on a soft silicone acoustic ring that dampens rattle on wood, stone, and glass desks. The alert feels calm and tactile nearby without disturbing others in a quiet room or office.',
  },
];

export function FaqWaitlistSection() {
  const [openId, setOpenId] = useState<string>('battery');

  return (
    <section
      id="faq"
      className="bg-alabaster py-20 text-stone-ink sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-stone-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)' }}
            >
              Common questions
            </h2>
            <p className="mt-3 text-[15px] text-stone-muted sm:text-base">
              Straight answers on battery life, heat, and screen-free daily use.
            </p>
          </div>

          <div className="mt-10 divide-y divide-stone-ink/10 border-y border-stone-ink/10 sm:mt-12">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-forest sm:gap-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest"
                  >
                    <span className="font-display text-[15px] font-medium text-stone-ink sm:text-[17px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-stone-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'rotate-180 text-stone-ink' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    data-open={isOpen}
                    className="accordion-panel"
                    aria-hidden={!isOpen}
                  >
                    <div className="accordion-panel-inner">
                      <p className="pb-6 pr-6 text-sm leading-relaxed text-stone-muted sm:pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

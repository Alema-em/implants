import { Link } from "@tanstack/react-router";
import { homeFaqItems } from "@/data/home-content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/Reveal";

export function HomeFaq() {
  return (
    <section className="bg-ivory section-y-tight">
      <div className="mx-auto max-w-[720px] px-5 md:px-10">
        <Reveal>
          <header className="text-center">
            <h2 className="font-editorial text-[1.5rem] tracking-[0.12em] text-charcoal uppercase md:text-3xl">
              FAQs
            </h2>
          </header>
        </Reveal>

        <Reveal delayMs={80}>
          <Accordion type="single" collapsible className="mt-8 md:mt-10">
            {homeFaqItems.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-hairline">
                <AccordionTrigger className="py-5 text-[13px] font-normal tracking-[0.04em] text-charcoal hover:no-underline md:text-sm">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-[13px] leading-relaxed text-charcoal/60">
                  {item.answer}
                  {item.id === "track" && (
                    <>
                      {" "}
                      <Link to="/track" className="text-clay underline-offset-2 hover:underline">
                        Track your order →
                      </Link>
                    </>
                  )}
                  {item.id === "damaged" && (
                    <>
                      {" "}
                      <Link to="/returns" className="text-clay underline-offset-2 hover:underline">
                        Returns policy →
                      </Link>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="mt-8 text-center">
            <Link
              to="/faq"
              className="text-[10px] tracking-[0.28em] text-charcoal/50 uppercase transition-colors hover:text-clay"
            >
              View all questions
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

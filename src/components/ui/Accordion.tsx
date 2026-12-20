"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
  category?: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  allowMultiple?: boolean;
}

export function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(
    items.length > 0 ? [items[0].id] : []
  );

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  }

  return (
    <div className="divide-y divide-[#DDD7CA] rounded-lg border border-[#DDD7CA] bg-white">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-btn-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7F4ED]/60 sm:px-6"
              >
                <span className="font-serif text-base font-medium leading-snug text-[#292A26] sm:text-[17px]">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-[#263B2D] transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 pt-1 sm:px-6"
            >
              <p className="editorial-prose text-sm leading-relaxed text-[#5E5D57] sm:text-[15px]">
                {item.answer}
              </p>
              {item.sourceUrl && (
                <p className="mt-3 text-xs text-[#4E5842]">
                  Sumber rujukan:{" "}
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
                  >
                    <span>{item.sourceLabel ?? item.sourceUrl}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

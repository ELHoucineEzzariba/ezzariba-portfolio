"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { accessRules, roles, type Role } from "@/data/access";
import { translations, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

export function AccessView({ lang }: { lang: Language }) {
  const t = translations[lang].access;
  const [role, setRole] = useState<Role>("trainer");

  return (
    <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="text-lg font-medium leading-6">{t.title}</h4>
        <p className="text-[13px] leading-5 text-muted">{t.note}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1" role="group" aria-label={t.choose}>
        {roles.map((item) => (
          <button key={item.id} type="button" className="choice" aria-pressed={role === item.id} onClick={() => setRole(item.id)}>
            {item.label[lang]}
          </button>
        ))}
      </div>
      <dl className="mt-4" aria-live="polite">
        {accessRules.map((rule) => {
          const access = rule.access[role];
          const Icon = access ? Eye : EyeOff;
          return (
            <div key={rule.label.de} className="grid gap-x-6 border-t border-line py-3 sm:grid-cols-[1fr_1.3fr] sm:py-4">
              <dt className={cn("text-[15px] leading-6", access ? "text-ink" : "text-muted")}>{rule.label[lang]}</dt>
              <dd className={cn("flex items-center gap-2 text-sm leading-6", access ? "font-medium text-accent" : "text-muted")}>
                <Icon size={16} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                {access ? access[lang] : t.none}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

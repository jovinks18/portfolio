import { Fragment } from "react";
import type { Stage, Workflow } from "@/data/workflows";
import ToolLogo, { TOOLS } from "./ToolLogo";

const ROLE_COLOR: Record<Stage["role"], string> = {
  Trigger: "#6B7FA3",
  "AI step": "#C96F4A",
  Action: "#D9A441",
  Output: "var(--bn-accent)",
};

function FlowStage({ stage }: { stage: Stage }) {
  return (
    <li className="grid shrink-0 grid-cols-[76px_auto_1fr] items-center gap-3 sm:flex sm:flex-col sm:gap-1.5">
      <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-bn-faint">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: ROLE_COLOR[stage.role] }} aria-hidden />
        {stage.role}
      </span>
      <span className="flex items-center gap-1.5">
        {stage.tools.map((t, i) => (
          <Fragment key={t}>
            {i > 0 && <span className="text-[10px] font-medium text-bn-faint">{stage.join ?? "+"}</span>}
            <ToolLogo tool={t} />
          </Fragment>
        ))}
      </span>
      <span className="text-[11px] leading-tight text-bn-muted sm:max-w-[120px] sm:text-center">
        {stage.tools.map((t) => TOOLS[t].name).join(stage.join === "or" ? " or " : " + ")}
      </span>
    </li>
  );
}

/** One workflow: title, the problem, how it works, a tool flow, and the result. */
export default function WorkflowCard({ workflow, index }: { workflow: Workflow; index: number }) {
  const flowText = workflow.flow
    .map((s) => `${s.role}: ${s.tools.map((t) => TOOLS[t].name).join(s.join === "or" ? " or " : " and ")}`)
    .join(", then ");

  return (
    <article className="bn-tile flex flex-col p-6">
      <header className="flex items-baseline gap-3">
        <span className="font-mono text-xs tabular-nums text-bn-faint">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="text-[17px] font-semibold tracking-tight text-bn-fg">{workflow.title}</h2>
      </header>

      <dl className="mt-4 grid gap-2.5 text-sm leading-relaxed">
        <div className="grid grid-cols-[52px_1fr] gap-2">
          <dt className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-bn-faint">Fixes</dt>
          <dd className="text-bn-fg">{workflow.fixes}</dd>
        </div>
        <div className="grid grid-cols-[52px_1fr] gap-2">
          <dt className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-bn-faint">How</dt>
          <dd className="text-bn-muted">{workflow.how}</dd>
        </div>
      </dl>

      <figure className="relative mt-5 overflow-hidden rounded-xl border border-bn-line bg-bn-raised">
        <div className="bn-dots absolute inset-0 opacity-60" aria-hidden />
        <ol
          aria-label={`Flow: ${flowText}`}
          className="relative flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-start sm:justify-between"
        >
          {workflow.flow.map((stage, i) => (
            <Fragment key={`${stage.role}-${i}`}>
              {i > 0 && (
                <li
                  aria-hidden
                  className="ml-[104px] flex h-4 w-2 flex-col items-center text-bn-faint sm:ml-0 sm:mt-[30px] sm:h-auto sm:w-auto sm:min-w-[16px] sm:flex-1 sm:flex-row"
                >
                  <span className="w-px flex-1 bg-current sm:h-px sm:w-auto" />
                  <svg width="6" height="8" viewBox="0 0 6 8" className="rotate-90 sm:-ml-px sm:rotate-0">
                    <path d="M0 0l6 4-6 4z" fill="currentColor" />
                  </svg>
                </li>
              )}
              <FlowStage stage={stage} />
            </Fragment>
          ))}
        </ol>
      </figure>

      <p className="mt-auto flex gap-2 pt-5 text-sm leading-relaxed text-bn-fg">
        <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-bn-accent" aria-hidden />
        <span>
          <span className="font-semibold">Result: </span>
          {workflow.result}
        </span>
      </p>
    </article>
  );
}

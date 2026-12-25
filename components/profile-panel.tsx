import { ArrowUpRight, FileText, Mail } from "lucide-react"
import { GithubIcon } from "./github-icon"
import { LabStatus } from "./lab-status"
import { SkillsMatrix } from "./skills-matrix"
import { asset } from "@/lib/asset"

export function ProfilePanel() {
  return (
    <aside className="relative overflow-x-hidden border-b border-border lg:sticky lg:top-0 lg:h-screen lg:w-[35%] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:40px_40px]"
      />

      <div className="relative flex flex-col gap-8 px-6 py-10 sm:px-8 lg:py-12">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for applied AI & backend
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Derek Stich</h1>
          <p className="mt-2 font-mono text-base text-primary sm:text-lg">Applied AI & Software Engineer</p>
          <p className="mt-5 text-pretty text-sm leading-relaxed text-muted-foreground">
            I build AI systems that prove they behave — LLM pipelines with structured outputs, evaluation, and
            provenance, plus generative media and accessible systems on self-hosted Linux GPU infrastructure.
          </p>
          <p className="mt-3 font-mono text-xs text-muted-foreground">Winston-Salem, NC · Remote first · Greensboro hybrid OK</p>
          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[["Playable","Little Queen, in-page"],["30.4M","parameter RL model"],["2016→","production software"]].map(([v,l]) => (
              <div key={l} className="rounded-lg border border-border bg-card/60 px-2 py-3"><dt className="sr-only">{l}</dt><dd className="font-mono text-base font-semibold text-primary">{v}</dd><dd className="mt-1 text-[11px] leading-tight text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-2.5">
          <a
            href="mailto:derekstich@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-8px] hover:shadow-primary/50"
          >
            <Mail className="h-4 w-4" />
            derekstich@gmail.com
          </a>

          <a
            href={asset("/resume.pdf")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-primary/50 hover:bg-card"
          >
            <FileText className="h-4 w-4" />
            <span className="font-mono">Resume (PDF)</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <a href="https://www.linkedin.com/in/derek-stich/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-primary/50 hover:bg-card"><span className="font-mono">LinkedIn — derek-stich</span><ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" /></a>
          <a
            href="https://github.com/OperationAzura"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-primary/50 hover:bg-card"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="font-mono">OperationAzura <span className="text-muted-foreground">· accessibility &amp; tools</span></span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <a
            href="https://github.com/amazingfly"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-primary/50 hover:bg-card"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="font-mono">amazingfly <span className="text-muted-foreground">· AI &amp; media</span></span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <section aria-label="Why hire me">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Why hire me</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>I did not come to AI from a course. I came from building software, then spent the AI era building with it every day — local models, agents, voice, video, and games — and shipping the results where people can actually click, play, and talk to them.</p>
            <p>That means I am fast in the way that matters now: I prototype with AI, evaluate what it produces instead of trusting it, and turn the good parts into systems with structure, checkpoints, and proof. If a model can do it, I will find the pipeline. If it cannot do it reliably, I will build the guardrails that make it useful anyway.</p>
            <p>Hire me if you want someone who treats AI as a building material, not a demo — and who has the public work on this page to show for it.</p>
          </div>
        </section>
        <SkillsMatrix />
        <LabStatus />

        <p className="mt-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Derek Stich
        </p>
      </div>
    </aside>
  )
}

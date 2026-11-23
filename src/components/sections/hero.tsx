import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkButton } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { DotField } from "@/components/ui/dot-field";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Magnetic } from "@/components/ui/magnetic";

function delayStyle(index: number) {
  return { animationDelay: `${0.1 + index * 0.09}s` };
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      <div className="mask-fade pointer-events-none absolute inset-0">
        <DotField />
      </div>
      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-7 text-center">
        <AnimatedHeading
          delay={0.2}
          className="text-balance text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-6xl"
          segments={[
            { text: "Engenharia de software com" },
            { text: "rigor arquitetural", className: "text-foreground-muted" },
            { text: "e foco em" },
            { text: "experiência real." },
          ]}
        />

        <p
          style={delayStyle(2)}
          className="animate-fade-up max-w-xl text-balance text-base leading-relaxed text-foreground-muted sm:text-lg"
        >
          Sou o {profile.name}, {profile.role} especializado no desenvolvimento Fullstack
          Web & Backend. Construo sites e plataformas em Next.js, Spring Boot e Laravel, desde
          a modelação da base de dados e arquitetura de backend até à interface de utilizador.
        </p>

        <div
          style={delayStyle(3)}
          className="animate-fade-up flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <LinkButton href="#projetos" variant="primary">
              Explorar Projetos
              <ArrowRight size={15} />
            </LinkButton>
          </Magnetic>
          <Magnetic>
            <LinkButton href="#contacto" variant="secondary">
              <Mail size={15} />
              Entrar em Contacto
            </LinkButton>
          </Magnetic>
        </div>

        <div style={delayStyle(4)} className="animate-fade-up flex flex-col items-center gap-2 pt-2 sm:flex-row sm:gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground-subtle">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            {profile.status}
          </span>
          <div className="flex items-center gap-2">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full text-foreground-subtle transition-colors duration-200 hover:bg-surface-hover hover:text-foreground"
          >
            <GithubIcon className="h-[17px] w-[17px]" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full text-foreground-subtle transition-colors duration-200 hover:bg-surface-hover hover:text-foreground"
          >
            <LinkedinIcon className="h-[17px] w-[17px]" />
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}

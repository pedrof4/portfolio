import { useState } from 'react';
import {
  Mail,
  ExternalLink,
  Code2,
  Server,
  Database,
  Check,
  Copy,
  Terminal,
  GraduationCap,
} from 'lucide-react';

function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

const PROJECTS = [
  {
    title: 'OmniCost',
    badge: 'Full-Stack + Testes',
    description:
      'Aplicação full-stack de controle de gastos multi-usuário com autenticação JWT, API RESTful em Node.js/Express, persistência em SQLite e suíte de testes automatizados com Jest e Supertest.',
    stack: ['Node.js', 'Express', 'SQLite', 'JWT', 'Jest', 'Supertest'],
    repoUrl: 'https://github.com/pedrof4/omnicost',
  },
  {
    title: 'MovieTree',
    badge: 'Full-Stack',
    description:
      'Plataforma de catálogo e avaliação de filmes com listagem paginada, cálculo automático de média por título e persistência em banco relacional.',
    stack: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'],
    repoUrl: 'https://github.com/pedrof4/moviewtree',
  },
  {
    title: 'Student Manager API & Web',
    badge: 'Full-Stack',
    description:
      'Sistema de gerenciamento de estudantes composto por uma API RESTful em Python com banco NoSQL integrada a uma interface web assíncrona.',
    stack: ['Python', 'FastAPI', 'MongoDB', 'React', 'Axios'],
    repoUrl: 'https://github.com/pedrof4/Fast-API-Test',
    secondaryUrl: 'https://github.com/pedrof4/ReactProject',
    secondaryLabel: 'Front-end',
  },
  {
    title: 'BsideDrop',
    badge: 'Front-end & API',
    description:
      'Dashboard web dinâmico refatorado com navegação lateral responsiva e consulta meteorológica em tempo real consumindo a API pública wttr.in.',
    stack: ['JavaScript', 'Fetch API', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/pedrof4/bsidedrop',
  },
];

const SKILLS = [
  {
    category: 'Back-end',
    icon: Server,
    items: ['Java 17', 'Spring Boot', 'Python', 'FastAPI', 'Node.js', 'APIs RESTful'],
  },
  {
    category: 'Front-end',
    icon: Code2,
    items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
  },
  {
    category: 'Dados & Ferramentas',
    icon: Database,
    items: ['PostgreSQL', 'MongoDB', 'H2 Database', 'Git & GitHub', 'Maven'],
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const email = 'pmcastrofranca09@hotmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-lg font-bold tracking-tight text-white">
            <Terminal className="h-5 w-5 text-emerald-400" />
            <span>pedro<span className="text-emerald-400">.dev</span></span>
          </a>

          <nav className="hidden gap-8 text-sm font-medium text-slate-400 sm:flex">
            <a href="#sobre" className="transition hover:text-white">Sobre</a>
            <a href="#projetos" className="transition hover:text-white">Projetos</a>
            <a href="#stack" className="transition hover:text-white">Stack</a>
            <a href="#contato" className="transition hover:text-white">Contato</a>
          </nav>

          <a
            href="https://github.com/pedrof4"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section id="sobre" className="py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Aberto a oportunidades de Estágio e Dev Júnior
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Pedro França
          </h1>
          <p className="mt-3 text-xl font-medium text-emerald-400 sm:text-2xl">
            Desenvolvedor Full-Stack em formação
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Graduando em Computação na <strong className="font-semibold text-slate-200">Universidade Federal de Sergipe (UFS — 7º período)</strong>.
            Construo aplicações web completas conectando interfaces responsivas em React a APIs RESTful estruturadas em Java/Spring Boot, Python/FastAPI e Node.js.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Ver Projetos
            </a>

            <a
              href="https://br.linkedin.com/in/pedro-fran%C3%A7a-b07055446"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4 text-sky-400" />
              LinkedIn
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">E-mail copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" />
                  <span>{email}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="border-t border-slate-800/80 py-20">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Projetos em Destaque
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Repositórios documentados com foco em arquitetura web, integração de APIs e persistência de dados.
              </p>
            </div>
            <a
              href="https://github.com/pedrof4"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
            >
              Ver todos no GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <span className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      {project.badge}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-800/90 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-slate-800/80 pt-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-emerald-400"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Código-fonte
                  </a>

                  {project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-emerald-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {project.secondaryLabel}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Stack & Formação */}
        <section id="stack" className="border-t border-slate-800/80 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tecnologias & Formação
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SKILLS.map(({ category, icon: Icon, items }) => (
              <div
                key={category}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-white">{category}</h3>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
            <div className="rounded-lg bg-sky-500/10 p-2.5 text-sky-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-white">
                Universidade Federal de Sergipe (UFS)
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Graduação em Computação — 7º período (em andamento) • Aracaju, SE
              </p>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="border-t border-slate-800/80 py-20">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Vamos conversar?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Estou em busca de oportunidades de estágio ou posição júnior em desenvolvimento web. Entre em contato por e-mail ou pelo LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" />
                Enviar E-mail
              </a>

              <a
                href="https://br.linkedin.com/in/pedro-fran%C3%A7a-b07055446"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 text-sky-400" />
                Conectar no LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Pedro França. Desenvolvido com React, Vite e Tailwind CSS.
      </footer>
    </div>
  );
}

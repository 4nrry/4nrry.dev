/**
 * The allowlist is the privacy boundary of this site. Per-repo GraphQL queries
 * are generated exclusively from these lists, and sanitize.ts re-checks every
 * owner/name-shaped string in the final dataset against them. Anything not
 * listed here can only ever surface inside aggregate numbers.
 *
 * Never add a blocklist of private names here: this repo is public.
 */

export const GITHUB_LOGIN = '4nrry';

export const ALLOWED_ORG_OWNERS = ['smart-compost', 'lotvs-finance', 'ocean-words'] as const;

export const ALLOWED_EXACT_REPOS = [
  '4nrry/opencherry',
  '4nrry/homebrew-tap',
  '4nrry/4nrry.dev',
  'akitaonrails/ai-memory',
  'akitaonrails/ai-usagebar',
  'Andycodeman/samsung-galaxy-book-linux-fixes',
  'franceschinii/temakuri-frontend',
  'franceschinii/temakuri-backend',
] as const;

export interface OrgMeta {
  displayName: string;
  narrative: string;
  narrativePt: string;
  accent: string;
}

export const ORG_META: Record<(typeof ALLOWED_ORG_OWNERS)[number], OrgMeta> = {
  'smart-compost': {
    displayName: 'Smart Compost',
    narrative:
      'Where my career started: I joined as its only developer and today I am the engineer responsible for the platform — a fleet of NestJS microservices on Neon PostgreSQL, three web frontends, a React Native app with Maestro UI tests on real devices, and infrastructure on Docker Swarm with Traefik, Grafana, Loki and self-hosted CI runners shipping weekly releases, plus @smart-compost/mcp for AI assistants. It monitors composting, gas and odor in real time, in production with customers. I also contributed to the C++ sensor firmware’s interface with the software. Along the way I mentored an intern, Bruno, who now works at my level.',
    narrativePt:
      'Onde minha carreira começou: entrei como o único desenvolvedor e hoje sou o engenheiro responsável pela plataforma — uma frota de microservices NestJS em Neon PostgreSQL, três frontends web, um app React Native com testes Maestro em aparelhos reais e infraestrutura em Docker Swarm com Traefik, Grafana, Loki e runners próprios de CI com releases semanais, além do @smart-compost/mcp para assistentes de IA. Ela monitora compostagem, gases e odores em tempo real, em produção com clientes; no firmware C++ dos sensores, contribuí na ponte com o software. No caminho, mentorei um estagiário, o Bruno, que hoje trabalha no meu nível.',
    accent: '#4ade80',
  },
  'lotvs-finance': {
    displayName: 'LOTVS Finance',
    narrative:
      'An independent personal-finance product in alpha that I started with André Franceschini (@franceschinii), a friend from college. TypeScript end to end: I lead the NestJS API and architecture on Neon PostgreSQL with E2E tests gating every merge, alongside a React frontend and landing page. My single most PR-heavy repository lives here.',
    narrativePt:
      'Um produto independente de finanças pessoais em alpha que comecei com o André Franceschini (@franceschinii), amigo de faculdade. TypeScript de ponta a ponta: lidero a API NestJS e a arquitetura em Neon PostgreSQL com testes E2E barrando qualquer merge quebrado, junto de um frontend React e landing page. Meu repositório mais pesado em PRs vive aqui.',
    accent: '#60a5fa',
  },
  'ocean-words': {
    displayName: 'Ocean Words',
    narrative:
      'An independent English-teaching product in internal beta while being rebuilt, built with my girlfriend, who teaches the classes. TypeScript stack with two distinct AI pieces: a remote MCP server with OAuth so teachers can manage classes from compatible AI assistants, and a separate nightly AI pipeline rewriting real news into graded CEFR reading levels.',
    narrativePt:
      'Um produto independente de ensino de inglês em beta interno enquanto é refeito, construído com minha namorada, que dá as aulas. Stack TypeScript com duas peças distintas de IA: um servidor MCP remoto com OAuth para professores gerenciarem turmas por assistentes de IA compatíveis, e um pipeline noturno separado de IA que reescreve notícias reais em níveis graduados de leitura CEFR.',
    accent: '#22d3ee',
  },
};

export interface ShowcaseMeta {
  title: string;
  repos: string[];
  blurb: string;
  blurbPt: string;
  url: string;
  tech: string[];
  npmPackage?: string;
  /** GraphQL alias of the live stargazer lookup, filled by queries.ts. */
  wantStars?: boolean;
  /** Count merged upstream PRs for this repo via search. */
  wantUpstreamPrs?: boolean;
}

export const SHOWCASE: ShowcaseMeta[] = [
  {
    title: '@smart-compost/mcp',
    repos: ['smart-compost/mcp'],
    blurb:
      'Local stdio MCP server on npm (Apache-2.0) for the Smart Compost Integration API. Exposes 6 curated read-only workflow tools with Zod structured output schemas and dual MCP discovery and initialize protocol support, with local API key storage and direct HTTPS authentication without a third-party proxy.',
    blurbPt:
      'Servidor MCP local via stdio no npm (Apache-2.0) para a API de Integração da Smart Compost. Expõe 6 ferramentas curadas somente leitura com schemas estruturados em Zod e suporte duplo aos protocolos MCP de descoberta e initialize, com chave de API local e autenticação HTTPS direta sem proxy de terceiros.',
    url: 'https://www.npmjs.com/package/@smart-compost/mcp',
    tech: ['TypeScript', 'MCP', 'Zod', 'Node.js'],
    npmPackage: '@smart-compost/mcp',
  },
  {
    title: 'OpenCherry',
    repos: ['4nrry/opencherry'],
    blurb:
      'My open-source flagship: a multi-repo control tower for AI coding agents with live agent correlation across repositories. Offline-first Tauri 2 desktop app with a Rust core, SolidJS UI and SQLite persistence, published on winget.',
    blurbPt:
      'Meu flagship open source: uma torre de controle multi-repo pra agentes de IA com correlação ao vivo de agentes entre repositórios. App desktop Tauri 2 offline-first com core Rust, UI SolidJS e persistência SQLite, publicado no winget.',
    url: 'https://opencherry.dev',
    tech: ['Rust', 'Tauri 2', 'SolidJS', 'SQLite'],
    wantStars: true,
  },
  {
    title: 'ai-memory',
    repos: ['akitaonrails/ai-memory'],
    blurb:
      'Merged upstream PRs to a Rust long-term memory server for coding agents: Gemini Decisions API reranker, reasoning-effort mapping, MCP bridge discovery fix, and native agent lifecycle hooks.',
    blurbPt:
      'PRs aceitos upstream num servidor Rust de memória de longo prazo pra agentes de código: reranker com Gemini Decisions API, mapeamento de esforço de raciocínio, correção de descoberta na ponte MCP e hooks nativos de ciclo de vida de agentes.',
    url: 'https://github.com/akitaonrails/ai-memory',
    tech: ['Rust', 'MCP', 'Applied AI'],
    wantStars: true,
    wantUpstreamPrs: true,
  },
  {
    title: 'ai-usagebar',
    repos: ['akitaonrails/ai-usagebar'],
    blurb:
      'Upstream contributions to Akita’s Rust waybar widget for AI usage tracking. The same author whose github-visualize inspired this site.',
    blurbPt:
      'Contribuições upstream pro widget Rust de waybar do Akita que monitora uso de IA. O mesmo autor cujo github-visualize inspirou este site.',
    url: 'https://github.com/akitaonrails/ai-usagebar',
    tech: ['Rust', 'Waybar'],
    wantStars: true,
    wantUpstreamPrs: true,
  },
  {
    title: 'samsung-galaxy-book-linux-fixes',
    repos: ['Andycodeman/samsung-galaxy-book-linux-fixes'],
    blurb:
      'Community Linux fixes for Samsung Galaxy Books. I daily-drive a Book4 Ultra on Ubuntu and sent the fix that autostarts the webcam tray tooling.',
    blurbPt:
      'Fixes comunitários de Linux pra Samsung Galaxy Books. Uso um Book4 Ultra com Ubuntu no dia a dia e mandei o fix que dá autostart no tray da webcam.',
    url: 'https://github.com/Andycodeman/samsung-galaxy-book-linux-fixes',
    tech: ['Shell', 'Linux'],
    wantStars: true,
    wantUpstreamPrs: true,
  },
  {
    title: 'Temakuri',
    repos: ['franceschinii/temakuri-frontend', 'franceschinii/temakuri-backend'],
    blurb:
      'A multiplayer web card game built with my friend André Franceschini (@franceschinii), who open-sourced it. I shipped across both halves: React 19 + Socket.IO on the front, NestJS 11 + Prisma on the back.',
    blurbPt:
      'Um jogo de cartas multiplayer web feito com meu amigo André Franceschini (@franceschinii), que abriu o código. Entreguei nas duas metades: React 19 + Socket.IO na frente, NestJS 11 + Prisma atrás.',
    url: 'https://github.com/franceschinii/temakuri-frontend',
    tech: ['React 19', 'Socket.IO', 'NestJS 11', 'Prisma'],
  },
];

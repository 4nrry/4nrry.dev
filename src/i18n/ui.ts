/**
 * Static copy for both locales. `pt` is typed against `en`, so a missing or
 * misspelled key fails the build. Terminal-path eyebrows and SVG diagram
 * labels deliberately stay in English everywhere: they are code vocabulary
 * and part of the visual identity.
 */

export type Locale = 'en' | 'pt-BR';

export function resolveLocale(currentLocale: string | undefined): Locale {
  return currentLocale === 'pt-BR' ? 'pt-BR' : 'en';
}

const en = {
  layout: {
    title: 'Anrry Petrin · Software Engineer — Applied AI & Product Engineering',
    description:
      'Two years of shipping, replayed. Applied AI (MCP servers, agent pipelines), full-stack TypeScript, mobile, IoT platforms and open source by Anrry Petrin.',
    ogLocale: 'en_US',
    ogImage: '/og.png',
  },
  hero: {
    role: 'Software engineer focused on applied AI and product engineering: full-stack TypeScript, MCP servers, Python agent pipelines, mobile and self-hosted CI.',
    counterContributions: 'contributions',
    counterPrs: 'merged pull requests',
    counterStreak: 'longest streak, days',
    chipConnecting: 'connecting to the worker',
    replay: 'replay',
    themeToLight: 'Switch to the light theme',
    themeToDark: 'Switch to the dark theme',
    // The drawn window shortens on a narrow screen to keep the cells readable,
    // so the copy points at the table for the full two years.
    caption:
      'Each cell is one day, synced live from the GitHub API. A narrow screen gets a shorter window so the cells stay readable; the table below always holds the full two years. Most of this work lives in private repositories; the totals count it anyway.',
    tableSummary: 'data table: contributions by month',
    tableMonth: 'month',
    tableContributions: 'contributions',
  },
  jump: {
    title: 'The jump',
    beforeMultiplier:
      'Year one I was finding a rhythm. Year two I rebuilt the way I work around AI agents and shipped ',
    afterMultiplier: ' the contributions.',
  },
  orgs: {
    title: 'Production platform & independent products',
    intro:
      'One primary production platform I own (Smart Compost), plus two independent products built outside work (LOTVS Finance and Ocean Words). Names and numbers sync straight from GitHub every six hours.',
  },
  systems: {
    title: 'Systems, not just commits',
    intro:
      'Volume is easy to chart. This is the part that matters: what the client needed, how I modeled it, and what I traded away to get there.',
    need: 'need',
    decisions: 'decisions',
    tradeoffs: 'trade-offs',
    outcome: 'outcome',
    mcp: {
      title: '@smart-compost/mcp: exposing a production IoT API to AI assistants',
      meta: 'TypeScript · MCP · Zod · Apache-2.0 ·',
      need: 'Operators needed to inspect composting processes, devices and real-time telemetry from AI assistants without sending API keys through a third-party proxy or letting models guess raw REST endpoints.',
      decisions:
        'Published as a local stdio MCP server in TypeScript (@modelcontextprotocol/server + Zod) on npm so npx runs it without cloning or compiling. Exposes six curated, read-only, idempotent workflow tools (discovery before readings) rather than a 1:1 REST mirror. Each tool declares a Zod outputSchema, returns both structuredContent and JSON text, maps 401/403/404/429 errors to actionable next steps, and speaks both MCP 2026-07-28 (server/discover) and 2025 (initialize) per connection.',
      tradeoffs:
        'Local stdio instead of a hosted remote server means users bring an MCP-capable client, in exchange for zero third-party proxy: credentials stay in the local SMARTCOMPOST_API_KEY env var and authenticate directly to the Smart Compost API over HTTPS via x-api-key. Read-only scope intentionally blocks mutations until write workflows have explicit confirmation gates.',
      outcome:
        'Published on npm under Apache-2.0 for Claude Desktop, Cursor and Windsurf, storing credentials locally with direct HTTPS calls to the Smart Compost API so assistants get typed access to live telemetry. Source in the open at',
      figcaption: 'six curated tools, typed outputs, direct HTTPS with no proxy',
      aria: '@smart-compost/mcp architecture: an AI client talks over local stdio to the TypeScript MCP server (6 read-only workflow tools, Zod outputSchema, dual server/discover and initialize protocol support), which reads the local SMARTCOMPOST_API_KEY and authenticates directly to the Smart Compost Integration API over HTTPS via x-api-key without a third-party proxy.',
    },
    oc: {
      title: 'OpenCherry: a control tower for multi-repo AI coding',
      meta: 'Tauri 2 · Rust · SolidJS · winget · AGPL-3.0 ·',
      need: 'AI coding tools assume one repo, one agent, one terminal. My day is the opposite: many repos, several agents working in parallel. OpenCherry is the missing dashboard: a desktop app that watches every repo and shows which agent is touching what.',
      decisions:
        'A Tauri 2 shell with a SolidJS UI over a Rust core, after a same-day pivot away from a native-Rust GUI: velocity won. The core splits into four thin crates: shared types, git operations, agent detection, SQLite persistence. Git is hybrid: local operations run on embedded libgit2, remote push and pull shell out to the user’s real git so existing credentials just work. Agents are never spawned, only detected: a data-driven rule table scans the process list and correlates each running agent to the repo it is touching. Everything is local and offline-first.',
      tradeoffs:
        'AGPL from the first commit: reciprocity over easy corporate adoption. The TypeScript-Rust contract across the IPC bridge is maintained by hand, a two-file edit on every command change. Distribution is an unsandboxed installer with no auto-update, because the app’s whole job is watching other processes and arbitrary paths; a store sandbox would neuter it.',
      outcome:
        'An alpha that already does the job: multi-repo Git with diffs, staging and sync, live agent correlation for five agent CLIs, eight built-in themes plus theme import, and one binary that is both GUI and CLI. Ubuntu and GNOME first, plus macOS and Windows (published on winget) via Tauri 2. Code in the open at',
      figcaption: 'one IPC bridge, four thin crates, nothing spawned',
      aria: 'OpenCherry architecture: a SolidJS WebView talks to a Rust core over Tauri IPC; the core’s four crates use the git CLI for remote operations only, read the OS process table to detect agents, and persist state in a local SQLite database.',
    },
    pipelines: {
      title: 'AI agent pipelines: deterministic gates around model inference',
      meta: 'Python · TypeScript · cross-vendor review · pytest + Vitest',
      need: 'Multi-step agent workflows fail silently when the same model produces and self-grades work, or when invariants live only in prompts. The goal was repeatable execution where code enforces rules and models stay bounded to judgment.',
      decisions:
        'Split every pipeline cleanly between deterministic Python and TypeScript scripts and bounded LLM stages returning structured JSON contracts. An independent cross-vendor judge evaluates deliverables without seeing internal drafts; downstream stages only run after an approval locked to the exact preview hash. Confirmed recurring failures feed into an append-only rule log and automated regression suites in pytest, unittest and Vitest.',
      tradeoffs:
        'Hash-locked approvals and cross-vendor judging add latency and extra model calls over single-pass generation, and append-only rules require disciplined test curation so constraints stay sharp instead of accumulating noise.',
      outcome:
        'Private independent pipelines running end to end with mechanical validation gates, clear separation between scripts and inference, and automated test suites guarding every stage transition.',
      figcaption: 'code enforces invariants; models stay bounded to judgment',
      aria: 'AI agent pipeline architecture: deterministic Python and TypeScript scripts feed a bounded agent step with a JSON contract, evaluated by an independent cross-vendor judge with preview hash locking and no draft access, followed by a pytest and Vitest gate that feeds confirmed lessons into append-only rules and regression tests.',
    },
    site: {
      title: 'This site: publishing private work without leaking it',
      metaAuditable: 'auditable:',
      metaSource: 'source on GitHub',
      need: 'Two years of work, 97% of it in private repos. Show it publicly, keep it current with zero upkeep, and make "nothing private leaks" a property you can verify, not a promise.',
      decisions:
        'One Cloudflare Worker owns everything: static assets, a tiny API, and a cron that re-syncs GitHub every six hours. The sync materializes a single public-safe JSON document. Per-repo queries are generated from an allowlist, so private repo names are never even requested; a sanitizer then walks the final document and the publish fails closed on any violation, leaving the last good dataset serving.',
      tradeoffs:
        'Six-hour freshness instead of realtime. KV instead of a database, because the artifact is one document, not a query workload. A blocklist would have been simpler, but this repo is public and a blocklist of private names would itself be the leak.',
      outcomeBefore: 'Every number on this page comes from ',
      outcomeAfter: ', and the sanitizer suite plus leak checker ship in the open.',
      figcaption: 'fail-closed by design: the gate sits before the only write',
      aria: 'Site pipeline: a cron-driven sync reads the GitHub API, builds queries from an allowlist, aggregates, passes a sanitize gate that fails closed, writes one JSON document to KV, and the page reads it through the API.',
    },
  },
  repos: {
    title: 'Where the PRs landed',
    intro: 'Top repositories by pull requests I authored in the window, colored by org.',
    tableSummary: 'data table: repositories',
    tableRepo: 'repository',
    tableOrg: 'org',
    tablePrs: 'PRs',
  },
  rhythm: {
    title: 'The weekly rhythm',
    intro:
      "Contributions by weekday, month by month. GitHub's calendar is daily, so this is as granular as honesty allows.",
    tableSummary: 'data table: weekday by month',
    tableDay: 'day',
  },
  languages: {
    title: 'Materials',
    intro:
      'Bytes across the org codebases and my own public repos. Upstream projects I contribute to are excluded: not my code to count.',
  },
  oss: {
    title: 'In the open',
    intro: 'The public slice: my own projects and the upstream ones I contribute to.',
  },
  trajectory: {
    title: 'How I got here',
    chapters: [
      {
        title: 'Smart Compost, from zero',
        body: 'In 2024 I joined a composting startup as an intern — and as its only developer. Backend, web, mobile, and contributing to the C++ sensor firmware’s interface with the software: whatever the day needed.',
      },
      {
        title: 'The platform',
        body: 'One repo grew into a full production platform: NestJS microservices on Neon PostgreSQL, three web frontends, a React Native app verified with Maestro UI tests on real devices, Docker Swarm with Traefik, Grafana and Loki, and self-hosted CI runners shipping weekly releases.',
      },
      {
        title: 'Mentoring',
        body: 'Bruno joined as an intern; today we work as peers. Best multiplier I ever shipped.',
      },
      {
        title: 'LOTVS Finance',
        body: 'An independent personal-finance product in alpha built with a college friend. I lead the NestJS API and Neon PostgreSQL architecture with E2E tests gating every merge; my single most PR-heavy repository lives there.',
      },
      {
        title: 'Ocean Words',
        body: 'An independent English-teaching product in internal beta while being rebuilt with my girlfriend, who teaches the classes — pairing a remote OAuth MCP server for teachers with a separate nightly AI pipeline for CEFR-graded news.',
      },
      {
        title: 'Applied AI & agent pipelines',
        body: 'Beyond product work, I design and maintain Python and TypeScript AI agent pipelines with deterministic validation gates, cross-vendor judging, hash-locked approvals and automated pytest and Vitest suites.',
      },
      {
        title: 'In the open',
        body: '@smart-compost/mcp on npm, OpenCherry (published on winget), merged upstream PRs in ai-memory, ai-usagebar and Linux fixes for Galaxy Books, plus this site — a Cloudflare Worker that replays my GitHub.',
      },
    ],
  },
  contact: {
    title: 'Say hi',
    intro:
      'Open to interesting engineering problems — especially applied AI, MCP tooling, full-stack TypeScript and product engineering.',
    hire: 'hire me · pt-BR',
    noteBefore: 'This site is a Cloudflare Worker that re-syncs itself from the GitHub API every six hours. ',
    noteSource: 'Source on GitHub.',
    noteInspired: 'Replay idea inspired by',
  },
};

const pt: typeof en = {
  layout: {
    title: 'Anrry Petrin · Engenheiro de Software — IA Aplicada & Engenharia de Produto',
    description:
      'Dois anos de entrega, em replay. IA aplicada (servidores MCP, pipelines de agentes), TypeScript full-stack, mobile, plataformas IoT e open source por Anrry Petrin.',
    ogLocale: 'pt_BR',
    ogImage: '/og-pt.png',
  },
  hero: {
    role: 'Engenheiro de software focado em IA aplicada e engenharia de produto: TypeScript full-stack, servidores MCP, pipelines de agentes em Python, mobile e CI próprio.',
    counterContributions: 'contribuições',
    counterPrs: 'pull requests merged',
    counterStreak: 'maior sequência, dias',
    chipConnecting: 'conectando ao worker',
    replay: 'replay',
    themeToLight: 'Mudar para o tema claro',
    themeToDark: 'Mudar para o tema escuro',
    caption:
      'Cada célula é um dia, sincronizado ao vivo da API do GitHub. Em tela estreita a janela desenhada encurta pras células continuarem legíveis; a tabela abaixo sempre tem os dois anos inteiros. A maior parte desse trabalho vive em repositórios privados; os totais contam mesmo assim.',
    tableSummary: 'tabela: contribuições por mês',
    tableMonth: 'mês',
    tableContributions: 'contribuições',
  },
  jump: {
    title: 'O salto',
    beforeMultiplier:
      'No primeiro ano eu estava achando um ritmo. No segundo, reconstruí meu jeito de trabalhar em volta de agentes de IA e entreguei ',
    afterMultiplier: ' o volume de contribuições.',
  },
  orgs: {
    title: 'Plataforma em produção e produtos independentes',
    intro:
      'Uma plataforma principal em produção sob minha responsabilidade (Smart Compost), além de dois produtos independentes construídos fora do expediente (LOTVS Finance e Ocean Words). Nomes e números sincronizam direto do GitHub a cada seis horas.',
  },
  systems: {
    title: 'Sistemas, não só commits',
    intro:
      'Volume é fácil de plotar. O que importa é isto: o que o cliente precisava, como eu modelei, e do que abri mão pra chegar lá.',
    need: 'necessidade',
    decisions: 'decisões',
    tradeoffs: 'trade-offs',
    outcome: 'resultado',
    mcp: {
      title: '@smart-compost/mcp: expondo uma API IoT em produção para assistentes de IA',
      meta: 'TypeScript · MCP · Zod · Apache-2.0 ·',
      need: 'Operadores precisavam consultar processos de compostagem, aparelhos e telemetria em tempo real por assistentes de IA sem enviar chaves de API pra um proxy de terceiros nem deixar modelos chutarem rotas REST.',
      decisions:
        'Publicado como servidor MCP local via stdio em TypeScript (@modelcontextprotocol/server + Zod) no npm, então roda via npx sem clonar nem compilar. Expõe seis ferramentas curadas, somente leitura e idempotentes (descoberta antes de medições) em vez de espelhar cada endpoint REST 1:1. Cada ferramenta declara um outputSchema em Zod, devolve structuredContent e texto JSON, transforma erros 401/403/404/429 em próximos passos acionáveis e fala tanto MCP 2026-07-28 (server/discover) quanto 2025 (initialize) por conexão.',
      tradeoffs:
        'Stdio local em vez de servidor remoto hospedado significa que o usuário traz um cliente compatível com MCP, em troca de zero proxy de terceiros: a credencial fica na variável local SMARTCOMPOST_API_KEY e autentica direto na API da Smart Compost via HTTPS com x-api-key. O escopo somente leitura bloqueia mutações de propósito até fluxos de escrita terem confirmação explícita.',
      outcome:
        'Publicado no npm sob Apache-2.0 pra Claude Desktop, Cursor e Windsurf, guardando credenciais localmente com chamadas HTTPS diretas à API da Smart Compost pra dar aos assistentes acesso tipado à telemetria ao vivo. Código aberto em',
      figcaption: 'seis ferramentas curadas, saídas tipadas, HTTPS direto sem proxy',
      aria: 'Arquitetura do @smart-compost/mcp: um cliente de IA conversa por stdio local com o servidor MCP em TypeScript (6 ferramentas somente leitura, outputSchema Zod e suporte duplo a server/discover e initialize), que lê a SMARTCOMPOST_API_KEY local e autentica direto na API de Integração da Smart Compost via HTTPS com x-api-key sem proxy de terceiros.',
    },
    oc: {
      title: 'OpenCherry: uma torre de controle para IA multi-repo',
      meta: 'Tauri 2 · Rust · SolidJS · winget · AGPL-3.0 ·',
      need: 'Ferramentas de IA pra código assumem um repo, um agente, um terminal. Meu dia é o oposto: muitos repos, vários agentes em paralelo. O OpenCherry é o dashboard que faltava: um app desktop que observa cada repo e mostra qual agente está mexendo em quê.',
      decisions:
        'Um shell Tauri 2 com UI SolidJS sobre um core Rust, depois de um pivô no mesmo dia abandonando uma GUI nativa em Rust: velocidade venceu. O core se divide em quatro crates enxutos: tipos compartilhados, operações git, detecção de agentes, persistência SQLite. O git é híbrido: operações locais rodam no libgit2 embutido, push e pull remotos chamam o git real do usuário, então as credenciais que já existem simplesmente funcionam. Agentes nunca são disparados, só detectados: uma tabela de regras varre a lista de processos e correlaciona cada agente rodando ao repo que ele está tocando. Tudo local, offline-first.',
      tradeoffs:
        'AGPL desde o primeiro commit: reciprocidade acima de adoção corporativa fácil. O contrato TypeScript-Rust na ponte IPC é mantido na mão, uma edição em dois arquivos a cada mudança de comando. A distribuição é um instalador sem sandbox e sem auto-update, porque o trabalho do app é justamente observar outros processos e caminhos arbitrários; sandbox de loja castraria ele.',
      outcome:
        'Um alpha que já faz o trabalho: Git multi-repo com diffs, staging e sync, correlação de agentes ao vivo pra cinco CLIs, oito temas embutidos mais import de temas, e um binário que é GUI e CLI ao mesmo tempo. Ubuntu e GNOME primeiro, mais macOS e Windows (publicado no winget) via Tauri 2. Código aberto em',
      figcaption: 'uma ponte IPC, quatro crates enxutos, nada é disparado',
      aria: 'Arquitetura do OpenCherry: uma WebView SolidJS conversa com um core Rust via IPC do Tauri; os quatro crates do core usam o git CLI só pra operações remotas, leem a tabela de processos do sistema pra detectar agentes, e persistem estado num banco SQLite local.',
    },
    pipelines: {
      title: 'Pipelines de agentes de IA: portões determinísticos em volta da inferência',
      meta: 'Python · TypeScript · revisão entre modelos · pytest + Vitest',
      need: 'Fluxos multi-etapa com agentes quebram em silêncio quando o mesmo modelo produz e se autoavalia, ou quando invariantes vivem só em prompts. O objetivo era execução repetível onde código impõe as regras e modelos ficam restritos a julgamento.',
      decisions:
        'Separação limpa em cada pipeline entre scripts determinísticos em Python e TypeScript e etapas limitadas de LLM com contratos JSON estruturados. Um juiz independente de outro fornecedor avalia entregas sem ler rascunhos internos; etapas finais só rodam após aprovação presa ao hash exato da prévia. Falhas recorrentes confirmadas entram num registro append-only de regras e em suítes automatizadas de regressão com pytest, unittest e Vitest.',
      tradeoffs:
        'Aprovações presas ao hash e revisão por modelo de outro fornecedor adicionam latência e chamadas extras em relação a geração em passo único, e regras append-only exigem curadoria de testes pra não virarem ruído.',
      outcome:
        'Pipelines independentes privados rodando de ponta a ponta com portões mecânicos de validação, divisão clara entre scripts e inferência, e suítes automatizadas protegendo cada transição de estágio.',
      figcaption: 'código impõe invariantes; modelos ficam restritos a julgamento',
      aria: 'Arquitetura dos pipelines de agentes de IA: scripts determinísticos em Python e TypeScript alimentam uma etapa limitada de agente com contrato JSON, avaliada por um juiz independente de outro fornecedor com trava por hash da prévia e sem acesso a rascunhos, seguida por portão de pytest e Vitest que retroalimenta regras append-only e testes de regressão.',
    },
    site: {
      title: 'Este site: publicar trabalho privado sem vazar nada',
      metaAuditable: 'auditável:',
      metaSource: 'código no GitHub',
      need: 'Dois anos de trabalho, 97% em repos privados. Mostrar publicamente, manter atualizado com zero manutenção, e fazer de "nada privado vaza" uma propriedade verificável, não uma promessa.',
      decisions:
        'Um único Cloudflare Worker é dono de tudo: assets estáticos, uma API pequena e um cron que re-sincroniza o GitHub a cada seis horas. O sync materializa um único documento JSON seguro pra publicar. As queries por repositório são geradas a partir de uma allowlist, então nomes de repos privados nunca são sequer pedidos; um sanitizador varre o documento final e a publicação falha fechada em qualquer violação, deixando o último dataset bom servindo.',
      tradeoffs:
        'Atualização a cada seis horas em vez de tempo real. KV em vez de banco, porque o artefato é um documento, não uma carga de queries. Uma blocklist seria mais simples, mas este repo é público e uma blocklist de nomes privados seria ela mesma o vazamento.',
      outcomeBefore: 'Todo número desta página vem de ',
      outcomeAfter: ', e a suíte do sanitizador mais o checador de vazamentos estão no aberto.',
      figcaption: 'fail-closed por design: o portão vem antes da única escrita',
      aria: 'Pipeline do site: um sync disparado por cron lê a API do GitHub, monta queries a partir de uma allowlist, agrega, passa por um portão de sanitização que falha fechado, escreve um documento JSON no KV, e a página lê pela API.',
    },
  },
  repos: {
    title: 'Onde os PRs aterrissaram',
    intro: 'Top repositórios por pull requests que eu autorei na janela, coloridos por org.',
    tableSummary: 'tabela: repositórios',
    tableRepo: 'repositório',
    tableOrg: 'org',
    tablePrs: 'PRs',
  },
  rhythm: {
    title: 'O ritmo semanal',
    intro:
      'Contribuições por dia da semana, mês a mês. O calendário do GitHub é diário, então este é o máximo de granularidade que a honestidade permite.',
    tableSummary: 'tabela: dia da semana por mês',
    tableDay: 'dia',
  },
  languages: {
    title: 'Materiais',
    intro:
      'Bytes através das codebases das orgs e dos meus repos públicos. Projetos upstream que eu contribuo ficam de fora: não é meu código pra contar.',
  },
  oss: {
    title: 'No aberto',
    intro: 'A fatia pública: meus projetos e os upstream que eu contribuo.',
  },
  trajectory: {
    title: 'Como cheguei aqui',
    chapters: [
      {
        title: 'Smart Compost, do zero',
        body: 'Em 2024 entrei numa startup de compostagem como estagiário — e como seu único desenvolvedor. Backend, web, mobile e contribuições na ponte do firmware C++ dos sensores com o software: o que o dia pedisse.',
      },
      {
        title: 'A plataforma',
        body: 'Um repo cresceu até virar uma plataforma completa em produção: microservices NestJS em Neon PostgreSQL, três frontends web, um app React Native verificado com testes Maestro em aparelhos reais, Docker Swarm com Traefik, Grafana e Loki, e runners próprios de CI com releases semanais.',
      },
      {
        title: 'Mentoria',
        body: 'O Bruno entrou como estagiário; hoje trabalhamos como pares. Melhor multiplicador que já entreguei.',
      },
      {
        title: 'LOTVS Finance',
        body: 'Um produto independente de finanças pessoais em alpha construído com um amigo de faculdade. Lidero a API NestJS e a arquitetura em Neon PostgreSQL com testes E2E barrando merges quebrados; meu repositório mais pesado em PRs vive lá.',
      },
      {
        title: 'Ocean Words',
        body: 'Um produto independente de ensino de inglês em beta interno enquanto é refeito com minha namorada, que dá as aulas — combinando um servidor MCP remoto com OAuth para professores e um pipeline noturno separado de IA para notícias em níveis CEFR.',
      },
      {
        title: 'IA aplicada e pipelines de agentes',
        body: 'Além dos produtos, projeto e mantenho pipelines de agentes de IA em Python e TypeScript com portões determinísticos de validação, revisão entre modelos de fornecedores diferentes, aprovações presas ao hash e suítes automatizadas em pytest e Vitest.',
      },
      {
        title: 'No aberto',
        body: '@smart-compost/mcp no npm, OpenCherry (publicado no winget), PRs aceitos upstream no ai-memory, ai-usagebar e fixes Linux pra Galaxy Books, além deste site — um Cloudflare Worker que faz replay do meu GitHub.',
      },
    ],
  },
  contact: {
    title: 'Vamos conversar',
    intro:
      'Aberto a problemas interessantes de engenharia — principalmente IA aplicada, tooling MCP, TypeScript full-stack e engenharia de produto.',
    hire: 'trabalhe comigo',
    noteBefore: 'Este site é um Cloudflare Worker que se re-sincroniza da API do GitHub a cada seis horas. ',
    noteSource: 'Código no GitHub.',
    noteInspired: 'Ideia do replay inspirada em',
  },
};

export const ui: Record<Locale, typeof en> = { en, 'pt-BR': pt };

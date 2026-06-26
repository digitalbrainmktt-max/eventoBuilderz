export const profileData = {
  handle: "@digitalbrain.mktt",
  name: "Digital Brain",
  avatar: null,
  followers: 12_400,
  following: 845,
};

export const overviewStats = {
  totalViews: 284_500,
  viewsChange: 12.4,
  totalSaves: 8_920,
  savesChange: 8.1,
  newFollowers: 1_240,
  followersChange: -2.3,
  hooksSaved: 47,
  hooksChange: 15.0,
  scheduledPosts: 12,
  trendingTopics: 6,
};

export const weeklyHeaters = [
  {
    id: "1",
    title: "Como a IA vai substituir 80% dos empregos",
    views: 45_200,
    saves: 2_100,
    shares: 890,
    platform: "instagram" as const,
  },
  {
    id: "2",
    title: "O segredo dos criadores de conteúdo em 2026",
    views: 32_800,
    saves: 1_650,
    shares: 720,
    platform: "instagram" as const,
  },
  {
    id: "3",
    title: "3 ferramentas de IA que ninguém conhece",
    views: 28_400,
    saves: 1_890,
    shares: 560,
    platform: "tiktok" as const,
  },
  {
    id: "4",
    title: "Pare de fazer conteúdo assim",
    views: 22_100,
    saves: 980,
    shares: 410,
    platform: "instagram" as const,
  },
];

export const recentHooks = [
  {
    id: "1",
    hook: "Você está perdendo dinheiro todo dia por não saber isso",
    source: "@hormozi",
    category: "curiosidade",
    savedAt: "2026-06-25",
  },
  {
    id: "2",
    hook: "Eu faturei R$50k em 30 dias usando essa estratégia",
    source: "@ladodm",
    category: "prova social",
    savedAt: "2026-06-24",
  },
  {
    id: "3",
    hook: "Se você é criador de conteúdo, PARA tudo agora",
    source: "@thiagofinch",
    category: "urgência",
    savedAt: "2026-06-23",
  },
];

export const upcomingPosts = [
  {
    id: "1",
    title: "IA e o futuro do trabalho",
    platform: "instagram" as const,
    scheduledFor: "2026-06-27T10:00:00",
    status: "scheduled" as const,
  },
  {
    id: "2",
    title: "Top 5 tools para criadores",
    platform: "tiktok" as const,
    scheduledFor: "2026-06-27T14:00:00",
    status: "draft" as const,
  },
  {
    id: "3",
    title: "Por que todo mundo está errado sobre X",
    platform: "instagram" as const,
    scheduledFor: "2026-06-28T09:00:00",
    status: "scheduled" as const,
  },
];

export const trendingTopics = [
  {
    id: "1",
    topic: "Claude Code lança agentes autônomos",
    source: "The Verge",
    hookPotential: 9,
    publishedAt: "2026-06-26",
  },
  {
    id: "2",
    topic: "OpenAI anuncia GPT-5 Turbo",
    source: "TechCrunch",
    hookPotential: 10,
    publishedAt: "2026-06-25",
  },
  {
    id: "3",
    topic: "Apple integra IA generativa no iOS 20",
    source: "9to5Mac",
    hookPotential: 8,
    publishedAt: "2026-06-25",
  },
];

export type HookType =
  | "curiosidade"
  | "prova social"
  | "urgência"
  | "contrário"
  | "lista"
  | "polêmica"
  | "identificação";

export type HookNiche =
  | "IA"
  | "marketing"
  | "produtividade"
  | "finanças"
  | "criação de conteúdo"
  | "mindset";

export interface HookEntry {
  id: string;
  hook: string;
  template: string;
  creator: string;
  creatorHandle: string;
  views: number;
  saves: number;
  type: HookType;
  niche: HookNiche;
  platform: "instagram" | "tiktok" | "youtube";
  savedAt: string;
  sourceUrl: string;
}

export const hookVaultEntries: HookEntry[] = [
  {
    id: "hv-1",
    hook: "A OpenAI acabou de matar o Google com essa atualização",
    template: "[X] acabou de matar [Y] com [Z]",
    creator: "Ícaro de Carvalho",
    creatorHandle: "@oicarodecarvaho",
    views: 1_420_000,
    saves: 45_200,
    type: "polêmica",
    niche: "IA",
    platform: "instagram",
    savedAt: "2026-06-25",
    sourceUrl: "#",
  },
  {
    id: "hv-2",
    hook: "Para de postar Reels assim, você está queimando sua conta",
    template: "Para de fazer [X], você está [consequência negativa]",
    creator: "Thiago Finch",
    creatorHandle: "@thiagofinch",
    views: 890_000,
    saves: 32_100,
    type: "urgência",
    niche: "criação de conteúdo",
    platform: "instagram",
    savedAt: "2026-06-24",
    sourceUrl: "#",
  },
  {
    id: "hv-3",
    hook: "5 ferramentas de IA que eu queria ter conhecido antes",
    template: "[NÚMERO] [coisas] que eu queria ter [verbo] antes",
    creator: "Lado M",
    creatorHandle: "@ladodm",
    views: 2_100_000,
    saves: 89_300,
    type: "lista",
    niche: "IA",
    platform: "tiktok",
    savedAt: "2026-06-24",
    sourceUrl: "#",
  },
  {
    id: "hv-4",
    hook: "Eu faturei R$200k em 90 dias com essa estratégia simples",
    template: "Eu [resultado impressionante] em [tempo curto] com [método]",
    creator: "Alex Hormozi",
    creatorHandle: "@hormozi",
    views: 3_400_000,
    saves: 120_000,
    type: "prova social",
    niche: "marketing",
    platform: "youtube",
    savedAt: "2026-06-23",
    sourceUrl: "#",
  },
  {
    id: "hv-5",
    hook: "Se você ganha menos de R$10k por mês, assiste isso",
    template: "Se você [situação do público], [CTA imperativo]",
    creator: "Flávio Augusto",
    creatorHandle: "@geloflavio",
    views: 1_850_000,
    saves: 67_400,
    type: "identificação",
    niche: "finanças",
    platform: "instagram",
    savedAt: "2026-06-22",
    sourceUrl: "#",
  },
  {
    id: "hv-6",
    hook: "Todo mundo está errado sobre criar conteúdo em 2026",
    template: "Todo mundo está errado sobre [assunto]",
    creator: "Gary Vee",
    creatorHandle: "@garyvee",
    views: 4_200_000,
    saves: 98_700,
    type: "contrário",
    niche: "criação de conteúdo",
    platform: "instagram",
    savedAt: "2026-06-22",
    sourceUrl: "#",
  },
  {
    id: "hv-7",
    hook: "Essa IA gratuita faz em 10 segundos o que você leva 3 horas",
    template: "Essa [ferramenta] faz em [tempo curto] o que você leva [tempo longo]",
    creator: "Matt Wolfe",
    creatorHandle: "@maboroshi.matt",
    views: 980_000,
    saves: 41_200,
    type: "curiosidade",
    niche: "produtividade",
    platform: "tiktok",
    savedAt: "2026-06-21",
    sourceUrl: "#",
  },
  {
    id: "hv-8",
    hook: "Você está perdendo dinheiro todo dia por não saber isso",
    template: "Você está [perdendo algo] por não [saber/fazer algo]",
    creator: "Pablo Marçal",
    creatorHandle: "@pfranciscobelo",
    views: 5_600_000,
    saves: 156_000,
    type: "curiosidade",
    niche: "mindset",
    platform: "instagram",
    savedAt: "2026-06-20",
    sourceUrl: "#",
  },
  {
    id: "hv-9",
    hook: "3 coisas que os top criadores fazem que você ignora",
    template: "[NÚMERO] coisas que [referência] fazem que você [verbo]",
    creator: "Roberto Blake",
    creatorHandle: "@robertoblake",
    views: 720_000,
    saves: 28_900,
    type: "lista",
    niche: "criação de conteúdo",
    platform: "youtube",
    savedAt: "2026-06-19",
    sourceUrl: "#",
  },
  {
    id: "hv-10",
    hook: "O ChatGPT vai te substituir SE você não fizer isso",
    template: "[Ameaça] vai te [consequência] SE você não [ação]",
    creator: "Ícaro de Carvalho",
    creatorHandle: "@oicarodecarvaho",
    views: 1_100_000,
    saves: 38_500,
    type: "urgência",
    niche: "IA",
    platform: "instagram",
    savedAt: "2026-06-18",
    sourceUrl: "#",
  },
  {
    id: "hv-11",
    hook: "A verdade que nenhum guru de marketing vai te contar",
    template: "A verdade que nenhum [autoridade] vai te contar",
    creator: "Leandro Ladeira",
    creatorHandle: "@leandro.ladeira",
    views: 1_950_000,
    saves: 72_100,
    type: "contrário",
    niche: "marketing",
    platform: "instagram",
    savedAt: "2026-06-17",
    sourceUrl: "#",
  },
  {
    id: "hv-12",
    hook: "Eu testei 50 ferramentas de IA e essas 3 são as únicas que uso",
    template: "Eu testei [número grande] [coisas] e [número pequeno] são as únicas que [verbo]",
    creator: "Lado M",
    creatorHandle: "@ladodm",
    views: 3_100_000,
    saves: 145_000,
    type: "prova social",
    niche: "IA",
    platform: "tiktok",
    savedAt: "2026-06-16",
    sourceUrl: "#",
  },
];

// Analytics data
function generateSparkline(days: number, base: number, volatility: number): number[] {
  const data: number[] = [];
  let value = base;
  for (let i = 0; i < days; i++) {
    value += (Math.sin(i * 0.8) * volatility) + (Math.cos(i * 1.3) * volatility * 0.5);
    value = Math.max(base * 0.3, value);
    data.push(Math.round(value));
  }
  return data;
}

export const analyticsMetrics = {
  views: {
    label: "Views",
    current: 284_500,
    previous: 253_100,
    data7d: [35200, 42100, 38900, 41500, 39800, 44200, 42800],
    data30d: generateSparkline(30, 9500, 2000),
    data90d: generateSparkline(90, 9000, 2500),
  },
  saves: {
    label: "Saves",
    current: 8_920,
    previous: 8_250,
    data7d: [1100, 1350, 1200, 1420, 1280, 1380, 1190],
    data30d: generateSparkline(30, 300, 80),
    data90d: generateSparkline(90, 280, 100),
  },
  follows: {
    label: "Novos seguidores",
    current: 1_240,
    previous: 1_270,
    data7d: [165, 190, 172, 188, 180, 175, 170],
    data30d: generateSparkline(30, 42, 12),
    data90d: generateSparkline(90, 40, 15),
  },
  dms: {
    label: "DMs recebidas",
    current: 342,
    previous: 298,
    data7d: [42, 55, 48, 52, 46, 51, 48],
    data30d: generateSparkline(30, 11, 4),
    data90d: generateSparkline(90, 10, 5),
  },
};

export interface ReelData {
  id: string;
  title: string;
  views: number;
  saves: number;
  shares: number;
  comments: number;
  publishedAt: string;
  isHeater: boolean;
  heaterNote?: string;
}

const median30d = 28_000;

export const reelsData: ReelData[] = [
  {
    id: "r-1",
    title: "Como a IA vai substituir 80% dos empregos",
    views: 245_200,
    saves: 12_100,
    shares: 4_890,
    comments: 1_230,
    publishedAt: "2026-06-25",
    isHeater: true,
    heaterNote: "Hook polêmico + trend de IA = compartilhamento massivo",
  },
  {
    id: "r-2",
    title: "3 ferramentas de IA que ninguém conhece",
    views: 128_400,
    saves: 8_900,
    shares: 2_560,
    comments: 890,
    publishedAt: "2026-06-24",
    isHeater: true,
    heaterNote: "Lista curta + utilidade direta = taxa de saves altíssima",
  },
  {
    id: "r-3",
    title: "O segredo dos criadores em 2026",
    views: 92_800,
    saves: 4_650,
    shares: 1_720,
    comments: 456,
    publishedAt: "2026-06-23",
    isHeater: true,
    heaterNote: "Gancho de mistério + entrega rápida no 3o segundo",
  },
  {
    id: "r-4",
    title: "Pare de fazer conteúdo assim",
    views: 78_100,
    saves: 3_980,
    shares: 1_410,
    comments: 678,
    publishedAt: "2026-06-22",
    isHeater: true,
    heaterNote: "Gancho negativo + dor real do público = retenção 78%",
  },
  {
    id: "r-5",
    title: "Tutorial: como usar o Claude Code",
    views: 62_000,
    saves: 5_200,
    shares: 980,
    comments: 320,
    publishedAt: "2026-06-21",
    isHeater: true,
    heaterNote: "Tutorial prático em alta demanda, save rate 8.4%",
  },
  {
    id: "r-6",
    title: "Minha rotina de criação de conteúdo",
    views: 34_500,
    saves: 1_200,
    shares: 450,
    comments: 210,
    publishedAt: "2026-06-20",
    isHeater: false,
  },
  {
    id: "r-7",
    title: "Respondendo comentários da galera",
    views: 18_900,
    saves: 340,
    shares: 120,
    comments: 890,
    publishedAt: "2026-06-19",
    isHeater: false,
  },
  {
    id: "r-8",
    title: "Bastidores do meu setup",
    views: 22_100,
    saves: 780,
    shares: 190,
    comments: 156,
    publishedAt: "2026-06-18",
    isHeater: false,
  },
  {
    id: "r-9",
    title: "Por que eu saí do emprego CLT",
    views: 45_600,
    saves: 2_100,
    shares: 890,
    comments: 445,
    publishedAt: "2026-06-17",
    isHeater: false,
  },
  {
    id: "r-10",
    title: "Dica rápida de edição no CapCut",
    views: 15_200,
    saves: 920,
    shares: 210,
    comments: 98,
    publishedAt: "2026-06-16",
    isHeater: false,
  },
];

export const analyticsMedian30d = median30d;

export const competitorHighlights = [
  {
    id: "1",
    creator: "@ladodm",
    topReel: "Como eu fiz R$100k com IA",
    views: 890_000,
    engagement: 8.2,
  },
  {
    id: "2",
    creator: "@thiagofinch",
    topReel: "A verdade sobre criar conteúdo",
    views: 654_000,
    engagement: 7.5,
  },
  {
    id: "3",
    creator: "@hormozi",
    topReel: "Stop doing this if you want to grow",
    views: 1_200_000,
    engagement: 9.1,
  },
];

// Concorrentes — scraped data
export interface TrackedCreator {
  handle: string;
  name: string;
  followers: number;
  niche: string;
}

export interface ScrapedReel {
  id: string;
  creatorHandle: string;
  title: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  hook: string;
  onScreenText: string;
  transcript: string;
  publishedAt: string;
  savedToVault: boolean;
}

export const trackedCreators: TrackedCreator[] = [
  { handle: "@ladodm", name: "Lado M", followers: 1_420_000, niche: "IA / Marketing" },
  { handle: "@thiagofinch", name: "Thiago Finch", followers: 3_800_000, niche: "Empreendedorismo" },
  { handle: "@hormozi", name: "Alex Hormozi", followers: 8_200_000, niche: "Business / Offers" },
  { handle: "@oicarodecarvaho", name: "Ícaro de Carvalho", followers: 2_100_000, niche: "Copywriting" },
  { handle: "@leandro.ladeira", name: "Leandro Ladeira", followers: 980_000, niche: "Marketing Digital" },
];

export const lastScrapeAt = "2026-06-22T06:00:00";
export const nextScrapeAt = "2026-06-29T06:00:00";

export const scrapedReels: ScrapedReel[] = [
  {
    id: "sr-1",
    creatorHandle: "@hormozi",
    title: "The $100M skill nobody talks about",
    views: 4_800_000,
    likes: 312_000,
    comments: 8_900,
    shares: 45_200,
    hook: "The $100M skill nobody talks about",
    onScreenText: "This ONE skill made me $100M+ and it's not what you think",
    transcript: "Everybody's chasing the shiny object — AI, crypto, the next hack. But the skill that actually made me over a hundred million dollars is the ability to make offers so good people feel stupid saying no. Here's how it works: you stack value until the price feels like a steal. Most people do the opposite — they lower the price. Stop doing that. Instead, add bonuses, reduce risk, and show proof. That's it. That's the hundred million dollar skill.",
    publishedAt: "2026-06-21",
    savedToVault: false,
  },
  {
    id: "sr-2",
    creatorHandle: "@ladodm",
    title: "Eu testei 30 IAs em 7 dias — só 3 valem a pena",
    views: 3_200_000,
    likes: 198_000,
    comments: 5_400,
    shares: 38_100,
    hook: "Eu testei 30 IAs em 7 dias — só 3 valem a pena",
    onScreenText: "30 IAs testadas → apenas 3 sobreviveram",
    transcript: "Nos últimos sete dias eu testei trinta ferramentas de inteligência artificial pra criação de conteúdo. A maioria é lixo. Mas três delas mudaram completamente meu fluxo de trabalho. A primeira é pra roteiro — ela escreve hooks melhores que noventa por cento dos copywriters. A segunda edita vídeo sozinha. E a terceira? Agenda, posta e responde comentário. Vou mostrar cada uma em detalhe.",
    publishedAt: "2026-06-22",
    savedToVault: false,
  },
  {
    id: "sr-3",
    creatorHandle: "@thiagofinch",
    title: "Você não precisa de mais seguidores, precisa disso",
    views: 2_900_000,
    likes: 176_000,
    comments: 4_200,
    shares: 29_800,
    hook: "Você não precisa de mais seguidores, precisa disso",
    onScreenText: "Seguidores ≠ dinheiro. O que você PRECISA é...",
    transcript: "Todo mundo obcecado com seguidores. Mas eu conheço gente com dez mil seguidores faturando mais que gente com um milhão. Sabe por quê? Porque o que importa não é alcance, é conversão. Você precisa de uma oferta clara, uma sequência de stories que vende e um produto que resolve uma dor real. Para de fazer dancinha e começa a fazer oferta.",
    publishedAt: "2026-06-20",
    savedToVault: true,
  },
  {
    id: "sr-4",
    creatorHandle: "@oicarodecarvaho",
    title: "O maior erro de copywriting que criadores cometem",
    views: 2_400_000,
    likes: 145_000,
    comments: 6_100,
    shares: 22_300,
    hook: "O maior erro de copywriting que criadores cometem",
    onScreenText: "ERRO FATAL: você está escrevendo pro algoritmo, não pra pessoa",
    transcript: "Se você escreve pensando em viralizar, você já perdeu. O algoritmo entrega o vídeo, mas quem assiste é uma pessoa. E pessoas precisam sentir que você está falando com elas. O maior erro é escrever genérico. Troque 'pessoas' por 'você'. Troque 'muitos criadores' por 'se você posta todo dia e não vê resultado'. Isso é copy que converte. O resto é barulho.",
    publishedAt: "2026-06-21",
    savedToVault: false,
  },
  {
    id: "sr-5",
    creatorHandle: "@leandro.ladeira",
    title: "Por que anúncios não funcionam mais (e o que fazer)",
    views: 1_850_000,
    likes: 112_000,
    comments: 3_800,
    shares: 18_900,
    hook: "Por que anúncios não funcionam mais (e o que fazer)",
    onScreenText: "CPM subiu 340% em 3 anos. A saída é...",
    transcript: "O custo por mil impressões subiu trezentos e quarenta por cento nos últimos três anos. Quem dependia só de tráfego pago tá quebrando. A saída? Conteúdo orgânico que educa e vende ao mesmo tempo. Você cria um reels que ensina algo útil, coloca um CTA no final e usa tráfego pago só pra amplificar o que já funciona organicamente. É o modelo híbrido. E é o único que tá funcionando em 2026.",
    publishedAt: "2026-06-22",
    savedToVault: false,
  },
  {
    id: "sr-6",
    creatorHandle: "@hormozi",
    title: "Why most businesses fail in year 2",
    views: 1_700_000,
    likes: 98_000,
    comments: 3_200,
    shares: 15_600,
    hook: "Why most businesses fail in year 2",
    onScreenText: "Year 1: survive. Year 2: this is where they die.",
    transcript: "Year one everybody's hungry. You grind, you hustle, you figure it out. Year two is where most businesses die. Know why? Because the founder stops doing the thing that worked. They hire too fast, they launch new products, they get distracted. The fix is boring: keep doing what made year one work, but make it ten percent better every month. That's it. Compounding wins.",
    publishedAt: "2026-06-19",
    savedToVault: false,
  },
  {
    id: "sr-7",
    creatorHandle: "@ladodm",
    title: "Como gravar 30 reels em 2 horas (meu sistema)",
    views: 1_500_000,
    likes: 89_000,
    comments: 2_900,
    shares: 14_200,
    hook: "Como gravar 30 reels em 2 horas (meu sistema)",
    onScreenText: "O sistema de batch que me dá 30 dias de conteúdo em 1 tarde",
    transcript: "Eu gravo todo meu conteúdo do mês em uma tarde. O segredo é batch. Primeiro eu passo uma hora escrevendo trinta hooks. Depois eu monto o setup uma vez — luz, câmera, microfone. E aí eu gravo um atrás do outro, sem parar. Troca de camisa entre cada um pra parecer dias diferentes. Edição? IA faz oitenta por cento. Eu só reviso. Total: duas horas de gravação, trinta reels prontos.",
    publishedAt: "2026-06-20",
    savedToVault: true,
  },
  {
    id: "sr-8",
    creatorHandle: "@thiagofinch",
    title: "3 fontes de renda que todo criador deveria ter",
    views: 1_350_000,
    likes: 82_000,
    comments: 2_600,
    shares: 12_800,
    hook: "3 fontes de renda que todo criador deveria ter",
    onScreenText: "Se você depende de 1 fonte de renda, você está em perigo",
    transcript: "Se toda sua renda vem de uma fonte, você tá num castelo de cartas. Todo criador precisa de pelo menos três: primeira, um produto digital — curso, ebook, template. Segunda, prestação de serviço — mentoria, consultoria. Terceira, recorrência — comunidade paga ou assinatura. Monta essas três e você nunca mais vai ficar refém do algoritmo.",
    publishedAt: "2026-06-18",
    savedToVault: false,
  },
  {
    id: "sr-9",
    creatorHandle: "@oicarodecarvaho",
    title: "A estrutura de roteiro que funciona 10 de 10 vezes",
    views: 1_200_000,
    likes: 76_000,
    comments: 4_500,
    shares: 11_200,
    hook: "A estrutura de roteiro que funciona 10 de 10 vezes",
    onScreenText: "HOOK → TENSÃO → VIRADA → CTA (nunca falha)",
    transcript: "Todo vídeo viral segue a mesma estrutura. Hook nos primeiros dois segundos — algo que faz a pessoa parar de rolar. Depois tensão — você cria um problema, uma dor, uma curiosidade. Aí vem a virada — a solução, o insight, o 'aha moment'. E por último o CTA — o que ela faz agora. Hook, tensão, virada, CTA. Use isso em todo vídeo e veja a retenção explodir.",
    publishedAt: "2026-06-19",
    savedToVault: false,
  },
  {
    id: "sr-10",
    creatorHandle: "@leandro.ladeira",
    title: "O funil mais simples que já fiz (e que mais vendeu)",
    views: 980_000,
    likes: 61_000,
    comments: 2_100,
    shares: 8_900,
    hook: "O funil mais simples que já fiz (e que mais vendeu)",
    onScreenText: "1 reels + 1 link + 1 página = R$400k",
    transcript: "Esquece funil complicado com dez páginas e quinze emails. O funil que mais vendeu na minha vida tem um reels, um link na bio e uma página de vendas. O reels educa e gera desejo. O link leva pra página. A página tem depoimento, oferta e botão. Quatrocentos mil reais com isso. Simplicidade vende mais que complexidade.",
    publishedAt: "2026-06-21",
    savedToVault: false,
  },
  {
    id: "sr-11",
    creatorHandle: "@hormozi",
    title: "How I'd grow from 0 to 10K followers in 2026",
    views: 920_000,
    likes: 54_000,
    comments: 1_800,
    shares: 7_600,
    hook: "How I'd grow from 0 to 10K followers in 2026",
    onScreenText: "Starting from ZERO in 2026? Here's the exact playbook.",
    transcript: "If I had to start from zero today, here's what I'd do. Step one: pick one platform, one niche, one content format. Step two: study the top ten creators in that niche. Reverse engineer their hooks. Step three: post three times a day for thirty days. Not twice, three times. Step four: reply to every single comment. Step five: collaborate with people at your level, not above. Do this for ninety days and you'll have ten thousand followers. Guaranteed.",
    publishedAt: "2026-06-18",
    savedToVault: false,
  },
  {
    id: "sr-12",
    creatorHandle: "@ladodm",
    title: "A IA que escreve roteiros melhor que eu",
    views: 870_000,
    likes: 48_000,
    comments: 1_500,
    shares: 6_800,
    hook: "A IA que escreve roteiros melhor que eu",
    onScreenText: "Essa IA escreveu um roteiro tão bom que eu pensei em me aposentar",
    transcript: "Eu achava que nenhuma IA ia conseguir escrever um roteiro tão bom quanto eu. Até que eu testei uma ferramenta nova que acabou de lançar. Eu dei o tema, o público-alvo e o tom de voz. Em dez segundos ela cuspiu um roteiro com hook, desenvolvimento e CTA. E o pior: era melhor que o meu. Eu mexi em duas frases e postei. Fez duzentas mil views. A ferramenta? Vou mostrar agora.",
    publishedAt: "2026-06-17",
    savedToVault: false,
  },
  {
    id: "sr-13",
    creatorHandle: "@thiagofinch",
    title: "Para de comparar likes — olha essa métrica",
    views: 780_000,
    likes: 42_000,
    comments: 1_900,
    shares: 5_400,
    hook: "Para de comparar likes — olha essa métrica",
    onScreenText: "A única métrica que importa NÃO é likes",
    transcript: "Likes não pagam boleto. A métrica que você deveria estar olhando é saves dividido por alcance. Isso te diz se o conteúdo é útil o suficiente pra pessoa guardar. Se seu save rate tá abaixo de dois por cento, seu conteúdo é entretenimento, não autoridade. E autoridade é o que vende. Muda o tipo de conteúdo que você faz e veja o save rate subir.",
    publishedAt: "2026-06-17",
    savedToVault: false,
  },
  {
    id: "sr-14",
    creatorHandle: "@oicarodecarvaho",
    title: "Esse tipo de frase faz as pessoas pararem de rolar",
    views: 650_000,
    likes: 38_000,
    comments: 2_800,
    shares: 4_100,
    hook: "Esse tipo de frase faz as pessoas pararem de rolar",
    onScreenText: "Pattern interrupts: a arma secreta dos hooks virais",
    transcript: "O feed é uma guerra de atenção. A pessoa tá rolando no automático. Pra ela parar, você precisa de um pattern interrupt — uma frase que quebra o padrão mental. Exemplos: 'Para tudo que você tá fazendo agora'. 'Isso vai te incomodar'. 'Eu não devia estar contando isso'. São frases que ativam curiosidade e urgência ao mesmo tempo. Use no primeiro segundo e a retenção sobe quarenta por cento.",
    publishedAt: "2026-06-20",
    savedToVault: false,
  },
  {
    id: "sr-15",
    creatorHandle: "@leandro.ladeira",
    title: "Criei uma campanha inteira com IA em 20 minutos",
    views: 540_000,
    likes: 32_000,
    comments: 1_200,
    shares: 3_900,
    hook: "Criei uma campanha inteira com IA em 20 minutos",
    onScreenText: "Copy + criativos + público = tudo feito por IA",
    transcript: "Vinte minutos. Foi o tempo que levei pra criar uma campanha completa usando inteligência artificial. Primeiro pedi pro Claude escrever cinco variações de copy. Depois usei Midjourney pra gerar os criativos. Por último, pedi pro ChatGPT analisar meu público e sugerir segmentações. Resultado: a campanha rodou por duas semanas e trouxe um ROAS de quatro virgula dois. Antes eu levava dois dias pra fazer o mesmo. O jogo mudou.",
    publishedAt: "2026-06-19",
    savedToVault: false,
  },
];

// Agendador data
export type Platform = "instagram" | "tiktok" | "youtube" | "linkedin";

export interface PlatformConfig {
  id: Platform;
  label: string;
  color: string;
  via: string;
}

export const platformConfigs: PlatformConfig[] = [
  { id: "instagram", label: "Instagram Reels", color: "bg-pink-500/15 text-pink-400", via: "Meta Graph API" },
  { id: "tiktok", label: "TikTok", color: "bg-cyan-500/15 text-cyan-400", via: "TikTok Content API" },
  { id: "youtube", label: "YouTube Shorts", color: "bg-red-500/15 text-red-400", via: "YouTube Data API v3" },
  { id: "linkedin", label: "LinkedIn", color: "bg-blue-500/15 text-blue-400", via: "LinkedIn Marketing API" },
];

export type ScheduleStatus = "scheduled" | "draft" | "published" | "failed";

export interface ScheduledPost {
  id: string;
  hook: string;
  angle: string;
  cta: string;
  caption: string;
  platforms: Platform[];
  scheduledFor: string;
  status: ScheduleStatus;
  createdAt: string;
}

function buildCaption(hook: string, angle: string, cta: string): string {
  return `${hook}\n\n${angle}\n\n${cta}\n\n#contentcreator #ia #marketing #reels`;
}

export const scheduledPosts: ScheduledPost[] = [
  {
    id: "sp-1",
    hook: "A IA que vai te substituir se você não fizer isso",
    angle: "Mostrar 3 skills que a IA não consegue replicar e como desenvolvê-las em 30 dias",
    cta: "Salva esse reel e manda pra alguém que precisa ouvir isso",
    caption: buildCaption(
      "A IA que vai te substituir se você não fizer isso",
      "Mostrar 3 skills que a IA não consegue replicar e como desenvolvê-las em 30 dias",
      "Salva esse reel e manda pra alguém que precisa ouvir isso"
    ),
    platforms: ["instagram", "tiktok"],
    scheduledFor: "2026-06-27T10:00:00",
    status: "scheduled",
    createdAt: "2026-06-26T08:30:00",
  },
  {
    id: "sp-2",
    hook: "5 ferramentas gratuitas que fazem o trabalho de uma equipe inteira",
    angle: "Demonstração rápida de cada ferramenta com tela gravada, mostrando resultado real",
    cta: "Comenta LISTA que eu te mando o link de todas",
    caption: buildCaption(
      "5 ferramentas gratuitas que fazem o trabalho de uma equipe inteira",
      "Demonstração rápida de cada ferramenta com tela gravada, mostrando resultado real",
      "Comenta LISTA que eu te mando o link de todas"
    ),
    platforms: ["instagram", "tiktok", "youtube"],
    scheduledFor: "2026-06-27T14:00:00",
    status: "scheduled",
    createdAt: "2026-06-26T09:15:00",
  },
  {
    id: "sp-3",
    hook: "Todo mundo está errado sobre criar conteúdo em 2026",
    angle: "Opinião contrária: menos posts, mais profundidade. Dados reais do meu perfil como prova",
    cta: "Segue pra mais insights que ninguém está compartilhando",
    caption: buildCaption(
      "Todo mundo está errado sobre criar conteúdo em 2026",
      "Opinião contrária: menos posts, mais profundidade. Dados reais do meu perfil como prova",
      "Segue pra mais insights que ninguém está compartilhando"
    ),
    platforms: ["instagram", "linkedin"],
    scheduledFor: "2026-06-28T09:00:00",
    status: "draft",
    createdAt: "2026-06-26T10:00:00",
  },
  {
    id: "sp-4",
    hook: "Eu faturei R$20k com um único reels — aqui está o roteiro",
    angle: "Breakdown completo: hook, estrutura, CTA e o produto que vendi nos comentários",
    cta: "Quer o template do roteiro? Comenta ROTEIRO",
    caption: buildCaption(
      "Eu faturei R$20k com um único reels — aqui está o roteiro",
      "Breakdown completo: hook, estrutura, CTA e o produto que vendi nos comentários",
      "Quer o template do roteiro? Comenta ROTEIRO"
    ),
    platforms: ["instagram", "tiktok", "youtube", "linkedin"],
    scheduledFor: "2026-06-28T18:00:00",
    status: "draft",
    createdAt: "2026-06-26T11:30:00",
  },
  {
    id: "sp-5",
    hook: "Para de postar todo dia — faz isso no lugar",
    angle: "Estratégia de batch content: gravar 1x por semana, postar com consistência via agendador",
    cta: "Salva pra quando for gravar seu próximo batch",
    caption: buildCaption(
      "Para de postar todo dia — faz isso no lugar",
      "Estratégia de batch content: gravar 1x por semana, postar com consistência via agendador",
      "Salva pra quando for gravar seu próximo batch"
    ),
    platforms: ["instagram"],
    scheduledFor: "2026-06-25T10:00:00",
    status: "published",
    createdAt: "2026-06-24T14:00:00",
  },
  {
    id: "sp-6",
    hook: "O algoritmo mudou — e ninguém te avisou",
    angle: "Explicar as 3 mudanças recentes no algoritmo do IG e como adaptar a estratégia",
    cta: "Segue e ativa o sininho pra não perder as próximas atualizações",
    caption: buildCaption(
      "O algoritmo mudou — e ninguém te avisou",
      "Explicar as 3 mudanças recentes no algoritmo do IG e como adaptar a estratégia",
      "Segue e ativa o sininho pra não perder as próximas atualizações"
    ),
    platforms: ["instagram", "tiktok"],
    scheduledFor: "2026-06-24T16:00:00",
    status: "published",
    createdAt: "2026-06-23T09:00:00",
  },
  {
    id: "sp-7",
    hook: "Essa métrica vale mais que likes",
    angle: "Explicar save rate e como otimizar conteúdo pra maximizar saves vs likes",
    cta: "Comenta sua taxa de saves que eu te dou um feedback",
    caption: buildCaption(
      "Essa métrica vale mais que likes",
      "Explicar save rate e como otimizar conteúdo pra maximizar saves vs likes",
      "Comenta sua taxa de saves que eu te dou um feedback"
    ),
    platforms: ["instagram", "youtube"],
    scheduledFor: "2026-06-23T11:00:00",
    status: "failed",
    createdAt: "2026-06-22T15:00:00",
  },
  {
    id: "sp-8",
    hook: "3 erros que matam seu engajamento",
    angle: "Análise de métricas reais: o que derruba alcance e como corrigir cada erro",
    cta: "Salva e compartilha com quem precisa ouvir isso",
    caption: buildCaption(
      "3 erros que matam seu engajamento",
      "Análise de métricas reais: o que derruba alcance e como corrigir cada erro",
      "Salva e compartilha com quem precisa ouvir isso"
    ),
    platforms: ["instagram", "tiktok"],
    scheduledFor: "2026-06-02T10:00:00",
    status: "published",
    createdAt: "2026-06-01T08:00:00",
  },
  {
    id: "sp-9",
    hook: "Como eu crio 1 semana de conteúdo em 2 horas",
    angle: "Walkthrough do meu sistema de batch: roteiro → gravação → edição com IA",
    cta: "Comenta BATCH que eu te mando o checklist",
    caption: buildCaption(
      "Como eu crio 1 semana de conteúdo em 2 horas",
      "Walkthrough do meu sistema de batch: roteiro → gravação → edição com IA",
      "Comenta BATCH que eu te mando o checklist"
    ),
    platforms: ["instagram", "youtube"],
    scheduledFor: "2026-06-04T14:00:00",
    status: "published",
    createdAt: "2026-06-03T09:00:00",
  },
  {
    id: "sp-10",
    hook: "O segredo é a legenda, não o vídeo",
    angle: "Mostrar 3 legendas que converteram vs 3 que não fizeram nada — o padrão escondido",
    cta: "Segue pra mais breakdowns como esse",
    caption: buildCaption(
      "O segredo é a legenda, não o vídeo",
      "Mostrar 3 legendas que converteram vs 3 que não fizeram nada — o padrão escondido",
      "Segue pra mais breakdowns como esse"
    ),
    platforms: ["instagram"],
    scheduledFor: "2026-06-06T10:00:00",
    status: "published",
    createdAt: "2026-06-05T12:00:00",
  },
  {
    id: "sp-11",
    hook: "Se você não está usando essa ferramenta, está atrasado",
    angle: "Demo de uma ferramenta de IA para edição de vídeo — antes e depois em tempo real",
    cta: "Comenta FERRAMENTA que eu te mando o link",
    caption: buildCaption(
      "Se você não está usando essa ferramenta, está atrasado",
      "Demo de uma ferramenta de IA para edição de vídeo — antes e depois em tempo real",
      "Comenta FERRAMENTA que eu te mando o link"
    ),
    platforms: ["instagram", "tiktok", "youtube"],
    scheduledFor: "2026-06-09T09:00:00",
    status: "published",
    createdAt: "2026-06-08T10:00:00",
  },
  {
    id: "sp-12",
    hook: "Eu perdi 2.000 seguidores por causa disso",
    angle: "Storytelling pessoal: o erro que cometi e a lição que aprendi sobre autenticidade",
    cta: "Já passou por isso? Comenta sua experiência",
    caption: buildCaption(
      "Eu perdi 2.000 seguidores por causa disso",
      "Storytelling pessoal: o erro que cometi e a lição que aprendi sobre autenticidade",
      "Já passou por isso? Comenta sua experiência"
    ),
    platforms: ["instagram", "linkedin"],
    scheduledFor: "2026-06-11T16:00:00",
    status: "published",
    createdAt: "2026-06-10T14:00:00",
  },
  {
    id: "sp-13",
    hook: "Hack de stories que triplicou minhas respostas",
    angle: "Tutorial rápido: enquete + caixa de perguntas + countdown — a sequência perfeita",
    cta: "Testa hoje e me marca no resultado",
    caption: buildCaption(
      "Hack de stories que triplicou minhas respostas",
      "Tutorial rápido: enquete + caixa de perguntas + countdown — a sequência perfeita",
      "Testa hoje e me marca no resultado"
    ),
    platforms: ["instagram"],
    scheduledFor: "2026-06-13T10:00:00",
    status: "published",
    createdAt: "2026-06-12T08:00:00",
  },
  {
    id: "sp-14",
    hook: "A diferença entre 1K e 100K views é essa",
    angle: "Comparação lado a lado: reel que flopou vs reel que viralizou — mesmo tema, hooks diferentes",
    cta: "Qual hook você usaria? Comenta A ou B",
    caption: buildCaption(
      "A diferença entre 1K e 100K views é essa",
      "Comparação lado a lado: reel que flopou vs reel que viralizou — mesmo tema, hooks diferentes",
      "Qual hook você usaria? Comenta A ou B"
    ),
    platforms: ["instagram", "tiktok"],
    scheduledFor: "2026-06-16T14:00:00",
    status: "published",
    createdAt: "2026-06-15T09:00:00",
  },
  {
    id: "sp-15",
    hook: "Por que você deveria parar de seguir gurus",
    angle: "Opinião polêmica: mostrar como a maioria dos gurus vende sonho, não resultado",
    cta: "Concorda ou discorda? Comenta tua opinião",
    caption: buildCaption(
      "Por que você deveria parar de seguir gurus",
      "Opinião polêmica: mostrar como a maioria dos gurus vende sonho, não resultado",
      "Concorda ou discorda? Comenta tua opinião"
    ),
    platforms: ["instagram", "linkedin"],
    scheduledFor: "2026-06-18T09:00:00",
    status: "published",
    createdAt: "2026-06-17T11:00:00",
  },
  {
    id: "sp-16",
    hook: "Minha rotina de criação às 5h da manhã",
    angle: "Vlog estilo dia-a-dia: mostrar o processo real sem filtro",
    cta: "Você é criador matutino ou noturno? Comenta",
    caption: buildCaption(
      "Minha rotina de criação às 5h da manhã",
      "Vlog estilo dia-a-dia: mostrar o processo real sem filtro",
      "Você é criador matutino ou noturno? Comenta"
    ),
    platforms: ["instagram", "youtube"],
    scheduledFor: "2026-06-20T10:00:00",
    status: "published",
    createdAt: "2026-06-19T07:00:00",
  },
  {
    id: "sp-17",
    hook: "IA vs Criatividade humana — quem vence?",
    angle: "Experimento: peço pra IA e pra mim criarmos o mesmo roteiro, público vota o melhor",
    cta: "Vota nos comentários: A ou B — revelo quem fez o quê amanhã",
    caption: buildCaption(
      "IA vs Criatividade humana — quem vence?",
      "Experimento: peço pra IA e pra mim criarmos o mesmo roteiro, público vota o melhor",
      "Vota nos comentários: A ou B — revelo quem fez o quê amanhã"
    ),
    platforms: ["instagram", "tiktok", "youtube", "linkedin"],
    scheduledFor: "2026-06-29T10:00:00",
    status: "scheduled",
    createdAt: "2026-06-26T16:00:00",
  },
  {
    id: "sp-18",
    hook: "O melhor investimento que fiz como criador",
    angle: "Revelar os 3 investimentos (ferramenta, curso, mentoria) que mais deram retorno",
    cta: "Qual foi o melhor investimento que VOCÊ fez? Comenta",
    caption: buildCaption(
      "O melhor investimento que fiz como criador",
      "Revelar os 3 investimentos (ferramenta, curso, mentoria) que mais deram retorno",
      "Qual foi o melhor investimento que VOCÊ fez? Comenta"
    ),
    platforms: ["instagram", "linkedin"],
    scheduledFor: "2026-06-30T14:00:00",
    status: "scheduled",
    createdAt: "2026-06-26T17:00:00",
  },
];

// Em Alta data
export type TrendTag = "potencial de hook" | "explicar" | "pular";

export interface TrendSource {
  id: string;
  name: string;
  type: "blog" | "rss" | "social" | "newsletter";
}

export const trendSources: TrendSource[] = [
  { id: "ts-1", name: "Blog da Anthropic", type: "blog" },
  { id: "ts-2", name: "Blog da OpenAI", type: "blog" },
  { id: "ts-3", name: "TechCrunch", type: "rss" },
  { id: "ts-4", name: "The Verge", type: "rss" },
  { id: "ts-5", name: "Ars Technica", type: "rss" },
  { id: "ts-6", name: "9to5Mac", type: "rss" },
  { id: "ts-7", name: "X Trending (Tech)", type: "social" },
  { id: "ts-8", name: "X Trending (AI)", type: "social" },
  { id: "ts-9", name: "Hacker News", type: "social" },
  { id: "ts-10", name: "TLDR Newsletter", type: "newsletter" },
  { id: "ts-11", name: "Ben's Bites", type: "newsletter" },
  { id: "ts-12", name: "The Neuron", type: "newsletter" },
];

export interface TrendingItem {
  id: string;
  title: string;
  summary: string;
  sourceId: string;
  sourceName: string;
  tag: TrendTag;
  hookPotential: number;
  hookSuggestion?: string;
  publishedAt: string;
  url: string;
}

export const trendingItems: TrendingItem[] = [
  {
    id: "tr-1",
    title: "Claude Code lança agentes autônomos que rodam em background",
    summary: "Anthropic anuncia que o Claude Code agora pode disparar agentes que trabalham de forma autônoma em repositórios, criando PRs, corrigindo bugs e respondendo reviews sem intervenção humana.",
    sourceId: "ts-1",
    sourceName: "Blog da Anthropic",
    tag: "potencial de hook",
    hookPotential: 10,
    hookSuggestion: "Essa IA acabou de aprender a programar SOZINHA — e o que isso significa pra você",
    publishedAt: "2026-06-26T08:00:00",
    url: "#",
  },
  {
    id: "tr-2",
    title: "OpenAI anuncia GPT-5 Turbo com janela de 1M tokens",
    summary: "A nova versão do GPT-5 tem janela de contexto de 1 milhão de tokens, velocidade 3x maior e custo 40% menor. Foco em agentes e tool use avançado.",
    sourceId: "ts-2",
    sourceName: "Blog da OpenAI",
    tag: "potencial de hook",
    hookPotential: 10,
    hookSuggestion: "O GPT-5 Turbo pode ler um livro inteiro de uma vez — aqui está o que muda",
    publishedAt: "2026-06-26T06:00:00",
    url: "#",
  },
  {
    id: "tr-3",
    title: "Apple integra IA generativa no iOS 20 com processamento on-device",
    summary: "Apple Intelligence 2.0 roda modelos de linguagem localmente no iPhone, sem enviar dados para a nuvem. Foco em privacidade e velocidade.",
    sourceId: "ts-6",
    sourceName: "9to5Mac",
    tag: "potencial de hook",
    hookPotential: 9,
    hookSuggestion: "Seu iPhone agora tem uma IA que roda SEM internet — e é mais rápida que o ChatGPT",
    publishedAt: "2026-06-25T14:00:00",
    url: "#",
  },
  {
    id: "tr-4",
    title: "Estudo mostra que 68% dos criadores de conteúdo já usam IA no workflow",
    summary: "Pesquisa da Creator Economy Lab com 5.000 criadores revela que a maioria já usa IA para roteiros, edição e legendas. Apenas 12% usam para estratégia.",
    sourceId: "ts-10",
    sourceName: "TLDR Newsletter",
    tag: "potencial de hook",
    hookPotential: 8,
    hookSuggestion: "68% dos criadores já usam IA — mas quase ninguém usa do jeito CERTO",
    publishedAt: "2026-06-25T10:00:00",
    url: "#",
  },
  {
    id: "tr-5",
    title: "TikTok testa feed 'AI-curated' com recomendações personalizadas por conversa",
    summary: "Nova feature do TikTok permite que o usuário converse com a IA para receber um feed personalizado por interesse, substituindo o scroll infinito.",
    sourceId: "ts-3",
    sourceName: "TechCrunch",
    tag: "potencial de hook",
    hookPotential: 8,
    hookSuggestion: "O TikTok acabou de mudar TUDO — e criadores que não se adaptarem vão sumir",
    publishedAt: "2026-06-25T08:00:00",
    url: "#",
  },
  {
    id: "tr-6",
    title: "Meta lança Llama 4 com capacidade multimodal nativa",
    summary: "O Llama 4 da Meta é open-source, roda imagem, vídeo e áudio nativamente, e compete diretamente com GPT-5 em benchmarks.",
    sourceId: "ts-4",
    sourceName: "The Verge",
    tag: "explicar",
    hookPotential: 7,
    publishedAt: "2026-06-24T16:00:00",
    url: "#",
  },
  {
    id: "tr-7",
    title: "Instagram remove contagem de likes em teste global",
    summary: "O Instagram está testando a remoção da contagem de likes em mais 15 países, focando em 'saves' e 'shares' como métricas de qualidade.",
    sourceId: "ts-7",
    sourceName: "X Trending (Tech)",
    tag: "explicar",
    hookPotential: 7,
    publishedAt: "2026-06-24T12:00:00",
    url: "#",
  },
  {
    id: "tr-8",
    title: "Google DeepMind apresenta Gemini Ultra 2 com raciocínio de 30 passos",
    summary: "Nova versão do Gemini consegue resolver problemas complexos em até 30 passos de raciocínio encadeado, superando humanos em testes de lógica.",
    sourceId: "ts-5",
    sourceName: "Ars Technica",
    tag: "explicar",
    hookPotential: 6,
    publishedAt: "2026-06-24T09:00:00",
    url: "#",
  },
  {
    id: "tr-9",
    title: "Novo estudo de Harvard sobre fadiga de conteúdo digital",
    summary: "Pesquisadores de Harvard mostram que o tempo médio de atenção em reels caiu de 3.2 para 1.8 segundos em 2 anos. Sugerem formatos mais curtos e diretos.",
    sourceId: "ts-9",
    sourceName: "Hacker News",
    tag: "explicar",
    hookPotential: 6,
    publishedAt: "2026-06-23T15:00:00",
    url: "#",
  },
  {
    id: "tr-10",
    title: "Midjourney V7 gera vídeos de 60 segundos a partir de prompts",
    summary: "A nova versão do Midjourney vai além de imagens e agora gera vídeos curtos de até 60 segundos com qualidade cinematográfica.",
    sourceId: "ts-11",
    sourceName: "Ben's Bites",
    tag: "potencial de hook",
    hookPotential: 9,
    hookSuggestion: "Essa IA acabou de tornar editores de vídeo obsoletos — veja o resultado",
    publishedAt: "2026-06-23T10:00:00",
    url: "#",
  },
  {
    id: "tr-11",
    title: "LinkedIn muda algoritmo: posts longos perdem alcance",
    summary: "O LinkedIn confirma que posts com mais de 1.300 caracteres terão alcance reduzido. Recomendação é focar em posts curtos e carrosséis.",
    sourceId: "ts-8",
    sourceName: "X Trending (AI)",
    tag: "explicar",
    hookPotential: 5,
    publishedAt: "2026-06-22T14:00:00",
    url: "#",
  },
  {
    id: "tr-12",
    title: "Startup brasileira levanta $50M para plataforma de creators",
    summary: "A startup CreatorOS, de São Paulo, fecha rodada Series B para construir uma plataforma all-in-one para criadores de conteúdo no Brasil.",
    sourceId: "ts-12",
    sourceName: "The Neuron",
    tag: "pular",
    hookPotential: 3,
    publishedAt: "2026-06-22T10:00:00",
    url: "#",
  },
  {
    id: "tr-13",
    title: "YouTube Shorts aumenta limite para 3 minutos",
    summary: "O YouTube expande o limite de Shorts de 60 segundos para 3 minutos, competindo diretamente com Reels e TikTok em formato.",
    sourceId: "ts-3",
    sourceName: "TechCrunch",
    tag: "explicar",
    hookPotential: 5,
    publishedAt: "2026-06-21T16:00:00",
    url: "#",
  },
  {
    id: "tr-14",
    title: "Novo chip da NVIDIA corta custo de inferência de IA em 80%",
    summary: "A NVIDIA anuncia o Blackwell Ultra, chip que reduz o custo de rodar modelos de IA em 80%, tornando agentes de IA acessíveis para pequenas empresas.",
    sourceId: "ts-5",
    sourceName: "Ars Technica",
    tag: "pular",
    hookPotential: 2,
    publishedAt: "2026-06-21T10:00:00",
    url: "#",
  },
  {
    id: "tr-15",
    title: "Regulação europeia da IA entra em vigor — impacto para creators",
    summary: "O AI Act da União Europeia exige que conteúdo gerado por IA seja marcado. Criadores que usam IA em vídeos precisarão de disclaimers.",
    sourceId: "ts-4",
    sourceName: "The Verge",
    tag: "pular",
    hookPotential: 4,
    publishedAt: "2026-06-20T12:00:00",
    url: "#",
  },
];

export const dailyDigestTime = "07:00";
export const digestChannels = ["Slack #content-ideas", "Email digitalbrain@gmail.com"];

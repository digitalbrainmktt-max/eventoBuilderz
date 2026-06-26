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

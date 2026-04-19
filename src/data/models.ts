export interface AIModel {
  id: string;
  name: string;
  provider: string;
  type: 'Proprietário' | 'Open-weight';
  contextMax: string;
  outputMax: string;
  subscription: string;
  apiCost: string;
  accessBR: '✅ Pleno' | '⚠️ Restrito' | '✅ Pleno (desatualizado)';
  logo: string;
  overview: string;
  bestSuites: { task: string; reason: string }[];
  skills: string[];
  pros: string[];
  cons: string[];
  maxPotential: string;
  references: string[];
}

export const aiModels: AIModel[] = [
  {
    id: 'google-gemini-3-pro',
    name: 'Gemini 3 Pro',
    provider: 'Google',
    type: 'Proprietário',
    contextMax: '2.000.000 tokens',
    outputMax: '~32.000 tokens',
    subscription: 'Ultra ~$249,99/mês; Pro ~$19,99/mês',
    apiCost: '$1,25–2,50 / $10–15 MTok',
    accessBR: '✅ Pleno',
    logo: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v2.svg',
    overview: 'Lançado em novembro de 2025 e refinado para 3.1 Pro em fevereiro de 2026. Representa um salto geracional com raciocínio nativo de múltiplas etapas ("thinking tokens") integrado à base. Mantém a maior janela de contexto do mercado global (2M tokens), permitindo análise de repositórios inteiros e vídeos longos (2h) nativamente.',
    bestSuites: [
      { task: 'Vídeo Científico', reason: 'Processamento nativo sem transcrição prévia' },
      { task: 'Codebases Gigantes', reason: 'Ingestão de repositórios completos em 2M tokens' },
      { task: 'Grounding Real-time', reason: 'Integração nativa com Google Scholar/Search' },
      { task: 'Análise Geoespacial', reason: 'Conexão direta com Google Earth Engine' }
    ],
    skills: [
      'Thinking tokens nativos',
      'Contexto de 2 milhões de tokens',
      'Multimodalidade nativa (Vídeo/Áudio)',
      'Execução de código Python em sandbox',
      'Grounding com Google Scholar'
    ],
    pros: [
      'Maior janela de contexto proprietária do mundo',
      'Melhor custo-benefício via AI Studio (Free Tier)',
      'Único a processar vídeo longo nativamente',
      'Batch API com 50% de desconto para pesquisa'
    ],
    cons: [
      'Thinking tokens podem inflar custo de output em 8x',
      'Preocupações com privacidade no ecossistema Google',
      'Plano Ultra ($249) é o mais caro da categoria',
      'Menor maturidade em autonomia de código vs Claude'
    ],
    maxPotential: 'Capaz de ingerir uma tese de doutorado completa, artigos citados e datasets em uma única chamada (~1.500 páginas). Revolucionou o sensoriamento remoto ao analisar vídeos de satélite sem extração de frames.',
    references: [
      'https://gemini.google.com',
      'https://aistudio.google.com',
      'https://blog.google/technology/ai/google-gemini-3-pro/'
    ]
  },
  {
    id: 'anthropic-claude-opus-4-7',
    name: 'Claude Opus 4.7',
    provider: 'Anthropic',
    type: 'Proprietário',
    contextMax: '1.000.000 tokens',
    outputMax: '128.000 tokens',
    subscription: 'Claude Max ~$100/mês; Pro $20/mês',
    apiCost: '$8 / $30 MTok',
    accessBR: '✅ Pleno',
    logo: 'https://www.anthropic.com/favicon.ico',
    overview: 'Lançado em abril de 2026, é o modelo mais poderoso da Anthropic. Traz novo tokenizador científico e 128.000 tokens de saída (o maior do mercado). O Extended Thinking permite raciocínio transparente em múltiplas etapas, sendo ideal para escrita acadêmica longa, embora o novo tokenizador consuma 20-40% mais tokens.',
    bestSuites: [
      { task: 'Redação Científica', reason: 'Coerência narrativa superior em textos longos' },
      { task: 'Revisão Sistemática', reason: 'Peer review crítico com Extended Thinking' },
      { task: 'Análise Ética', reason: 'Foco rigoroso em Constitutional AI' },
      { task: 'Refatoração Autônoma', reason: 'Claude Code 2.0 para sistemas complexos' }
    ],
    skills: [
      'Output de 128.000 tokens (recorde)',
      'Extended Thinking (raciocínio auditável)',
      'Novo tokenizador científico otimizado',
      'Claude Code 2.0 (Agente autônomo)',
      'Constitutional AI integrada'
    ],
    pros: [
      'Maior output máximo do mercado (128K)',
      'Melhor modelo para escrita acadêmica natural',
      'Raciocínio auditável valioso para justificação científica',
      'Constitutional AI garante maior segurança ética'
    ],
    cons: [
      'Tokenizador consome 20-40% mais tokens (custo oculto)',
      'API de output cara ($30/MTok)',
      'Sem geração nativa de imagem ou vídeo',
      'Sem navegação web nativa (requer integrações)'
    ],
    maxPotential: 'Pode ingerir 500 papers em PDF e redigir uma revisão sistemática completa (metodologia, cruzamentos, análise crítica) de uma só vez, com cadeia de pensamento auditável.',
    references: [
      'https://claude.ai',
      'https://www.anthropic.com/news/claude-opus-4-7'
    ]
  },
  {
    id: 'openai-gpt-5-4',
    name: 'GPT-5.4',
    provider: 'OpenAI',
    type: 'Proprietário',
    contextMax: '1.050.000 tokens',
    outputMax: '32.000 tokens',
    subscription: 'Pro $200/mês; Plus $20/mês',
    apiCost: '$5–15 / $15–60 MTok',
    accessBR: '✅ Pleno',
    logo: 'https://openai.com/favicon.ico',
    overview: 'Versão consolidada de abril de 2026 que integra os modelos de raciocínio (o3/o4) com o Deep Research. Possui o maior ecossistema do mercado, unificando geração de texto, código, imagens (DALL-E 3) e vídeo (Sora 2). O Deep Research revolucionou o levantamento bibliográfico autônomo.',
    bestSuites: [
      { task: 'Deep Research', reason: 'Agente autônomo de síntese bibliográfica web' },
      { task: 'Figuras Científicas', reason: 'DALL-E 3 e Sora 2 integrados para visualização' },
      { task: 'Matemática Avançada', reason: 'Raciocínio lógico o4-mini de elite' },
      { task: 'Automação via Operator', reason: 'Controle de desktop para workflows de dados' }
    ],
    skills: [
      'Deep Research (pesquisa web iterativa)',
      'Geração de Imagem (DALL-E 3) e Vídeo (Sora 2)',
      'Memória persistente avançada',
      'Operator (controle de SO)',
      'Ecossistema vasto de Custom GPTs'
    ],
    pros: [
      'Deep Research é imbatível para síntese inicial',
      'Plataforma completa (Multimodalidade total)',
      'Ecossistema maduro para não-programadores',
      'Interface mais intuitiva do mercado'
    ],
    cons: [
      'Plano Pro ($200) tem custo altíssimo para pesquisadores',
      'Contexto no chat (128K) inferior aos rivais',
      'Opacidade arquitetural e de dados de treino',
      'Reduções de limites silenciosas no plano Plus'
    ],
    maxPotential: 'O Deep Research pode responder a uma pergunta científica aberta, rodar dezenas de buscas autônomas e entregar um draft estruturado com citações formatadas em 15 minutos.',
    references: [
      'https://chatgpt.com',
      'https://platform.openai.com'
    ]
  },
  {
    id: 'alibaba-qwen-3-7',
    name: 'Qwen 3.7',
    provider: 'Alibaba',
    type: 'Open-weight',
    contextMax: '131.072 tokens',
    outputMax: '32.768 tokens',
    subscription: 'Gratuito (Local)',
    apiCost: '$0,10–0,50 MTok',
    accessBR: '✅ Pleno',
    logo: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
    overview: 'Lançado em abril de 2026, é o modelo Open-weight mais capaz disponível no Brasil. Usa arquitetura MoE eficiente e atinge nível IMO em raciocínio matemático. Essencial para pesquisadores que buscam soberania de dados e deploy local em servidores universitários.',
    bestSuites: [
      { task: 'Soberania de Dados', reason: 'Deploy 100% local em servidores da universidade' },
      { task: 'Fine-tuning Acadêmico', reason: 'Licença permissiva para adaptação de domínio' },
      { task: 'Privacidade Clínica', reason: 'Processamento de dados sensíveis offline' },
      { task: 'Orçamentos Limitados', reason: 'Custo zero de API ao rodar em hardware próprio' }
    ],
    skills: [
      'Raciocínio nativo MoE (Thinking)',
      'Suporte a Português do Brasil excelente',
      'Arquitetura de altíssima eficiência energética',
      'Tool use e Function calling nativos',
      'Compatibilidade total (Ollama/LM Studio)'
    ],
    pros: [
      'Totalmente gratuito (Open-weight)',
      'Privacidade absoluta ao rodar localmente',
      'Desempenho científico próximo aos proprietários',
      'Independência total de Big Techs'
    ],
    cons: [
      'Exige hardware pesado (GPU 40GB+) para o modelo 72B',
      'Sem interface nativa polida (depende de Open WebUI)',
      'Contexto limitado a 128K',
      'Suporte majoritariamente em Inglês/Chinês'
    ],
    maxPotential: 'Permite a um laboratório processar milhares de relatórios sensíveis de pacientes ou imagens de satélite a custo zero, com privacidade total e soberania digital.',
    references: [
      'https://huggingface.co/Qwen',
      'https://ollama.com'
    ]
  },
  {
    id: 'deepseek-v3-2',
    name: 'DeepSeek V3.2',
    provider: 'DeepSeek',
    type: 'Open-weight',
    contextMax: '163.000 tokens',
    outputMax: '16.000 tokens',
    subscription: 'Gratuito (Local)',
    apiCost: '$0,028–0,42 MTok',
    accessBR: '⚠️ Restrito',
    logo: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
    overview: 'Modelo revolucionário em eficiência MoE que bateu recordes de custo-benefício em 2025. Embora tecnicamente brilhante com medalha de ouro no IMO 2025, seu acesso via nuvem tornou-se instável no Brasil em 2026, sendo recomendado apenas para uso local via pesos abertos.',
    bestSuites: [
      { task: 'Matemática Pura', reason: 'Capacidade lógica de elite (IMO Gold)' },
      { task: 'Eficiência de Inferência', reason: 'Arquitetura MoE ultra-otimizada' },
      { task: 'Análise Algorítmica', reason: 'Raciocínio Chain-of-thought agressivo' }
    ],
    skills: [
      'Arquitetura MoE (37B parâmetros ativos)',
      'Multi-token Prediction',
      'Caching de contexto ultra-eficiente',
      'Logic-first training'
    ],
    pros: [
      'Preço de API revolucionário (quando acessível)',
      'Capacidade lógica e matemática de elite',
      'Inovação arquitetural que forçou mercado a baixar preços'
    ],
    cons: [
      'API instável/bloqueada no Brasil em 2026',
      'Requer >160GB de VRAM para rodar 671B localmente',
      'Problemas de latência e compliance regulatório'
    ],
    maxPotential: 'Uma maravilha da engenharia de otimização que provou ser possível bater gigantes com uma fração do custo de treino, embora geopoliticamente restrito em 2026.',
    references: [
      'https://huggingface.co/deepseek-ai',
      'https://www.deepseek.com'
    ]
  },
  {
    id: 'meta-llama-4',
    name: 'Llama 4 Scout',
    provider: 'Meta',
    type: 'Open-weight',
    contextMax: '10.000.000 tokens',
    outputMax: '32.000 tokens',
    subscription: 'Gratuito',
    apiCost: 'Variável',
    accessBR: '✅ Pleno (desatualizado)',
    logo: 'https://about.meta.com/favicon.ico',
    overview: 'Marco histórico de abril de 2025 que introduziu janelas de contexto de 10M de tokens em modelos abertos via iRoPE. Documentado aqui como referência de arquitetura, embora superado técnica e logicamente pelos lançamentos de 2026.',
    bestSuites: [
      { task: 'Historiografia da IA', reason: 'Estudo de extensões de contexto via iRoPE' },
      { task: 'Benchmarks Legados', reason: 'Referência de comparação para modelos 2026' }
    ],
    skills: [
      'Janela de 10M tokens (iRoPE)',
      'Arquitetura MoE de larga escala',
      'Amplo suporte da comunidade open-source'
    ],
    pros: [
      'Provou viabilidade de contextos massivos abertos',
      'Legado fundamental para arquiteturas híbridas RAG'
    ],
    cons: [
      'Raciocínio inferior ao Qwen 3.7 e Gemini 3',
      'Superado rapidamente em eficiência energética'
    ],
    maxPotential: 'Pavimentou o caminho para a ingestão de bibliotecas inteiras em contexto, mudando o paradigma de busca vetorial para busca em contexto.',
    references: [
      'https://ai.meta.com/llama/'
    ]
  }
];

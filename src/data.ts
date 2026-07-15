export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  tagline: string;
  description: string;
  features: string[];
  audience: string[];
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  auto_concierge: {
    id: "auto_concierge",
    title: "Care Auto",
    shortDesc: "Facilitação, aquisição de peças e gestão completa de manutenção automóvel.",
    tagline: "Unimos conveniência e rigor técnico para gerir a frota da sua empresa ou a sua viatura pessoal.",
    description: "A SIG não é uma oficina mecânica. Somos o seu gestor operacional especializado. Coordenamos diagnósticos, revisões preventivas, reparações complexas e processos logísticos de forma transparente, trabalhando com uma rede testada de oficinas de confiança em Moçambique e parceiros internacionais de referência para o fornecimento ágil de peças originais.",
    features: [
      "Diagnóstico computorizado e de segurança inicial",
      "Manutenção preventiva e corretiva integrada",
      "Coordenação de reparações com oficinas parceiras certificadas",
      "Aquisição e importação de peças de reposição (Moçambique e parceiros internacionais)",
      "Gestão de prazos, notificações de seguros e vistorias obrigatórias",
      "Controlo de orçamentos e auditoria técnica de relatórios de reparação",
      "Serviço exclusivo de recolha e entrega ao domicílio ou escritório (Valet)"
    ],
    audience: [
      "Empresas com frotas comerciais que precisam de controlo de custos",
      "Profissionais atarefados sem disponibilidade para lidar com oficinas",
      "Expatriados e particulares procurando transparência técnica",
      "ONGs com viaturas fora de estrada necessitando de manutenção rigorosa"
    ]
  },
  procurement: {
    id: "procurement",
    title: "Fornecimento e Logística",
    shortDesc: "Pesquisa de fornecedores, compras assistidas e entregas consolidadas através de canais internacionais.",
    tagline: "Nós localizamos, compramos e entregamos os materiais e produtos necessários para a sua operação contínua.",
    description: "Simplificamos o processo de compras corporativas e particulares de ponta a ponta. Procuramos fornecedores de confiança, comparamos cotações para garantir o melhor custo-benefício, tratamos da logística transfronteiriça com parceiros internacionais e gerenciamos a consolidação e entrega rápida até à sua porta.",
    features: [
      "Pesquisa estratégica e homologação de fornecedores regionais",
      "Comparação técnica de cotações com relatórios de poupança",
      "Compras assistidas em Moçambique e com parceiros internacionais",
      "Consolidação de mercadorias em armazéns parceiros para redução de frete",
      "Operação de frete e coordenação de desalfandegamento",
      "Distribuição e entregas rápidas (Last-Mile Delivery) no local desejado",
      "Track & Trace completo com actualizações activas do estado da encomenda"
    ],
    audience: [
      "Pequenas e Médias Empresas (PMEs) com necessidade de compras regulares",
      "Empreendedores e comerciantes que importam de fornecedores internacionais",
      "ONGs com necessidades urgentes de suprimentos para projetos de campo",
      "Particulares à procura de artigos específicos indisponíveis no mercado local"
    ]
  },
  property_mgmt: {
    id: "property_mgmt",
    title: "Gestão de Imóveis e Espaços",
    shortDesc: "Gestão operacional integrada de escritórios, residências e infra-estruturas operacionais.",
    tagline: "Tratamos da manutenção física, segurança, serviços básicos e administração para que possa focar-se no seu negócio.",
    description: "Oferecemos uma solução operacional 'tudo-em-um' para manter escritórios corporativos, Delegações de ONGs ou propriedades particulares em máxima prontidão logística. Coordenamos e monitoramos todos os serviços diários essenciais através de equipas profissionais e de parceiros devidamente licenciados.",
    features: [
      "Supervisão diária de instalações (Facility Management)",
      "Coordenação de limpeza operacional profunda e recolha de resíduos",
      "Gestão de segurança física contratada por via de agências licenciadas",
      "Gestão de utilidades e faturas: Água, Energia (Credelec), Internet e Telecomunicações",
      "Manutenção técnica preventiva: Canalização, eletricidade, climatização (A/C)",
      "Apoio administrativo de suporte, pagamentos locais e gestão de condomínio",
      "Soluções chave-na-mão para relocação e abertura de escritórios empresariais"
    ],
    audience: [
      "Empresas e consultorias que preferem delegar obrigações de escritório",
      "Proprietários de imóveis que residem no estrangeiro e precisam de zeladoria",
      "Multinacionais abrindo novas sucursais ou delegações em cidades moçambicanas",
      "ONGs gerindo múltiplos escritórios e habitações para cooperantes"
    ]
  },
  business_hub: {
    id: "business_hub",
    title: "Day Offices e Business Hub",
    shortDesc: "Espaços de coworking, escritórios privados e salas de reuniões modernas com serviços integrados.",
    tagline: "Desfrute de um ambiente profissional plug-and-play flexível, pensado para máxima produtividade.",
    description: "Drapeado em modernidade e eficiência, o nosso Business Hub e Day Offices oferecem estações de trabalho e salas de reuniões por hora, dia, semana ou mês. Sem burocracias de arrendamento, com conexão de internet ultra-rápida de fibra óptica, energia estável garantida e recepção personalizada para acolher os seus clientes.",
    features: [
      "Estações de trabalho flexíveis (Hot Desks) e dedicadas",
      "Salas de reuniões climatizadas e equipadas para videoconferências",
      "Escritórios privados corporativos para equipas de 2 a 12 pessoas",
      "Ligação à internet de alta velocidade e energia com backup ininterrupto",
      "Receção executiva qualificada, encaminhamento de visitantes e correspondência",
      "Centro de impressão, digitalização de alta velocidade e encadernação",
      "Acesso a uma rede comunitária exclusiva de empreendedores e profissionais"
    ],
    audience: [
      "Empreendedores e startups que procuram custos fixos baixos",
      "Profissionais liberais, consultores e Free-lancers independentes",
      "Executivos em trânsito de negócios na cidade esperando entre voos ou reuniões",
      "Equipas corporativas em missões temporárias de curta ou média duração"
    ]
  }
};

export const CORE_VALUES = {
  missao: "Oferecer soluções operacionais integradas de altíssima conveniência e eficiência, simplificando os processos do quotidiano para que os nossos clientes possam concentrar-se no seu crescimento estratégico.",
  visao: "Ser o parceiro de referência indiscutível para a gestão de serviços operacionais em Moçambique, reconhecido pela transparência, agilidade de execução e soluções logísticas integradas.",
  valores: [
    { title: "Transparência Absoluta", text: "Asseguramos clareza total em todas as cotações, orçamentos mecânicos, processos de aquisição e relatórios operacionais." },
    { title: "Rigor Logístico", text: "Pontualidade, coordenação firme de fornecedores e compromisso inabalável com prazos e entregas." },
    { title: "Cultura de Solução", text: "Não focamos no obstáculo. Nós gerimos a complexidade técnica e entregamos soluções práticas integradas." },
    { title: "Excelência de Serviço", text: "O mais alto padrão de atendimento personalizado, focado na conveniência, segurança e conforto dos utilizadores." },
    { title: "Inovação Operacional", text: "Sempre à procura de ferramentas modernas, rastreamento ativo e automação para melhorar a experiência dos nossos clientes." }
  ]
};

export const FAQS = [
  {
    question: "A SIG é uma oficina mecânica ou empresa de construção?",
    answer: "Não. A SIG, SA é uma empresa integrada de gestão operacional. Atuamos como o seu gestor exclusivo e ponto único de contacto, auditando orçamentos técnicos, coordenando e fiscalizando o trabalho de oficinas parceiras e especialistas devidamente licenciados, garantindo assim que recebe o melhor serviço, sem sobressaltos e sem ser enganado."
  },
  {
    question: "Como funciona a facilitação de compras internacionais?",
    answer: "Você indica-nos a peça, material ou produto que deseja. Nós pesquisamos através dos nossos canais internacionais e locais moçambicanos, negociamos o melhor preço, emitimos a proposta integrada englobando todos os encargos logísticos e, após a aprovação, recolhemos e transportamos com segurança até ao seu local designado."
  },
  {
    question: "Posso utilizar as salas de reuniões ou escritórios por apenas algumas horas?",
    answer: "Sim, absolutamente. O nosso Day Offices e Business Hub foi construído com flexibilidade no seu cerne. Pode reservar uma sala de reunião moderna ou uma estação de trabalho plug-and-play por hora, meio dia, dia inteiro, ou subscrever planos mensais convenientes."
  },
  {
    question: "Com que tipo de parceiros a SIG trabalha?",
    answer: "Trabalhamos exclusivamente com prestadores de serviços certificados, oficinas auto de prestígio com técnicos qualificados, transportadoras licenciadas e seguradoras conceituadas, todos sob constante avaliação operacional de qualidade da nossa equipa."
  }
];

export function getLocaleFromPathname(pathname) {
  if (!pathname) return "en";
  const normalized = pathname.toLowerCase();
  if (/^\/pt(-br)?($|\/)/.test(normalized)) {
    return "pt";
  }
  if (/^\/es($|\/)/.test(normalized)) {
    return "es";
  }
  return "en";
}

export const navCopy = {
  en: {
    home: "Home",
    about: "About Us",
    services: "Services",
    emergingMarkets: "Emerging Markets",
    marketStrategy: "Market Strategy",
    strategicAlliances: "M&A / Strategic Alliances",
    contractManagement: "Contract Management",
    ourPresence: "Our Presence",
    blog: "Blog",
    ourTeam: "Our Team",
    contactUs: "Contact Us",
    admin: "Admin",
    menu: "Menu",
    close: "Close",
    tagline: "We help you build your international growth",
  },
  pt: {
    home: "Início",
    about: "Sobre Nós",
    services: "Serviços",
    emergingMarkets: "Mercados Emergentes",
    marketStrategy: "Estratégia de Mercado",
    strategicAlliances: "M&A / Alianças Estratégicas",
    contractManagement: "Gestão de Contratos",
    ourPresence: "Nossa Presença",
    blog: "Blog",
    ourTeam: "Nossa Equipe",
    contactUs: "Contato",
    admin: "Admin",
    menu: "Menu",
    close: "Fechar",
    tagline: "Ajudamos você a construir seu crescimento internacional",
  },
  es: {
    home: "Inicio",
    about: "Sobre Nosotros",
    services: "Servicios",
    emergingMarkets: "Mercados Emergentes",
    marketStrategy: "Estrategia de Mercado",
    strategicAlliances: "M&A / Alianzas Estratégicas",
    contractManagement: "Gestión de Contratos",
    ourPresence: "Nuestra Presencia",
    blog: "Blog",
    ourTeam: "Nuestro Equipo",
    contactUs: "Contacto",
    admin: "Admin",
    menu: "Menú",
    close: "Cerrar",
    tagline: "Le ayudamos a construir su crecimiento internacional",
  },
};

export const homeCopy = {
  en: {
    heroTitle1: "We help you build",
    heroTitle2: "your international",
    heroTitle3: "growth",
    heroLede:
      "The Jai Group is a Global Management Consulting Firm in India that provides Business, Strategy and Boutique Consulting for companies across various sectors.",
    ctaContact: "Contact Us",
    ctaJourney: "India to Latin America",
    whereToGrow: "Where do you want to grow?",
    southAmerica: "South America",
    centralAmericaCarib: "Central America & Caribbean",
    india: "India",
    unitedStates: "United States",
    brazil: "Brazil",
    spain: "Spain",
    mexico: "Mexico",
    permOffices: "Permanent Offices",
    partnerNetwork: "Partner Network",
    loadingMap: "Loading map…",
    stats: [
      { num: "~20", label: "years in market entry, deal-making and international operations" },
      { num: "4", label: "Permanent Offices: Chennai, São Paulo, Mexico City, Silicon Valley" },
      { num: "5", label: "Partner Network regions: South America, Central America, Caribbean, Turkey, South Africa" },
      { num: "3", label: "Latin American, US and Indian client bases" },
    ],
    mission: "Our mission is to help clients grow by leveraging globalization, independent of their starting point.",
    capabilitiesKicker: "How We Help Companies",
    capabilitiesTitle: "Capabilities built around cross-border expansion.",
    capabilitiesSubtitle:
      "Five ways we help clients enter new geographies, build alliances and manage ongoing operations.",
    services: [
      {
        num: "01",
        title: "Market Entry & Setup",
        subtitle: "Strategy Consulting",
        tag: "Opportunity Scan",
        desc: "We analyze and prioritize new market opportunities, guide immersive visits, synthesize findings and run deep-dive studies for robust market entry.",
      },
      {
        num: "02",
        title: "M&A and Strategic Alliances",
        subtitle: "Cross-Border Deals",
        tag: "Strategic Alliances",
        desc: "Deal-making across borders: identifying acquisition targets and alliance partners, and connecting emerging-market capital with high-potential opportunities.",
      },
      {
        num: "03",
        title: "Contract Management",
        subtitle: "Local Operations",
        tag: "Country Management",
        desc: "Country management for clients entering a new geography: we run local operations, sales, marketing, logistics, talent acquisition and regulatory compliance.",
      },
      {
        num: "04",
        title: "Digital Marketing",
        subtitle: "Demand Generation",
        tag: "Market Visibility",
        desc: "Building your brand’s visibility and demand in the new market, ensuring local customers and distribution channel partners can find and trust you from day one.",
      },
      {
        num: "05",
        title: "Emerging Markets",
        subtitle: "Opportunity Scan",
        tag: "Feasibility Analysis",
        desc: "A structured scan of emerging markets to identify where your products, services or capital have the highest probability of success before you invest.",
      },
    ],
    kolamKicker: "Guiding Principle",
    kolamQuote:
      "“The right market is only the beginning. The right strategy, relationships, and execution create the difference.”",
    roles: [
      {
        tag: "Consulting",
        title: "Consultants",
        desc: "Market entry and strategy work: analysing and prioritising new market opportunities, guiding immersive visits and deep-dive studies, and designing the go-to-market approach.",
      },
      {
        tag: "Managing",
        title: "Managers",
        desc: "Country management for clients entering a new geography: we run local operations, sales, marketing, logistics, talent acquisition and regulatory compliance on your behalf.",
      },
      {
        tag: "Deal making",
        title: "Deal makers",
        desc: "Mergers, acquisitions and strategic alliances, and connecting emerging-market capital with the right opportunities across key corridors.",
      },
    ],
    accelKicker: "LATAM Accelerator",
    accelTitle: "A faster route into Latin America.",
    accelDesc:
      "Given the strength of our experience in Latin America and our presence in Silicon Valley, we have an internal accelerator for promising technology companies to quickly build up scale.",
    accelNote: "We take up a limited number of companies every year.",
    accelCta: "Apply to the Accelerator",
    corridorKicker: "Our Presence",
    corridorTitle: "One team on both sides of the corridor.",
    corridorDesc:
      "A lot of our work supports Indian companies exploring Latin American markets. Some of our work also involves Brazilian companies looking to establish a presence in India.",
    indiaHeading: "India: Ancient Continuity, Emerging Powerhouse",
    indiaDesc:
      "The Jai Group operates from the south Indian city of Chennai, the hub for automotive, information technology and manufacturing, with a great continuity of tradition.",
    indiaSubHeading: "Chennai: Strategic Gateway",
    indiaSubDesc:
      "Our India operations anchor cross-border market entry, strategic alliances, sourcing, and outbound expansion across the Latin American corridor.",
    latamHeading: "Latin America, Central America & the Caribbean",
    latamPlace: "São Paulo · Mexico City · Partner Network",
    latamDesc:
      "Our Brazil office in São Paulo anchors our Latin American work, helping Indian and US companies explore the region and set up base.",
    latamSubHeading: "Mexico: A Manufacturing Powerhouse",
    latamSubDesc:
      "The Jai Group operates in Mexico with partners who work under our brand, largely focused on pharmaceuticals, life sciences, and automotive sectors.",
    clients: "Our Clients",
    hear: "Hear from our Customers",
    testimonials: [
      {
        quote:
          "The Jai Group gave us deep clarity on the regulatory and competitive landscape in Brazil, shaving at least 18 months off our expansion timeline.",
        author: "Director of International Business",
        company: "Leading Indian Automotive Component Manufacturer",
      },
      {
        quote:
          "Their bilingual team in São Paulo and Chennai bridged every cultural and commercial gap. They don't just advise; they execute hands-on.",
        author: "Chief Executive Officer",
        company: "Brazilian Agrochemical Multinational",
      },
      {
        quote:
          "Finding the right joint venture partner in Latin America was daunting until The Jai Group structured the alliance with precision.",
        author: "Head of Corporate Strategy",
        company: "Global Healthcare Enterprise",
      },
    ],
  },
  pt: {
    heroTitle1: "Ajudamos você a construir",
    heroTitle2: "seu crescimento",
    heroTitle3: "internacional",
    heroLede:
      "O Jai Group é uma consultoria de gestão global sediada na Índia e nas Américas, especializada em estratégia, expansão de mercado e assessoria boutique para empresas em diversos setores.",
    ctaContact: "Fale Conosco",
    ctaJourney: "Índia para a América Latina",
    whereToGrow: "Onde você deseja crescer?",
    southAmerica: "América do Sul",
    centralAmericaCarib: "América Central e Caribe",
    india: "Índia",
    unitedStates: "Estados Unidos",
    brazil: "Brasil",
    spain: "Espanha",
    mexico: "México",
    permOffices: "Escritórios Permanentes",
    partnerNetwork: "Rede de Parceiros",
    loadingMap: "Carregando mapa…",
    stats: [
      { num: "~20", label: "anos em entrada no mercado, negociações e operações internacionais" },
      { num: "4", label: "Escritórios Permanentes: Chennai, São Paulo, Cidade do México, Vale do Silício" },
      { num: "5", label: "Regiões da Rede: América do Sul, América Central, Caribe, Turquia, África do Sul" },
      { num: "3", label: "Bases de clientes na América Latina, EUA e Índia" },
    ],
    mission: "Nossa missão é ajudar os clientes a crescer aproveitando a globalização, independentemente do ponto de partida.",
    capabilitiesKicker: "Como Ajudamos Empresas",
    capabilitiesTitle: "Capacidades desenvolvidas para a expansão internacional.",
    capabilitiesSubtitle:
      "Cinco maneiras pelas quais ajudamos clientes a entrar em novas geografias, construir alianças e gerenciar operações contínuas.",
    services: [
      {
        num: "01",
        title: "Entrada no Mercado",
        subtitle: "Consultoria Estratégica",
        tag: "Diagnóstico de Oportunidades",
        desc: "Analisamos e priorizamos novas oportunidades de mercado, conduzimos visitas de imersão e desenvolvemos estudos aprofundados para uma entrada segura.",
      },
      {
        num: "02",
        title: "M&A e Alianças Estratégicas",
        subtitle: "Transações Internacionais",
        tag: "Alianças Estratégicas",
        desc: "Negociações além das fronteiras: identificação de alvos de aquisição e parceiros, conectando capital de mercados emergentes a grandes oportunidades.",
      },
      {
        num: "03",
        title: "Gestão de Contratos",
        subtitle: "Operações Locais",
        tag: "Gestão de País",
        desc: "Gestão completa de país para empresas que entram em uma nova geografia: vendas, logística, atração de talentos e conformidade regulatória.",
      },
      {
        num: "04",
        title: "Marketing Digital",
        subtitle: "Geração de Demanda",
        tag: "Visibilidade Regional",
        desc: "Construção de autoridade e demanda no novo mercado, garantindo que clientes locais e canais de distribuição encontrem e confiem na sua marca.",
      },
      {
        num: "05",
        title: "Mercados Emergentes",
        subtitle: "Varredura de Oportunidades",
        tag: "Estudos de Viabilidade",
        desc: "Uma análise estruturada de mercados emergentes para identificar onde seus produtos, serviços ou capital têm a maior probabilidade de sucesso.",
      },
    ],
    kolamKicker: "Princípio Orientador",
    kolamQuote:
      "“O mercado certo é apenas o começo. A estratégia, os relacionamentos e a execução certos fazem a diferença.”",
    roles: [
      {
        tag: "Consultoria",
        title: "Consultores",
        desc: "Estratégia e entrada no mercado: analisando e priorizando oportunidades, coordenando visitas imersivas e desenhando planos de go-to-market.",
      },
      {
        tag: "Gestão",
        title: "Gestores",
        desc: "Gestão no país de destino: operamos vendas, marketing, logística, recrutamento e conformidade técnica e jurídica em seu nome.",
      },
      {
        tag: "Negociações",
        title: "Negociadores",
        desc: "Fusões, aquisições e alianças estratégicas, conectando investidores e empresas nos principais corredores globais.",
      },
    ],
    accelKicker: "Aceleradora LATAM",
    accelTitle: "Uma rota acelerada para a América Latina.",
    accelDesc:
      "Combinando nossa sólida experiência na América Latina com a presença no Vale do Silício, mantemos uma aceleradora interna para empresas de tecnologia escalarem rapidamente.",
    accelNote: "Aceitamos um número seleto de empresas a cada ano.",
    accelCta: "Inscreva-se na Aceleradora",
    corridorKicker: "Nossa Presença",
    corridorTitle: "Uma equipe presente em ambos os lados do corredor.",
    corridorDesc:
      "Grande parte do nosso trabalho apoia empresas indianas expandindo para a América Latina, assim como empresas brasileiras que buscam atuação na Índia.",
    indiaHeading: "Índia: Continuidade Milenar, Potência Emergente",
    indiaDesc:
      "O Jai Group atua a partir de Chennai, o centro de manufatura, tecnologia e automotivo do sul da Índia, com forte tradição e inovação.",
    indiaSubHeading: "Chennai: Portal Estratégico",
    indiaSubDesc:
      "Nossa base indiana lidera a entrada de mercado, alianças estratégicas, sourcing e expansão para o corredor latino-americano.",
    latamHeading: "América Latina, América Central e Caribe",
    latamPlace: "São Paulo · Cidade do México · Rede de Parceiros",
    latamDesc:
      "Nosso escritório no Brasil em São Paulo ancora o trabalho latino-americano, auxiliando empresas internacionais a estruturar sua presença.",
    latamSubHeading: "México: Potência Industrial",
    latamSubDesc:
      "Atuamos no México com parceiros dedicados, principalmente nos setores farmacêutico, ciências da vida e indústria automotiva.",
    clients: "Nossos Clientes",
    hear: "Depoimentos de Clientes",
    testimonials: [
      {
        quote:
          "O Jai Group nos deu clareza total sobre o cenário regulatório e concorrencial no Brasil, encurtando nosso cronograma de expansão em pelo menos 18 meses.",
        author: "Diretor de Negócios Internacionais",
        company: "Grande Fabricante Indiano de Autopeças",
      },
      {
        quote:
          "Sua equipe bilíngue em São Paulo e Chennai eliminou todas as barreiras culturais e comerciais. Eles não apenas aconselham, eles executam na prática.",
        author: "Diretor Executivo (CEO)",
        company: "Multinacional Brasileira do Setor Agroquímico",
      },
      {
        quote:
          "Encontrar o parceiro certo para joint venture na América Latina parecia um desafio intransponível até o Jai Group estruturar a aliança com precisão.",
        author: "Diretor de Estratégia Corporativa",
        company: "Empresa Global de Saúde",
      },
    ],
  },
  es: {
    heroTitle1: "Le ayudamos a construir",
    heroTitle2: "su crecimiento",
    heroTitle3: "internacional",
    heroLede:
      "The Jai Group es una firma global de consultoría de gestión en la India y las Américas que brinda asesoría de negocios, estrategia y boutique para empresas en diversos sectores.",
    ctaContact: "Contáctenos",
    ctaJourney: "India a América Latina",
    whereToGrow: "¿Dónde desea crecer?",
    southAmerica: "América del Sur",
    centralAmericaCarib: "América Central y el Caribe",
    india: "India",
    unitedStates: "Estados Unidos",
    brazil: "Brasil",
    spain: "España",
    mexico: "México",
    permOffices: "Oficinas Permanentes",
    partnerNetwork: "Red de Socios",
    loadingMap: "Cargando mapa…",
    stats: [
      { num: "~20", label: "años en ingreso a mercados, acuerdos y operaciones internacionales" },
      { num: "4", label: "Oficinas Permanentes: Chennai, São Paulo, Ciudad de México, Silicon Valley" },
      { num: "5", label: "Regiones de Red de Socios: América del Sur, América Central, Caribe, Turquía, Sudáfrica" },
      { num: "3", label: "Bases de clientes en América Latina, EE. UU. e India" },
    ],
    mission: "Nuestra misión es ayudar a los clientes a crecer aprovechando la globalización, sin importar su punto de partida.",
    capabilitiesKicker: "Cómo Ayudamos a las Empresas",
    capabilitiesTitle: "Capacidades diseñadas para la expansión internacional.",
    capabilitiesSubtitle:
      "Cinco formas en que ayudamos a clientes a ingresar a nuevas geografías, forjar alianzas y gestionar operaciones continuas.",
    services: [
      {
        num: "01",
        title: "Ingreso al Mercado",
        subtitle: "Consultoría Estratégica",
        tag: "Escaneo de Oportunidades",
        desc: "Analizamos y priorizamos oportunidades de mercado, guiamos visitas de inmersión y realizamos estudios profundos para un ingreso comercial exitoso.",
      },
      {
        num: "02",
        title: "M&A y Alianzas Estratégicas",
        subtitle: "Transacciones Transfronterizas",
        tag: "Alianzas Estratégicas",
        desc: "Negociaciones internacionales: búsqueda de objetivos de adquisición y socios de alianza, uniendo capital de mercados emergentes con grandes oportunidades.",
      },
      {
        num: "03",
        title: "Gestión de Contratos",
        subtitle: "Operaciones Locales",
        tag: "Gestión en el País",
        desc: "Gestión integral de país para empresas que ingresan a una nueva geografía: ventas locales, logística, reclutamiento y cumplimiento regulatorio.",
      },
      {
        num: "04",
        title: "Marketing Digital",
        subtitle: "Generación de Demanda",
        tag: "Visibilidad Regional",
        desc: "Construcción de visibilidad de marca y demanda en el nuevo mercado, asegurando que clientes y distribuidores locales confíen en su propuesta.",
      },
      {
        num: "05",
        title: "Mercados Emergentes",
        subtitle: "Escaneo de Oportunidades",
        tag: "Estudios de Factibilidad",
        desc: "Un escaneo estructurado de mercados emergentes para identificar dónde sus productos, servicios o capital tienen la mayor probabilidad de éxito.",
      },
    ],
    kolamKicker: "Principio Orientador",
    kolamQuote:
      "“El mercado correcto es solo el comienzo. La estrategia, las relaciones y la ejecución correctas marcan la diferencia.”",
    roles: [
      {
        tag: "Consultoría",
        title: "Consultores",
        desc: "Trabajo de ingreso y estrategia: análisis de mercado, visitas de inmersión técnica y formulación de planes de salida al mercado.",
      },
      {
        tag: "Gestión",
        title: "Gestores",
        desc: "Gestión de país: lideramos ventas locales, marketing, logística, talento y cumplimiento normativo en su nombre.",
      },
      {
        tag: "Negociaciones",
        title: "Negociadores",
        desc: "Fusiones, adquisiciones y alianzas estratégicas, vinculando capital y socios en corredores estratégicos mundiales.",
      },
    ],
    accelKicker: "Aceleradora LATAM",
    accelTitle: "Una ruta rápida hacia América Latina.",
    accelDesc:
      "Gracias a nuestra experiencia consolidada en América Latina y presencia en Silicon Valley, operamos una aceleradora interna para escalar empresas tecnológicas.",
    accelNote: "Aceptamos un número limitado de empresas cada año.",
    accelCta: "Postular a la Aceleradora",
    corridorKicker: "Nuestra Presencia",
    corridorTitle: "Un equipo en ambos lados del corredor.",
    corridorDesc:
      "Gran parte de nuestro trabajo apoya a empresas indias que exploran mercados latinoamericanos, así como a firmas brasileñas e hispanas que buscan presencia en India.",
    indiaHeading: "India: Continuidad Histórica, Potencia Emergente",
    indiaDesc:
      "The Jai Group opera desde Chennai, el epicentro industrial, tecnológico y automotriz del sur de India.",
    indiaSubHeading: "Chennai: Puerta Estratégica",
    indiaSubDesc:
      "Nuestras operaciones en India respaldan el ingreso al mercado, alianzas de fabricación y expansión hacia el corredor latinoamericano.",
    latamHeading: "América Latina, América Central y el Caribe",
    latamPlace: "São Paulo · Ciudad de México · Red de Socios",
    latamDesc:
      "Nuestra sede brasileña en São Paulo lidera la labor en América Latina, ayudando a multinacionales a establecerse y operar con éxito.",
    latamSubHeading: "México: Potencia Manufacturera",
    latamSubDesc:
      "Operamos en México con socios especializados en farmacéutica, ciencias de la vida y el sector automotriz.",
    clients: "Nuestros Clientes",
    hear: "Lo que dicen nuestros clientes",
    testimonials: [
      {
        quote:
          "The Jai Group nos brindó una claridad total sobre el marco regulatorio y competitivo en Brasil, ahorrándonos al menos 18 meses de expansión.",
        author: "Director de Negocios Internacionales",
        company: "Fabricante Líder Indio de Componentes Automotrices",
      },
      {
        quote:
          "Su equipo bilingüe en São Paulo y Chennai superó cualquier brecha cultural y comercial. No solo asesoran; ejecutan sobre el terreno.",
        author: "Director Ejecutivo (CEO)",
        company: "Multinacional Brasileña de Agroquímicos",
      },
      {
        quote:
          "Encontrar el socio de joint venture ideal en América Latina parecía inalcanzable hasta que The Jai Group estructuró la alianza con rigor.",
        author: "Director de Estrategia Corporativa",
        company: "Empresa Global del Sector Salud",
      },
    ],
  },
};

export const aboutCopy = {
  en: {
    banner: "About Us",
    crumbsHome: "Home",
    crumbsAbout: "About Us",
    kicker: "The Jai Group Story",
    heading: "A boutique international growth advisory connecting high-potential markets.",
    intro: [
      "The Jai Group is a boutique international growth advisory firm with a presence across the Americas and India. We help companies enter new markets, build strategic partnerships, and create sustainable international growth.",
      "Combining market intelligence, global relationships, local expertise, and technology, we provide the capabilities businesses need to navigate new markets with greater speed, confidence, and efficiency. We work with companies of different sizes and across industries, helping them identify the right opportunities and develop practical strategies for international expansion.",
      "“The right market is only the beginning. The right strategy, relationships, and execution create the difference.”",
      "From market entry and business development to strategic partnerships, investments, and local execution, we help companies identify opportunities, minimize risk, and turn international ambitions into measurable results. Our approach combines strategic thinking with hands-on execution, enabling businesses to build a strong and sustainable presence in new markets.",
      "With offices and teams in São Paulo, Mexico City, Silicon Valley, and Chennai, and an expanding presence across Latin America, The Jai Group connects businesses with the markets, resources, partners, and opportunities they need to grow globally.",
    ],
    valuesTitle: "Our Values",
    valuesKicker: "What Guides Us",
    values: [
      {
        title: "End Product Quality",
        body: "Analytical rigor with a high degree of objectivity: We do not make recommendations that are not clearly thought-out and backed by facts and rigorous analysis.",
      },
      {
        title: "Practicality and Focus",
        body: "Focus on the practical needs of entrepreneurs: All our analyses are results-focused. At the same time, we know what will best serve our clients' needs and will always conform to their requirements.",
      },
      {
        title: "Value Delivered",
        body: "Ensure that the client actually gets value for money, affordable cost, and implementation help.",
      },
      {
        title: "Give the Best of the Firm to Our Clients",
        body: "Contacts and credentials that will open doors around the world. Go beyond our brief to ensure client success.",
      },
      {
        title: "Mutual Respect for All Our Stakeholders",
        body: "Stakeholders form the basis for the success of a business. Therefore, we value and respect all our stakeholders, including our employees and partners, so as to create an organization with which everybody wants to work.",
      },
    ],
  },
  pt: {
    banner: "Sobre Nós",
    crumbsHome: "Início",
    crumbsAbout: "Sobre Nós",
    kicker: "A História do Jai Group",
    heading: "Uma consultoria boutique de crescimento internacional conectando mercados de alto potencial.",
    intro: [
      "O Jai Group é uma consultoria boutique de crescimento internacional com presença nas Américas e na Índia. Ajudamos empresas a entrar em novos mercados, construir parcerias estratégicas e criar um crescimento internacional sustentável.",
      "Combinando inteligência de mercado, relacionamentos globais, experiência local e tecnologia, fornecemos os recursos necessários para navegar em novos mercados com mais velocidade, confiança e eficiência. Trabalhamos com empresas de diferentes portes e setores, ajudando-as a identificar as oportunidades certas e a desenvolver estratégias práticas de expansão internacional.",
      "“O mercado certo é apenas o começo. A estratégia, os relacionamentos e a execução certos fazem a diferença.”",
      "Desde a entrada no mercado e desenvolvimento de negócios até parcerias estratégicas, investimentos e execução local, ajudamos as empresas a identificar oportunidades, minimizar riscos e transformar ambições internacionais em resultados mensuráveis.",
      "Com escritórios e equipes em São Paulo, Cidade do México, Vale do Silício e Chennai, e uma presença em expansão em toda a América Latina, o Jai Group conecta empresas com os mercados, recursos, parceiros e oportunidades necessários para crescer globalmente.",
    ],
    valuesTitle: "Nossos Valores",
    valuesKicker: "O Que Nos Guia",
    values: [
      {
        title: "Qualidade do Produto Final",
        body: "Rigor analítico com alto grau de objetividade: não fazemos recomendações que não estejam claramente pensadas e apoiadas por fatos e análise rigorosa.",
      },
      {
        title: "Praticidade e Foco",
        body: "Foco nas necessidades práticas dos empreendedores: todas as nossas análises são orientadas a resultados e sempre atendem às exigências dos clientes.",
      },
      {
        title: "Valor Entregue",
        body: "Garantimos que o cliente obtenha valor pelo dinheiro, com custo acessível e apoio na implementação.",
      },
      {
        title: "Oferecer o Melhor da Firma aos Clientes",
        body: "Contatos e credenciais que abrem portas ao redor do mundo. Vamos além do escopo para garantir o sucesso do cliente.",
      },
      {
        title: "Respeito Mútuo com Todos os Stakeholders",
        body: "Os stakeholders são a base do sucesso dos negócios. Por isso, valorizamos e respeitamos todos os envolvidos, incluindo colaboradores e parceiros.",
      },
    ],
  },
  es: {
    banner: "Sobre Nosotros",
    crumbsHome: "Inicio",
    crumbsAbout: "Sobre Nosotros",
    kicker: "La Historia de The Jai Group",
    heading: "Una asesoría boutique de crecimiento internacional que conecta mercados de alto potencial.",
    intro: [
      "The Jai Group es una firma boutique internacional de asesoría de crecimiento con presencia en las Américas e India. Ayudamos a las empresas a ingresar a nuevos mercados, construir asociaciones estratégicas y crear un crecimiento internacional sostenible.",
      "Combinando inteligencia de mercado, relaciones globales, experiencia local y tecnología, brindamos las capacidades que las empresas necesitan para navegar nuevos mercados con mayor velocidad, confianza y eficiencia.",
      "“El mercado correcto es sólo el comienzo. La estrategia, las relaciones y la ejecución correctas marcan la diferencia.”",
      "Desde la entrada al mercado y el desarrollo comercial hasta asociaciones estratégicas, inversiones y ejecución local, ayudamos a las empresas a identificar oportunidades, minimizar riesgos y transformar ambiciones internacionales en resultados tangibles.",
      "Con oficinas y equipos en São Paulo, Ciudad de México, Silicon Valley y Chennai, y una presencia en expansión en toda América Latina, The Jai Group conecta a las empresas con los mercados, recursos, socios y oportunidades que necesitan para crecer globalmente.",
    ],
    valuesTitle: "Nuestros Valores",
    valuesKicker: "Lo Que Nos Guía",
    values: [
      {
        title: "Calidad del Producto Final",
        body: "Rigor analítico con alto grado de objetividad: no hacemos recomendaciones que no estén claramente pensadas y respaldadas por hechos y análisis rigurosos.",
      },
      {
        title: "Practicidad y Enfoque",
        body: "Enfoque en las necesidades prácticas de los emprendedores: todos nuestros análisis están orientados a resultados y siempre responden a las necesidades del cliente.",
      },
      {
        title: "Valor Entregado",
        body: "Garantizamos que el cliente obtenga valor por su dinero, con costos accesibles y apoyo en la implementación.",
      },
      {
        title: "Dar lo Mejor de la Firma a Nuestros Clientes",
        body: "Contactos y credenciales que abren puertas en todo el mundo. Vamos más allá del alcance para asegurar el éxito del cliente.",
      },
      {
        title: "Respeto Mutuo con Todos Nuestros Stakeholders",
        body: "Los stakeholders son la base del éxito de una empresa. Por ello, valoramos y respetamos a todos nuestros involucrados, incluyendo empleados y socios.",
      },
    ],
  },
};

export const presenceCopy = {
  en: {
    banner: "Our Presence",
    crumbsHome: "Home",
    crumbsPresence: "Our Presence",
    badge: "Global Footprint & Corridors",
    heroHeading: "Our Presence Across Continents",
    heroLede:
      "The Jai Group facilitates the engagement of capital and technology with resources and markets across key growth corridors.",
    viewHubs: "View Regional Hubs",
    viewOffices: "Permanent Offices",
    hubsKicker: "Geographic Anchor Points",
    hubsHeading: "Connecting Markets, Resources, Capital & Technology",
    hubsIntro:
      "Our offices are strategically located in the world's most dynamic industrial hubs and innovation clusters:",
    officesKicker: "Direct Contact",
    officesHeading: "Permanent Offices & Regional Desks",
    officesSub: "Reach out directly to our leaders on the ground:",
    networkKicker: "Extended Global Reach",
    networkHeading: "Beyond Our Permanent Offices",
    networkDesc:
      "Our connections, vetted advisors, and market presence extend across South America (Colombia, Chile, Peru, Argentina), Central America & the Caribbean, Turkey, and South Africa.",
    ctaHeading: "Ready to Connect with Our Cross-Border Teams?",
    ctaSub:
      "Schedule a conversation with our local partners in São Paulo, Chennai, Mexico City, or Silicon Valley.",
    ctaButton: "Contact Our Regional Team",
    brazilHeading: "São Paulo: The Origins of the Jai Group Franchise",
    brazilP1:
      "Sao Paulo is the economic centre for South America and is the dynamic business capital of Brazil. If technology is represented by Silicon Valley in our network of offices, Brazil represents the promise of resources and markets and technology in agriculture, urbanisation and healthcare.",
    brazilP2:
      "Brazil controls huge agricultural, mineral and oil resources and is the gateway to resource-rich South America. It is a large market of 200+ million people and anchors the continent's industrial production.",
    usaHeading: "Silicon Valley: Technology Capital of the World",
    usaP1:
      "Silicon Valley is a leading centre for innovation and technology, driving forward digital transformation and venture scale worldwide.",
    usaP2:
      "The Jai Group was established in Silicon Valley in 2015 to understand, interpret and leverage technology trends for international enterprise clients.",
    mexicoHeading: "Mexico: A Manufacturing Powerhouse",
    mexicoP1:
      "Mexico has built an export industry based on manufacturing competitiveness, nearshoring advantages, and strategic trade corridors.",
    mexicoP2:
      "Our work in Mexico focuses on pharmaceuticals, life sciences, automotive manufacturing, and regional supply chain integration.",
    indiaHeading: "India: The Emerging Behemoth",
    indiaP1:
      "India is a global powerhouse of information technology, pharmaceutical manufacturing, automotive engineering, and consumer scale.",
    indiaP2:
      "The Jai Group operates from Chennai, the industrial hub for automotive, technology, and engineering, anchoring outbound trade into Latin America.",
  },
  pt: {
    banner: "Nossa Presença",
    crumbsHome: "Início",
    crumbsPresence: "Nossa Presença",
    badge: "Presença Global e Corredores",
    heroHeading: "Nossa Presença nos Continentes",
    heroLede:
      "O Jai Group conecta capital e tecnologia com recursos naturais e mercados consumidores nos corredores estratégicos mais promissores do mundo.",
    viewHubs: "Ver Polos Regionais",
    viewOffices: "Escritórios Permanentes",
    hubsKicker: "Âncoras Geográficas",
    hubsHeading: "Conectando Mercados, Recursos, Capital e Tecnologia",
    hubsIntro:
      "Nossos escritórios estão estrategicamente localizados nos principais polos industriais e centros de inovação do mundo:",
    officesKicker: "Contato Direto",
    officesHeading: "Escritórios Permanentes e Desks Regionais",
    officesSub: "Fale diretamente com nossas lideranças locais:",
    networkKicker: "Alcance Global Expandido",
    networkHeading: "Além dos Nossos Escritórios Permanentes",
    networkDesc:
      "Nossas conexões, consultores credenciados e presença cobrem a América do Sul (Colômbia, Chile, Peru, Argentina), América Central e Caribe, Turquia e África do Sul.",
    ctaHeading: "Pronto para Conectar sua Empresa aos Nossos Polos?",
    ctaSub:
      "Agende uma reunião estratégica com nossos sócios em São Paulo, Chennai, Cidade do México ou Vale do Silício.",
    ctaButton: "Falar com a Equipe Regional",
    brazilHeading: "São Paulo: As Origens da Franquia Jai Group",
    brazilP1:
      "São Paulo é o coração econômico da América do Sul e a capital dos negócios no Brasil. Representa a força do agronegócio, recursos naturais, serviços e o maior mercado consumidor da região.",
    brazilP2:
      "O Brasil lidera a produção mineral e agrícola, sendo a principal porta de entrada para a América do Sul com mais de 200 milhões de habitantes.",
    usaHeading: "Vale do Silício: Capital Mundial da Tecnologia",
    usaP1:
      "O Vale do Silício é o principal ecossistema de inovação e venture capital do planeta, impulsionando a transformação tecnológica global.",
    usaP2:
      "O Jai Group atua no Vale do Silício desde 2015, conectando startups de tecnologia e fundos com oportunidades de expansão em mercados emergentes.",
    mexicoHeading: "México: Potência Industrial e Nearshoring",
    mexicoP1:
      "O México consolidou uma base exportadora de alta competitividade com localização geográfica privilegiada e tratados de livre comércio.",
    mexicoP2:
      "Nossa atuação no México prioriza as indústrias farmacêutica, ciências da vida, automotiva e integração de cadeias de suprimentos.",
    indiaHeading: "Índia: Potência Emergente Global",
    indiaP1:
      "A Índia desponta como uma das três maiores economias globais, destacando-se em tecnologia da informação, manufatura farmacêutica e engenharia.",
    indiaP2:
      "Operamos a partir de Chennai, o polo industrial e automotivo do sul da Índia, conectando empresas ao corredor latino-americano.",
  },
  es: {
    banner: "Nuestra Presencia",
    crumbsHome: "Inicio",
    crumbsPresence: "Nuestra Presencia",
    badge: "Huella Global y Corredores",
    heroHeading: "Nuestra Presencia en Continentes",
    heroLede:
      "The Jai Group facilita la articulación de capital y tecnología con recursos y mercados en los corredores de mayor crecimiento mundial.",
    viewHubs: "Ver Polos Regionales",
    viewOffices: "Oficinas Permanentes",
    hubsKicker: "Puntos de Anclaje Geográfico",
    hubsHeading: "Conectando Mercados, Recursos, Capital y Tecnología",
    hubsIntro:
      "Nuestras oficinas se ubican estratégicamente en los centros industriales y clústeres de innovación más dinámicos:",
    officesKicker: "Contacto Directo",
    officesHeading: "Oficinas Permanentes y Sedes Regionales",
    officesSub: "Comuníquese directamente con nuestros líderes locales:",
    networkKicker: "Alcance Global Extendido",
    networkHeading: "Más Allá de Nuestras Oficinas Permanentes",
    networkDesc:
      "Nuestras alianzas y presencia se extienden por América del Sur (Colombia, Chile, Perú, Argentina), América Central y el Caribe, Turquía y Sudáfrica.",
    ctaHeading: "¿Listo para Conectar con Nuestros Equipos Transfronterizos?",
    ctaSub:
      "Programe una reunión de trabajo con nuestros socios en São Paulo, Chennai, Ciudad de México o Silicon Valley.",
    ctaButton: "Contactar al Equipo Regional",
    brazilHeading: "São Paulo: El Origen de The Jai Group",
    brazilP1:
      "São Paulo es el motor económico de Sudamérica y el centro de negocios de Brasil, ofreciendo inmensas oportunidades en agroindustria, industria y servicios.",
    brazilP2:
      "Brasil posee inmensos recursos agrícolas y minerales, representando un mercado de más de 200 millones de consumidores y la entrada clave al cono sur.",
    usaHeading: "Silicon Valley: Capital Mundial de la Tecnología",
    usaP1:
      "Silicon Valley lidera el desarrollo tecnológico y la inversión de capital de riesgo para la nueva economía digital.",
    usaP2:
      "The Jai Group opera en Silicon Valley desde 2015, facilitando la internacionalización de tecnológicas hacia mercados emergentes.",
    mexicoHeading: "México: Potencia Manufacturera",
    mexicoP1:
      "México ha construido un clúster exportador sobresaliente impulsado por la competitividad industrial y el nearshoring.",
    mexicoP2:
      "Nuestra labor en México se concentra en ciencias de la salud, farmacéutica y componentes automotrices.",
    indiaHeading: "India: El Gigante Emergente",
    indiaP1:
      "India se proyecta como una de las mayores economías del siglo XXI, liderando en software, ciencias biológicas e ingeniería avanzada.",
    indiaP2:
      "Operamos desde Chennai, el núcleo manufacturero del sur indio, facilitando alianzas con América Latina.",
  },
};

export const contactCopy = {
  en: {
    banner: "Contact Us",
    crumbsHome: "Home",
    crumbsContact: "Contact Us",
    getInTouch: "Get in touch",
    subheading: "Have questions about market entry, cross-border partnerships, or expanding into Latin America or India?",
    success: "Thanks for reaching out — our partner team will get back to you shortly.",
    presence: "Our Presence",
    placeholders: {
      name: "Your Name",
      email: "Your Email Address",
      company: "Company Name",
      corridor: "Target Corridor / Market",
      subject: "Subject",
      message: "Tell us about your expansion goals or project…",
    },
    send: "Send Message",
    sending: "Sending…",
    countryLabels: {
      brazil: "Brazil",
      usa: "USA",
      india: "India",
      mexico: "Mexico",
    },
  },
  pt: {
    banner: "Fale Conosco",
    crumbsHome: "Início",
    crumbsContact: "Contato",
    getInTouch: "Entre em contato",
    subheading: "Tem dúvidas sobre entrada no mercado, parcerias internacionais ou expansão entre o Brasil, América Latina e a Índia?",
    success: "Obrigado pelo contato — nossa equipe de sócios retornará em breve.",
    presence: "Nossa Presença",
    placeholders: {
      name: "Seu Nome Completo",
      email: "Seu E-mail Corporativo",
      company: "Nome da Empresa",
      corridor: "Corredor ou Mercado de Interesse",
      subject: "Assunto",
      message: "Conte-nos sobre seus objetivos de expansão ou projeto…",
    },
    send: "Enviar Mensagem",
    sending: "Enviando…",
    countryLabels: {
      brazil: "Brasil",
      usa: "EUA",
      india: "Índia",
      mexico: "México",
    },
  },
  es: {
    banner: "Contáctenos",
    crumbsHome: "Inicio",
    crumbsContact: "Contacto",
    getInTouch: "Póngase en contacto",
    subheading: "¿Tiene preguntas sobre ingreso al mercado, alianzas comerciales o expansión entre América Latina e India?",
    success: "Gracias por escribirnos — nuestro equipo de socios se comunicará con usted en breve.",
    presence: "Nuestra Presencia",
    placeholders: {
      name: "Su Nombre Completo",
      email: "Su Correo Corporativo",
      company: "Nombre de su Empresa",
      corridor: "Corredor o Mercado de Interés",
      subject: "Asunto",
      message: "Cuéntenos sobre sus metas de internacionalización o proyecto…",
    },
    send: "Enviar Mensaje",
    sending: "Enviando…",
    countryLabels: {
      brazil: "Brasil",
      usa: "EE. UU.",
      india: "India",
      mexico: "México",
    },
  },
};

export const blogCopy = {
  en: {
    badge: "Insights & Perspectives",
    title: "The Jai Group Intelligence & Blog",
    subtitle:
      "Strategic playbooks, trade data, and actionable cross-border insights from our senior partners across the Americas and India.",
    searchPlaceholder: "Search articles by title, author, market, or keyword...",
    uploadButton: "+ Upload New Blog",
    allCategories: "All Articles",
    readTimeSuffix: "min read",
    readArticle: "Read Article",
    backToBlog: "← Back to All Articles",
    publishedOn: "Published on",
    byAuthor: "By",
    shareArticle: "Share this article:",
    linkCopied: "Link copied to clipboard!",
    noResults: "No articles found matching your search. Try different keywords or browse all categories.",
    modalTitle: "Upload / Publish New Blog Post",
    modalSubtitle: "Add a new perspective, case study, or trade briefing to The Jai Group knowledge hub.",
    tabWrite: "Write & Details",
    tabPreview: "Live Preview",
    fieldTitle: "Post Title *",
    fieldTitlePlaceholder: "e.g., Expanding from India to Brazil: 5 Critical Regulatory Lessons",
    fieldCategory: "Category / Track *",
    fieldAuthor: "Author Name & Title *",
    fieldAuthorPlaceholder: "e.g., Rakesh Vaidyanathan — Managing Partner",
    fieldImage: "Featured Cover Image",
    uploadImageFile: "Upload Local Image (JPEG, PNG, WebP)",
    orImageUrl: "Or paste an image URL",
    imagePreviewLabel: "Selected Image Preview",
    fieldReadTime: "Reading Time (e.g., 5 min read)",
    fieldSummary: "Summary / Executive Excerpt *",
    fieldSummaryPlaceholder: "Provide a 1-2 sentence overview for the card preview...",
    fieldContent: "Full Article Content (Markdown / Formatted) *",
    fieldContentPlaceholder: "Write the article body here. Supports ## Headings, bullet points, quotes, and paragraphs...",
    fieldTags: "Tags (comma-separated)",
    fieldTagsPlaceholder: "e.g., Brazil, India, Market Entry, Tariffs, Agrotech",
    btnPublish: "Publish Blog Post",
    btnExportJson: "Export as JSON",
    btnImportJson: "Import from JSON file",
    btnCancel: "Cancel",
    postPublishedSuccess: "Blog post published successfully!",
    confirmDelete: "Are you sure you want to delete this post?",
    allFormats: "All Formats",
    formatPost: "Article Post",
    formatPdf: "PDF Report",
    formatDocument: "Document",
    fieldFormat: "Publication Format *",
    uploadPdfFile: "Click to upload a PDF file (.pdf, max 10 MB)",
    uploadDocFile: "Click to upload a document (.doc, .docx, .ppt, .pptx, .xls, .xlsx, .txt, .md, max 10 MB)",
    optionalNotes: "Executive Notes / Commentary (Optional)",
    viewPdf: "Open PDF",
    downloadFile: "Download File",
    openNewTab: "Open in New Tab",
  },
  pt: {
    badge: "Insights e Perspectivas",
    title: "Blog e Inteligência de Mercado",
    subtitle:
      "Artigos estratégicos, relatórios de comércio exterior e análises práticas elaboradas por nossos sócios nas Américas e na Índia.",
    searchPlaceholder: "Pesquisar artigos por título, autor, mercado ou palavra-chave...",
    uploadButton: "+ Publicar Novo Artigo",
    allCategories: "Todos os Artigos",
    readTimeSuffix: "min de leitura",
    readArticle: "Ler Artigo Completo",
    backToBlog: "← Voltar para Todos os Artigos",
    publishedOn: "Publicado em",
    byAuthor: "Por",
    shareArticle: "Compartilhar este artigo:",
    linkCopied: "Link copiado para a área de transferência!",
    noResults: "Nenhum artigo encontrado para a pesquisa. Tente palavras-chave diferentes.",
    modalTitle: "Publicar / Upload de Novo Artigo",
    modalSubtitle: "Adicione um novo estudo de caso, artigo ou boletim comercial ao portal do Jai Group.",
    tabWrite: "Escrever e Detalhes",
    tabPreview: "Visualização Prévia",
    fieldTitle: "Título do Artigo *",
    fieldTitlePlaceholder: "ex.: Da Índia ao Brasil: 5 Lições Regulatórias Cruciais para Expansão",
    fieldCategory: "Categoria / Eixo *",
    fieldAuthor: "Nome e Cargo do Autor *",
    fieldAuthorPlaceholder: "ex.: Giancarlo Oliveira — Sócio Brasil",
    fieldImage: "Imagem de Capa",
    uploadImageFile: "Fazer upload de imagem do seu computador",
    orImageUrl: "Ou cole uma URL de imagem",
    imagePreviewLabel: "Pré-visualização da imagem",
    fieldReadTime: "Tempo estimado (ex.: 5 min de leitura)",
    fieldSummary: "Resumo / Resumo Executivo *",
    fieldSummaryPlaceholder: "Uma síntese de 1 a 2 frases para o card de destaque...",
    fieldContent: "Conteúdo Completo do Artigo *",
    fieldContentPlaceholder: "Digite o texto do artigo. Suporta títulos (##), listas, citações e parágrafos...",
    fieldTags: "Tags (separadas por vírgula)",
    fieldTagsPlaceholder: "ex.: Brasil, Índia, Agronegócio, M&A, Regulatório",
    btnPublish: "Publicar Artigo",
    btnExportJson: "Exportar em JSON",
    btnImportJson: "Importar arquivo JSON",
    btnCancel: "Cancelar",
    postPublishedSuccess: "Artigo publicado com sucesso!",
    confirmDelete: "Tem certeza de que deseja excluir este artigo?",
    allFormats: "Todos os Formatos",
    formatPost: "Artigo",
    formatPdf: "Relatório PDF",
    formatDocument: "Documento",
    fieldFormat: "Formato da Publicação *",
    uploadPdfFile: "Clique para enviar um arquivo PDF (.pdf, máx. 10 MB)",
    uploadDocFile: "Clique para enviar um documento (.doc, .docx, .ppt, .pptx, .xls, .xlsx, .txt, .md, máx. 10 MB)",
    optionalNotes: "Notas Executivas / Comentários (Opcional)",
    viewPdf: "Abrir PDF",
    downloadFile: "Baixar Arquivo",
    openNewTab: "Abrir em Nova Aba",
  },
  es: {
    badge: "Perspectivas e Inteligencia",
    title: "Blog y Análisis Global The Jai Group",
    subtitle:
      "Guías estratégicas, datos comerciales y lecciones prácticas de expansión elaboradas por nuestros socios en las Américas e India.",
    searchPlaceholder: "Buscar artículos por título, autor, país o palabra clave...",
    uploadButton: "+ Publicar Nuevo Artículo",
    allCategories: "Todos los Artículos",
    readTimeSuffix: "min de lectura",
    readArticle: "Leer Artículo Completo",
    backToBlog: "← Volver a Todos los Artículos",
    publishedOn: "Publicado el",
    byAuthor: "Por",
    shareArticle: "Compartir este artículo:",
    linkCopied: "¡Enlace copiado al portapapeles!",
    noResults: "No se encontraron artículos con esa búsqueda. Pruebe con otros términos.",
    modalTitle: "Publicar / Cargar Nuevo Artículo",
    modalSubtitle: "Agregue un nuevo artículo, caso de éxito o reporte al centro de conocimiento The Jai Group.",
    tabWrite: "Redacción y Datos",
    tabPreview: "Vista Previa",
    fieldTitle: "Título del Artículo *",
    fieldTitlePlaceholder: "ej.: Expansión entre India y América Latina: Oportunidades y Retos en 2026",
    fieldCategory: "Categoría / Tema *",
    fieldAuthor: "Autor y Cargo *",
    fieldAuthorPlaceholder: "ej.: Rakesh Vaidyanathan — Socio Director",
    fieldImage: "Imagen de Portada",
    uploadImageFile: "Cargar imagen desde su equipo",
    orImageUrl: "O pegue la URL de una imagen",
    imagePreviewLabel: "Vista previa de imagen",
    fieldReadTime: "Tiempo estimado (ej.: 6 min de lectura)",
    fieldSummary: "Resumen Ejecutivo *",
    fieldSummaryPlaceholder: "Breve síntesis de 1-2 oraciones para la tarjeta del artículo...",
    fieldContent: "Contenido Completo del Artículo *",
    fieldContentPlaceholder: "Escriba aquí el cuerpo del artículo. Permite subtítulos (##), listas y citas...",
    fieldTags: "Etiquetas (separadas por coma)",
    fieldTagsPlaceholder: "ej.: México, India, Nearshoring, Farma, M&A",
    btnPublish: "Publicar Artículo",
    btnExportJson: "Exportar como JSON",
    btnImportJson: "Importar archivo JSON",
    btnCancel: "Cancelar",
    postPublishedSuccess: "¡Artículo publicado con éxito!",
    confirmDelete: "¿Está seguro de eliminar este artículo?",
    allFormats: "Todos los Formatos",
    formatPost: "Artículo",
    formatPdf: "Informe PDF",
    formatDocument: "Documento",
    fieldFormat: "Formato de Publicación *",
    uploadPdfFile: "Haga clic para cargar un archivo PDF (.pdf, máx. 10 MB)",
    uploadDocFile: "Haga clic para cargar un documento (.doc, .docx, .ppt, .pptx, .xls, .xlsx, .txt, .md, máx. 10 MB)",
    optionalNotes: "Notas Ejecutivas / Comentarios (Opcional)",
    viewPdf: "Abrir PDF",
    downloadFile: "Descargar Archivo",
    openNewTab: "Abrir en Nueva Pestaña",
  },
};

export const commonCopy = {
  en: {
    english: "English",
    portuguese: "Portuguese (Brazil)",
    spanish: "Spanish",
    brazil: "Brazil",
    spain: "Spain",
    allServices: "All Services",
    backToTop: "Back to top ↑",
    company: "Company",
    rights: "All rights reserved.",
  },
  pt: {
    english: "Inglês",
    portuguese: "Português (Brasil)",
    spanish: "Espanhol",
    brazil: "Brasil",
    spain: "Espanha",
    allServices: "Todos os Serviços",
    backToTop: "Voltar ao topo ↑",
    company: "Empresa",
    rights: "Todos os direitos reservados.",
  },
  es: {
    english: "Inglés",
    portuguese: "Portugués (Brasil)",
    spanish: "Español",
    brazil: "Brasil",
    spain: "España",
    allServices: "Todos los Servicios",
    backToTop: "Volver arriba ↑",
    company: "Compañía",
    rights: "Todos los derechos reservados.",
  },
};

export const translations = {
  nav: navCopy,
  home: homeCopy,
  about: aboutCopy,
  presence: presenceCopy,
  contact: contactCopy,
  blog: blogCopy,
  common: commonCopy,
};

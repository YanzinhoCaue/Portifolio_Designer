// ===============================
// Mini CMS local de projetos
// Para adicionar projeto: inclua um novo objeto no array `projects`.
// ===============================
const getPreviewImage = (url, width = 1400) => `https://image.thum.io/get/width/${width}/noanimate/${encodeURIComponent(url)}`;

const projects = [
  {
    title: "Krin Tech Home",
    description: "Página institucional com foco em posicionamento digital, visual tecnológico e apresentação de soluções.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://krin.tech/home.html", 1200),
    images: [
      getPreviewImage("https://krin.tech/home.html", 1400),
      getPreviewImage("https://krin.tech/home.html", 1800)
    ],
    link: "https://krin.tech/home.html",
    featured: true
  },
  {
    title: "Dream Experience",
    description: "Experiência web com estética moderna e narrativa visual para marca pessoal.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://dream.yancaue.me/", 1200),
    images: [
      getPreviewImage("https://dream.yancaue.me/", 1400),
      getPreviewImage("https://dream.yancaue.me/", 1800)
    ],
    link: "https://dream.yancaue.me/",
    featured: true
  },
  {
    title: "iMenuFlow Login",
    description: "Interface de autenticação com abordagem limpa e estrutura orientada a produto digital.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://imenuflow.krin.tech/login", 1200),
    images: [
      getPreviewImage("https://imenuflow.krin.tech/login", 1400),
      getPreviewImage("https://imenuflow.krin.tech/login", 1800)
    ],
    link: "https://imenuflow.krin.tech/login",
    featured: false
  },
  {
    title: "Eazy Scraper Landing Page",
    description: "Landing page de produto com foco em conversão, proposta clara e visual futurista.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1200),
    images: [
      getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1400),
      getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1800)
    ],
    link: "https://yancaue.me/eazy_scraper_landpage/",
    featured: true
  },
  {
    title: "Eazy Mail Landing Page",
    description: "Página comercial para solução de e-mail com estrutura de oferta e identidade visual consistente.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1200),
    images: [
      getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1400),
      getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1800)
    ],
    link: "https://yancaue.me/eazy_mail_landpage/",
    featured: true
  },
  {
    title: "Próximo Projeto",
    description: "Novo case em produção com foco em UI premium e performance. Em breve.",
    category: "Web Designer",
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80"
    ],
    link: "about:blank",
    featured: false,
    comingSoon: true
  }
];

const featuredCarouselItems = [
  {
    id: "reze",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Reze.png?updatedAt=1796122452180",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Reze.png?updatedAt=1796122556928",
    title: "Reze"
  },
  {
    id: "no-18",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/No.18.png?updatedAt=1796122452184",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/No.18.png?updatedAt=1796122556894",
    title: "No.18"
  },
  {
    id: "mikasa",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Mikasa.png?updatedAt=1796122452278",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Mikasa.png?updatedAt=1796122556601",
    title: "Mikasa"
  },
  {
    id: "mina-ashido",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Mina%20Ashido.png?updatedAt=1796122452199",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Mina%20Ashido.png?updatedAt=1796122555549",
    title: "Mina Ashido"
  },
  {
    id: "lucy-elfien",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Lucy%20Elfien.png?updatedAt=1796122452126",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Lucy%20Elfien.png?updatedAt=1796122555034",
    title: "Lucy Elfien"
  },
  {
    id: "nezuko",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Nezuko.png?updatedAt=1796122452141",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Nezuko.png?updatedAt=1796122556838",
    title: "Nezuko"
  },
  {
    id: "shinobu",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Shinobu.png?updatedAt=1796122452129",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Shinobu.png?updatedAt=1796122556723",
    title: "Shinobu"
  },
  {
    id: "konan",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Konan.png?updatedAt=1796122452220",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Konan.png?updatedAt=1796122554744",
    title: "Konan"
  },
  {
    id: "motoko",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Motoko.png?updatedAt=1796122452094",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Motoko.png?updatedAt=1796122556987",
    title: "Motoko"
  },
  {
    id: "tsunade",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Tsunade.png?updatedAt=1796122452076",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Tsunade.png?updatedAt=1796122556659",
    title: "Tsunade"
  },
  {
    id: "uraraka",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Uraraka.png?updatedAt=1796122452025",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Uraraka.png?updatedAt=1796122556654",
    title: "Uraraka"
  },
  {
    id: "velma",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Velma.png?updatedAt=1796122452010",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Velma.png?updatedAt=1796122556833",
    title: "Velma"
  },
  {
    id: "maomao",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/MaoMao.png?updatedAt=1796122451356",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/MaoMao.png?updatedAt=1796122556919",
    title: "MaoMao"
  },
  {
    id: "cheelai",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Cheelai.png?updatedAt=1796122451247",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Cheelai.png?updatedAt=1796122554120",
    title: "Cheelai"
  },
  {
    id: "karin-uzumaki",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Karin%20Uzumaki.png?updatedAt=1796122450648",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Karin%20Uzumaki.png?updatedAt=1796122555105",
    title: "Karin Uzumaki"
  },
  {
    id: "ashley",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Ashley.png?updatedAt=1796122448256",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Ashley.png?updatedAt=1796122554246",
    title: "Ashley"
  },
  {
    id: "emma-frost",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Emma%20Frost.png?updatedAt=1796122448241",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Emma%20Frost.png?updatedAt=1796122554793",
    title: "Emma Frost"
  },
  {
    id: "enfermeira-joy",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Enfermeira%20Joy.png?updatedAt=1796122447863",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Enfermeira%20Joy.png?updatedAt=1796122555712",
    title: "Enfermeira Joy"
  },
  {
    id: "himiko-toga",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Himiko%20Toga.png?updatedAt=1796122447545",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Himiko%20Toga.png?updatedAt=1796122554723",
    title: "Himiko Toga"
  },
  {
    id: "aqua",
    sketch: "https://ik.imagekit.io/yancaue/Conceitual/Esbo%C3%A7o/Aqua.png?updatedAt=1796122447348",
    digital: "https://ik.imagekit.io/yancaue/Conceitual/Digitalizados/Aqua.png?updatedAt=1796122553971",
    title: "Aqua"
  }
];

const socialMediaGalleryItems = [
  {
    title: "Milkshake de Mirtilo — Purple Mood",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Milkshake%20de%20Mirtilo%20Purple%20Mood.png?updatedAt=1796223976914",
    caption: "Uma composição cremosa que combina sabor, cor e uma atmosfera marcante."
  },
  {
    title: "Tên Hype Motion — Mova Diferente",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/T%C3%AAn%20Hype%20Motion_%20Mova%20Diferente.png?updatedAt=1796223976895",
    caption: "Energia e movimento em uma campanha criada para destacar a identidade da marca."
  },
  {
    title: "Arquitetura Monolith ao Entardecer",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Arquitetura%20Monolith%20ao%20Entardecer.png?updatedAt=1796223976921",
    caption: "Luz e arquitetura se encontram em uma peça de atmosfera sofisticada."
  },
  {
    title: "VOLT Racing — Silêncio, Potência, Domínio",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/VOLT%20Racing_%20Sil%C3%AAncio,%20Pot%C3%AAncia,%20Dom%C3%ADnio.png?updatedAt=1796223976893",
    caption: "Uma direção visual intensa para comunicar potência e precisão."
  },
  {
    title: "Laranja Energética Refrescante em Splash",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Laranja%20Energ%C3%A9tica%20Refrescante%20em%20Splash.png?updatedAt=1796223976807",
    caption: "Cor, frescor e energia reunidos em uma composição dinâmica."
  },
  {
    title: "Explosão de Sabor Vortex Burger",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Explos%C3%A3o%20de%20Sabor%20Vortex%20Burger.png?updatedAt=1796223976874",
    caption: "Uma peça apetitosa que coloca o produto no centro da experiência."
  },
  {
    title: "Pizza em Chamas com Queijo Derretido",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Pizza%20em%20Chamas%20com%20Queijo%20Derretido.png?updatedAt=1796223975821",
    caption: "Texturas e calor visual para uma campanha cheia de sabor."
  },
  {
    title: "Amor que Nutre — Cuidado Premium Pet",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Amor%20que%20nutre_%20cuidado%20premium%20pet.png?updatedAt=1796223975817",
    caption: "Uma comunicação acolhedora que valoriza o cuidado com os pets."
  },
  {
    title: "Pôster Luxuoso de Sérum Facial AURA",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/P%C3%B4ster%20Luxuoso%20de%20S%C3%A9rum%20Facial%20AURA.png?updatedAt=1796223975768",
    caption: "Estética premium para apresentar o produto com elegância."
  },
  {
    title: "Experiência NAMI — Arte em Cada Peça",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Experi%C3%AAncia%20NAMI_%20Arte%20em%20Cada%20Pe%C3%A7a.png?updatedAt=1796223975704",
    caption: "Uma narrativa visual que transforma cada peça em parte da experiência."
  },
  {
    title: "Elegância em Cada Detalhe",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Eleg%C3%A2ncia%20em%20Cada%20Detalhe.png?updatedAt=1796223975592",
    caption: "Composição refinada com foco nos detalhes e na sofisticação."
  },
  {
    title: "Pixel Arena — Level Up do Setup",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Pixel%20Arena_%20Level%20Up%20do%20Setup.png?updatedAt=1796223975217",
    caption: "Uma linguagem gamer vibrante para destacar o setup."
  },
  {
    title: "Chronos X — Domine Seu Tempo",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Chronos%20X_%20Domine%20Seu%20Tempo.png?updatedAt=1796223975160",
    caption: "Design marcante para um produto que dita o ritmo."
  },
  {
    title: "Fones NEXUS com Halo Neon",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Fones%20NEXUS%20com%20Halo%20Neon.png?updatedAt=1796223974499",
    caption: "Luz neon e tecnologia em uma peça de impacto."
  },
  {
    title: "Experiência Black Origin — Do Grão à Xícara",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/Experi%C3%AAncia%20Black%20Origin_%20Do%20Gr%C3%A3o%20%C3%A0%20X%C3%ADcara.png?updatedAt=1796223974244",
    caption: "Uma identidade visual que acompanha a jornada do café."
  },
  {
    title: "Anúncio Luxuoso de Perfume Noir 09",
    image: "https://ik.imagekit.io/yancaue/Social%20Medial/An%C3%BAncio%20Luxuoso%20de%20Perfume%20Noir%2009.png?updatedAt=1796223972621",
    caption: "Uma apresentação elegante para uma fragrância de presença."
  }
];

const photographyGalleryItems = [
  {
    title: "Morpheus Macau — Arquitetura Futurista Noturna",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Morpheus%20Macau_%20Arquitetura%20Futurista%20Noturna.png?updatedAt=1796224215154",
    caption: "Linhas esculturais e luzes noturnas destacam a arquitetura de Macau."
  },
  {
    title: "Horizonte Iluminado de Haeundae",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Horizonte%20Iluminado%20de%20Haeundae.png?updatedAt=1796224215086",
    caption: "Um horizonte costeiro iluminado que une cidade e mar."
  },
  {
    title: "Jardins Futuristas sob o Céu de Singapura",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Jardins%20Futuristas%20sob%20o%20C%C3%A9u%20de%20Singapura.png?updatedAt=1796224215193",
    caption: "Natureza e arquitetura futurista formam uma paisagem urbana singular."
  },
  {
    title: "Travessia Neon em Shibuya à Noite",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Travessia%20Neon%20em%20Shibuya%20%C3%A0%20Noite.png?updatedAt=1796224215037",
    caption: "O movimento de Shibuya ganha vida entre luzes e reflexos noturnos."
  },
  {
    title: "Torres Futuristas à Beira-Mar",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Torres%20Futuristas%20%C3%A0%20Beira-Mar.png?updatedAt=1796224214967",
    caption: "Torres contemporâneas emolduradas pela paisagem costeira."
  },
  {
    title: "Horizonte de Hong Kong ao Entardecer",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Horizonte%20de%20Hong%20Kong%20ao%20Entardecer.png?updatedAt=1796224214948",
    caption: "A silhueta de Hong Kong recebe os tons quentes do entardecer."
  },
  {
    title: "Taipei Noturna sob Luzes Neon",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Taipei%20noturna%20sob%20luzes%20neon.png?updatedAt=1796224214922",
    caption: "Uma paisagem urbana vibrante sob o brilho dos letreiros neon."
  },
  {
    title: "Praça Futurista entre Arranha-céus Iluminados",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Pra%C3%A7a%20Futurista%20entre%20Arranha-c%C3%A9us%20Iluminados.png?updatedAt=1796224214915",
    caption: "Uma praça monumental cercada por edifícios de luz e formas modernas."
  },
  {
    title: "Horizonte Neon de Xangai",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Horizonte%20Neon%20de%20Xangai.png?updatedAt=1796224214922",
    caption: "O horizonte de Xangai em uma composição de cores e luzes intensas."
  },
  {
    title: "Museu Geométrico sob a Luz Solar",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Museu%20Geom%C3%A9trico%20Sob%20a%20Luz%20Solar.png?updatedAt=1796224214871",
    caption: "Formas geométricas e luz natural revelam a arquitetura do museu."
  },
  {
    title: "Passeio Noturno à Beira-Mar em Odaiba",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Passeio%20Noturno%20%C3%A0%20Beira-Mar%20em%20Odaiba.png?updatedAt=1796224214895",
    caption: "Uma caminhada noturna acompanhada pelas luzes da baía de Odaiba."
  },
  {
    title: "Museu do Futuro ao Entardecer em Dubai",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Museu%20do%20Futuro%20ao%20Entardecer%20em%20Dubai.png?updatedAt=1796224214772",
    caption: "A arquitetura icônica do museu emoldurada pela luz do entardecer."
  },
  {
    title: "Complexo Futurista Galaxy SOHO ao Entardecer",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Complexo%20futurista%20Galaxy%20SOHO%20ao%20entardecer.png?updatedAt=1796224214705",
    caption: "Curvas contínuas e volumes futuristas sob a luz dourada."
  },
  {
    title: "Praça Futurista ao Entardecer",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Pra%C3%A7a%20Futurista%20ao%20Entardecer.png?updatedAt=1796224214688",
    caption: "Uma praça urbana banhada pela luz suave do fim de tarde."
  },
  {
    title: "Distrito Financeiro sob Luzes e Reflexos",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Distrito%20Financeiro%20Sob%20Luzes%20e%20Reflexos.png?updatedAt=1796224214384",
    caption: "Reflexos e fachadas iluminadas compõem a cena do distrito financeiro."
  },
  {
    title: "Horizonte de Hong Kong ao Entardecer (1)",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Horizonte%20de%20Hong%20Kong%20ao%20Entardecer%20(1).png?updatedAt=1796224214216",
    caption: "Uma segunda vista do horizonte de Hong Kong em luz de fim de tarde."
  },
  {
    title: "Arranha-céus Futuristas sobre o Rio Luminous",
    image: "https://ik.imagekit.io/yancaue/Fotografias/Arranha-c%C3%A9us%20futuristas%20sobre%20o%20rio%20luminous.png?updatedAt=1796224212670",
    caption: "Arranha-céus futuristas se refletem nas águas do rio."
  }
];

const fashionDesignGalleryItems = [
  {
    title: "Retrato Glamouroso entre Flores Lilás",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20Glamouroso%20entre%20Flores%20Lil%C3%A1s.png?updatedAt=1796236188122",
    caption: "Um retrato elegante emoldurado por flores em tons suaves de lilás."
  },
  {
    title: "Retrato Dourado em Vestido de Crochê",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20dourado%20em%20vestido%20de%20croch%C3%AA.png?updatedAt=1796235223066",
    caption: "Textura artesanal e luz dourada em uma composição sofisticada."
  },
  {
    title: "Editorial Urbano em Jeans Vintage",
    image: "https://ik.imagekit.io/yancaue/Moda/Editorial%20urbano%20em%20jeans%20vintage.png?updatedAt=1796235222263",
    caption: "Uma leitura contemporânea do jeans com atitude urbana e vintage."
  },
  {
    title: "Retrato Futurista em Cromo Prateado",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20Futurista%20em%20Cromo%20Prateado.png?updatedAt=1796235221600",
    caption: "Brilho metálico e styling futurista em uma imagem de alto impacto."
  },
  {
    title: "Retrato Cyberpunk sob Luz Neon em Tóquio",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20Cyberpunk%20Sob%20Luz%20Neon%20em%20T%C3%B3quio.png?updatedAt=1796235220136",
    caption: "Moda e estética cyberpunk em uma cena urbana iluminada por neon."
  },
  {
    title: "Ciberpunk Neon nas Ruas de Tóquio",
    image: "https://ik.imagekit.io/yancaue/Moda/Ciberpunk%20Neon%20nas%20Ruas%20de%20T%C3%B3quio.png?updatedAt=1796235219992",
    caption: "Uma atmosfera noturna vibrante com referências futuristas de Tóquio."
  },
  {
    title: "Elegância Floral à Beira-Mar",
    image: "https://ik.imagekit.io/yancaue/Moda/Eleg%C3%A2ncia%20Floral%20%C3%A0%20Beira-Mar.png?updatedAt=1796235211270",
    caption: "Estampa floral e cenário costeiro em uma composição leve e elegante."
  },
  {
    title: "Retrato Editorial em Tons Terrosos Elegantes",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20editorial%20em%20tons%20terrosos%20elegantes.png?updatedAt=1796235203268",
    caption: "Tons terrosos criam uma paleta sofisticada para este retrato editorial."
  },
  {
    title: "Retrato Editorial em Tons de Vinho",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20Editorial%20em%20Tons%20de%20Vinho.png?updatedAt=1796235200693",
    caption: "Uma paleta profunda de vinho dá presença e elegância ao editorial."
  },
  {
    title: "Editorial Neon com Bolsa Magenta",
    image: "https://ik.imagekit.io/yancaue/Moda/Editorial%20Neon%20com%20Bolsa%20Magenta.png?updatedAt=1796235200710",
    caption: "Acessório magenta e iluminação neon conduzem o destaque visual."
  },
  {
    title: "Elegância Mediterrânea em Tons Neutros",
    image: "https://ik.imagekit.io/yancaue/Moda/Eleg%C3%A2ncia%20Mediterr%C3%A2nea%20em%20Tons%20Neutros.png?updatedAt=1796235199923",
    caption: "Tons neutros e referências mediterrâneas em um visual atemporal."
  },
  {
    title: "Retrato Editorial em Tons Terrosos",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20editorial%20em%20tons%20terrosos.png?updatedAt=1796235193346",
    caption: "Uma composição editorial de tons naturais e contrastes sutis."
  },
  {
    title: "Editorial Vogue em Mansão Europeia",
    image: "https://ik.imagekit.io/yancaue/Moda/Editorial%20Vogue%20em%20Mans%C3%A3o%20Europeia.png?updatedAt=1796235182121",
    caption: "Uma ambientação clássica dá ao editorial uma atmosfera luxuosa."
  },
  {
    title: "Estilo Atlético em Azul Vibrante",
    image: "https://ik.imagekit.io/yancaue/Moda/Estilo%20atl%C3%A9tico%20em%20azul%20vibrante.png?updatedAt=1796235181022",
    caption: "Azul vibrante e energia esportiva em uma proposta contemporânea."
  },
  {
    title: "Retrato Fashion em Arquitetura Clássica",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20fashion%20em%20arquitetura%20cl%C3%A1ssica.png?updatedAt=1796235179105",
    caption: "Moda e arquitetura clássica se encontram em uma composição refinada."
  },
  {
    title: "Retrato Fashion em Teal com Atitude",
    image: "https://ik.imagekit.io/yancaue/Moda/Retrato%20Fashion%20em%20Teal%20com%20Atitude.png?updatedAt=1796235171926",
    caption: "Tons teal e pose marcante definem a personalidade deste retrato."
  },
  {
    title: "Glamour Escultural em Vermelho Profundo",
    image: "https://ik.imagekit.io/yancaue/Moda/Glamour%20Escultural%20em%20Vermelho%20Profundo.png?updatedAt=1796235131467",
    caption: "Silhueta escultural e vermelho intenso em uma produção dramática."
  },
  {
    title: "Editorial Fashion em Rosa Vibrante",
    image: "https://ik.imagekit.io/yancaue/Moda/Editorial%20fashion%20em%20rosa%20vibrante.png?updatedAt=1796235107200",
    caption: "Uma paleta rosa vibrante para um editorial cheio de expressão."
  }
];

const printsGalleryItems = [
  {
    title: "Pôster Técnico de Jersey Blue Lock",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20de%20Jersey%20Blue%20Lock.png?updatedAt=1796237300798",
    caption: "Uma proposta esportiva com apresentação técnica inspirada em Blue Lock."
  },
  {
    title: "Jersey Jujutsu Kaisen — Frente, Costas e Modelagem Técnica",
    image: "https://ik.imagekit.io/yancaue/Designes/Jersey%20Jujutsu%20Kaisen_%20Frente,%20Costas%20e%20Modelagem%20T%C3%A9cnica.png?updatedAt=1796237296674",
    caption: "Ficha visual da jersey com vistas completas e detalhes de modelagem."
  },
  {
    title: "Jersey One Piece e Molde de Costura",
    image: "https://ik.imagekit.io/yancaue/Designes/Jersey%20One%20Piece%20e%20Molde%20de%20Costura.png?updatedAt=1796237149073",
    caption: "Design de jersey acompanhado pela visualização do molde de costura."
  },
  {
    title: "Camisa Cósmica dos Cavaleiros do Zodíaco",
    image: "https://ik.imagekit.io/yancaue/Designes/Camisa%20C%C3%B3smica%20dos%20Cavaleiros%20do%20Zod%C3%ADaco.png?updatedAt=1796237148331",
    caption: "Uma composição cósmica que traduz o universo dos Cavaleiros do Zodíaco."
  },
  {
    title: "Jersey Tokyo Revengers — Noite Neon em Tóquio",
    image: "https://ik.imagekit.io/yancaue/Designes/Jersey%20Tokyo%20Revengers_%20Noite%20Neon%20em%20T%C3%B3quio.png?updatedAt=1796237147912",
    caption: "Referências urbanas e luzes neon dão ritmo à peça."
  },
  {
    title: "Pôster Técnico de Camisa Black Clover",
    image: "https://ik.imagekit.io/yancaue/Designes/Poster%20T%C3%A9cnico%20de%20Camisa%20Black%20Clover.png?updatedAt=1796237145077",
    caption: "Apresentação técnica de uma camisa inspirada no universo de Black Clover."
  },
  {
    title: "Mockup Técnico Attack on Titan — Levi e Tropa de Exploração",
    image: "https://ik.imagekit.io/yancaue/Designes/Mockup%20t%C3%A9cnico%20Attack%20on%20Titan_%20Levi%20e%20Tropa%20de%20Explora%C3%A7%C3%A3o.png?updatedAt=1796237144872",
    caption: "Mockup detalhado com referências à Tropa de Exploração."
  },
  {
    title: "Pôster Técnico de Camisa Dragon Ball",
    image: "https://ik.imagekit.io/yancaue/Designes/Poster%20T%C3%A9cnico%20de%20Camisa%20Dragon%20Ball.png?updatedAt=1796237143625",
    caption: "Uma proposta de camisa com identidade visual inspirada em Dragon Ball."
  },
  {
    title: "Pôster Técnico de Camisa Hunter × Hunter",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20de%20Camisa%20Hunter%20%C3%97%20Hunter.png?updatedAt=1796237140563",
    caption: "Detalhes da peça organizados em um pôster técnico temático."
  },
  {
    title: "Pôster Técnico de Camisa Sailor Moon",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20de%20Camisa%20Sailor%20Moon.png?updatedAt=1796237139332",
    caption: "Uma leitura fashion de Sailor Moon em formato de apresentação técnica."
  },
  {
    title: "Pôster Técnico de Camisa One Punch Man",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20de%20Camisa%20One%20Punch%20Man.png?updatedAt=1796237137514",
    caption: "Arte e especificações da camisa reunidas em uma composição dinâmica."
  },
  {
    title: "Mockup Técnico da Camisa UA — Heróis em Ação",
    image: "https://ik.imagekit.io/yancaue/Designes/Mockup%20t%C3%A9cnico%20da%20camisa%20UA_%20Her%C3%B3is%20em%20a%C3%A7%C3%A3o.png?updatedAt=1796237135533",
    caption: "Uma proposta de uniforme inspirada nos heróis da U.A."
  },
  {
    title: "Kit Técnico Chainsaw Man — Camisa de Futebol Anime",
    image: "https://ik.imagekit.io/yancaue/Designes/Kit%20T%C3%A9cnico%20Chainsaw%20Man_%20Camisa%20de%20Futebol%20Anime.png?updatedAt=1796237135367",
    caption: "Uma fusão de linguagem esportiva e referências de Chainsaw Man."
  },
  {
    title: "Camisas Naruto em Konoha",
    image: "https://ik.imagekit.io/yancaue/Designes/Camisas%20Naruto%20em%20Konoha.png?updatedAt=1796237129143",
    caption: "Uma coleção de camisas inspirada no universo de Konoha."
  },
  {
    title: "Pôster Demon Slayer com Uniformes Japoneses",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20Demon%20Slayer%20com%20Uniformes%20Japoneses.png?updatedAt=1796237122187",
    caption: "Uniformes e referências japonesas em uma composição temática."
  },
  {
    title: "Kit Spy × Family — Dossiê Secreto",
    image: "https://ik.imagekit.io/yancaue/Designes/Kit%20Spy%20%C3%97%20Family_%20Dossi%C3%AA%20Secreto.png?updatedAt=1796237120580",
    caption: "Uma apresentação de kit com clima de arquivo secreto."
  },
  {
    title: "Pôster Técnico de Jersey Bleach",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20de%20Jersey%20Bleach.png?updatedAt=1796237119086",
    caption: "Uma jersey temática apresentada com seus detalhes técnicos."
  },
  {
    title: "Pôster Técnico do Jersey EVA-01 Neon",
    image: "https://ik.imagekit.io/yancaue/Designes/P%C3%B4ster%20T%C3%A9cnico%20do%20Jersey%20EVA-01%20Neon.png?updatedAt=1796237112357",
    caption: "Contraste neon e referências de EVA-01 em uma peça esportiva."
  },
  {
    title: "Camisa One Piece — Modelo Técnico do Luffy",
    image: "https://ik.imagekit.io/yancaue/Designes/Camisa%20One%20Piece_%20Modelo%20T%C3%A9cnico%20do%20Luffy.png?updatedAt=1796237094959",
    caption: "Modelo técnico de camisa inspirado no capitão dos Chapéus de Palha."
  },
  {
    title: "Mockup Técnico de Camisa Death Note",
    image: "https://ik.imagekit.io/yancaue/Designes/Mockup%20T%C3%A9cnico%20de%20Camisa%20Death%20Note.png?updatedAt=1796237094228",
    caption: "Uma proposta de camisa com visual inspirado em Death Note."
  }
];

const brandIdentityGalleryItems = [
  {
    title: "Identidade Visual IRONCLAD — Engenharia em Alta Performance",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Visual%20IRONCLAD_%20Engenharia%20em%20Alta%20Performance.png?updatedAt=1796241156741",
    caption: "Uma identidade sólida que comunica engenharia, força e desempenho."
  },
  {
    title: "Apresentação de Marca Riviera Beachwear",
    image: "https://ik.imagekit.io/yancaue/Branding/Apresenta%C3%A7%C3%A3o%20de%20Marca%20Riviera%20Beachwear.png?updatedAt=1796241156727",
    caption: "Uma apresentação visual leve e elegante para uma marca de beachwear."
  },
  {
    title: "Moodboard Terra Nobre — Sabores Artesanais",
    image: "https://ik.imagekit.io/yancaue/Branding/Moodboard%20Terra%20Nobre_%20Sabores%20Artesanais.png?updatedAt=1796241156480",
    caption: "Referências e texturas que traduzem o caráter artesanal da marca."
  },
  {
    title: "Painel de Identidade Solara Resort",
    image: "https://ik.imagekit.io/yancaue/Branding/Painel%20de%20Identidade%20Solara%20Resort.png?updatedAt=1796241156501",
    caption: "Uma direção visual solar e acolhedora para a experiência do resort."
  },
  {
    title: "Identidade Visual PAW HOUSE — Pet Lifestyle",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Visual%20PAW%20HOUSE%20Pet%20Lifestyle.png?updatedAt=1796241156502",
    caption: "Uma identidade amigável e contemporânea para o universo pet."
  },
  {
    title: "Identidade Urbana KAIRO em Tóquio Noturna",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Urbana%20KAIRO%20em%20T%C3%B3quio%20Nocturna.png?updatedAt=1796241156571",
    caption: "Uma linguagem urbana inspirada na energia noturna de Tóquio."
  },
  {
    title: "Apresentação de Marca MOKKA Café Especial",
    image: "https://ik.imagekit.io/yancaue/Branding/Apresenta%C3%A7%C3%A3o%20de%20Marca%20MOKKA%20Caf%C3%A9%20Especial%E6%8A%95%E6%B3%A8%E5%B9%B3%E5%8F%B0.png?updatedAt=1796241156417",
    caption: "Uma apresentação de marca que celebra a experiência do café especial."
  },
  {
    title: "Branding Botânico BOTANIKA",
    image: "https://ik.imagekit.io/yancaue/Branding/Branding%20Bot%C3%A2nico%20BOTANIKA.png?updatedAt=1796241156556",
    caption: "Elementos botânicos dão forma a uma identidade natural e expressiva."
  },
  {
    title: "Painel de Marca CRUNCH — Snacks Saudáveis",
    image: "https://ik.imagekit.io/yancaue/Branding/Painel%20de%20Marca%20CRUNCH_%20Snacks%20Saud%C3%A1veis.png?updatedAt=1796241156472",
    caption: "Uma direção visual fresca e dinâmica para snacks saudáveis."
  },
  {
    title: "Moodboard de Identidade Visual MONO",
    image: "https://ik.imagekit.io/yancaue/Branding/Moodboard%20de%20Identidade%20Visual%20MONO.png?updatedAt=1796241156347",
    caption: "Formas e referências minimalistas organizam o universo visual MONO."
  },
  {
    title: "Identidade AUREON — Arquitetura e Interiores",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20AUREON_%20Arquitetura%20e%20Interiores.png?updatedAt=1796241156320",
    caption: "Uma identidade refinada para uma marca de arquitetura e interiores."
  },
  {
    title: "Identidade Neon do Universo Orbit",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Neon%20do%20Universo%20Orbit.png?updatedAt=1796241156145",
    caption: "Luz e referências espaciais compõem a personalidade de Orbit."
  },
  {
    title: "Identidade Neon da Nexus",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Neon%20da%20Nexus.png?updatedAt=1796241156091",
    caption: "Uma identidade digital de alto contraste para a marca Nexus."
  },
  {
    title: "Identidade Visual Vértice Financial Advisory",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Visual%20V%C3%A9rtice%20Financial%20Advisory.png?updatedAt=1796241156065",
    caption: "Sofisticação e clareza visual para uma consultoria financeira."
  },
  {
    title: "Identidade Luxuosa ASTRA Fine Jewelry",
    image: "https://ik.imagekit.io/yancaue/Branding/Identidade%20Luxuosa%20ASTRA%20Fine%20Jewelry.png?updatedAt=1796241156168",
    caption: "Uma direção elegante que valoriza o brilho e a exclusividade da joalheria."
  }
];

const vectorizationGalleryItems = [
  {
    title: "Infográfico Neon: Do Pixel ao Vetor",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Neon%20de%20Pixel%20a%20Vetor.png",
    caption: "Infográfico sobre vetorização com uma estética neon."
  },
  {
    title: "Infográfico Profissional: Pixel para Vetor",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Profissional_%20Pixel%20para%20Vetor.png",
    caption: "Uma apresentação visual do processo de pixel para vetor."
  },
  {
    title: "Do Pixel ao Vetor: Processo Profissional",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Do%20Pixel%20ao%20Vetor_%20Processo%20Profissional.png",
    caption: "Etapas do processo profissional de vetorização."
  },
  {
    title: "Pixel para Vetor: Vetorização Profissional",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20para%20Vetor_%20Vetoriza%C3%A7%C3%A3o%20Profissional.png",
    caption: "Estudo visual de vetorização profissional."
  },
  {
    title: "Anime: Infográfico Neon Pixel para Vetor",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Neon_%20Pixel%20para%20Vetor%20Anime.png",
    caption: "Vetorização apresentada em uma composição neon inspirada em anime."
  },
  {
    title: "Angewomon: Infográfico Neon Pixel para Vetor",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Neon_%20Pixel%20para%20Vetor%20da%20Angewomon.png",
    caption: "Estudo de vetorização de Angewomon em estilo neon."
  },
  {
    title: "Pixel to Vector: Vetorização Profissional",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Vetoriza%C3%A7%C3%A3o%20Profissional_%20Pixel%20to%20Vector.png",
    caption: "Apresentação do processo de pixel to vector."
  },
  {
    title: "Infográfico Pixel para Vetor em Ouro",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Pixel%20para%20Vetor%20em%20Ouro.png",
    caption: "Infográfico de vetorização com acabamento visual dourado."
  },
  {
    title: "Pixel para Vetor: Precisão Profissional (2)",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20para%20vetor_%20precis%C3%A3o%20profissional%20(2).png",
    caption: "Estudo de precisão no processo de vetorização."
  },
  {
    title: "Evangelion: Pixel to Vector",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20to%20Vector_%20Evangelion%20Neon%20Infogr%C3%A1fico.png",
    caption: "Infográfico de vetorização inspirado em Evangelion."
  },
  {
    title: "Pixel to Vector: Vetorização Neon Profissional",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20to%20Vector_%20Vetoriza%C3%A7%C3%A3o%20Neon%20Profissional.png",
    caption: "Processo de vetorização em uma composição neon."
  },
  {
    title: "Berserk: Infográfico Neon Pixel para Vetor",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Neon_%20Pixel%20para%20Vetor%20Berserk.png",
    caption: "Estudo de vetorização inspirado em Berserk, com visual neon."
  },
  {
    title: "Pixel para Vetor: Precisão Profissional (1)",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20para%20vetor_%20precis%C3%A3o%20profissional%20(1).png",
    caption: "Estudo de precisão no processo de vetorização."
  },
  {
    title: "Infográfico de Vetorização Profissional",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20de%20Vetoriza%C3%A7%C3%A3o%20Profissional.png",
    caption: "Uma visão geral do processo de vetorização profissional."
  },
  {
    title: "Infográfico Neon de Vetorização Mágica",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Infogr%C3%A1fico%20Neon%20de%20Vetoriza%C3%A7%C3%A3o%20M%C3%A1gica.png",
    caption: "Infográfico de vetorização com uma direção visual mágica e neon."
  },
  {
    title: "Reigen: Pixel para Vetor em Alta Precisão",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Pixel%20para%20Vetor_%20Reigen%20em%20Alta%20Precis%C3%A3o.png",
    caption: "Estudo de vetorização inspirado no personagem Reigen."
  },
  {
    title: "Vetorização Profissional: Pixel para Vector",
    image: "https://ik.imagekit.io/yancaue/Vetoriza%C3%A7%C3%A3o/Vetoriza%C3%A7%C3%A3o%20Profissional_%20Pixel%20para%20Vector.png",
    caption: "Apresentação do processo profissional de pixel para vetor."
  }
];

const projectsContainer = document.getElementById("projects-container");
const featuredCarousel = document.getElementById("featured-carousel");
const galleryGrid = document.getElementById("gallery-grid");
const photographyGrid = document.getElementById("photography-grid");
const fashionGrid = document.getElementById("fashion-grid");
const printsGrid = document.getElementById("prints-grid");
const brandIdentityGrid = document.getElementById("brand-identity-grid");
const vectorizationGrid = document.getElementById("vectorization-grid");
const year = document.getElementById("year");
const profileAvatar = document.getElementById("profile-avatar");
const homePortrait = document.getElementById("home-portrait");
const aboutTitle = document.getElementById("about-title");
const aboutBio = document.getElementById("about-bio");
const githubStats = document.getElementById("github-stats");
const contactPrimary = document.getElementById("contact-primary");
const linkGithub = document.getElementById("link-github");
const linkSite = document.getElementById("link-site");
const linkCompany = document.getElementById("link-company");
const linkWhatsapp = document.getElementById("link-whatsapp");
const linkCv = document.getElementById("link-cv");
const ctaContact = document.getElementById("cta-contact");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const compareModal = document.getElementById("compare-modal");
const compareModalClose = document.getElementById("compare-modal-close");
const compareStage = document.getElementById("compare-stage");
const compareBaseImage = document.getElementById("compare-base-image");
const compareOverlayImage = document.getElementById("compare-overlay-image");
const compareModalCaption = document.getElementById("compare-modal-caption");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const galleryNav = document.getElementById("gallery-nav");
const galleryToggle = document.getElementById("gallery-toggle");
const particleCanvas = document.getElementById("particle-bg");
const themeToggle = document.getElementById("theme-toggle");
const scrollProgress = document.getElementById("scroll-progress");
const briefForm = document.getElementById("brief-form");

const THEME_STORAGE_KEY = "portfolio-theme";

const githubProfileData = {
  name: "Yan Cauê",
  role: "Desenvolvedor Front-End",
  profileUrl: "https://github.com/YanzinhoCaue",
  avatarUrl: "https://avatars.githubusercontent.com/u/127339610?v=4",
  company: "krin.tech",
  companyUrl: "https://krin.tech",
  website: "https://yancaue.me",
  location: "Eloi Mendes - MG - Brasil",
  bio: "Desenvolvedor Front-End | Next.js, React, TypeScript | Styled Components, Tailwind, Jest | Ciência da Computação | Ex-gestor de TI (+250 usuários)",
  publicRepos: 40,
  followers: 33,
  following: 113
};

function populateGitHubData() {
  if (aboutTitle) {
    aboutTitle.textContent = `${githubProfileData.role} com mentalidade de produto`;
  }

  if (aboutBio) {
    aboutBio.textContent = githubProfileData.bio;
  }

  if (githubStats) {
    githubStats.textContent = `GitHub: ${githubProfileData.publicRepos} repositórios públicos • ${githubProfileData.followers} seguidores • ${githubProfileData.following} seguindo`;
  }

  if (contactPrimary) {
    contactPrimary.textContent = `${githubProfileData.location} • Disponível para freelas e projetos`;
  }

  if (profileAvatar) {
    profileAvatar.style.backgroundImage = `url(${githubProfileData.avatarUrl})`;
    profileAvatar.style.backgroundSize = "cover";
    profileAvatar.style.backgroundPosition = "center";
  }

  if (homePortrait) {
    homePortrait.style.backgroundImage = `url(${githubProfileData.avatarUrl})`;
  }

  if (linkGithub) linkGithub.href = githubProfileData.profileUrl;
  if (linkSite) linkSite.href = githubProfileData.website;
  if (linkCompany) {
    linkCompany.href = githubProfileData.companyUrl;
    linkCompany.textContent = githubProfileData.company;
  }
  if (linkWhatsapp) linkWhatsapp.href = "https://wa.me/5535997209703";
  if (linkCv) linkCv.href = "https://drive.google.com/uc?export=download&id=1pkhhmR7PhOkhNB4Z_cEJ18qMFdUmTJjf";
  if (ctaContact) ctaContact.href = githubProfileData.profileUrl;
}

function renderProjects() {
  projectsContainer.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    const buttonLabel = project.comingSoon ? "Em breve" : "Ver projeto";
    const buttonClass = project.comingSoon ? "btn btn-primary btn-disabled" : "btn btn-primary";
    const buttonAttributes = project.comingSoon
      ? 'aria-disabled="true" tabindex="-1"'
      : 'target="_blank" rel="noopener noreferrer"';

    card.innerHTML = `
      <div class="project-preview">
        <iframe
          src="${project.link}"
          title="Pré-visualização de ${project.title}"
          loading="lazy"
          scrolling="no"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div class="project-content">
        <p class="project-meta">${project.category}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p class="preview-note">Se a prévia não aparecer, abra no botão abaixo.</p>
        <a class="${buttonClass}" href="${project.link}" ${buttonAttributes}>${buttonLabel}</a>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
}

function createComparisonHandle(label) {
  const handle = document.createElement("button");
  handle.type = "button";
  handle.className = "before-after-handle";
  handle.setAttribute("role", "slider");
  handle.setAttribute("aria-label", `Revelar versão digitalizada de ${label}`);
  handle.setAttribute("aria-valuemin", "0");
  handle.setAttribute("aria-valuemax", "100");
  handle.setAttribute("aria-valuenow", "50");
  handle.setAttribute("aria-valuetext", "50% da versão digitalizada revelada");
  handle.innerHTML = `
    <span class="compare-arrow compare-arrow-left" aria-hidden="true">‹</span>
    <span class="compare-arrow compare-arrow-right" aria-hidden="true">›</span>
  `;
  return handle;
}

function setComparisonSplit(stage, percentage) {
  const split = Math.min(Math.max(percentage, 0), 100);
  const value = Math.round(split);
  stage.dataset.split = String(value);
  stage.style.setProperty("--split", `${value}%`);

  const handle = stage.querySelector(".before-after-handle");
  if (handle) {
    handle.setAttribute("aria-valuenow", String(value));
    handle.setAttribute("aria-valuetext", `${value}% da versão digitalizada revelada`);
  }
}

function updateComparisonFromPointer(stage, clientX) {
  const bounds = stage.getBoundingClientRect();
  if (!bounds.width) return;
  setComparisonSplit(stage, ((clientX - bounds.left) / bounds.width) * 100);
}

function setupComparisonSlider(stage) {
  if (!stage || stage.dataset.sliderReady === "true") return;

  const handle = stage.querySelector(".before-after-handle");
  if (!handle) return;

  stage.dataset.sliderReady = "true";
  setComparisonSplit(stage, 50);

  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("is-dragging");
    updateComparisonFromPointer(stage, event.clientX);
  });

  stage.addEventListener("pointermove", (event) => {
    if (stage.hasPointerCapture(event.pointerId)) {
      updateComparisonFromPointer(stage, event.clientX);
    }
  });

  const endDrag = (event) => {
    if (stage.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }
    stage.classList.remove("is-dragging");
  };

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("lostpointercapture", () => {
    stage.classList.remove("is-dragging");
  });

  handle.addEventListener("keydown", (event) => {
    const current = Number(stage.dataset.split || 50);
    let next = current;

    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next -= 2;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") next += 2;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 100;
    else return;

    event.preventDefault();
    setComparisonSplit(stage, next);
  });
}

function createFeaturedCard(itemData) {
  const card = document.createElement("article");
  card.className = "featured-item";
  card.dataset.featuredId = itemData.id;

  const preview = document.createElement("div");
  preview.className = "before-after-preview";

  const sketchImage = document.createElement("img");
  sketchImage.src = itemData.sketch;
  sketchImage.alt = `${itemData.title} — esboço`;
  sketchImage.loading = "lazy";
  sketchImage.decoding = "async";

  const digitalImage = document.createElement("img");
  digitalImage.src = itemData.digital;
  digitalImage.alt = `${itemData.title} — versão digitalizada`;
  digitalImage.loading = "lazy";
  digitalImage.decoding = "async";

  const overlay = document.createElement("div");
  overlay.className = "before-after-overlay";
  overlay.append(digitalImage);

  const sketchLabel = document.createElement("span");
  sketchLabel.className = "comparison-label comparison-label-sketch";
  sketchLabel.textContent = "ESBOÇO";

  const digitalLabel = document.createElement("span");
  digitalLabel.className = "comparison-label comparison-label-digital";
  digitalLabel.textContent = "DIGITALIZADO";

  preview.append(
    sketchImage,
    overlay,
    sketchLabel,
    digitalLabel,
    createComparisonHandle(itemData.title)
  );
  setupComparisonSlider(preview);

  const body = document.createElement("div");
  body.className = "body";

  const title = document.createElement("h3");
  title.textContent = itemData.title;
  const instructions = document.createElement("p");
  instructions.textContent = "Arraste a divisória ou use as setas do teclado.";
  body.append(title, instructions);
  card.append(preview, body);

  card.addEventListener("click", (event) => {
    if (event.target.closest(".before-after-preview")) return;
    openCompareModal(itemData);
  });

  return card;
}

function renderFeaturedCarousel() {
  if (!featuredCarousel) return;
  const cards = featuredCarouselItems.map((item) => createFeaturedCard(item));
  featuredCarousel.classList.toggle("single-item", cards.length === 1);
  featuredCarousel.replaceChildren(...cards);
}

function createCaptionedGalleryItem(item) {
  const figure = document.createElement("figure");
  figure.className = "gallery-item captioned-gallery-item reveal";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.title;
  image.loading = "lazy";
  image.decoding = "async";

  const caption = document.createElement("figcaption");
  caption.className = "gallery-caption";

  const title = document.createElement("strong");
  title.textContent = item.title;

  const comment = document.createElement("p");
  comment.textContent = item.caption;

  caption.append(title, comment);
  figure.append(image, caption);
  figure.addEventListener("click", () => openLightbox(item.image, item.title));
  return figure;
}

function renderGallery() {
  if (!galleryGrid) return;

  galleryGrid.replaceChildren(...socialMediaGalleryItems.map(createCaptionedGalleryItem));
}

function renderPhotographyGallery() {
  if (!photographyGrid) return;

  photographyGrid.replaceChildren(...photographyGalleryItems.map(createCaptionedGalleryItem));
}

function renderFashionGallery() {
  if (!fashionGrid) return;

  fashionGrid.replaceChildren(...fashionDesignGalleryItems.map(createCaptionedGalleryItem));
}

function renderPrintsGallery() {
  if (!printsGrid) return;

  printsGrid.replaceChildren(...printsGalleryItems.map(createCaptionedGalleryItem));
}

function renderBrandIdentityGallery() {
  if (!brandIdentityGrid) return;

  brandIdentityGrid.replaceChildren(...brandIdentityGalleryItems.map(createCaptionedGalleryItem));
}

function renderVectorizationGallery() {
  if (!vectorizationGrid) return;

  vectorizationGrid.replaceChildren(...vectorizationGalleryItems.map(createCaptionedGalleryItem));
}

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

function openCompareModal(itemData) {
  if (!compareModal || !compareStage || !compareBaseImage || !compareOverlayImage) return;

  compareBaseImage.src = itemData.sketch;
  compareBaseImage.alt = `${itemData.title} — esboço`;
  compareOverlayImage.src = itemData.digital;
  compareOverlayImage.alt = `${itemData.title} — versão digitalizada`;

  if (compareModalCaption) {
    compareModalCaption.textContent = `${itemData.title} — arraste a divisória ou use as setas do teclado`;
  }

  setComparisonSplit(compareStage, 50);
  compareModal.classList.add("active");
  compareModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCompareModal() {
  if (!compareModal) return;
  compareModal.classList.remove("active");
  compareModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function setupCarouselControls() {
  if (!featuredCarousel) return;

  const nextButton = document.getElementById("carousel-next");
  const previousButton = document.getElementById("carousel-prev");

  const updateControls = () => {
    const maxScroll = featuredCarousel.scrollWidth - featuredCarousel.clientWidth;
    if (previousButton) previousButton.disabled = maxScroll <= 1 || featuredCarousel.scrollLeft <= 1;
    if (nextButton) nextButton.disabled = maxScroll <= 1 || featuredCarousel.scrollLeft >= maxScroll - 1;
  };

  const scrollCarousel = (direction) => {
    featuredCarousel.scrollBy({
      left: direction * Math.max(featuredCarousel.clientWidth * 0.8, 260),
      behavior: "smooth"
    });
  };

  previousButton?.addEventListener("click", () => scrollCarousel(-1));
  nextButton?.addEventListener("click", () => scrollCarousel(1));
  featuredCarousel.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);
  updateControls();
}

function setupGallerySliders() {
  const sliderButtons = document.querySelectorAll(".gallery-nav-btn[data-gallery-target]");

  sliderButtons.forEach((button) => {
    const targetId = button.getAttribute("data-gallery-target");
    const direction = button.getAttribute("data-direction");
    const target = document.getElementById(targetId);
    if (!target) return;

    button.addEventListener("click", () => {
      const step = Math.max(target.clientWidth * 0.82, 220);
      const left = direction === "prev" ? -step : step;
      target.scrollBy({ left, behavior: "smooth" });
    });

    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      button.click();
    });
  });
}

function setupMenu() {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open");
  });

  if (galleryNav && galleryToggle) {
    galleryToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = galleryNav.classList.toggle("open");
      galleryToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!galleryNav.contains(event.target)) {
        galleryNav.classList.remove("open");
        galleryToggle.setAttribute("aria-expanded", "false");
      }
    });

    galleryToggle.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        galleryNav.classList.add("open");
        galleryToggle.setAttribute("aria-expanded", "true");
        const firstItem = galleryNav.querySelector(".nav-dropdown-menu a");
        if (firstItem) firstItem.focus();
      }
    });

    galleryNav.querySelectorAll(".nav-dropdown-menu a").forEach((submenuLink) => {
      submenuLink.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          galleryNav.classList.remove("open");
          galleryToggle.setAttribute("aria-expanded", "false");
          galleryToggle.focus();
        }
      });
    });
  }

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

      if (galleryNav && galleryToggle) {
        galleryNav.classList.remove("open");
        galleryToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function setupScrollProgress() {
  if (!scrollProgress) return;

  const updateProgress = () => {
    const total = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(window.scrollY / total, 0), 1);
    scrollProgress.style.width = `${progress * 100}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

function setupImagePreload() {
  const preloadUrls = [
    ...projects.slice(0, 2).flatMap((item) => item.images.slice(0, 1)),
    ...photographyGalleryItems.slice(0, 2).map((item) => item.image)
  ];

  preloadUrls.forEach((url) => {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  });
}

function setupBriefForm() {
  if (!briefForm) return;

  briefForm.addEventListener("submit", () => {
    const submitButton = briefForm.querySelector("button[type='submit']");
    if (!submitButton) return;
    submitButton.textContent = "Enviando...";
    submitButton.setAttribute("disabled", "true");
  });
}

function setupSmoothAnchorNavigation() {
  const header = document.querySelector(".site-header");
  const anchorLinks = document.querySelectorAll("a[href^='#']");

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      link.classList.remove("click-feedback");
      void link.offsetWidth;
      link.classList.add("click-feedback");

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.replace("#", "");
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      event.preventDefault();

      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const headerOffset = header ? header.offsetHeight + 10 : 0;
      const targetTop = targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });
    });

    link.addEventListener("animationend", () => {
      link.classList.remove("click-feedback");
    });
  });
}

function setupRevealAnimation() {
  document.querySelectorAll("section").forEach((section) => {
    section.querySelectorAll(".reveal").forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupActiveNavSection() {
  const navLinks = Array.from(mainNav.querySelectorAll("a[href^='#']"));
  const gallerySectionIds = ["gallery", "photography", "fashion-design", "prints", "brand-identity"];
  const sectionIds = navLinks
    .map((link) => link.getAttribute("href"))
    .filter(Boolean)
    .map((href) => href.replace("#", ""));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isActive);
    });

    if (galleryToggle) {
      galleryToggle.classList.toggle("active", gallerySectionIds.includes(activeId));
    }
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    if (window.scrollY <= 120) {
      setActiveLink("home");
      return;
    }

    const visibleEntries = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleEntries.length) {
      setActiveLink(visibleEntries[0].target.id);
    }
  }, {
    threshold: [0.2, 0.45, 0.7],
    rootMargin: "-20% 0px -45% 0px"
  });

  sections.forEach((section) => sectionObserver.observe(section));

  setActiveLink("home");

  window.addEventListener("scroll", () => {
    if (window.scrollY <= 120) {
      setActiveLink("home");
    }
  }, { passive: true });
}

function setupLightbox() {
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCompareModal();
    }
  });
}

function setupCompareModal() {
  if (!compareModal || !compareModalClose || !compareStage) return;

  compareModalClose.addEventListener("click", closeCompareModal);

  compareModal.addEventListener("click", (event) => {
    if (event.target === compareModal) {
      closeCompareModal();
    }
  });

  setupComparisonSlider(compareStage);
}

function applyTheme(themeName) {
  const normalizedTheme = themeName === "light" ? "light" : "dark";
  document.body.classList.toggle("light-theme", normalizedTheme === "light");

  if (themeToggle) {
    const nextMode = normalizedTheme === "light" ? "escuro" : "claro";
    themeToggle.setAttribute("aria-label", `Ativar tema ${nextMode}`);
    themeToggle.setAttribute("title", `Ativar tema ${nextMode}`);
  }

  window.dispatchEvent(new Event("themechange"));
}

function setupThemeToggle() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

  applyTheme(initialTheme);

  if (!themeToggle) return;

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });
}

function setupParticleBackground() {
  if (!particleCanvas) return;

  const ctx = particleCanvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -9999, y: -9999, active: false };
  const trail = [];
  const particles = [];
  const screenArea = window.innerWidth * window.innerHeight;
  const adaptiveCount = Math.round(Math.min(340, Math.max(150, screenArea / 6800)));
  const particleCount = prefersReducedMotion ? 110 : adaptiveCount;
  const interactionRadius = 130;
  const palette = {
    background: "#000000",
    mainGlowStart: "rgba(255, 196, 54, 0.34)",
    mainGlowMid: "rgba(214, 154, 31, 0.20)",
    sideGlowStart: "rgba(212, 150, 28, 0.16)",
    dotRgb: "255, 205, 92",
    trailRgb: "255, 208, 104"
  };

  let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  let width = 0;
  let height = 0;
  let animationFrameId = 0;
  let isPaused = false;
  let lastFrameTime = 0;
  const targetFrameDelta = 1000 / (prefersReducedMotion ? 30 : 60);

  const rand = (min, max) => Math.random() * (max - min) + min;

  function updateParticlePalette() {
    const styles = getComputedStyle(document.body);
    palette.background = styles.getPropertyValue("--particle-bg-fill").trim() || palette.background;
    palette.mainGlowStart = styles.getPropertyValue("--particle-glow-main-0").trim() || palette.mainGlowStart;
    palette.mainGlowMid = styles.getPropertyValue("--particle-glow-main-1").trim() || palette.mainGlowMid;
    palette.sideGlowStart = styles.getPropertyValue("--particle-glow-side-0").trim() || palette.sideGlowStart;
    palette.dotRgb = styles.getPropertyValue("--particle-dot-rgb").trim() || palette.dotRgb;
    palette.trailRgb = styles.getPropertyValue("--particle-trail-rgb").trim() || palette.trailRgb;
  }

  function resizeCanvas() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    width = window.innerWidth;
    height = window.innerHeight;

    particleCanvas.width = Math.floor(width * dpr);
    particleCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!particles.length) {
      for (let i = 0; i < particleCount; i += 1) {
        // Concentra mais partículas na base e no canto direito, como na referência.
        const biasX = Math.pow(Math.random(), 0.55);
        const biasY = Math.pow(Math.random(), 2.3);
        const homeX = width * (0.05 + biasX * 0.95);
        const homeY = height * (0.45 + (1 - biasY) * 0.55);

        particles.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          size: rand(0.7, 3.6),
          alpha: rand(0.28, 1),
          twinkle: rand(0.005, 0.018),
          phase: rand(0, Math.PI * 2),
          drift: rand(0.18, 0.55)
        });
      }
    } else {
      particles.forEach((p) => {
        p.homeX = Math.min(Math.max((p.homeX / Math.max(width, 1)) * width, 0), width);
        p.homeY = Math.min(Math.max((p.homeY / Math.max(height, 1)) * height, 0), height);
      });
    }
  }

  function drawBackgroundGlow() {
    ctx.fillStyle = palette.background;
    ctx.fillRect(0, 0, width, height);

    const glowMain = ctx.createRadialGradient(width * 0.86, height * 0.9, 0, width * 0.86, height * 0.9, width * 0.48);
    glowMain.addColorStop(0, palette.mainGlowStart);
    glowMain.addColorStop(0.35, palette.mainGlowMid);
    glowMain.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glowMain;
    ctx.fillRect(0, 0, width, height);

    const glowSide = ctx.createRadialGradient(width * 0.12, height * 0.98, 0, width * 0.12, height * 0.98, width * 0.32);
    glowSide.addColorStop(0, palette.sideGlowStart);
    glowSide.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glowSide;
    ctx.fillRect(0, 0, width, height);
  }

  function updateAndDrawParticles() {
    const t = performance.now() * 0.001;

    particles.forEach((p) => {
      const dxHome = p.homeX - p.x;
      const dyHome = p.homeY - p.y;

      p.vx += dxHome * 0.0042;
      p.vy += dyHome * 0.0042;

      // Mantém as partículas sempre vivas com um movimento orgânico contínuo.
      p.vx += Math.cos(t * 1.1 + p.phase) * 0.008 * p.drift;
      p.vy += Math.sin(t * 0.9 + p.phase) * 0.008 * p.drift;

      if (mouse.active) {
        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const dist = Math.hypot(dxMouse, dyMouse) || 1;

        if (dist < interactionRadius) {
          const force = (1 - dist / interactionRadius) * 0.55;
          p.vx += (dxMouse / dist) * force;
          p.vy += (dyMouse / dist) * force;
        }
      }

      p.vx *= 0.945;
      p.vy *= 0.945;
      p.x += p.vx;
      p.y += p.vy;

      const pulse = 0.78 + Math.sin((p.x + p.y) * p.twinkle) * 0.22;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${palette.dotRgb}, ${p.alpha * pulse})`;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function updateAndDrawTrail() {
    if (!prefersReducedMotion) {
      trail.forEach((point, index) => {
        const lifeRatio = point.life / point.maxLife;
        const radius = 11 * lifeRatio;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${palette.trailRgb}, ${0.24 * lifeRatio})`;
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();

        point.life -= 1;
        if (point.life <= 0) {
          trail.splice(index, 1);
        }
      });
    }
  }

  function animate(now = 0) {
    if (isPaused) return;
    if (now - lastFrameTime < targetFrameDelta) {
      animationFrameId = requestAnimationFrame(animate);
      return;
    }
    lastFrameTime = now;

    drawBackgroundGlow();
    updateAndDrawTrail();
    updateAndDrawParticles();
    animationFrameId = requestAnimationFrame(animate);
  }

  window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = true;

    if (!prefersReducedMotion) {
      trail.push({ x: mouse.x, y: mouse.y, life: 20, maxLife: 20 });
      if (trail.length > 28) trail.shift();
    }
  });

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isPaused = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    } else {
      isPaused = false;
      animationFrameId = requestAnimationFrame(animate);
    }
  });

  window.addEventListener("themechange", updateParticlePalette);
  window.addEventListener("resize", resizeCanvas);

  updateParticlePalette();
  resizeCanvas();
  animationFrameId = requestAnimationFrame(animate);
}

async function init() {
  year.textContent = new Date().getFullYear();
  populateGitHubData();

  renderProjects();
  renderFeaturedCarousel();
  renderGallery();
  renderPhotographyGallery();
  renderFashionGallery();
  renderPrintsGallery();
  renderBrandIdentityGallery();
  renderVectorizationGallery();

  setupCarouselControls();
  setupGallerySliders();
  setupMenu();
  setupThemeToggle();
  setupScrollProgress();
  setupImagePreload();
  setupBriefForm();
  setupSmoothAnchorNavigation();
  setupLightbox();
  setupCompareModal();
  setupRevealAnimation();
  setupActiveNavSection();
  setupParticleBackground();
}

init();

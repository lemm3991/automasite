import type { ClientConfig } from '../schema';

const client: ClientConfig = {
  slug: "caputo-bastos-advogados",
  status: "ativo",
  createdAt: "2026-11-09T14:15:00.000Z",
  updatedAt: "2026-11-09T14:20:00.000Z",
  business: {
    name: "Caputo Bastos & Fruet Advogados",
    legalName: "Caputo Bastos e Fruet Advogados Associados",
    niche: "Direito Empresarial e Tribunais Superiores",
    city: "Brasília",
    state: "DF",
    logo: "/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png",
    address: "SHIS QL 12 Conjunto 11 Casa 11 - Lago Sul, Brasília - DF",
    phone: "+55 (61) 2105-7000",
    whatsapp: "+55 (61) 2105-7000"
  },
  theme: {
    primaryColor: "#1d1d1b",
    secondaryColor: "#373435",
    accentColor: "#c9a900",
    backgroundColor: "#fbfaf8",
    textColor: "#1d1d1b",
    headingFont: "Playfair Display",
    bodyFont: "Plus Jakarta Sans",
    borderRadius: "sm",
    mode: "light",
    backgroundEffect: "none",
    enableParallax: false
  },
  pages: [
    {
      path: "",
      seo: {
        title: "Caputo Bastos & Fruet Advogados | Contencioso Estratégico em Brasília",
        description: "Banca jurídica de alta complexidade perante o STF, STJ, TSE e TRF-1. Fundada em 1988 em Brasília, categoria Band 1 no Chambers Latin America."
      },
      sections: [
        {
          id: "hero",
          type: "hero",
          variant: "executive-hero",
          content: {
            headline: "Especializado na condução global de demandas judiciais com elevado nível de complexidade.",
            subheadline: "Desde 1988, representamos grupos empresariais e clientes institucionais no STF, STJ, TSE e agências reguladoras com rigor técnico e estratégias sob medida."
          }
        },
        {
          id: "about",
          type: "about",
          variant: "history-section",
          content: {
            title: "História e Atuação nos Tribunais Superiores"
          }
        },
        {
          id: "sectors",
          type: "services",
          variant: "sectors-section",
          content: {
            title: "Setores Econômicos & Práticas Jurídicas"
          }
        },
        {
          id: "team",
          type: "team",
          variant: "team-section",
          content: {
            title: "Advogados & Liderança Societária"
          }
        },
        {
          id: "offices",
          type: "contact",
          variant: "offices-section",
          content: {
            title: "Sedes Físicas & Atendimento Reservado"
          }
        },
        {
          id: "footer",
          type: "footer",
          variant: "footer-section",
          content: {
            title: "Rodapé Institucional"
          }
        }
      ]
    }
  ]
};

export default client;

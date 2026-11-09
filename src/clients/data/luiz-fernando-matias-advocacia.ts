import type { ClientConfig } from '../schema';

const client: ClientConfig = {
  slug: "luiz-fernando-matias-advocacia",
  status: "ativo",
  createdAt: "2026-11-09T14:30:00.000Z",
  updatedAt: "2026-11-09T14:35:00.000Z",
  business: {
    name: "Luiz Fernando Matias Advocacia",
    legalName: "Luiz Fernando Iladi Matias",
    niche: "Direito Civil, Trabalhista, Previdenciário e Regularização Imobiliária",
    city: "Forquilhinha",
    state: "SC",
    logo: "/assets/clients/luiz-fernando-matias-advocacia/00-logo-original.jpg",
    address: "Forquilhinha - SC",
    phone: "(48) 98809-4141",
    whatsapp: "+5548988094141"
  },
  theme: {
    primaryColor: "#803030",
    secondaryColor: "#902030",
    accentColor: "#d0b0b0",
    backgroundColor: "#fbfaf8",
    textColor: "#1a1a1a",
    headingFont: "Playfair Display",
    bodyFont: "Plus Jakarta Sans",
    borderRadius: "sm",
    mode: "light",
    backgroundEffect: "none",
    enableParallax: true
  },
  pages: [
    {
      path: "",
      seo: {
        title: "Luiz Fernando Matias Advocacia | Forquilhinha - SC • OAB/SC 57.323",
        description: "Advocacia especializada em Direito Cível, Trabalhista, Previdenciário, Divórcios, Inventários e Regularização de Imóveis em Forquilhinha e Sul Catarinense."
      },
      sections: [
        {
          id: "hero",
          type: "hero",
          variant: "hero-impression",
          content: {
            headline: "Orientação jurídica segura, ética e humanizada para defender os seus direitos.",
            subheadline: "Atendimento consultivo e contencioso em Forquilhinha e Sul Catarinense nas áreas Cível, Família, Trabalhista, Previdenciária e Regularização de Imóveis."
          }
        },
        {
          id: "identification",
          type: "benefits",
          variant: "situations-identification",
          content: {
            title: "Você se reconhece em alguma destas situações?"
          }
        },
        {
          id: "solutions",
          type: "services",
          variant: "practice-solutions",
          content: {
            title: "Áreas de Atuação e Consultoria Especializada"
          }
        },
        {
          id: "credibility",
          type: "about",
          variant: "lawyer-credibility",
          content: {
            title: "Conheça o Dr. Luiz Fernando Iladi Matias"
          }
        },
        {
          id: "security",
          type: "process",
          variant: "process-security",
          content: {
            title: "Como Funciona o Seu Atendimento"
          }
        },
        {
          id: "faq",
          type: "faq",
          variant: "faq-clarification",
          content: {
            title: "Perguntas Frequentes"
          }
        },
        {
          id: "contact",
          type: "contact",
          variant: "contact-channels",
          content: {
            title: "Fale Diretamente com o Escritório"
          }
        },
        {
          id: "footer",
          type: "footer",
          variant: "footer-legal",
          content: {
            title: "Rodapé Institucional"
          }
        }
      ]
    }
  ]
};

export default client;

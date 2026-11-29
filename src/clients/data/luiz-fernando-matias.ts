import type { ClientConfig } from '../schema';

const client: ClientConfig = {
  slug: 'luiz-fernando-matias',
  status: 'ativo',
  createdAt: '2026-11-25T16:00:00.000Z',
  updatedAt: '2026-11-25T16:10:00.000Z',
  business: {
    name: 'Luiz Fernando Iladi Matias Advocacia',
    legalName: 'Luiz Fernando Iladi Matias — OAB/SC 57.323',
    niche: 'Advocacia Cível, Trabalhista, Previdenciária e Extrajudicial',
    city: 'Forquilhinha',
    state: 'SC',
    logo: '/assets/clients/luiz-fernando-matias/07-Screenshot_20220130-201813_Studio_2_.jpg',
    phone: '(48) 98809-4141',
    whatsapp: '+5548988094141',
    email: 'luiz.fermatias@hotmail.com'
  },
  theme: {
    primaryColor: '#8e2124',
    secondaryColor: '#1e2c44',
    accentColor: '#500010',
    backgroundColor: '#faf8f6',
    textColor: '#1b1918',
    headingFont: 'Playfair Display',
    bodyFont: 'Plus Jakarta Sans',
    borderRadius: 'sm',
    mode: 'light',
    backgroundEffect: 'none',
    enableParallax: true
  },
  pages: [
    {
      path: '',
      seo: {
        title: 'Luiz Fernando Iladi Matias Advocacia | OAB/SC 57.323 — Forquilhinha/SC',
        description: 'Advocacia em Direito Civil, Trabalhista, Previdenciário, Divórcios, Inventários e Regularização de Imóveis em Forquilhinha/SC. Atendimento humanizado.'
      },
      sections: [
        {
          id: 'hero',
          type: 'hero',
          variant: 'luiz-hero',
          content: {
            headline: 'Orientação jurídica sólida, próxima e transparente.'
          }
        },
        {
          id: 'situacoes',
          type: 'benefits',
          variant: 'situacoes-section',
          content: {
            title: 'Você está passando por alguma dessas situações?'
          }
        },
        {
          id: 'solucoes',
          type: 'services',
          variant: 'solucoes-section',
          content: {
            title: 'Áreas de atuação e alternativas claras para o seu caso'
          }
        },
        {
          id: 'credibilidade',
          type: 'about',
          variant: 'credibilidade-section',
          content: {
            title: 'Conheça Luiz Fernando Iladi Matias'
          }
        },
        {
          id: 'atendimento',
          type: 'process',
          variant: 'atendimento-section',
          content: {
            title: 'Como funciona o atendimento'
          }
        },
        {
          id: 'faq',
          type: 'faq',
          variant: 'faq-section',
          content: {
            title: 'Dúvidas frequentes'
          }
        },
        {
          id: 'contato',
          type: 'contact',
          variant: 'contato-section',
          content: {
            title: 'WhatsApp e formulário de atendimento'
          }
        },
        {
          id: 'footer',
          type: 'footer',
          variant: 'rodape-section',
          content: {
            title: 'Rodapé Institucional'
          }
        }
      ]
    }
  ]
};

export default client;

export const siteConfig = {
  name: "RiseMind AI",
  title: "RiseMind | Painel para lojistas do Mercado Livre",
  description:
    "Anúncios, campanhas e atendimento em um só painel. Seis agentes ajudam a priorizar sua operação no Mercado Livre. Nada muda sem sua aprovação.",
  url: "https://www.risemind.com.br",
  systemUrl: "https://www.sistemarisemind.com.br/",
  whatsapp: {
    number: "5511994754350",
    message: "Olá! Vendo no Mercado Livre e quero agendar uma demonstração da RiseMind.",
    get link() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`;
    },
  },
  email: "contato.risemind@gmail.com",
  social: {
    instagram: "https://instagram.com/risemindai",
  },
  og: {
    image: "/og-image.jpg",
    type: "website" as const,
  },
};

export const navLinks = [
  { label: "Produto", href: "#produto" },
  { label: "Agentes", href: "#squad" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Controle", href: "#controle" },
  { label: "FAQ", href: "#faq" },
];

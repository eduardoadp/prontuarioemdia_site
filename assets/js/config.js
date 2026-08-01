/*
  CONFIGURAÇÃO CENTRAL DO SITE
  Formspree configurado para receber a lista de espera e o questionário.
*/
window.PED_CONFIG = Object.freeze({
  siteUrl: "https://prontuarioemdia.com.br",
  playStoreUrl: "https://play.google.com/store/apps/details?id=br.com.prontuarioemdia.app",
  instagramUrl: "https://www.instagram.com/prontuarioemdia/",
  youtubeUrl: "https://www.youtube.com/@ProntuárioemDia",
  contactEmail: "prontuarioemdia@gmail.com",

  formEndpoint: "https://formspree.io/f/xjgnddlb",
  demoMode: false,

  questionnairePath: "/questionario/",
  thankYouPath: "/obrigado/",
  waitlistPath: "/lista-de-espera/",

  shareTitle: "Prontuário em Dia Web",
  shareText:
    "Ajude a construir a nova plataforma web do Prontuário em Dia e participe da lista de acesso antecipado."
});

// SPLIZ — Catálogo de filmes
// Para adicionar um filme, copie um bloco abaixo e preencha os campos.
// youtubeId: apenas o código do vídeo (ex.: "NyXWaCGkQD4") ou "" se ainda não houver link autorizado.
// authorization: "autorizado" ou "pendente" — nunca publique filme sem autorização do autor/produtor.
// law: "Lei Paulo Gustavo", "Lei Aldir Blanc", "Edital municipal", "Edital estadual" etc.
window.SPLIZ_FILMS = [
  {
    id: "segredos-do-porao",
    title: "Segredos do Porão",
    director: "Capucci Junior",
    city: "Sete Lagoas",
    state: "MG",
    year: 2026,
    duration: "",
    genre: "Terror",
    law: "Cinema de Sete Lagoas",
    seteLagoas: true,
    authorization: "autorizado",
    youtubeId: "NyXWaCGkQD4",
    synopsis: "Filme de terror de Sete Lagoas, Audience Choice no Lift-Off em Londres e finalista no HorrorHound TV 2027. Exibição autorizada pelo autor.",
    posterHue: 265
  },
  {
    id: "o-homem-mau",
    title: "O Homem Mau",
    director: "Capucci Junior",
    city: "Sete Lagoas",
    state: "MG",
    year: 2026,
    duration: "Trailer",
    genre: "Suspense",
    law: "Edital municipal",
    seteLagoas: true,
    authorization: "autorizado",
    youtubeId: "G_d2Iv7Ecio",
    synopsis: "Curta de Capucci Junior com Melissa Capucci, 7 seleções oficiais em festivais. Por enquanto a SPLIZ exibe o trailer oficial; o filme completo entra após a carreira em festivais.",
    posterHue: 0
  },
  {
    id: "beco-dos-repolhos",
    title: "Beco dos Repolhos – A Viagem de Dona Altiva",
    director: "Priscila Horta",
    city: "Sete Lagoas",
    state: "MG",
    year: 2024,
    duration: "",
    genre: "Drama",
    law: "Lei Paulo Gustavo",
    seteLagoas: true,
    authorization: "autorizado",
    youtubeId: "kia8He46CJ8",
    synopsis: "Em uma viagem cheia de memórias e descobertas, Gustavo (Diego Brakke) acompanha sua avó, Dona Altiva (Lena Eva), até Jequitibá – capital mineira do Folclore – onde ela será homenageada como uma grande referência de sua cultura. No trajeto, entre estrada e histórias, o jovem se conecta com as raízes de sua família e do Beco dos Repolhos, no bairro Santa Luzia. Um road movie sensível sobre identidade, tradição e o que permanece no coração de quem valoriza sua origem.",
    posterHue: 120
  },
  {
    id: "esquadrao-astral",
    title: "Esquadrão Astral",
    director: "Capucci Junior",
    city: "Sete Lagoas",
    state: "MG",
    year: 2026,
    duration: "",
    genre: "Aventura",
    law: "Animação original",
    seteLagoas: true,
    authorization: "autorizado",
    youtubeId: "onhBektiFSc",
    synopsis: "Esquadrão Astral é uma série de animação original de comédia e ficção científica sobre um trio improvável: um jovem capaz de sair do próprio corpo, uma detetive destemida e um cientista excêntrico. Juntos, eles investigam mistérios, enfrentam organizações criminosas perigosas e lutam para impedir que uma tecnologia revolucionária caia em mãos erradas.",
    posterHue: 200
  },
  {
    id: "excisao",
    title: "Excisão",
    director: "",
    city: "Sete Lagoas",
    state: "MG",
    year: "",
    duration: "",
    genre: "",
    law: "Cinema de Sete Lagoas",
    seteLagoas: true,
    authorization: "pendente",
    youtubeId: "",
    synopsis: "Produção de Sete Lagoas. Aguardando autorização do autor para exibição na SPLIZ.",
    posterHue: 350
  },
  {
    id: "sombras-do-passado",
    title: "Sombras do Passado",
    director: "",
    city: "Sete Lagoas",
    state: "MG",
    year: "",
    duration: "",
    genre: "",
    law: "Cinema de Sete Lagoas",
    seteLagoas: true,
    authorization: "pendente",
    youtubeId: "",
    synopsis: "Produção de Sete Lagoas. Aguardando autorização do autor para exibição na SPLIZ.",
    posterHue: 220
  },
  {
    id: "cinema-para-alem-de-filme",
    title: "Cinema para além de filme",
    director: "",
    city: "Sete Lagoas",
    state: "MG",
    year: "",
    duration: "",
    genre: "Documentário",
    law: "Cinema de Sete Lagoas",
    seteLagoas: true,
    authorization: "pendente",
    youtubeId: "",
    synopsis: "Produção de Sete Lagoas. Aguardando autorização do autor para exibição na SPLIZ.",
    posterHue: 160
  },
  {
    id: "arte-que-salva-e-inclui",
    title: "Arte que Salva e Inclui",
    director: "",
    city: "Sete Lagoas",
    state: "MG",
    year: "",
    duration: "",
    genre: "",
    law: "Cinema de Sete Lagoas",
    seteLagoas: true,
    authorization: "pendente",
    youtubeId: "",
    synopsis: "Produção de Sete Lagoas. Aguardando autorização do autor para exibição na SPLIZ.",
    posterHue: 35
  }
  // Filmes nacionais da Lei Paulo Gustavo e da Lei Aldir Blanc entram aqui,
  // sempre com autorização escrita do autor/produtor. Exemplo de estrutura:
  // {
  //   id: "meu-filme", title: "Meu Filme", director: "Nome", city: "Cidade",
  //   state: "UF", year: 2025, duration: "20 min", genre: "Drama",
  //   law: "Lei Paulo Gustavo", seteLagoas: false,
  //   authorization: "autorizado", youtubeId: "CODIGO_DO_VIDEO",
  //   synopsis: "Sinopse curta.", posterHue: 200
  // }
];

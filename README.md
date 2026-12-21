# SPLIZ — Um canal feito por você

Portal gratuito de filmes alternativos brasileiros feitos com leis de incentivo
(**Lei Paulo Gustavo**, **Lei Aldir Blanc** e editais municipais/estaduais).
Essas produções geralmente são feitas e ninguém da sociedade tem acesso —
a SPLIZ abre essa vitrine: o público assiste de graça, vota com 1 a 5 estrelas
e o ranking ratifica os melhores e os piores.

> **Filmes alternativos? Dá um SPLIZ.**
> **Aqui sua produção tem valor.**

Prioridade para o **Cinema de Sete Lagoas/MG**.

## Como funciona (v1)

Site estático, sem dependências: `index.html`, `styles.css`, `app.js`, `data.js`.
Os filmes tocam via YouTube incorporado — sem custo de servidor de vídeo.

- Catálogo com filtros (Todos, Só Sete Lagoas, Lei Paulo Gustavo, Lei Aldir Blanc) e busca
- Seção **★ Cinema de Sete Lagoas**
- Votação 1–5 estrelas e **Ranking** (melhores e piores)
- **Enviar filme**: formulário que gera a mensagem pronta para a curadoria,
  com declaração de autorização do autor
- **Apoie a SPLIZ**: frentes de receita sem cobrar do público

### Autorização

Nenhum filme entra sem autorização do autor/produtor: exibição **gratuita,
não exclusiva e revogável a qualquer hora**. Cada filme mostra seu status
(autorizado / aguardando autorização). Filme sem autorização não tem player.

### Limitações desta versão

- **Votos locais**: nesta v1 os votos ficam salvos no `localStorage` do
  aparelho de cada visitante. **Votos globais/compartilhados** (todo mundo
  vendo a mesma média) entram na próxima etapa com **Supabase**
  (banco de dados + login + moderação).
- **Marca em SVG**: as artes originais da SPLIZ são imagens binárias (JPG) e
  não puderam ser enviadas neste primeiro push (o envio aceita só arquivos de
  texto UTF-8). O símbolo — formas coloridas formando o **S** de SPLIZ e um
  **play** (verde, vermelho, azul e laranja) — foi recriado como SVG inline
  no código. As artes originais podem ser adicionadas depois pelo site do
  GitHub ou por um push Git comum.

## Adicionar um filme

Edite `data.js`, copie um bloco de filme e preencha os campos.
`youtubeId` é só o código do vídeo; deixe `""` enquanto não houver
link autorizado. Nunca invente um link: sem autorização, sem player.

## Colocar no ar

### GitHub Pages (grátis)
1. No repositório, vá em **Settings → Pages**.
2. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Salve. O site fica em `https://capucci.github.io/CanalSpliz/`.

### Vercel / Cloudflare Pages (grátis, domínio próprio fácil)
1. Conecte o repositório `Capucci/CanalSpliz` na Vercel ou na Cloudflare Pages.
2. Framework: nenhum (site estático). Build command: vazio. Output: raiz.
3. Depois aponte o domínio (ex.: `spliz.com.br` ou `canalspliz.com.br`, via Registro.br).

## Próximos passos

1. Autorização escrita dos autores dos filmes de Sete Lagoas
   (Excisão, Sombras do Passado, Cinema para além de filme, Arte que Salva e Inclui).
2. Catálogo nacional Paulo Gustavo / Aldir Blanc, sempre autorizado.
3. Supabase para votos globais, comentários, envio de filmes e moderação com login.
4. Domínio próprio e registro da marca SPLIZ no INPI.
5. Patrocínio local, curadoria para a Secretaria de Cultura e editais de difusão —
   o público nunca paga para assistir.

---

SPLIZ — Um canal feito por você. Aqui sua produção tem valor.

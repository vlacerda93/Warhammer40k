# Padrões Técnicos e Armadilhas — Warhammer 40K Brasil

Referência prática levantada diretamente da estrutura atual do repositório e do `git log`.

---

## 1. Anatomia de uma Página de Personagem (Lore)
**Template-referência mais moderno e limpo:** `Imperio/Titus.html` (já tem footer sem bug, `object-position: top` nos retratos e `<script src="../Index/lightbox.js"></script>` para zoom).

- **Local:** `<PastaFaccao>/<NomeArquivo>.html` (ex.: `Imperio/Celestine.html`).
- **CSS obrigatório:**
  ```html
  <link rel="stylesheet" href="../Styles/style.css">
  <link rel="stylesheet" href="../Styles/personagens.css">
  ```
- **Lightbox / Zoom de imagens:** incluir `<script src="../Index/lightbox.js"></script>` antes de `</body>` e `cursor: zoom-in;` nas `.personagem-img-original` (além de `object-position: top;` em retratos verticais para não cortar a cabeça nos `400px` de altura).
- **Classe no `<body>`:** define paleta, borda dos blocos, cor do `.back-link` e `.galaxy-bg` em `Styles/personagens.css`:
  - `.faction-imperium` (dourado `#D4AF37`, fundo `Index/fundo20.png`)
  - `.faction-chaos` (`#8B0000`, `Chaos/fundochaos.png`)
  - `.faction-necrons` (`#00FF00`, `Necrons/fundonecrons.png`)
  - `.faction-orks` (`#228B22`, `Orks/fundoorks.png`)
  - `.faction-aeldari` (`#9370DB`, `Aeldari/fundoasuryani.png`)
  - `.faction-drukhari` (`#39ff14`, `Aeldari/fundodrukari.png`)
  - `.faction-tau` (`#00BFFF`, rotação de 4 fundos em `Tau/backgrounds/` + cursor `Index/tau.cur`)
  - `.faction-tyranids` (`#8B008B`, `Tyranides/fundotyranids.png`)
  - *(Para sub-facções imperiais como Sororitas, Mechanicus ou Astra Militarum, podemos herdar `.faction-imperium` ou criar classes dedicadas em `Styles/personagens.css` se quiser identidade própria.)*
- **Estrutura de conteúdo dentro de `.personagem-page-container`:**
  1. `<h1 class="personagem-title">` + `<p class="personagem-subtitle">`
  2. **Bloco 1 — Origem** (`.personagem-block`): imagem à esquerda + `<h2>Origem</h2>` + 2–4 parágrafos.
  3. **Bloco 2 — Credo de Guerra** (`.personagem-block reverse`): imagem à direita + `<h2>Credo de Guerra</h2>` + `<blockquote class="credo-quote">` + parágrafos.
  4. **Bloco 3 — Capacidade Bélica** (`.personagem-block solo`): `<h2>Capacidade Bélica</h2>` + lista `<ul>` de armas/habilidades + `Localização Atual` + `Status` à esquerda + imagem à direita.
  5. **Links de navegação no rodapé do container:**
     - `<a href="../index.html#personagens" class="back-link">← Voltar para Personagens</a>`
     - **Quando o personagem existir em `Tacticus/`:** incluir link direto para a ficha de jogo (`../Tacticus/<NomeExato>.html`, usando `%20` ou encoding seguro se houver espaço no nome do arquivo).

---

## 2. Sidebar `#personagens` na `index.html`
- Container: `#charsDisplay` dentro de `aside#personagens`.
- **Paginação automática:** `Scripts/index.js` (`changeChar()`) calcula `display.children.length` dinamicamente — basta inserir novos `<a class="char-card">` na ordem desejada, sem precisar alterar o JS.
- **Formato do card:**
  ```html
  <a href="Imperio/<Arquivo>.html" class="char-card">
      <div class="char-img-box">
          <img loading="lazy" src="Imperio/<Thumb>.jpg" alt="<Nome>">
      </div>
      <div class="char-info">
          <h4><Nome></h4>
          <p><Título curto / Sub-facção></p>
      </div>
  </a>
  ```
- **Nota de UX:** ao crescer a lista de personagens, vale avaliar depois um filtro rápido por facção na sidebar (JS simples, sem framework) para o leitor não precisar clicar 25 vezes na setinha.

---

## 3. Anatomia de uma Ficha em `Tacticus/`
Referência base: `Tacticus/Celestine.html`, `Tacticus/Marneus Calgar.html`.

- **Arquivos:** ~111+ fichas em `Tacticus/<Nome>.html` (muitos com espaços no nome, ex.: `Morvenn Vahl.html`, `Marneus Calgar.html`, `Tan Gi'da.html`, `Demetrian Titus.html`). **Não renomear** em lote sem atualizar todos os links em `Tacticus/tacticus.html`.
- **Estilos:** importam `../Styles/style.css` e têm `<style>` embutido (`.char-layout`, `.char-portrait`, `.abilities-section`, `.stats-table`).
- **Imagens:** atualmente carregam portraits e ícones de habilidades da `tacticus.wiki.gg`. Sempre conferir se continuam respondendo `HTTP 200`.
- **Cross-link `Tacticus → Lore`:** quando um personagem do Tacticus ganhar página de lore completa, adicionar um botão ao lado de `.btn-back` apontando para `../<Faccao>/<Arquivo>.html` (ex.: `📖 Ler História Completa no Codex`).

---

## 4. Assets, Bordas e Performance
- **Lazy loading:** commit `12bb17f` aplicou `loading="lazy"` em 130 páginas HTML. Manter esse padrão em toda nova página/card.
- **Compressão:** rodar `python3 compress_images.py` sempre que adicionar imagens locais grandes (> 1,5 MB; redimensiona teto em `1920px` e salva JPG qualidade 80 / PNG otimizado).
- **Bordas personalizadas:** cada facção usa `borda*editada.png` com transparência (todas já finalizadas; não sobrescrever sem backup).
- **Efeitos já consolidados no `git log` (não regredir):**
  - Páginas internas de `Tau` e `Chaos` **não** usam header imperial/bandeira gigante (`812e088`).
  - `Tau` usa hero `46vh` com rostos alinhados no topo e transição de 10s (`6de1b7d`).
  - `Chaos` usa bordas `bordachaos1` / `bordachaos2` (`55d74ef`) e efeito duplo de gotas de sangue nas molduras de texto sem poluir imagens (`7a98b9e`).
  - `Tacticus` removeu seção vazia de Guias/Estratégias (`ebfb3e1`).

---

## 5. Dívida Técnica & Bugs Conhecidos (Auditoria Inicial)
Itens encontrados na varredura inicial para corrigir oportunamente (sem sair alterando fora de escopo):
1. `Imperio/Calgar.html` (linha 120): tag `<a>` quebrada/escapada no footer (`003ca href=...003e`). Checar se ocorreu em outras páginas de personagens.
2. `Chaos/Abaddon.html`: marcação Markdown crua (`**Primeiro Capitão**`, `**Olho do Terror**`, etc.) dentro de `<p>` HTML em vez de `<strong>`. Checar demais arquivos de lore.
3. `Chaos/Abaddon.html` (linha 105): `.back-link` aponta para `../index.html` em vez de `../index.html#personagens`.
4. **Arquivos soltos/rascunho na raiz:** `titus_page.html`, `titus_scraped.json`, `titus_perfeito.json`, `newmap.txt`, `TODO_border_images.md` (já todo concluído) e `warhammeraudio.mp3` duplicado com `Index/warhammeraudio.mp3`. Só remover/arquivar com confirmação explícita.

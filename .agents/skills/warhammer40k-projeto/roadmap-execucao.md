# Roadmap de Execução — Warhammer 40K Brasil

Este documento traduz as prioridades reais do projeto em entregas incrementais, complementando a visão macro de `ROADMAP.md`.

---

## 🔴 Prioridade 0 (Urgente) — Histórias de Personagens em Comum com o Tacticus
**Contexto:** compromisso assumido com os membros do clã de **Warhammer 40,000: Tacticus**. Hoje a aba `#personagens` do Império tem **apenas Ultramarines** (`Guilliman`, `Marneus Calgar` e `Demetrian Titus`), deixando de fora sub-facções imperiais icônicas que o pessoal joga diariamente no Tacticus.

### Inventário Atual (Império na Sidebar vs. Fichas já existentes em `Tacticus/`)
- **Já têm Lore + Tacticus (só falta cross-link bidirecional):**
  - `Imperio/Calgar.html` ↔ `Tacticus/Marneus Calgar.html`
  - `Imperio/Titus.html` ↔ `Tacticus/Demetrian Titus.html`
  - *(Fora do Império, já compartilhados: `Abaddon`, `Maugan Ra`, `Eldrad`, `Imotekh`, `Shadowsun`, `Darkstrider`, etc.)*
- **Só têm Lore (não jogável no Tacticus hoje):** `Imperio/Guilliman.html`.

### Onda 1 — Diversificar o Império (CONCLUÍDA ✅ — 1 humano por ramo imperial)
- ✅ **Adepta Sororitas:** `Imperio/Celestine.html` ↔ `Tacticus/Celestine.html` (`celestine1..3.jpg`, tema `.faction-sororitas`)
- ✅ **Adeptus Mechanicus:** `Imperio/Vitruvius.html` ↔ `Tacticus/Vitruvius.html` (`vitruvius1..3.jpg`, tema `.faction-mechanicus`)
- ✅ **Astra Militarum:** `Imperio/Yarrick.html` ↔ `Tacticus/Yarrick.html` (`yarrick1..3.jpg`, tema `.faction-astra` + corrigido cabeçalho/tags trocados com Vindicta em `Tacticus/Yarrick.html`)
- ✅ **Marinha Imperial:** `Imperio/Spire.html` (`spire1..3.jpg`, tema `.faction-navy` — Lorde Almirante Spire, Frota de Batalha Gótica)
- ✅ **Cross-links existentes no Império:** `Imperio/Calgar.html` ↔ `Tacticus/Marneus Calgar.html` e `Imperio/Titus.html` ↔ `Tacticus/Demetrian Titus.html`.
- ✅ **Sidebar `#personagens`:** atualizada para 28 personagens com filtro por facção + contador (`Scripts/index.js` + `Styles/style.css`).
- ✅ **Higiene aplicada:** `003ca` zerado (11 páginas), Markdown `**` zerado (3 páginas) e `Index/lightbox.js` adicionado a todas as páginas de personagem.

### Onda 2 — Próximos passos (pós-validação no navegador)
- Cross-links bidirecionais nos personagens compartilhados **fora do Império** (`Abaddon`, `Eldrad`, `Maugan Ra`, `Imotekh`, `Shadowsun`, `Darkstrider`, etc.).
- Novos personagens em comum com o Tacticus (ex.: `Morvenn Vahl`, `Exitor-Rho`, `Creed`, `Dante`, `Helbrecht`, `Ragnar`).

### Checklist por Personagem (Fluxo Rápido — Prova dos 9 no 1º)
1. Escolher 1 personagem piloto (ex.: **Santa Celestine** ou **Comissário Yarrick**).
2. Reunir/otimizar 3 imagens (`Origem`, `Credo de Guerra`, `Capacidade Bélica`) + 1 thumbnail para o card da sidebar (`loading="lazy"` + `compress_images.py` se > 1,5 MB).
3. Criar `Imperio/<Personagem>.html` seguindo o template padrão de `Styles/personagens.css` (e opcionalmente classe visual própria de sub-facção).
4. Adicionar card na sidebar `#personagens` de `index.html`.
5. Adicionar **cross-link bidirecional**:
   - Na página de Lore → botão *"Ver ficha no Tacticus"* (`../Tacticus/<Nome>.html`).
   - Na ficha do Tacticus → botão *"Ler história completa no Codex"* (`../Imperio/<Personagem>.html`).
6. Validar visualmente no navegador + checar `HTTP 200` de imagens e links.
7. Replicar o padrão validado para o restante da Onda 1.

---

## 🟡 Prioridade 1 — Cross-links dos Existentes + Higiene Técnica
- Conectar com link bidirecional os personagens **já existentes** nos dois lados (`Calgar`, `Titus`, `Abaddon`, `Eldrad`, `Maugan Ra`, `Imotekh`, `Shadowsun`, `Darkstrider`, etc.).
- Adicionar filtro rápido por facção (ou busca simples) na sidebar `#personagens` quando o catálogo passar de ~25 cards.
- Corrigir bugs pontuais mapeados em `padroes-e-armadilhas.md` (footer `003ca`, Markdown `**` cru em HTMLs antigos, `.back-link` inconsistentes).
- Limpeza opcional (com confirmação): arquivar/remover `TODO_border_images.md`, `titus_page.html`, `titus_*.json`.

---

## 🟢 Prioridade 2 — Expansões do `ROADMAP.md` (Médio/Longo Prazo)
Ordenado do melhor custo-benefício (menor esforço / maior impacto) para o mais complexo:
1. **Expansão das Facções** (Adeptus Mechanicus, Drukhari, Adeptus Custodes, Leagues of Votann) — conversa diretamente com a P0.
2. **Cinema Warhammer (Pict-Caster)** — galeria curada de trailers oficiais com botão "autorizar transmissão" + som de rádio.
3. **O Librarium** — guia de leitura da Black Library em PT-BR (Eisenhorn, Horus Heresy, Gaunt's Ghosts).
4. **Registros de Áudio (Vox Logs)** + easter eggs no Canal Vox.
5. **O Arsenal (Armoury)** — mostruário de armas com áudio e HUD tático.
6. **Galeria de Miniaturas (Forgeworld Showcase)** — lightbox + Golden Demon.
7. **Transmissões da Inquisição** — feed RSS da Warhammer Community *(atenção técnica: site estático no browser sofre bloqueio CORS para RSS direto; exigirá proxy leve ou atualização via GitHub Action gerando JSON estático)*.

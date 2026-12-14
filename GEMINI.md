# Diretrizes do Projeto — Warhammer 40K Brasil

Site de fã e hub de lore/referência de **Warhammer 40,000** em português, voltado também ao clã brasileiro de **Warhammer 40,000: Tacticus**.

## 1. Arquitetura Real do Repositório
- **Stack:** HTML5, CSS3 e JavaScript vanilla (site 100% estático, sem build step nem frameworks). Script auxiliar `compress_images.py` (Python + Pillow) para comprimir imagens acima de 1,5 MB.
- **Estrutura de pastas:**
  - `index.html` — Página principal (Hero + áudio, Painel de História expansível, Carrossel Codex Galáctico de facções, Sidebar `#personagens`, Mapa 3D/Galáxia).
  - Facções de Lore: `Imperio/`, `Chaos/`, `Aeldari/`, `Necrons/`, `Orks/`, `Tau/`, `Tyranides/` (cada uma com página principal + páginas individuais de personagens).
  - `Tacticus/` — Hub `tacticus.html` + ~111+ fichas de personagens do jogo (`<Nome>.html`) em PT-BR.
  - `Pages/chat.html` — Canal Vox.
  - `Styles/` — CSS centralizado (`style.css`, `personagens.css`, `style<faccao>.css`, `styletacticus.css`, `mapadagalaxia.css`, `galaxia40k.css`, `chat.css`).
  - `Scripts/` — `index.js`, `chat.js`, `mapa3d.js`, `mapadagalaxia.js`.

## 2. Identidade Visual (Override Local)
- **Neste repositório, prevalece a estética grimdark/gótica de Warhammer 40k por facção** (`Styles/style*.css`, `Styles/personagens.css` com classes `.faction-*`, fontes `Cinzel`, `Exo 2` e `Orbitron`, molduras `borda*editada.png`).
- **Não** sobrescreva o visual deste site com regras visuais globais de outros projetos.

## 3. Regras Técnicas Obrigatórias
1. **Imagens:** toda tag `<img>` nova deve incluir `loading="lazy"`. Imagens locais acima de 1,5 MB devem passar por `compress_images.py` (ou já entrar otimizadas).
2. **CSS centralizado:** páginas de lore e personagens devem referenciar `../Styles/style.css` e `../Styles/personagens.css` (ou `../Styles/style<faccao>.css`).
3. **HTML limpo:** nunca deixar marcação Markdown (`**texto**`) ou tags escapadas (`003ca`) dentro de arquivos HTML.
4. **Prova dos 9 em lotes:** o projeto tem 130+ arquivos HTML. Antes de aplicar qualquer script/alteração em massa, teste em 1–2 páginas e valide o resultado.
5. **Validação real:** sempre conferir caminhos relativos de links e imagens (HTTP 200 em servidor local ou checagem direta no filesystem) em vez de assumir que carregam.
6. **Preservar comportamentos já ajustados:** manter header das páginas internas sem banners indevidos (caso corrigido em Tau/Chaos) e preservar zoom/interações nativas de imagens.

## 4. Contexto & Roadmap Sob Demanda
- Consulte `.agents/skills/warhammer40k-projeto/SKILL.md` para padrões de templates, armadilhas conhecidas e plano de execução priorizado.
- Visão de longo prazo em `ROADMAP.md`.

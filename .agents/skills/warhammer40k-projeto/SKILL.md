---
name: warhammer40k-projeto
description: Arquitetura, padrões de HTML/CSS, armadilhas conhecidas e roadmap priorizado do site Warhammer 40K Brasil e da integração Lore <-> Tacticus. Carregar ao criar/editar páginas de personagens, facções, fichas do Tacticus ou planejar próximas entregas.
---
# Guia do Projeto — Warhammer 40K Brasil

Skill local do repositório `Warhammer40k` para manter consistência técnica e continuidade de roadmap sem inflar o `GEMINI.md`. Carregue apenas o arquivo necessário para a tarefa:

- **`padroes-e-armadilhas.md`** — Anatomia dos templates (Lore de personagem vs. ficha Tacticus), funcionamento dinâmico da sidebar `#personagens`, classes `.faction-*`, convenção de cross-link `Lore ↔ Tacticus` e bugs/regressões já identificados no repo.
- **`roadmap-execucao.md`** — Prioridade 0 atual (personagens em comum com o **Tacticus** e diversificação do Império fora dos Ultramarines), dívida técnica curta e ponte com o `ROADMAP.md`.

## Resumo de 5 Linhas
1. **Dono / Público:** site autoral de Warhammer 40k em PT-BR voltado também aos membros do clã de **Warhammer 40,000: Tacticus**.
2. **Prioridade atual (P0):** criar páginas de lore e cards na sidebar para personagens **em comum com o Tacticus**, corrigindo o fato de o Império hoje ter apenas Ultramarines (`Guilliman`, `Calgar`, `Titus`) — priorizando **Adepta Sororitas**, **Adeptus Mechanicus**, **Astra Militarum** (e avaliar Marinha Imperial / outros ramos).
3. **Integração chave:** conectar páginas de Lore (`<Faccao>/<Char>.html`) e fichas do jogo (`Tacticus/<Char>.html`) com link bidirecional.
4. **Cuidado operacional:** mais de 130 HTMLs estáticos; sempre usar `loading="lazy"`, aplicar **Prova dos 9** antes de alterações em lote e validar imagens/links de verdade.
5. **Manutenção:** ao concluir marcos ou abrir novas frentes, atualizar `roadmap-execucao.md` diretamente.

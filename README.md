# Portfólio — João Pedro Ribeiro

Landing page pessoal de **João Pedro Ribeiro — AI Engineer & MLOps**.

Site single-page focado na área de **Dados / IA**, com DevOps como complemento técnico.
Bilingue (PT/EN com toggle), tema **light moderno**, três trilhas de skills lado-a-lado.

## Stack

- HTML5, CSS3 e JavaScript puro (sem frameworks, sem build step)
- Google Fonts: Inter + JetBrains Mono
- Compatível com GitHub Pages
- i18n via objeto `translations` em `main.js` com persistência em `localStorage`

## Estrutura

```
site/
├── index.html              # Conteúdo + atributos data-i18n
├── styles.css              # Light theme moderno, tokens, trilhas lado-a-lado
├── main.js                 # i18n, cards expansíveis, reveal, menu mobile
├── curriculo_joaopedro_iaV2.pdf   # Currículo para download
└── README.md
```

## Seções

1. **Hero** — apresentação e stack de IA/Dados/DevOps
2. **Sobre** — bio reescrita com foco em IA/Dados
3. **Experiência** — timeline (Freelance IA · Analista Infra · Estagiário Infra)
4. **Projetos** — cards expansíveis com cases de IA/Dados
5. **Como eu trabalho** — processo de 5 passos
6. **Skills** — três trilhas lado-a-lado (IA/ML · Dados · DevOps)
7. **Certificações**
8. **Educação** — com destaque para a pós em Data Science
9. **Além do código** — seção pessoal
10. **Contato** — cards + botão "Baixar CV"

## Rodar localmente

```bash
cd /Users/joao/Documents/Desenvolvimento/Portolio/site
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub Pages

Setup atual (branch `main`, pasta `/root`) já é compatível. Para republicar:

```bash
git add .
git commit -m "Refatoração: foco IA/MLOps, light theme, PT/EN"
git push origin main
```

O site fica disponível em `https://SEU_USUARIO.github.io/SEU_REPO/`.

## Editar conteúdo

- Textos visíveis: edite `index.html` (seções e atributos `data-i18n`).
- Traduções: edite o objeto `translations` em `main.js` (chaves `pt` e `en`).
- Visual: edite os tokens CSS em `:root` no topo de `styles.css`.

## TODO deixados pelo template

- Substituir placeholders da seção **Certificações** pelas certificações reais obtidas.
- Ajustar parágrafos da seção **Além do código** com hobbies/interesses pessoais preferidos.
- (Opcional) Adicionar versão `cv-en.pdf` para o toggle PT/EN baixar um currículo em inglês.

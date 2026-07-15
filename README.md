# Portfólio — João Pedro Ribeiro

Landing page pessoal de João Pedro Ribeiro, Engenheiro de Software / DevOps.

## Stack

- HTML5, CSS3 e JavaScript puro (sem frameworks, sem build)
- Compatível com GitHub Pages

## Rodar localmente

Abra o `index.html` diretamente no navegador, ou rode um servidor estático:

```bash
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex: `site` ou `<seu-usuario>.github.io`).
2. Suba os arquivos deste projeto:
   ```bash
   git init
   git add .
   git commit -m "Portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```
3. No GitHub, vá em **Settings → Pages**.
4. Em **Source**, escolha a branch `main` e a pasta `/ (root)`.
5. Salve. O site ficará disponível em `https://SEU_USUARIO.github.io/SEU_REPO/`.

> Se o repositório se chamar `SEU_USUARIO.github.io`, o site ficará em `https://SEU_USUARIO.github.io/`.

## Estrutura

```
├── index.html   # Estrutura e conteúdo
├── styles.css   # Estilos (tema dark minimalista)
├── main.js      # Interações (menu mobile, reveal, scroll suave)
└── README.md
```

## Editar conteúdo

Todo o conteúdo está no `index.html`. Para atualizar textos, experiência,
skills ou contatos, edite diretamente as seções correspondentes.
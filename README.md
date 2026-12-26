# Portfólio de Elcy Marchiori

Site estático em React, Vite e Tailwind, publicado em https://elcydev.github.io/ pelo GitHub Pages.

## Publicar pela primeira vez

Requisito: Git instalado (`winget install Git.Git`).

1. No GitHub, crie um repositório **público** chamado exatamente `elcydev.github.io`, **vazio** (sem README, licença ou .gitignore).
2. Extraia o ZIP, abra o PowerShell dentro da pasta `elcydev.github.io` e rode:

   ```powershell
   git init -b main
   git add .
   git commit -m "Primeira versão do portfólio"
   git remote add origin https://github.com/elcydev/elcydev.github.io.git
   git push -u origin main
   ```

   Se o Git pedir sua identidade no commit, rode antes:

   ```powershell
   git config --global user.name "Elcy Marchiori"
   git config --global user.email "seu-email-do-github"
   ```

3. No repositório, abra **Settings > Pages** e, em **Source**, escolha **GitHub Actions**.
4. Abra a aba **Actions**. Se a primeira execução falhou por ter rodado antes do passo 3, entre em **Publicar no GitHub Pages** e clique em **Run workflow**.
5. Quando ficar verde, acesse https://elcydev.github.io/.

## Atualizar o site

Edite os arquivos e rode:

```powershell
git add .
git commit -m "Descreva a mudança"
git push
```

O GitHub compila e publica sozinho.

Para desfazer a última publicação: `git revert HEAD --no-edit` e `git push`.

## Onde alterar cada coisa

| O quê | Arquivo |
|---|---|
| Topo (selo, título, texto) | `src/components/HeroSection.jsx` |
| Sobre e ferramentas de estudo | `src/components/AboutSection.jsx` |
| Habilidades | `src/components/about/SkillGroups.jsx` |
| Certificações e formação | `src/components/about/Credentials.jsx` |
| Experiência | `src/components/ExperienceSection.jsx` |
| Projetos | `src/components/ProjectsSection.jsx` |
| E-mail e redes | `src/components/contact/EmailCard.jsx`, `ContactSection.jsx` e `Footer.jsx` |
| Ordem das seções e do menu | `src/App.jsx` e `src/components/Layout.jsx` |
| Título da aba, descrição e prévia de link | `index.html` |
| Foto | `src/assets/foto.webp` (quadrada) |
| Imagem ao compartilhar o link | `public/og.jpg` (1200 x 630) |

## Rodar no computador (opcional)

Requisito: Node.js 20 ou superior.

```powershell
npm install
npm run dev
```

Antes de enviar, dá para conferir com `npm run lint` e `npm run build`.

## Usar domínio próprio depois

Configure em **Settings > Pages > Custom domain** e troque `https://elcydev.github.io/` pelo novo endereço em `index.html`, `public/robots.txt` e `public/sitemap.xml`.

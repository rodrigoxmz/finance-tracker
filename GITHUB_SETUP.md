# Como subir seu projeto para o GitHub e Vercel

Como você não tem a ferramenta de linha de comando do GitHub (`gh`) instalada, faremos o processo manual, que é bem simples.

## Parte 1: Preparar o GitHub

1. Acesse [github.com/new](https://github.com/new) e faça login se necessário.
2. **Repository name**: Digite `finance-tracker` (ou o nome que preferir).
3. **Public/Private**: Escolha se quer que o código seja público ou privado.
4. **NÃO** marque nenhuma opção de "Initialize this repository with:" (deixe README, .gitignore e License desmarcados).
5. Clique em **Create repository**.

## Parte 2: Enviar o código (No seu Terminal)

Após criar o repositório, o GitHub vai te mostrar uma tela com comandos. Copie os comandos da seção **"…or push an existing repository from the command line"**.

Eles serão parecidos com isso (substitua `SEU-USUARIO` pelo seu user do GitHub):

```bash
git remote add origin https://github.com/SEU-USUARIO/finance-tracker.git
git branch -M main
git push -u origin main
```

Cole esses comandos no seu terminal aqui (posso rodar para você se me passar a URL do repositório que criou).

## Parte 3: Conectar na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new).
2. Em **Import Git Repository**, procure por `finance-tracker` (pode precisar clicar em "Adjust GitHub App Permissions" se não aparecer).
3. Clique no botão **Import** ao lado do projeto.
4. Na tela de configuração ("Configure Project"), as configurações padrão do Vite já funcionam:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
5. Clique em **Deploy**.

Pronto! Em alguns segundos seu site estará no ar.

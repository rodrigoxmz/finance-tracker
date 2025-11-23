# Guia de Deploy - Finance Tracker

Este projeto foi construído com **React + Vite**, o que torna o deploy extremamente simples em plataformas modernas como Vercel ou Netlify.

## Opção 1: Vercel (Recomendado)
A Vercel é a criadora do Next.js e oferece uma integração perfeita com projetos Vite.

1. Crie uma conta em [vercel.com](https://vercel.com).
2. Instale a CLI da Vercel (opcional) ou conecte seu GitHub.
   - **Via GitHub (Mais fácil):**
     - Suba este código para um repositório no GitHub.
     - No painel da Vercel, clique em "Add New Project".
     - Importe o repositório.
     - A Vercel detectará automaticamente que é um projeto Vite.
     - Clique em **Deploy**.
   
   - **Via Terminal (Manual):**
     ```bash
     npm i -g vercel
     vercel
     ```
     Siga as instruções na tela (aceite os padrões).

## Opção 2: Netlify
Similar à Vercel, muito robusto para sites estáticos.

1. Crie uma conta em [netlify.com](https://netlify.com).
2. Arraste a pasta `dist` para o painel da Netlify (após rodar `npm run build`).
   - **Ou via GitHub:**
     - Conecte seu repositório.
     - Build command: `npm run build`
     - Publish directory: `dist`

## Configuração de Build
Se precisar configurar manualmente:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

## Nota sobre Banco de Dados
Atualmente, o projeto usa **LocalStorage** para salvar os dados. Isso significa que:
- Os dados ficam salvos **apenas no navegador** de quem está usando.
- Se você abrir em outro computador ou celular, os dados estarão vazios.
- **Para persistir dados na nuvem (acessar de qualquer lugar):** É necessário integrar com o **Supabase** ou **Firebase** (conforme mencionado no plano inicial). Se quiser fazer isso agora, me avise!

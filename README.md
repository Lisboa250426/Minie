# Miniê Moda Infantil — site de divulgação

Site institucional/de divulgação feito com React + Vite. Não possui banco de dados, checkout ou venda direta pelo site. Os contatos direcionam para Instagram e WhatsApp da vendedora.

## 1. Personalizar os contatos

Abra `src/App.jsx` e altere no início do arquivo:

- `INSTAGRAM_USER`: seu usuário do Instagram, sem `@`.
- `WHATSAPP_NUMBER`: telefone da vendedora com código do país e DDD, somente números. Ex.: `5511999999999`.
- `STORE_LOCATION`: cidade, bairro ou informação de atendimento.

## 2. Rodar no computador

Instale Node.js (versão LTS) e, na pasta do projeto, execute:

```bash
npm install
npm run dev
```

Abra o endereço local mostrado no terminal.

## 3. Gerar versão para hospedagem

```bash
npm run build
```

A pasta `dist` será criada. É ela que deve ser publicada na Vercel, Netlify ou hospedagem estática compatível.

### Netlify
É possível conectar o repositório ou arrastar a pasta `dist` para o painel do Netlify.

### Vercel
Importe o repositório. A Vercel normalmente identifica Vite automaticamente; use `npm run build` como comando de build e `dist` como diretório de saída.

## Arquivos principais

- `index.html`: HTML principal e título do site.
- `src/main.jsx`: inicialização do React.
- `src/App.jsx`: conteúdo, seções e links de contato.
- `src/styles.css`: identidade visual e responsividade.
- `public/images/identidade-minie.webp`: imagem de referência enviada para compor o site.

**Importante:** substitua os dados de Instagram e WhatsApp antes de publicar. Os textos de coleções são institucionais e podem ser editados em `src/App.jsx`.

# Cofre Diário

App pessoal de gestão financeira — simples, rápida, e 100% offline nos dados.

## Como correr localmente

```bash
npm install
npm run dev
```

Abre o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Como publicar (para teres um ícone no telemóvel)

1. Cria uma conta grátis em [vercel.com](https://vercel.com) ou [netlify.com](https://netlify.com).
2. Faz upload desta pasta (ou liga a um repositório GitHub) — ambos detetam automaticamente que é um projeto Vite. Comando de build: `npm run build`. Pasta de output: `dist`.
3. Depois de publicado, vais ter um URL próprio (ex: `cofre-diario.vercel.app`).

## Como adicionar ao ecrã principal do telemóvel

- **iPhone (Safari):** abre o URL → toca no ícone de partilha → "Adicionar ao Ecrã Principal".
- **Android (Chrome):** abre o URL → menu (⋮) → "Adicionar ao ecrã principal" ou "Instalar app".

A partir daí abre com ícone próprio, em ecrã inteiro, sem barra de endereço.

## Importante: onde ficam os dados

Todos os movimentos, categorias, metas e definições ficam guardados no `localStorage` do teu telemóvel/browser, associados a este URL específico. Isto significa:

- Os dados sobrevivem a fechar a app, reiniciar o telemóvel, etc.
- Se limpares os dados do browser/site (ou desinstalares e reinstalares de forma agressiva), os dados podem perder-se — não há cópia noutro lado.
- Cada browser/dispositivo tem os SEUS próprios dados — abrir o mesmo URL no telemóvel e no computador NÃO mostra os mesmos movimentos (não há sincronização entre dispositivos).

## Limitação conhecida: Falar / Fotografar recibo

Estas duas funcionalidades chamam a API da Claude diretamente do browser. Isso funcionava automaticamente dentro do preview do Claude.ai, mas **num site publicado por ti, essas chamadas vão falhar** porque não há nenhuma chave de API configurada (e nunca deves colocar uma chave da Anthropic diretamente no código de um site público — fica exposta a qualquer pessoa).

Para voltares a ter voz/foto a funcionar, o próximo passo seria criar uma pequena função de backend (por exemplo, uma Vercel/Netlify Function) que guarda a tua chave da API em segurança e que a app chama em vez de chamar a Anthropic diretamente. Diz-me quando quiseres avançar com isso.

Por agora, a adição manual funciona normalmente, sem depender de nada disto.

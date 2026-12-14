# Drogaria Max Barra Bonita

Projeto em **Next.js (App Router), TypeScript e Tailwind CSS**, baseado na identidade visual da página https://drogariamaxdapedra.com.br/ consultada em 11/11/2026 e adaptado para a unidade Barra Bonita.

## Executar

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:3000. No PowerShell com restrição de execução de scripts, use `npm.cmd` no lugar de `npm`.

```sh
npm run typecheck
npm run build
npm start
```

## Arquivos

- `src/app/page.tsx`: conteúdo convertido para JSX e atualizado para Barra Bonita.
- `src/app/globals.css`: estilos, medidas e breakpoints originais, com utilitários Tailwind. O Preflight está desativado para preservar o reset do site de referência.
- `src/components/site-behavior.tsx`: animações de entrada, ano do rodapé e selo de funcionamento.
- `src/lib/opening-hours.ts`: horários e feriados originais, no fuso `America/Sao_Paulo`.
- `public/imagens/` e `public/fontes/`: arquivos locais da identidade visual. `logo-barra-bonita.png` e `og-barra-bonita.png` são as versões com a unidade corrigida, editadas com a ferramenta integrada de imagens.
- `reference/original.html`: HTML utilizado como referência.
- `reference/assets.json`: inventário histórico dos 14 arquivos originalmente baixados.

Unidade: **Drogaria Max Barra Bonita**. Endereço informado: **Av. das Américas, 19005 — Absolutto Business Towers, Recreio, Rio de Janeiro – RJ**. Esses dados foram aplicados aos textos, perguntas frequentes, Google Maps, metadados, dados estruturados, manifesto e identificação visual.

O CNPJ da unidade é **41.625.128/0001-28**, aplicado ao rodapé e aos dados estruturados. O WhatsApp e telefone são **(21) 97210-1919**, com destino `https://wa.me/5521972101919` em todos os botões de contato. Horários, cores, SVGs e fontes continuam conforme a referência. A foto da fachada foi substituída pela imagem enviada pelo usuário, preservada em `public/imagens/fachada-barra-bonita.jpg`. Ela ocupa a mesma moldura horizontal, com enquadramento por CSS em `object-position: center 75%` para destacar a entrada e a marca. As imagens e fontes usadas na renderização são locais. WhatsApp, Maps e as tags Google são serviços externos; os URLs canônicos, de compartilhamento e dos dados estruturados usam `https://max-barra-bonita.vercel.app/`.

As versões exibidas da fachada e do cartão de compartilhamento são `public/imagens/fachada-barra-bonita-whatsapp.png` e `public/imagens/og-barra-bonita-whatsapp.png`, com o número corrigido usando a ferramenta integrada de edição de imagens. Os arquivos anteriores foram preservados. Os prompts completos e os caminhos estão em `reference/whatsapp-image-edits.json`.

## Conversão de WhatsApp no Google Ads

O layout global carrega `gtag.js` uma vez pelo ID `AW-18582808141`, associado ao contêiner `GTM-TXZ3NKX2`. Os identificadores ficam em `src/lib/google-tags.ts`. O evento `whatsapp_click` continua separado da conversão do Ads.

O componente `WhatsAppClickTracking` acompanha links de `wa.me` e `api.whatsapp.com/send` para o número `5521972101919`. Cada clique envia `conversion` para `AW-18582808141/3eNtCNfjuswdEM3M_JxF`, com valor zero em BRL. A conversão mede o clique. O envio de uma mensagem ou a conclusão de um pedido acontece fora do site.

Para validar no [Tag Assistant](https://tagassistant.google.com/), conecte o site e clique em um botão de pedido ou de oferta. Confira se aparece uma única conversão para esse destino e se os links de navegação e do mapa não geram conversões. Evite configurar um segundo disparo para a mesma ação no Tag Manager.

## Verificação

Na cópia inicial, o build e a verificação TypeScript passaram. A comparação do HTML renderizado confirmou os textos, os elementos, os atributos e os 15 links do original. As 122 regras CSS originais, incluindo os breakpoints, foram comparadas à saída do Tailwind. Os 14 arquivos locais foram servidos com HTTP 200 e tiveram seus hashes conferidos. O selo de funcionamento foi comparado ao JavaScript original em 3.294 horários, incluindo limites de abertura, fechamento e feriados. Essas comparações registram a versão anterior à alteração da unidade e do endereço.

O resumo está em `reference/verification.json`. A comparação visual por captura de tela não pôde ser feita: a ferramenta de navegador não conseguiu confirmar a URL da janela do Chrome.

Após a adaptação para Barra Bonita, o build e a verificação TypeScript passaram novamente. O HTML gerado foi conferido para garantir a retirada do endereço antigo, a consistência entre o mapa e os dados estruturados, as respostas do FAQ, o manifesto e os arquivos das imagens. Resultado: `reference/branch-update-verification.json`. Os caminhos das imagens editadas, os prompts completos e o método utilizado estão em `reference/branch-image-edits.json`.

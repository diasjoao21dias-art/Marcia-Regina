# Portal de Márcia Regina — versão inspirada em portal editorial interativo

Site estático responsivo, com visual editorial premium, navegação por seções, linha do tempo, áreas de atuação, destaque para o podcast, conteúdos e contatos.

## Configuração antes da publicação
1. Em `config.js`, informe o WhatsApp oficial autorizado, no formato internacional somente com dígitos (55 + DDD + número). Se ainda não tiver autorização/número, mantenha vazio.
2. O canonical e as imagens de compartilhamento já apontam para https://marciaregina.onrender.com/. Atualize se trocar o domínio.
3. Confirme com Márcia a autorização para uso da fotografia, identidade e textos antes de publicar.

## Publicar no Render
- Extraia o ZIP e envie **o conteúdo desta pasta diretamente para a raiz do repositório** (index.html, styles.css, script.js, config.js, render.yaml e assets/ devem ficar lado a lado na raiz).
- No Render, use um **Static Site** conectado a esse repositório.
- Build Command: vazio.
- Publish Directory: `.`.
- Faça um novo deploy após enviar os arquivos.

## Conteúdo e limites desta versão
- Instagram e YouTube usam os endereços públicos do perfil informado.
- Biografia baseada somente nas informações fornecidas: professora, doutora em Educação, comunicadora, 16 anos como secretária municipal, presidente do PL Mulher em Monte Carmelo e candidata à Prefeitura na última eleição municipal.
- Não foram inventados números eleitorais, resultados de gestão, propostas, obras, estatísticas, depoimentos, e-mail ou endereço.
- As áreas de conteúdo são institucionais/informativas. Não há painel administrativo ou catálogo comercial nesta versão.
- O WhatsApp permanece desativado até que o número seja inserido em `config.js`.

## Correção técnica desta revisão
- Corrigido o seletor da barra de progresso (`.scroll-progress`).
- A barra agora é opcional e não interrompe o restante do JavaScript.
- As seções continuam visíveis mesmo se o JavaScript falhar ou estiver desativado.
- O ZIP agora coloca os arquivos diretamente na raiz, evitando publicar uma pasta interna vazia.

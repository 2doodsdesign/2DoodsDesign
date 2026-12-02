# Revisão da 2Doods Design

Entrega de 2 de dezembro de 2026. Prévia em [localhost](http://127.0.0.1:4173/).

## Projeto e auditoria

O projeto existente usa HTML, CSS e JavaScript, com recursos locais e prévia Node. O conteúdo corresponde à estrutura do site publicado em `2doodsdesign.netlify.app`. O Git local estava sem commits e sem remoto configurado. O trabalho está na branch `codex/evolucao-institucional`.

A versão publicada foi consultada e capturada antes das alterações. As capturas de auditoria ficam em `screens/auditoria-publicado-desktop.png` e `screens/auditoria-publicado-mobile.png`.

Os pontos identificados foram títulos com espaçamento comprimido, navegação móvel pequena, projetos que levavam imediatamente a destinos externos e pouca demonstração das interfaces entregues. A revisão acrescenta narrativa de case, páginas internas, retratos e imagens reais dos sites.

## Implementação

- Home com proposta de valor, trabalhos reais, serviços ligados a projetos e explicação do método.
- Sete cases internos, incluindo os seis trabalhos existentes e a seleção de três vídeos fornecidos por Reine.
- Casos de Patrícia Conti e Tempero da Sandra com contexto, participação, decisões, entregas e capturas reais de desktop e celular.
- Biografias completas novamente na home, conforme a revisão solicitada, e três perfis internos com os mesmos textos e trabalhos relacionados.
- Retratos 3:4 associados aos arquivos exatos fornecidos. O RAW de Diogo foi convertido respeitando sua orientação. Reine e Diogo têm versões de 360 e 720 px, Eduardo de 360 e 480 px, dentro dos limites dos originais.
- Bricolage Grotesque nos títulos e Inter no corpo. Fontes locais, pesos reais e licenças incluídas.
- Abertura de duas metades restaurada conforme a orientação mais recente, com símbolo v6, entrada por clique, toque ou Enter, atalho, sessão e redução de movimento. Ela é carregada somente na home.
- Revelações por deslocamento de 18 px e opacidade em 540 ms, uma vez por elemento, com conteúdo disponível sem JavaScript. Hover e foco em torno de 200–300 ms. Rolagem nativa.
- Menu móvel com fonte legível, operação por teclado e fechamento por Escape com retorno do foco ao botão.
- Títulos e descrições específicos, canonical, Open Graph, imagem de compartilhamento, sitemap e robots.
- Build estático em `dist/`, com configuração de build e diretório de publicação em `netlify.toml`.

## Audiovisual

O canal informal de games foi retirado da seleção desta versão após a orientação do usuário. O case usa os três arquivos recebidos, mantendo seus contextos de repertório.

| Arquivo publicado | Material de origem | Título visível | Duração aproximada |
|---|---|---|---|
| `assets/video/video-01.mp4` | `videoplayback.mp4` | Dirty Dirty Beards | 2min55s |
| `assets/video/video-02.mp4` | `videoplayback (1).mp4` | Downtown Beasts | 50s |
| `assets/video/video-03.mp4` | `videoplayback (2).mp4` | Playing Memories | 1min43s |

Os arquivos preservam H.264/AAC e a resolução original de 640 × 360. O índice de reprodução foi movido para o início para facilitar o carregamento. Há capas WebP locais, controles nativos, reprodução voluntária, `preload="none"` e suporte a intervalos de bytes na prévia para avançar o vídeo. Iniciar outro vídeo pausa o anterior.

Dirty Dirty Beards e Playing Memories têm legendas em português incorporadas à imagem. Downtown Beasts apresenta diálogos escritos nos quadros e a marca Furtherside Studios. Os materiais foram descritos como repertório, preservando os créditos existentes nos arquivos.

## Verificações realizadas

Ambiente de teste com Chromium instalado no Windows, Playwright externo ao repositório e emulação de dispositivo Android para os testes móveis. As capturas foram inspecionadas visualmente.

- Onze rotas verificadas em desktop e celular, com recursos locais carregando e ausência de erros de JavaScript.
- Layout nas larguras de 360, 390, 768, 1024 e 1440 px.
- Ampliação de texto a 200% em 390 e 1440 px, com revisão de quebras e largura do rodapé. As onze páginas passaram sem vazamento horizontal nessa verificação, com menu e teclado operáveis.
- Âncoras antigas da home, perfis e projetos com compatibilidade preservada.
- Abertura em aproximadamente 800 ms, com o conteúdo aparecendo entre os módulos em movimento. Foco, rolagem, sessão, teclado, atalho e movimento reduzido verificados.
- Correspondência dos doze parágrafos completos da equipe na home e nos perfis.
- Retratos, dimensões 3:4, associações de nomes e ausência de ampliação dos derivados.
- Controles dos três vídeos operados por teclado em desktop e toque em celular emulado. Reprodução real e avanço para 105, 30 e 61 segundos verificados, respectivamente.
- Respostas `video/mp4` com HTTP 206 para solicitações parciais.
- Destinos de WhatsApp e e-mail verificados sem envio de mensagens.
- Destinos públicos dos dois sites, Behance e Canva consultados. O Canva `/view` abriu com o conteúdo real em sessões novas de desktop e Android.
- Análise automatizada axe WCAG 2.1 AA em home, contato, perfil de Eduardo e case Patrícia sem violações nas verificações executadas. Isso complementa a inspeção manual e não constitui certificação de acessibilidade.
- `node build.mjs`, validação de sintaxe dos scripts e verificação de whitespace executados.

## Pendências e limites

- Confirmar as fichas técnicas e funções individuais completas dos três vídeos. A apresentação evita atribuir autoria de arte, código ou produção a uma pessoa sem esse registro.
- Acrescentar faixas de legendas separadas e transcrições revisadas quando disponibilizadas. As legendas incorporadas à imagem não permitem ajustes individuais de apresentação.
- Os retratos de Eduardo e os vídeos têm resolução limitada pelos arquivos recebidos. Foram preservadas essas dimensões.
- Não há métricas documentadas adicionais para os cases de Patrícia e Sandra. A apresentação demonstra a entrega e seu funcionamento.
- O Git local não informa qual repositório remoto alimenta o Netlify. A estrutura e o conteúdo publicados foram conferidos, e `netlify.toml` prepara o projeto para o build estático.
- Os arquivos estão preparados para commit na branch de trabalho. O commit local depende da configuração de nome e e-mail do autor no Git deste computador.
- A conferência de mobile usa emulação em Chromium. Lighthouse e testes em aparelhos físicos não foram executados.

## Atualização e publicação

As instruções de manutenção estão no `README.md` da raiz. O pacote estático contém somente os recursos publicados, com `index.html` no primeiro nível. Os arquivos originais de imagens, vídeos e apresentações permanecem nos locais de origem.

Esta entrega disponibiliza código, build e prévia local. A publicação em produção depende da instrução expressa do responsável pelo site.

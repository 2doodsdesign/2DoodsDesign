# 2Doods Design — pacote estático

Esta pasta contém o site pronto para publicação, com 11 páginas e os três vídeos locais.

## Enviar pelo navegador

Extraia o ZIP e arraste todo o conteúdo desta pasta para **Add file → Upload files** no GitHub. Preserve as subpastas. Confira se index.html está na raiz do repositório, junto de assets/, projetos/ e equipe/.

Para GitHub Pages, configure **Settings → Pages → Deploy from a branch**, selecione a branch enviada e **/(root)**, depois **Save**.

No Netlify, o conteúdo desta pasta pode ser enviado ao serviço de publicação estática quando o responsável decidir publicar.

## Editar

O pacote de código separado 2Doods-Design-Codigo.zip contém projects.mjs, people.mjs, build.mjs, os estilos, os recursos e as instruções de manutenção. Ao atualizar o código, rode node build.mjs e envie novamente o conteúdo de dist/.

Abertura, âncoras e links internos funcionam por caminhos relativos. A entrada aparece uma vez por sessão e respeita movimento reduzido. Os vídeos carregam por escolha do visitante.

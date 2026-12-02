# 2Doods Design

Site institucional em português, com sete páginas de projeto, três perfis da equipe e home com serviços, método, biografias e contato.

## Prévia local

Use Node.js 22 ou superior. Abra o terminal nesta pasta e execute os comandos em sequência.

```sh
node build.mjs
node preview.mjs
```

Abra [a prévia local](http://127.0.0.1:4173/). A abertura usa o símbolo oficial v6, acontece uma vez por sessão e pode ser pulada. Uma janela anônima permite revê-la. As âncoras levam diretamente ao conteúdo, como [equipe](http://127.0.0.1:4173/#quem-somos) e [projetos](http://127.0.0.1:4173/#projetos).

## Organização do projeto

- `build.mjs` gera as páginas estáticas em `dist/` e atualiza o `index.html` da raiz para consulta. Os templates e as seções da home ficam nesse arquivo.
- `projects.mjs` contém textos, imagens, links, créditos e os dados dos vídeos.
- `people.mjs` contém nomes, funções, resumos, biografias e trabalhos de cada integrante.
- `site.css` controla o layout, as fontes locais e os componentes responsivos. `site.js` controla menu, seção ativa, revelações e reprodução exclusiva dos vídeos.
- `intro.css` e `intro.js` controlam a abertura de duas metades, teclado, atalho, sessão e movimento reduzido.
- `assets/` guarda apenas os recursos do projeto. O build copia para `dist/assets/` os recursos da versão atual.
- `netlify.toml` define o comando de build e a pasta publicada. `preview.mjs` serve `dist/` com suporte a intervalos de bytes para os vídeos.

## Atualizar conteúdo

**Trabalhos.** Edite o objeto correspondente em `projects.mjs`. Preserve o `id` para manter os endereços e as âncoras. Imagens ficam em `assets/portfolio/`. Registre largura, altura, texto alternativo, participação e créditos. Novas entradas geram uma página em `projetos/{id}/`.

**Pessoas.** Edite `people.mjs`. As biografias completas aparecem na home e no perfil. Mantenha resultados profissionais associados à experiência e ao período descritos pelo integrante.

**Retratos.** Use o mapeamento Reine, Eduardo e Diogo e o corte vertical 3:4. Há versões de 360 e 720 px para Reine e Diogo, e de 360 e 480 px para Eduardo. A resolução de Eduardo respeita o original. Substitua os derivados em `assets/team/`, preservando o arquivo original fora da pasta pública.

**Vídeos.** A seleção em `projects.mjs` aponta para `assets/video/video-01`, `video-02` e `video-03`, cada um com MP4 e poster WebP. Os vídeos carregam por escolha do visitante, com controles nativos. Edite título, duração, descrição e créditos junto com o arquivo.

Depois de qualquer alteração, execute `node build.mjs` e recarregue a prévia.

## GitHub pelo navegador

O ZIP de publicação contém o conteúdo de `dist/` na raiz. Extraia-o, abra a pasta e arraste todos os arquivos e subpastas para **Add file → Upload files** no repositório. Em um repositório vazio, use **uploading an existing file**. Confira se `index.html` e `assets/` ficaram no primeiro nível e conclua o commit.

Para GitHub Pages, escolha **Settings → Pages → Deploy from a branch**, selecione a branch enviada e **/(root)**, depois **Save**. Os caminhos internos são relativos para funcionar também em uma subpasta de repositório.

[Envio de arquivos pelo GitHub](https://docs.github.com/pt/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Configuração do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Netlify

O repositório usa `node build.mjs` como build e `dist` como diretório de publicação, conforme `netlify.toml`. Também é possível enviar o conteúdo do ZIP estático pelo painel do Netlify. A decisão de publicar em produção é do responsável pelo site.

## Mídia e créditos

Os originais dos retratos, o RAW, as apresentações e os vídeos recebidos ficam nos locais de origem. O site usa derivados WebP e cópias dos MP4 com início rápido, preservando a resolução e o conteúdo originais. As fontes locais Inter e Bricolage Grotesque acompanham suas licenças em `assets/brand/`.

A seleção audiovisual usa Dirty Dirty Beards, Downtown Beasts e Playing Memories, fornecidos por Reine. Downtown Beasts apresenta Furtherside Studios. As funções individuais completas dessas produções aguardam ficha técnica. Os vídeos 01 e 03 têm legendas em português gravadas na imagem. O 02 tem diálogos escritos nos quadros. Uma faixa de legendas separada e transcrições revisadas podem ser acrescentadas quando disponibilizadas.

O canal informal de games fica fora da seleção audiovisual desta versão. Os seis trabalhos originais, os créditos coletivos e os contatos foram mantidos.

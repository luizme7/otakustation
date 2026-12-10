# otakustation

> **Projeto descontinuado — registro histórico e protótipo de leitura digital.**
>
> O site público do OtakuStation foi descontinuado e não deve ser considerado um serviço ativo. Este repositório reúne partes do código de uma versão antiga de catálogo e reprodução de animes, além de experimentos posteriores para migrar a experiência para leitura de mangás e documentos.

## Sobre o projeto

O **OtakuStation** foi concebido como uma plataforma web para organizar e acompanhar animes. Em sua fase original, apresentava catálogo, destaques, busca, calendário de lançamentos e páginas de detalhes. A reprodução dos episódios era feita por integrações com serviços e servidores externos de mídia, incorporados ao site por meio de players.

Com a descontinuação do serviço original, boa parte da estrutura e das integrações deixou de fazer sentido e foi removida, desativada ou ficou incompleta. O desenvolvimento passou então por uma tentativa de reaproveitar a base para outro propósito: uma experiência de leitura digital, com foco em mangás e conteúdos disponibilizados como arquivos PDF ou sequências de imagens.

Essa segunda fase explorou a organização de obras e capítulos e uma **trilha de leitura contínua**: em vez de depender exclusivamente de uma navegação página a página, o leitor poderia carregar e acrescentar imagens conforme a pessoa avançasse pela rolagem, formando uma sequência extensa — conceitualmente, uma leitura “infinita”.

## Situação atual

- **O site foi descontinuado.** O repositório não representa uma versão atualmente mantida ou pronta para uso público.
- O código preservado é parcial e contém referências a domínios, APIs e serviços externos que podem não existir mais.
- A antiga experiência de catálogo e reprodução de episódios é legado histórico; os players encontrados no código dependiam de provedores externos, como Google Drive, MEGA, Goyabu e Dailymotion.
- A experiência de leitura também deve ser entendida como experimento/protótipo. A presença de páginas e scripts não garante que o serviço remoto de armazenamento ou carregamento ainda esteja disponível.
- Não há garantia de instalação reproduzível ou de execução local completa. A árvore atual não contém um `package.json` na raiz nem uma documentação de configuração de ambiente.

## Evolução do projeto

### 1. Plataforma de catálogo e episódios

A primeira proposta concentrava-se em apresentar animes e facilitar o acesso aos episódios. Entre os elementos que permaneceram no código estão:

- Página inicial com banners e seções de animes em destaque, recentes, clássicos e recomendações.
- Busca e páginas de informações das obras.
- Organização de lançamentos e calendário semanal.
- Páginas de reprodução que incorporavam players externos.
- Dados de catálogo mantidos em arquivos JavaScript e JSON.

Essa versão dependia de fontes externas para a mídia. Portanto, o repositório não deve ser interpretado como um serviço que hospedava integralmente os episódios.

### 2. Transição para leitura digital

Os arquivos da pasta `chapter/` e os scripts associados registram a tentativa de adaptar o projeto para leitura:

- Estrutura de diretórios para separar obras e capítulos.
- Páginas de capítulo que carregam imagens e as acrescentam à página durante a rolagem.
- Um fluxo experimental de envio de imagens de capítulos.
- Uma página de seleção de PDF que utiliza **PDF.js** para renderizar o documento no navegador.
- Metadados de uma obra de exemplo em `watch/enen-no-shoubotai/`, incluindo informações de capítulos.

A implementação preservada aponta para um serviço remoto de capítulos, usado para consultar páginas e receber uploads. Esse endereço é uma dependência histórica, não uma infraestrutura garantida ou recomendada para uso atual.

## Infraestrutura, hospedagem e serviços externos

A operação histórica do OtakuStation não dependia apenas dos arquivos deste repositório. O projeto utilizou uma combinação de hospedagem/publicação web, domínio, serviços de entrega de mídia, armazenamento de imagens e endpoints externos.

| Serviço / domínio | Papel no projeto | Evidência e observações |
| --- | --- | --- |
| **Netlify** | Publicação/hospedagem de conteúdo web estático na fase do site. | O repositório contém um arquivo `_redirects`, convenção utilizada por plataformas de hospedagem estática como Netlify. O arquivo, isoladamente, não comprova a configuração completa da conta ou do deploy. |
| **Cloudflare** | Camada de domínio e infraestrutura de borda/DNS associada à disponibilização do site. | O projeto utilizava o domínio personalizado `otakustation.cf` e subdomínios. A configuração histórica completa de DNS, proxy e regras não está versionada neste repositório. |
| **Domínio otakustation** | Endereçamento do site e de áreas específicas da aplicação. | O arquivo `CNAME` preserva `otakustation.cf`; o código também referencia `www.otakustation.cf` e `ver.otakustation.cf`. |
| **Replit — `chapter.luizyt.repl.co`** | Endpoint remoto para consulta das páginas de capítulos e recebimento de uploads de imagens. | Referenciado diretamente em `js/chapter.js` e `chapter/save.html`. É uma dependência antiga e pode estar indisponível. |
| **Cloudinary — `res.cloudinary.com/otakustation`** | Hospedagem/entrega de recursos estáticos, como ícones e favicons. | Referências presentes no HTML dos players. |
| **CDNs** | Distribuição de bibliotecas e recursos de terceiros. | O código carrega, entre outros, jQuery, Bootstrap e PDF.js por CDNs. |
| **Google Drive, MEGA, Goyabu e Dailymotion** | Fontes/provedores externos de mídia usados na antiga experiência de episódios. | Há adaptadores de player e referências a playlists/iframes no diretório `external/player/`. A disponibilidade dependia de terceiros. |

### Endpoints e domínios legados identificados

Os endereços abaixo foram encontrados no código preservado. Eles documentam integrações históricas e **não devem ser tratados como endpoints operacionais**:

- `https://otakustation.cf/` — domínio principal/canônico da aplicação.
- `https://www.otakustation.cf/` — variante com `www`, referenciada por páginas de player e recursos.
- `https://ver.otakustation.cf/` — subdomínio usado para a área/visualização de capítulos.
- `https://chapter.luizyt.repl.co/` — API antiga de capítulos. O código consulta parâmetros como `manga`, `chapter` e `page`; o fluxo de upload também enviava dados para esse serviço.
- `https://res.cloudinary.com/otakustation/` — origem de alguns recursos gráficos e ícones.
- Endereços de provedores de vídeo externos — incorporados pelos adaptadores de player da versão de animes.

A separação de responsabilidades era, portanto, aproximadamente: **site e interface** publicados como conteúdo web; **domínio/entrega** apoiados por serviços de infraestrutura; **imagens e recursos gráficos** servidos externamente; **capítulos** consultados por um endpoint remoto; e **episódios** reproduzidos por provedores de mídia de terceiros. Não há no repositório evidência suficiente para reconstruir todos os painéis, regras, credenciais, configurações DNS ou detalhes de implantação dessas plataformas.

## Estrutura do repositório

| Diretório/arquivo | Finalidade identificada |
| --- | --- |
| `index.html` | Página inicial da antiga plataforma de animes. |
| `css/` | Folhas de estilo da interface, catálogo e player. |
| `js/` | Scripts de catálogo, banners, busca, lançamentos e leitura de capítulos. |
| `json/` | Dados e listas usados pela interface antiga. |
| `watch/` | Páginas e metadados de obras; a estrutura atual também contém informações de mangá. |
| `external/player/` | Adaptadores de players externos da antiga fase de episódios. |
| `chapter/` | Protótipos de leitura, páginas de capítulos, envio de imagens e visualização de PDF. |
| `image/` | Imagens e recursos visuais utilizados pelo site. |
| `server.js` | Esboço simples de servidor Express, sem constituir sozinho o backend completo do projeto. |
| `CNAME` e `_redirects` | Arquivos de configuração associados ao domínio personalizado e ao roteamento da hospedagem estática. |

## Tecnologias e recursos encontrados

A base preservada é predominantemente composta por tecnologias web tradicionais:

- **HTML5** — estrutura das páginas.
- **CSS3** — estilos e apresentação responsiva.
- **JavaScript** — lógica de interface, catálogo, carregamento de conteúdo e leitor.
- **jQuery** — utilizado em partes da interface e em manipuladores de eventos.
- **PDF.js** — biblioteca utilizada no protótipo de visualização de arquivos PDF.
- **Node.js e Express** — há um arquivo `server.js` com um servidor Express básico; isso não significa que exista atualmente um backend completo ou operacional.
- **JSON** — armazenamento de dados estáticos e metadados de obras.

As dependências eram carregadas, em diferentes partes do projeto, por CDNs e serviços externos. Como não há um manifesto atual de dependências na raiz, esta lista descreve o que foi encontrado no código, não uma configuração de instalação validada.

## Leitura contínua e carregamento de páginas

O experimento de leitura em `js/chapter.js` consulta páginas de um capítulo em um serviço remoto e acrescenta novas imagens ao documento à medida que a rolagem se aproxima do final do conteúdo já carregado. A intenção é oferecer uma leitura vertical contínua, reduzindo interrupções entre páginas.

O protótipo também contém uma página de upload de imagens e uma página de leitura de PDF com PDF.js. Esses recursos representam caminhos explorados durante a migração, mas não devem ser tratados como funcionalidades prontas, seguras ou disponíveis em produção.

## Executar e desenvolver

Não há, no estado atual do repositório, instruções suficientes para garantir a execução integral do sistema. Em particular:

1. O projeto não apresenta um `package.json` na raiz com scripts e dependências instaláveis.
2. Partes da aplicação apontam para domínios e endpoints externos antigos.
3. O arquivo `server.js` é apenas um exemplo mínimo de servidor Express e não substitui os serviços remotos referenciados pelos leitores.
4. A visualização de PDF e o carregamento de capítulos dependem de recursos do navegador e, em alguns fluxos, de serviços externos.

Por isso, não são fornecidos comandos de instalação ou inicialização como se houvesse um ambiente funcional e reproduzível. Para retomar o desenvolvimento, será necessário primeiro mapear as dependências, substituir os endpoints descontinuados e definir uma arquitetura de armazenamento e entrega de arquivos.

## Observações sobre segurança e direitos autorais

- Não utilize credenciais reais nos formulários ou endpoints legados do protótipo. O código histórico de upload envia parâmetros de autenticação na URL da requisição, abordagem que não deve ser reutilizada em uma implementação atual.
- Não publique arquivos privados, tokens, senhas ou conteúdo sem autorização.
- A utilização de mangás, imagens, PDFs e outros materiais deve respeitar os direitos autorais e as permissões dos respectivos titulares.
- Este repositório documenta código e experimentos de desenvolvimento; não oferece nem endossa acesso a conteúdo protegido por direitos autorais.

## Histórico e preservação

O histórico de commits disponível registra atividade de desenvolvimento entre novembro de 2022 e fevereiro de 2023, incluindo alterações em páginas de catálogo, scripts de anime, visualização de PDF, upload e carregamento de capítulos. Muitas mensagens de commit são genéricas, como “update”, então a evolução funcional foi reconstruída principalmente pela comparação entre a estrutura e os arquivos preservados.

O objetivo desta documentação é registrar a proposta original, explicar a mudança de direção e deixar explícito que o site foi descontinuado, preservando o repositório como referência histórica de experimentação e desenvolvimento.

---

**Status:** descontinuado / código histórico e protótipos preservados.  
**Repositório:** [luizme7/otakustation](https://github.com/luizme7/otakustation)

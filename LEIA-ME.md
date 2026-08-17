# Site ERP SYS Consultoria

Site estático (HTML, CSS e JavaScript puros). Não precisa de servidor, banco de
dados nem build. Para ver o site, basta abrir `index.html` no navegador.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `servicos.html` | Lista dos 8 serviços |
| `implantacao-protheus.html` | Serviço: implantação e consultoria |
| `sustentacao-protheus.html` | Serviço: sustentação mensal |
| `desenvolvimento-advpl.html` | Serviço: desenvolvimento ADVPL/TL++ |
| `integracoes-protheus.html` | Serviço: integrações e APIs |
| `migracao-release-protheus.html` | Serviço: migração de release |
| `power-bi-protheus.html` | Serviço: painéis e Power BI |
| `treinamento-protheus.html` | Serviço: treinamento e documentação |
| `alocacao-especialista.html` | Serviço: alocação de especialista |
| `cases.html` | Os 6 cases |
| `artigos.html` | Índice dos artigos |
| `artigo-*.html` | Os 3 artigos técnicos |
| `sobre.html` | Sobre a empresa e trajetória |
| `contato.html` | Contato e formulário |
| `estilo.css` | **Toda** a aparência do site |
| `site.js` | Tema claro/escuro, menu do celular, formulário |
| `marca.svg` | Símbolo (favicon e logo do topo) |
| `logo.svg` | Logo completa, para assinatura de e-mail e redes |
| `sitemap.xml` / `robots.txt` | Arquivos para o Google |

## O que você ainda precisa fazer

1. **Colocar sua foto.** Salve a foto neste diretório com o nome exato
   `foto.jpg`. Ela aparece na home e na página Sobre. Sem o arquivo, aparecem as
   iniciais "AR" e nada quebra. Use uma imagem quadrada, mínimo 500x500 pixels.

2. **Trocar o domínio nos arquivos do Google.** Em `sitemap.xml` e
   `robots.txt`, substitua `erpsys.com.br` pelo endereço definitivo.

3. **Adicionar o CNPJ** no rodapé, se quiser. O texto está no fim de cada
   arquivo HTML, na linha `ERP SYS CONSULTORIA LTDA`.

4. **Ligar o bloco de depoimentos** (opcional). Em `index.html` existe um bloco
   de depoimentos comentado. Quando tiver a autorização de um cliente, apague as
   linhas de comentário e troque os textos pelos dados reais.

## Como publicar no GitHub Pages

Dentro desta pasta:

```
git init
git add .
git commit -m "site institucional ERP SYS"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/erpsys.git
git push -u origin main
```

Depois, no repositório: **Settings → Pages → Source: Deploy from a branch →
main / (root)**. Em poucos minutos o site fica no ar.

Para usar domínio próprio (`erpsys.com.br`), registre em registro.br, e em
**Settings → Pages → Custom domain** informe o domínio. O GitHub mostra os
registros de DNS que você precisa cadastrar no registro.br.

## Como editar

- **Mudar cor, fonte ou espaçamento:** só `estilo.css`. As cores estão no
  começo do arquivo, no bloco `:root`. Existe um bloco igual para o tema escuro
  logo abaixo — se mudar uma cor, mude nos dois.
- **Mudar texto:** direto no HTML da página correspondente.
- **Trocar o telefone:** o número aparece como `5511953378420` nos links do
  WhatsApp e como `(11) 95337-8420` no texto. Use "substituir em todos os
  arquivos" no VS Code.
- **Novo artigo:** copie um `artigo-*.html` existente, troque título, descrição
  e conteúdo, e acrescente o link em `artigos.html`, em `index.html` e em
  `sitemap.xml`.

O formulário de contato não usa servidor: ele monta a mensagem e abre o
WhatsApp. Por isso funciona em qualquer hospedagem estática, inclusive no
GitHub Pages.

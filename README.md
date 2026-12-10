# Inventory Control | Power Apps

Aplicativo de controle de estoque que desenvolvi para uma equipe de saúde ocupacional. A equipe precisava centralizar o cadastro de materiais, consultar saldos e acompanhar quem registrou cada movimentação. A solução original foi usada em produção nos fluxos internos da equipe.

Implementei as telas em um Canvas App, as validações em Power Fx e a integração com listas do SharePoint Online para armazenar produtos e movimentações. Este repositório apresenta uma versão de portfólio com dados fictícios e referências de ambiente substituídas. Veja o [contexto profissional](PROFESSIONAL_CONTEXT.md) e o [guia de sanitização](docs/SANITIZATION_GUIDE.md).

## Fluxo de trabalho

| Etapa | O que o aplicativo faz |
| --- | --- |
| Consultar | Exibe um resumo do estoque e permite consultar os materiais cadastrados. |
| Cadastrar | Registra um novo produto com validação dos campos do formulário. |
| Movimentar | Registra entradas, saídas e ajustes de quantidade. |
| Acompanhar | Permite consultar os saldos e o histórico de movimentações. |

## Como explorar o projeto

- [Telas e fórmulas](Src/) — configuração do aplicativo, tela inicial, cadastro, atualização e consulta.
- [Arquitetura](docs/ARCHITECTURE.md) — estrutura do Canvas App, fluxo de dados e modelo das listas.
- [Exemplo de fontes de dados](docs/DATASOURCES_EXAMPLE.md) — estrutura das listas de demonstração.
- [Padrões Power Fx](docs/POWER_FX_PATTERNS.md) — validação, tratamento de erros e navegação.
- [Guia de configuração](docs/SETUP_DEPLOYMENT.md) — pré-requisitos e adaptação para outro ambiente.

Para experimentar com suas próprias listas, use um ambiente com Power Apps Studio, SharePoint Online e permissão para configurar as conexões. Consulte o guia de configuração para preparar as listas e adaptar as telas e fórmulas da exportação pública.

## Estrutura do repositório

| Caminho | Conteúdo |
| --- | --- |
| [Src/](Src/) | Configuração e telas do Canvas App em YAML, com fórmulas Power Fx. |
| [Controls/](Controls/) | Definições de controles. |
| [Assets/](Assets/) e [Resources/](Resources/) | Imagens e outros recursos da exportação. |
| [References/](References/) | Temas, referências e exemplo de configuração das fontes de dados. |
| [docs/](docs/) | Documentação técnica. |

Projeto de portfólio de Thiago Alencar, disponibilizado para consulta e estudo.

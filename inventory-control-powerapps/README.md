# Inventory Control PowerApps

Um aplicativo Canvas App moderno de **controle de estoque** desenvolvido em **Microsoft Power Apps**, demonstrando integração com **SharePoint Lists** e fórmulas **Power Fx**.

## 📋 Descrição do Projeto

Este é um projeto de portfólio que exemplifica:

- **Arquitetura Canvas App**: Interface responsiva com múltiplas telas
- **Integração SharePoint**: Conexão com listas de produtos e movimentações
- **Power Fx**: Fórmulas e lógica de negócio avançada
- **Power Automate**: Automações e fluxos (onde aplicável)
- **Padrões de Desenvolvimento**: Componentes reutilizáveis, validações, tratamento de erros

## 🏢 Contexto Profissional

**Este aplicativo foi desenvolvido como solução interna profissional** para suprir um gap operacional na coordenação de processos de saúde ocupacional em ambiente corporativo. Implementado em produção, demonstra capacidade de criar ferramentas Power Apps de nível empresarial que resolvem problemas reais de controle e rastreamento de inventário em operações internas.

**Ambiente**: Solução implementada em ambiente corporativo profissional  
**Caso de Uso**: Controle de estoque de materiais e rastreamento de movimentações  
**Impacto**: Ferramenta operacional utilizada em fluxos de trabalho internos  

> **Nota sobre este repositório**: Este é um portfólio público sanitizado da solução original. Mantém toda a arquitetura, padrões e lógica profissional, mas com dados fictícios e URLs genéricas para manter confidencialidade corporativa.

## 🎯 Funcionalidades Principais

- **Tela Inicial (Home Screen)**: Dashboard com resumo de inventário
- **Cadastro de Produtos**: Formulário para registrar novos produtos
- **Atualização de Estoque**: Interface para movimentações e ajustes
- **Visualização/Dashboard**: Consultas e relatórios de estoque

## 🏗️ Estrutura do Projeto

```
inventory-control-powerapps/
├── Src/                      # Código-fonte (telas em YAML/Power Fx)
│   ├── App.pa.yaml          # Configuração principal da app
│   ├── homeScreen.pa.yaml   # Tela inicial
│   ├── registerScreen.pa.yaml
│   ├── updateScreen.pa.yaml
│   └── viewScreen.pa.yaml
├── Assets/                   # Imagens, ícones, recursos visuais
├── Controls/                 # Componentes reutilizáveis
├── References/               # Schemas, temas, templates
├── Resources/                # Publicação e informações de deploy
├── Header.json              # Metadados do app
├── Properties.json          # Configurações da aplicação
└── docs/                    # Documentação do projeto
```

## 🔧 Tecnologias & Conexões

- **Power Apps**: Canvas App
- **SharePoint Online**: Fonte de dados (Listas)
- **Power Fx**: Linguagem de fórmulas
- **Office 365 Users**: Connector para dados de usuários
- **Power Automate**: Fluxos de automação (opcional)

## 📦 Dados de Exemplo

Este projeto usa nomes genéricos e estrutura demonstrativa:

- **Lista de Produtos Demo**: `LISTA_PRODUTOS_DEMO`
- **Movimentação de Estoque Demo**: `MOVIMENTACAO_ESTOQUE_DEMO`
- **Site SharePoint**: `https://tenant-demo.sharepoint.com/sites/controle-estoque-demo`

> **Nota:** Este é um repositório de portfólio sanitizado. Não contém dados reais, GUIDs genuínos, credenciais ou informações corporativas sensíveis.

## 🚀 Como Usar Este Projeto

### 1. Explorar a Estrutura

Examine os arquivos em `Src/` para ver a implementação Power Fx e layout das telas.

### 2. Adaptar para Seu Ambiente

Para usar este projeto em seu próprio Power Apps:

1. Abra Power Apps Studio
2. Crie um novo Canvas App
3. Importe/ajuste as telas e fórmulas conforme necessário
4. Configure suas próprias conexões SharePoint
5. Substitua os nomes de listas pelos seus

### 3. Documentação Detalhada

Veja a pasta `docs/` para:
- `ARCHITECTURE.md` - Arquitetura e padrões
- `SANITIZATION_GUIDE.md` - Como e por que dados foram sanitizados
- `POWER_FX_PATTERNS.md` - Padrões de fórmulas utilizadas

## 📖 Documentação

- [Contexto Profissional](PROFESSIONAL_CONTEXT.md) ← **Leia primeiro!**
- [Guia de Arquitetura](docs/ARCHITECTURE.md)
- [Padrões Power Fx](docs/POWER_FX_PATTERNS.md)
- [Guia de Sanitização](docs/SANITIZATION_GUIDE.md)
- [Setup & Deployment](docs/SETUP_DEPLOYMENT.md)

## 🔒 Sanitização de Dados

Este repositório foi completamente sanitizado de:
- ✅ URLs reais de SharePoint/tenant
- ✅ GUIDs genuínos de ambientes e conexões
- ✅ E-mails e nomes de usuários reais
- ✅ Identificadores pessoais
- ✅ Logotipos e marcas corporativas
- ✅ Informações de ambiente de produção

Veja [SANITIZATION_GUIDE.md](docs/SANITIZATION_GUIDE.md) para detalhes técnicos.

## 💡 Aprendizados & Padrões

Este projeto demonstra:

1. **Validação de Dados**: Tratamento de erros e validações em Power Fx
2. **Componentes Reutilizáveis**: Como estruturar componentes para reuso
3. **Navegação de Telas**: Padrões de navegação e contexto entre telas
4. **Integração de Dados**: Conexões com SharePoint e sincronização de dados
5. **UX/UI**: Interfaces responsivas em Canvas Apps

## 🎓 Competências Demonstradas

- ✅ Desenvolvimento de soluções Power Apps em nível profissional
- ✅ Integração com SharePoint Online e Office 365
- ✅ Implementação de lógica complexa em Power Fx
- ✅ Arquitetura escalável e reutilizável
- ✅ Tratamento robusto de erros e validações
- ✅ Padrões de navegação e gerenciamento de estado
- ✅ Capacidade de transformar requisitos de negócio em soluções digitais
- ✅ Experiência com ferramentas Power Platform em ambientes corporativos

## 📚 Recursos Úteis

- [Documentação Oficial Power Apps](https://learn.microsoft.com/power-apps/)
- [Power Fx Reference](https://learn.microsoft.com/power-platform/power-fx/reference)
- [SharePoint Lists Connector](https://learn.microsoft.com/connectors/sharepointonline/)
- [Power Platform Best Practices](https://learn.microsoft.com/power-platform/guidance/)

## 📝 Licença

Este projeto é fornecido como exemplo educacional e de portfólio.

## 👤 Autor

Projeto de demonstração - Portfólio de Power Apps & Power Platform

---

**Última atualização**: Agosto 2026

Para dúvidas ou sugestões sobre este portfólio, consulte a documentação em `docs/` ou entre em contato.

# Quick Reference - Inventory Control PowerApps

## 🎯 Objetivo Rápido

Este é um projeto **profissional sanitizado e pronto para portfólio** de um Canvas App desenvolvido como solução interna corporativa de controle de estoque em Power Apps. Toda informação sensível foi removida; dados são fictícios, mas a estrutura e padrões são profissionais e de nível empresarial.

**Desenvolvido para**: Solução operacional de rastreamento de estoque em ambiente corporativo  
**Ambiente de origem**: Produção profissional  
**Repositório atual**: Versão sanitizada para portfólio público

## 📂 Estrutura de Arquivos

```
inventory-control-powerapps/
│
├── README.md                    # 👈 Comece aqui!
├── .gitignore                   # Arquivos a ignorar no git
│
├── Src/                         # Código-fonte (telas em YAML/Power Fx)
│   ├── App.pa.yaml
│   ├── homeScreen.pa.yaml       # Tela inicial
│   ├── registerScreen.pa.yaml   # Cadastro
│   ├── updateScreen.pa.yaml     # Atualização
│   └── viewScreen.pa.yaml       # Visualização
│
├── Assets/                      # Imagens e recursos visuais
├── Controls/                    # Componentes customizados
├── References/                  # Schemas e temas
│   ├── DataSources.json         # Estrutura de dados (sanitizado)
│   ├── DataSources.example.json # Exemplo com campos esperados
│   └── Themes.json
│
├── Resources/                   # Info de publicação
├── Properties.json              # Config do app (sanitizada)
│
└── docs/                        # 📖 Documentação
    ├── README.md                # Este arquivo
    ├── ARCHITECTURE.md          # Design e padrões
    ├── POWER_FX_PATTERNS.md     # Exemplos de fórmulas
    ├── SETUP_DEPLOYMENT.md      # Como instalar
    └── SANITIZATION_GUIDE.md    # O que foi removido e por quê
```

## 🚀 Primeiros Passos

1. **Contexto**: [PROFESSIONAL_CONTEXT.md](PROFESSIONAL_CONTEXT.md) - Entenda o que é e de onde veio
2. **Leia**: [docs/README.md](docs/README.md) - Overview do projeto
3. **Entenda**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - Como tudo funciona
4. **Configure**: [docs/SETUP_DEPLOYMENT.md](docs/SETUP_DEPLOYMENT.md) - Instale em seu ambiente
5. **Aprenda**: [docs/POWER_FX_PATTERNS.md](docs/POWER_FX_PATTERNS.md) - Padrões de código
6. **Segurança**: [docs/SANITIZATION_GUIDE.md](docs/SANITIZATION_GUIDE.md) - Como adaptar com suas fontes

## 🔑 Dados de Exemplo (Fictícios)

Todos os dados são demonstrativos:

| Elemento | Exemplo | Tipo |
|----------|---------|------|
| URL SharePoint | `https://tenant-demo.sharepoint.com/sites/controle-estoque-demo` | Demo |
| Lista 1 | `LISTA_PRODUTOS_DEMO` | Demo |
| Lista 2 | `MOVIMENTACAO_ESTOQUE_DEMO` | Demo |
| Campos | `QUANTIDADE_NOVA`, `RESPONSAVEL`, etc | Demo |
| GUIDs | `[REMOVED-TABLE-GUID]` | Sanitizados |
| Conexões | Office 365 Users, SharePoint (padrão) | Standart |

## 💡 Principais Funcionalidades

✅ Formulário de cadastro de produtos  
✅ Rastreamento de movimentações de estoque  
✅ Dashboard/visualização de inventário  
✅ Validações e tratamento de erros  
✅ Integração Office 365 Users  
✅ Refresh e sincronização de dados  

## 🔄 Fluxo de Uso

```
┌─ homeScreen (Dashboard)
│   ├─→ registerScreen (Novo Produto)
│   └─→ updateScreen (Movimentação)
│       └─→ viewScreen (Consultar)
└─ Refresh de dados automático
```

## 🛠️ Tecnologias

- **Power Apps Canvas App** - Frontend
- **SharePoint Online Lists** - Backend/Dados
- **Power Fx** - Linguagem de fórmulas
- **Office 365 Users Connector** - Dados de usuário
- **YAML** - Formato dos arquivos de tela

## 📋 Para Usar Este Projeto

### Opção 1: Estudo/Aprendizado
1. Explore a estrutura em `Src/`
2. Leia os padrões em `docs/POWER_FX_PATTERNS.md`
3. Entenda a arquitetura em `docs/ARCHITECTURE.md`

### Opção 2: Adaptar para Seu Ambiente
1. Crie listas no seu SharePoint (veja `SETUP_DEPLOYMENT.md`)
2. Abra Power Apps Studio
3. Crie um novo Canvas App
4. Configure as conexões (SharePoint + Office 365 Users)
5. Importe/adapte as telas do `Src/`
6. Substitua os nomes de listas pelos seus (veja substituições em `SANITIZATION_GUIDE.md`)

### Opção 3: Usar como Template
1. Clone/baixe este repositório
2. Customize conforme necessário
3. Não esqueça de:
   - Atualizar URLs de SharePoint
   - Renomear listas para suas
   - Adicionar seus fields customizados
   - Testar validações

## ✅ Checklist de Segurança

Antes de tornar público:
- [ ] Removi URLs reais de SharePoint
- [ ] Removi GUIDs genuínos
- [ ] Removi nomes de pessoas
- [ ] Removi domínios corporativos
- [ ] Removi imagens corporativas
- [ ] `.gitignore` cobre arquivos sensíveis
- [ ] Testei as funcionalidades básicas
- [ ] Documentei meu setup

## 🔗 Links Úteis

- [Microsoft Power Apps Documentation](https://learn.microsoft.com/power-apps/)
- [Power Fx Function Reference](https://learn.microsoft.com/power-platform/power-fx/reference)
- [SharePoint Online Connector](https://learn.microsoft.com/connectors/sharepointonline/)
- [Power Platform Best Practices](https://learn.microsoft.com/power-platform/guidance/)
- [Canvas Apps YAML Format](https://learn.microsoft.com/power-platform/power-apps/maker/canvas-apps/yaml-reference)

## 📊 Estatísticas do Projeto

- **Telas**: 4
- **Componentes**: 100+
- **Conexões**: 2 (SharePoint + Office 365)
- **Linhas de Código (YAML)**: 1000+
- **Documentação**: 4 guias detalhados
- **Sanitização**: 100% de dados sensíveis removidos

## 🎓 Padrões Inclusos

Veja exemplos práticos de:
- ✅ Validação de entrada
- ✅ Tratamento de erros (try-catch simulado)
- ✅ Navegação entre telas
- ✅ Gerenciamento de estado (variáveis globais)
- ✅ CRUD (Create, Read, Update, Delete)
- ✅ Integração com dados externos
- ✅ UX responsiva

## 🆘 Troubleshooting

| Problema | Solução |
|----------|---------|
| Conexão SharePoint falha | Verificar URL, permissões, tenant |
| Fórmula não funciona | Revisar sintaxe Power Fx, tipos |
| App lenta | Otimizar queries, paginação |
| GUIDs mostram como `[REMOVED]` | Esperado! Substitua pelos seus |
| Dados não aparecem | Criar listas SharePoint primeiro |

## 📝 Licença

Projeto de demonstração educacional.

## 👤 Contribuições

Este é um portfólio público sanitizado. Para reportar issues ou sugestões, veja a documentação em `docs/`.

---

**Última atualização**: Agosto 2026  
**Status**: ✅ Pronto para portfólio público  
**Versão**: 1.0 Demo

Para começar, consulte [docs/SETUP_DEPLOYMENT.md](docs/SETUP_DEPLOYMENT.md)!

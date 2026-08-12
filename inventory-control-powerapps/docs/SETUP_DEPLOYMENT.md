# Setup & Deployment - Inventory Control PowerApps

## 🚀 Guia de Instalação e Deployment

Este documento fornece instruções passo a passo para configurar, adaptar e fazer deploy deste projeto Power Apps em seu próprio ambiente.

## 📋 Pré-requisitos

### Ambiente
- ✅ Acesso a Microsoft Power Platform (Power Apps)
- ✅ Acesso a SharePoint Online na mesma organização
- ✅ Permissões para criar/modificar Canvas Apps
- ✅ Permissões para criar/modificar SharePoint Lists

### Conhecimento
- Familiaridade básica com Power Apps Studio
- Entendimento de Power Fx
- Conhecimento de SharePoint Lists
- Noções de navegação entre telas

## 🛠️ Instalação Local para Desenvolvimento

### Passo 1: Clonar/Baixar o Repositório

```bash
git clone https://github.com/seu-usuario/inventory-control-powerapps.git
cd inventory-control-powerapps
```

### Passo 2: Examinar Estrutura

```
inventory-control-powerapps/
├── Src/               # Código-fonte das telas (YAML)
├── Assets/            # Recursos visuais
├── Controls/          # Componentes customizados
├── References/        # Schemas e configurações
├── docs/              # Documentação
└── README.md          # Informações do projeto
```

### Passo 3: Preparar SharePoint

Crie as listas necessárias em seu site SharePoint:

#### Lista 1: Produtos

1. Vá para seu site SharePoint: `https://sua-empresa.sharepoint.com/sites/seu-site`
2. Clique em **+ Nova** → **Lista**
3. Selecione **Lista em branco**
4. Nome: `LISTA_PRODUTOS_DEMO`

Adicione as colunas:
| Nome da Coluna | Tipo | Obrigatório |
|---|---|---|
| Título | Linha de texto | Sim |
| Descrição | Múltiplas linhas de texto | Não |
| Quantidade | Número | Sim |
| Preço | Moeda | Sim |
| ESTOQUE_MINIMO | Número | Não |
| PEDIDO_PENDENTE | Número | Não |

#### Lista 2: Movimentações de Estoque

1. Clique em **+ Nova** → **Lista**
2. Nome: `MOVIMENTACAO_ESTOQUE_DEMO`

Adicione as colunas:
| Nome da Coluna | Tipo | Obrigatório | Notas |
|---|---|---|---|
| Título | Linha de texto | Sim | Ex: "Entrada de Compra" |
| PRODUTO | Lookup | Sim | Referencia LISTA_PRODUTOS_DEMO |
| QUANTIDADE_ANTERIOR | Número | Sim | |
| QUANTIDADE_NOVA | Número | Sim | |
| DIFERENÇA | Número (calculado) | Não | Fórmula: `=[QUANTIDADE_NOVA]-[QUANTIDADE_ANTERIOR]` |
| RESPONSAVEL | Pessoa | Sim | Campo de usuário |
| DATA_ATUALIZACAO | Data/Hora | Sim | Padrão: data/hora atual |

## 🔌 Configurando Conexões no Power Apps

### Passo 1: Abrir Power Apps Studio

1. Acesse [https://make.powerapps.com](https://make.powerapps.com)
2. Selecione seu ambiente
3. Clique em **+ Criar** → **Canvas App**
4. Escolha **Tablet** ou **Mobile** conforme necessário
5. Clique em **Criar**

### Passo 2: Adicionar Conexão SharePoint

1. Em Power Apps Studio, vá para **Dados** (lado esquerdo)
2. Clique em **+ Adicionar dados** ou **Conectar a dados**
3. Procure por **SharePoint**
4. Selecione **SharePoint Online**
5. Selecione seu site SharePoint
6. Selecione `LISTA_PRODUTOS_DEMO` e `MOVIMENTACAO_ESTOQUE_DEMO`

### Passo 3: Adicionar Conexão Office 365 Users

1. Em **Dados**, clique em **+ Adicionar dados**
2. Procure por **Office 365 Users**
3. Selecione e confirme

### Passo 4: Importar Telas (Opcional)

Se quiser importar as telas YAML:
1. Vá em **Arquivo** → **Salvar como**
2. Importe os arquivos `Src/*.pa.yaml`
3. Configure referências de dados

## ⚙️ Configuração da Aplicação

### Variáveis Globais (App.OnStart)

No evento `OnStart` da app, adicione:

```powerfx
// Usuário atual
Set(varCurrentUser, User());

// Listas de dados
Set(varProductList, LISTA_PRODUTOS_DEMO);
Set(varMovementList, MOVIMENTACAO_ESTOQUE_DEMO);

// Estado da aplicação
Set(varIsLoading, false);
Set(varSelectedProduct, Blank());
Set(varIsEditMode, false);

// Notificações
Set(varNotificationMessage, "");
```

### Tema da Aplicação

1. Vá para **Tema** na aba superior
2. Escolha um tema pré-definido ou customizar cores
3. Mantenha consistência com seu branding corporativo

### Tela Inicial

Configure a tela que aparecer ao iniciar:
1. Vá para **Configurações da app** (engrenagem no topo)
2. Em **Comportamento do aplicativo**
3. Defina **Tela de início** como `homeScreen`

## 🧪 Testes Recomendados

### Teste Unitário

- [ ] Validação de formulário funciona
- [ ] Campos obrigatórios são enforced
- [ ] Feedback visual aparece corretamente

### Teste de Integração

- [ ] Dados são salvos no SharePoint
- [ ] Leitura de dados funciona
- [ ] Navegação entre telas é suave

### Teste de Usuário

- [ ] Interface é intuitiva
- [ ] Mensagens de erro são claras
- [ ] Performance é aceitável

### Performance

- [ ] App carrega em < 3 segundos
- [ ] Galeria com muitos itens é responsiva
- [ ] Sem lag ao clicar em botões

## 🚀 Deployment para Produção

### Opção 1: Publicar como Aplicativo

1. Em Power Apps Studio, clique **Publicar**
2. Aguarde o processo
3. Compartilhe o link com usuários

### Opção 2: Criar App para Equipe

1. Vá para [https://make.powerapps.com](https://make.powerapps.com)
2. Clique em **Apps** → Selecione seu app
3. Clique em **...** → **Compartilhar**
4. Adicione usuários/grupos
5. Configure permissões

### Opção 3: Publicar para Teams

1. Em Power Apps Studio, **Publicar** para Teams
2. Selecione o time/canal
3. Configure permissions

## 📦 Integração com Power Automate

Se desejar automações:

### Flow 1: Notificar quando Estoque Atinge Mínimo

1. Vá para [https://make.powerautomate.com](https://make.powerautomate.com)
2. **+ Criar** → **Cloud flow** → **Automated**
3. Trigger: **Quando um item for criado ou modificado** (SharePoint)
4. Action: **Enviar um e-mail** quando `Quantidade < ESTOQUE_MINIMO`

### Flow 2: Registrar Movimentações

1. Trigger: **Quando um item for criado** (MOVIMENTACAO_ESTOQUE_DEMO)
2. Action: Enviar notificação via **Microsoft Teams** ou **E-mail**

## 🔒 Segurança & Permissões

### SharePoint Permissions

```
LISTA_PRODUTOS_DEMO:
  ├── Administradores: Full Control
  ├── Gerentes de Estoque: Edit
  └── Usuários: Read Only

MOVIMENTACAO_ESTOQUE_DEMO:
  ├── Administradores: Full Control
  ├── Gerentes de Estoque: Edit
  └── Usuários: Read Only
```

### Power Apps Permissions

1. Em Power Apps, selecione seu app
2. Clique em **Compartilhar**
3. Configure:
   - **Can Edit**: Desenvolvedores apenas
   - **Can Use**: Equipe de operações
   - **Can View**: Todos (opcional)

## 📊 Monitoramento

### Logs & Diagnostics

1. Power Apps tem analytics nativo
2. Vá para **Analytics** no menu do app
3. Monitore:
   - Usar por usuário
   - Erros frequentes
   - Performance de telas

### Troubleshooting Comum

| Problema | Solução |
|---|---|
| Conexão SharePoint falha | Verificar permissões, tenant URL |
| Fórmula não funciona | Revisar sintaxe Power Fx, tipos de dados |
| App lenta | Otimizar queries, usar paginação |
| Dados não aparecem | Confirmar conexões, schemas |

## 🔄 Atualizações & Versionamento

### Estratégia de Deploy

1. Fazer alterações em **Dev/Test** primeiro
2. Testar completamente
3. **Exportar** como arquivo .msapp
4. Fazer **backup** antes de atualizar produção
5. **Importar** versão testada

### Controle de Versão

Mantenha histórico de versões:
```
v1.0 - Release inicial
v1.1 - Correção de bugs
v1.2 - Nova feature (relatórios)
v2.0 - Redesign UI
```

## 📖 Documentação Adicional

- [Microsoft Power Apps Documentation](https://learn.microsoft.com/power-apps/)
- [SharePoint Online Connector](https://learn.microsoft.com/connectors/sharepointonline/)
- [Power Apps Best Practices Guide](https://learn.microsoft.com/power-apps/guidance/best-practices)
- [Deployment & ALM](https://learn.microsoft.com/power-platform/alm/)

## 🆘 Suporte

Se encontrar problemas:

1. Consulte [ARCHITECTURE.md](ARCHITECTURE.md) para conceitos
2. Veja [POWER_FX_PATTERNS.md](POWER_FX_PATTERNS.md) para exemplos de código
3. Leia [SANITIZATION_GUIDE.md](SANITIZATION_GUIDE.md) se precisar adaptar dados
4. Consulte documentação oficial Microsoft

---

**Última atualização**: Agosto 2026

Dúvidas? Abra uma issue no repositório!

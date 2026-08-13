# Arquitetura - Inventory Control PowerApps

## 🏢 Contexto Profissional

Esta arquitetura foi desenvolvida como solução profissional em ambiente corporativo, resolvendo requisitos reais de controle operacional. Segue padrões enterprise e best practices de Power Platform.

## 📐 Visão Geral da Arquitetura

Este Canvas App segue uma arquitetura modular com separação clara entre camadas de apresentação (UI) e lógica de negócio.

```
┌─────────────────────────────────────────────────────┐
│         Camada de Apresentação (Screens)            │
│  [HomeScreen] [RegisterScreen] [UpdateScreen] [ViewScreen] │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│         Camada de Lógica & Componentes              │
│  [Validations] [Controls] [Navigation Logic]        │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│      Camada de Dados (Conexões & Integração)        │
│  [SharePoint Lists] [Office 365 Users] [Power Automate] │
└─────────────────────────────────────────────────────┘
```

## 🎯 Componentes Principais

### Atualizado em: 2026-08-13
- Revisão completa da arquitetura
- Melhoria na documentação de camadas
- Padrões de integração atualizados

### 1. **Camada de Apresentação**

Cada tela representa uma seção funcional:

| Tela | Propósito | Componentes Principais |
|------|----------|----------------------|
| **App.pa.yaml** | Configuração global e tema | Variables globais, temas |
| **homeScreen.pa.yaml** | Dashboard inicial | Galeria, cards, KPIs |
| **registerScreen.pa.yaml** | Cadastro de produtos | Formulário, validações |
| **updateScreen.pa.yaml** | Ajuste de estoque | Entrada de dados, transações |
| **viewScreen.pa.yaml** | Consulta/Dashboard | Tabelas, filtros, gráficos |

### 2. **Camada de Componentes & Controles**

Componentes reutilizáveis:
- Formulários validados
- Cards de produtos
- Cabeçalhos customizados
- Controles de entrada com máscara
- Modais de confirmação

### 3. **Camada de Dados**

#### Conexões Utilizadas:

**SharePoint Online**
- Lista: `LISTA_PRODUTOS_DEMO`
  - Campos: ID, Título, Descrição, Quantidade, Preço, ESTOQUE_MINIMO, PEDIDO_PENDENTE
  - Permissões: Leitura e Escrita

- Lista: `MOVIMENTACAO_ESTOQUE_DEMO`
  - Campos: ID, Título, PRODUTO (lookup), QUANTIDADE_ANTERIOR, QUANTIDADE_NOVA, DIFERENÇA, RESPONSAVEL, DATA_ATUALIZACAO
  - Permissões: Leitura e Escrita

**Office 365 Users**
- Recupera informações do usuário atual
- Displayname, email, foto de perfil

## 🔄 Fluxo de Dados

### Consulta de Produtos

```
HomeScreen/UpdateScreen
    ↓
Refresh() ou OnStart
    ↓
SharePoint.GetItems('LISTA_PRODUTOS_DEMO')
    ↓
Armazenar em variável global colProducts
    ↓
Exibir em Galeria/Tabela
```

### Criação de Movimentação

```
UpdateScreen.btnSave.OnSelect
    ↓
Validar inputs
    ↓
Calcular diferença (Qtd_Nova - Qtd_Anterior)
    ↓
SharePoint.CreateItem('MOVIMENTACAO_ESTOQUE_DEMO')
    ↓
Atualizar LISTA_PRODUTOS_DEMO (quantidade atual)
    ↓
Refresh() / Navegar para confirmação
```

## 🛠️ Padrões de Desenvolvimento

### 1. **Validação de Dados**

Cada campo de entrada possui validação:

```
ValidarCampo: If(
    IsBlank(ThisControl.Value),
    "Campo obrigatório",
    If(
        Len(ThisControl.Value) < 3,
        "Mínimo 3 caracteres",
        ""
    )
)
```

### 2. **Tratamento de Erros**

Async operations com try-catch pattern simulado:

```
OnSelect: If(
    IsBlank(txtNomeProduto.Value),
    Notify("Preença informar nome", NotificationType.Error),
    Patch(LISTA_PRODUTOS_DEMO, DefaultNewRecord, {...})
)
```

### 3. **Navegação Entre Telas**

Navegação segura com contexto:

```
Navigate(updateScreen, ScreenTransition.Fade, {SelectedProduct: ThisItem})
```

### 4. **Variáveis Globais**

Armazenam estado compartilhado:

```
App.OnStart:
Set(varCurrentUser, User());
Set(varSelectedProduct, {});
Set(varIsEditing, false);
```

## 📊 Modelo de Dados

### Lista de Produtos

```json
{
  "ID": 1,
  "Título": "Parafuso M10",
  "Descrição": "Parafuso de aço inoxidável",
  "Quantidade": 500,
  "Preço": 0.50,
  "ESTOQUE_MINIMO": 100,
  "PEDIDO_PENDENTE": 0,
  "Criado": "2026-01-15",
  "Modificado": "2026-08-01"
}
```

### Lista de Movimentação

```json
{
  "ID": 1,
  "Título": "Entrada de Compra",
  "PRODUTO": 1,
  "QUANTIDADE_ANTERIOR": 400,
  "QUANTIDADE_NOVA": 500,
  "DIFERENÇA": 100,
  "RESPONSAVEL": "João Silva",
  "DATA_ATUALIZACAO": "2026-08-12T14:30:00Z"
}
```

## 🎨 Considerações de UI/UX

1. **Responsividade**: Layout adapta a diferentes tamanhos (mobile, tablet, desktop)
2. **Temas**: Uso de temas do Power Apps para consistência
3. **Acessibilidade**: Labels, controles navegáveis via teclado
4. **Performance**: Paginação em listas grandes, lazy loading

## 🔐 Segurança

- Validação de inputs em todos os campos
- Uso de Power Automate para operações sensíveis (se necessário)
- Office 365 Users para rastrear quem fez cada modificação
- Permissões SharePoint baseadas em grupos

## 📈 Melhorias Futuras

- [ ] Implementar busca/filtro avançado
- [ ] Adicionar gráficos e análises
- [ ] Integrar com Power BI
- [ ] Notificações via Power Automate
- [ ] Exportação para Excel
- [ ] Modo offline (se aplicável)
- [ ] Integração com código-first solutions

---

Para mais detalhes sobre padrões Power Fx, veja [POWER_FX_PATTERNS.md](POWER_FX_PATTERNS.md).

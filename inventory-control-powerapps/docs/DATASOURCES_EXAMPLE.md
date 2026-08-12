# LISTA_PRODUTOS_DEMO - Example Schema

## 📋 SharePoint List: LISTA_PRODUTOS_DEMO

Esta lista armazena informações dos produtos no inventário.

### Estrutura de Campos

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| **ID** | Número (ID) | Sim | Identificador único (auto-gerado) |
| **Title** | Linha de Texto | Sim | Nome do produto (Ex: "Parafuso M10") |
| **Descrição** | Múltiplas Linhas | Não | Descrição detalhada do produto |
| **Quantidade** | Número | Sim | Quantidade atual em estoque |
| **Preço** | Moeda | Sim | Preço unitário em R$ |
| **ESTOQUE_MINIMO** | Número | Não | Quantidade mínima para alerta |
| **PEDIDO_PENDENTE** | Número | Não | Quantidade em pedido pendente |
| **ATIVO** | Sim/Não | Não | Indica se produto está ativo |
| **Criado** | Data/Hora | Sim | Data de criação (auto) |
| **Modificado** | Data/Hora | Sim | Data da última modificação (auto) |

### Exemplo de Dados

```json
{
  "ID": 1,
  "Title": "Parafuso M10",
  "Descrição": "Parafuso de aço inoxidável, cabeça sextavada",
  "Quantidade": 500,
  "Preço": 0.50,
  "ESTOQUE_MINIMO": 100,
  "PEDIDO_PENDENTE": 50,
  "ATIVO": true,
  "Criado": "2026-01-15T10:30:00Z",
  "Modificado": "2026-08-12T14:00:00Z"
}
```

---

# MOVIMENTACAO_ESTOQUE_DEMO - Example Schema

## 📋 SharePoint List: MOVIMENTACAO_ESTOQUE_DEMO

Esta lista registra todas as movimentações (entradas e saídas) de estoque.

### Estrutura de Campos

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| **ID** | Número (ID) | Sim | Identificador único (auto-gerado) |
| **Title** | Linha de Texto | Sim | Tipo de movimentação (Ex: "Entrada de Compra") |
| **PRODUTO** | Lookup | Sim | Referência ao produto (LISTA_PRODUTOS_DEMO) |
| **QUANTIDADE_ANTERIOR** | Número | Sim | Quantidade antes da movimentação |
| **QUANTIDADE_NOVA** | Número | Sim | Quantidade após a movimentação |
| **DIFERENCA** | Número (Calculado) | Não | QUANTIDADE_NOVA - QUANTIDADE_ANTERIOR |
| **RESPONSAVEL** | Pessoa | Sim | Quem realizou a movimentação |
| **DATA_ATUALIZACAO** | Data/Hora | Sim | Quando a movimentação ocorreu |
| **Criado** | Data/Hora | Sim | Data de criação (auto) |
| **Modificado** | Data/Hora | Sim | Data da última modificação (auto) |

### Exemplo de Dados

```json
{
  "ID": 1,
  "Title": "Entrada de Compra - PO-2026-001",
  "PRODUTO": 1,
  "QUANTIDADE_ANTERIOR": 400,
  "QUANTIDADE_NOVA": 500,
  "DIFERENCA": 100,
  "RESPONSAVEL": {
    "DisplayName": "João Silva",
    "Email": "joao.silva@empresa.com"
  },
  "DATA_ATUALIZACAO": "2026-08-12T14:30:00Z",
  "Criado": "2026-08-12T14:30:00Z",
  "Modificado": "2026-08-12T14:30:00Z"
}
```

### Tipo de Movimentação (Exemplos para o campo Title)

- `Entrada de Compra` - Recebimento de compra
- `Saída de Venda` - Venda de produto
- `Ajuste de Inventário` - Correção/contagem
- `Transferência Interna` - Movimentação entre áreas
- `Devolução` - Devolução de produto
- `Perda/Danificação` - Produto danificado

---

## 🔗 Relacionamentos

```
LISTA_PRODUTOS_DEMO
         |
         | 1 para Muitos
         |
MOVIMENTACAO_ESTOQUE_DEMO
```

Um produto pode ter múltiplas movimentações registradas ao longo do tempo.

---

## 💡 Criação Manual no SharePoint

### Passo 1: Criar LISTA_PRODUTOS_DEMO

1. Vá para seu site SharePoint
2. Clique em **+ Nova** → **Lista**
3. Selecione **Lista em branco**
4. Nome: `LISTA_PRODUTOS_DEMO`
5. Clique em **Criar**

### Passo 2: Adicionar Colunas

1. Em `LISTA_PRODUTOS_DEMO`, clique em **+ Adicionar coluna**
2. Crie as seguintes colunas:

```
- Título (já existe)
- Descrição (Múltiplas linhas)
- Quantidade (Número)
- Preço (Moeda)
- ESTOQUE_MINIMO (Número)
- PEDIDO_PENDENTE (Número)
- ATIVO (Sim/Não)
```

3. Clique em **Salvar**

### Passo 3: Criar MOVIMENTACAO_ESTOQUE_DEMO

1. Vá para seu site SharePoint
2. Clique em **+ Nova** → **Lista**
3. Selecione **Lista em branco**
4. Nome: `MOVIMENTACAO_ESTOQUE_DEMO`
5. Clique em **Criar**

### Passo 4: Adicionar Colunas com Lookup

1. Em `MOVIMENTACAO_ESTOQUE_DEMO`, clique em **+ Adicionar coluna**
2. Crie:

```
- Título (já existe)
- PRODUTO (Lookup → LISTA_PRODUTOS_DEMO → Título)
- QUANTIDADE_ANTERIOR (Número)
- QUANTIDADE_NOVA (Número)
- DIFERENCA (Calculada → [QUANTIDADE_NOVA] - [QUANTIDADE_ANTERIOR])
- RESPONSAVEL (Pessoa ou Grupo)
- DATA_ATUALIZACAO (Data e Hora)
```

3. Clique em **Salvar**

---

## ✅ Verificação

Para verificar se está correto:

1. ✓ Ambas as listas existem
2. ✓ LISTA_PRODUTOS_DEMO tem todos os campos
3. ✓ MOVIMENTACAO_ESTOQUE_DEMO tem Lookup para PRODUTOS
4. ✓ Pode-se criar novos items manualmente

---

## 🔄 Integração com Power Apps

Após criar as listas no SharePoint:

1. Abra Power Apps Studio
2. Vá em **Dados** → **Adicionar dados**
3. Procure por **SharePoint**
4. Selecione seu site
5. Adicione ambas as listas
6. A app irá automaticamente detectar os schemas

---

## 📊 Dados de Teste

### Produtos Exemplo

```
1. Parafuso M10 | Qtd: 500 | R$ 0.50
2. Arruela #8   | Qtd: 1000 | R$ 0.15
3. Porca M10    | Qtd: 350 | R$ 0.25
4. Cabo USB-A   | Qtd: 120 | R$ 8.90
5. Bateria AAA  | Qtd: 50 | R$ 2.50
```

### Movimentações Exemplo

```
1. Entrada de Compra: Parafuso M10 (400 → 500, +100)
2. Saída de Venda: Arruela #8 (1000 → 950, -50)
3. Ajuste: Bateria AAA (75 → 50, -25)
```

---

## 🆘 Troubleshooting

| Problema | Solução |
|----------|---------|
| Lookup não funciona | Verificar se lista referenciada existe |
| Campo calculado dá erro | Verificar sintaxe e tipos de campo |
| Power Apps não vê a lista | Refresh data source ou reconectar |
| Permissão negada | Verificar acesso ao site SharePoint |

---

**Última atualização**: Agosto 2026

Pronto! Agora você tem a estrutura de dados necesária para usar a app.

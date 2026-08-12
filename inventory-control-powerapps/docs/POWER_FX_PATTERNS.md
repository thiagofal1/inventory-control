# Padrões Power Fx - Inventory Control PowerApps

## 📚 Introdução

Este documento descreve os padrões e boas práticas de Power Fx utilizados neste projeto. Use como referência para implementar soluções similares.

## 🎯 Padrões Fundamentais

### 1. **Validação de Entrada**

#### Padrão: Validação com Feedback Visual

```powerfx
// Controle: txtProdutoNome
// OnChange: Validar nome em tempo real

ValidProdutoName: And(
    Not(IsBlank(Self.Value)),
    Len(Self.Value) >= 3,
    Not(IsBlank(Trim(Self.Value)))
)

// Exibir erro condicional
lblNomeError.Visible: Not(ValidProdutoName)
lblNomeError.Text: If(
    IsBlank(txtProdutoNome.Value),
    "Nome é obrigatório",
    If(
        Len(txtProdutoNome.Value) < 3,
        "Mínimo 3 caracteres",
        ""
    )
)
```

#### Padrão: Validação de Número

```powerfx
// Controle: txtQuantidade
// OnChange: Validar entrada numérica

ValidQuantidade: And(
    Not(IsBlank(Value(Self.Value))),
    Value(Self.Value) > 0,
    Value(Self.Value) = Int(Value(Self.Value))  // Inteiro
)

txtQuantidade.OnChange:
If(
    IsBlank(Self.Value),
    Set(errQuantidade, "Quantidade obrigatória"),
    If(
        Not(IsNumber(Value(Self.Value))),
        Set(errQuantidade, "Deve ser um número"),
        If(
            Value(Self.Value) <= 0,
            Set(errQuantidade, "Deve ser maior que zero"),
            Set(errQuantidade, "")
        )
    )
)
```

### 2. **Gerenciamento de Estado**

#### Padrão: Variáveis Globais vs Locais

```powerfx
// App.OnStart - Inicializar variáveis globais
Set(varCurrentUser, User());
Set(varSelectedProduct, Blank());
Set(varIsLoading, false);
Set(varNotificationMessage, "");
Set(varIsEditMode, false);

// Em uma tela específica
// Screen.OnVisible - Variáveis locais
Set(localProductList, []);
Set(localFilterText, "");
Set(localSortBy, "Name");
```

#### Padrão: Contexto de Navegação

```powerfx
// Navegar com contexto
// buttonEdit.OnSelect:
Navigate(
    updateScreen,
    ScreenTransition.Fade,
    {
        ProductID: ThisItem.ID,
        ProductName: ThisItem.Título,
        CurrentQuantity: ThisItem.Quantidade
    }
)

// Na tela de destino (updateScreen.OnVisible):
Set(varCurrentProduct, ThisContext);
Set(txtName.Value, varCurrentProduct.ProductName);
Set(txtQuantity.Value, varCurrentProduct.CurrentQuantity);
```

### 3. **Operações com Dados (CRUD)**

#### Padrão: Criar Registro (Create)

```powerfx
// buttonCreate.OnSelect:
If(
    // Validação
    Not(ValidarFormulario()),
    Notify("Por favor corrija os erros", NotificationType.Error),
    // Create
    Patch(
        LISTA_PRODUTOS_DEMO,
        Defaults(LISTA_PRODUTOS_DEMO),
        {
            Title: Trim(txtNomeProduto.Value),
            Descrição: txtDescricao.Value,
            Quantidade: Value(txtQtd.Value),
            Preço: Value(txtPreco.Value),
            ESTOQUE_MINIMO: Value(txtEstoqueMinimo.Value)
        }
    );
    Notify("Produto criado com sucesso", NotificationType.Success);
    Reset(txtNomeProduto);
    Reset(txtDescricao);
    // ... reset outros campos
)
```

#### Padrão: Atualizar Registro (Update)

```powerfx
// buttonUpdate.OnSelect:
If(
    IsBlank(varSelectedProduct.ID),
    Notify("Nenhum produto selecionado", NotificationType.Error),
    Patch(
        LISTA_PRODUTOS_DEMO,
        varSelectedProduct,
        {
            Title: Trim(txtNomeProduto.Value),
            Quantidade: Value(txtQtd.Value),
            'ESTOQUE_MINIMO': Value(txtEstoqueMinimo.Value)
        }
    );
    Notify("Produto atualizado", NotificationType.Success);
    Refresh(LISTA_PRODUTOS_DEMO)
)
```

#### Padrão: Deletar Registro (Delete)

```powerfx
// buttonDelete.OnSelect:
If(
    IsBlank(varSelectedProduct.ID),
    Notify("Nenhum produto selecionado", NotificationType.Error),
    If(
        NOT(
            Confirm(
                "Tem certeza que deseja deletar este produto?",
                ConfirmButton.Delete
            )
        ),
        Notify("Exclusão cancelada", NotificationType.Information),
        Remove(LISTA_PRODUTOS_DEMO, varSelectedProduct);
        Notify("Produto deletado com sucesso", NotificationType.Success);
        Navigate(homeScreen)
    )
)
```

#### Padrão: Buscar Registro (Read)

```powerfx
// Buscar com filtro
SearchResults: Filter(
    LISTA_PRODUTOS_DEMO,
    And(
        Search(Title, txtSearchInput.Value) <> Blank(),
        Or(
            IsBlank(ddlCategoria.Value),
            categoria.Value = ddlCategoria.Value
        )
    )
)

// Galeria de resultados
galleryProdutos.Items: SearchResults
```

### 4. **Formatação e Transformação**

#### Padrão: Formatar Data

```powerfx
// Exibir data no formato DD/MM/YYYY
Text(Now(), "dd/mm/yyyy")

// Exibir data com hora
Text(Now(), "dd/mm/yyyy hh:mm:ss")

// Calcular dias desde uma data
DateDiff('DATA_ATUALIZACAO', Today(), TimeUnit.Days) & " dias atrás"
```

#### Padrão: Formatar Moeda

```powerfx
// Moeda com símbolo
"R$ " & Text(Price, "0.00")

// Sem símbolo
Text(Price, "$#,##0.00")
```

#### Padrão: Contar e Filtrar

```powerfx
// Contar produtos com estoque baixo
CountIf(LISTA_PRODUTOS_DEMO, Quantidade < ESTOQUE_MINIMO)

// Soma total de quantidade
Sum(LISTA_PRODUTOS_DEMO, Quantidade)

// Valor total do inventário
Sum(LISTA_PRODUTOS_DEMO, Quantidade * Preço)
```

### 5. **Navegação Entre Telas**

#### Padrão: Navegação Segura

```powerfx
// Verificar estado antes de navegar
If(
    varIsLoading,
    Notify("Carregando... aguarde", NotificationType.Information),
    Navigate(nextScreen, ScreenTransition.Fade)
)

// Voltar com confirmação
If(
    IsBlank(varChanges),
    Back(),
    If(
        Confirm("Descartar alterações?"),
        Back(),
        Notify("Edição cancelada", NotificationType.Information)
    )
)
```

#### Padrão: Breadcrumb/Histórico

```powerfx
// Manter histórico de navegação
Set(navHistory, navHistory & [{Screen: Self.Name}])

// Voltar para tela anterior
If(
    CountRows(navHistory) > 1,
    Navigate(Last(DropLast(navHistory)).Screen),
    Navigate(homeScreen)
)
```

### 6. **Tratamento de Erros**

#### Padrão: Try-Catch Simulado

```powerfx
// Operação com tratamento de erro
Set(errorMessage, "");
Set(isLoading, true);

If(
    IfError(
        Patch(LISTA_PRODUTOS_DEMO, {...}),
        Set(errorMessage, Error.Message)
    ) = Blank(),
    // Sucesso
    (
        Set(isLoading, false);
        Notify("Operação concluída", NotificationType.Success)
    ),
    // Erro
    (
        Set(isLoading, false);
        Notify("Erro: " & errorMessage, NotificationType.Error)
    )
)
```

#### Padrão: Notificações

```powerfx
// Sucesso
Notify("Operação concluída com sucesso", NotificationType.Success)

// Erro
Notify("Erro ao processar", NotificationType.Error)

// Informação
Notify("Esta é uma informação", NotificationType.Information)

// Aviso
Notify("Esta é um aviso", NotificationType.Warning)
```

## 🧮 Fórmulas Úteis

### Validação

```powerfx
// Validar e-mail
IsMatch(email, Match.Email)

// Validar telefone
IsMatch(phone, "[0-9]{10,11}")

// Validar CNPJ (Brasil)
IsMatch(cnpj, "[0-9]{14}")

// Validar CPF (Brasil)
IsMatch(cpf, "[0-9]{11}")
```

### Cálculos

```powerfx
// Percentual de mudança
((NewValue - OldValue) / OldValue) * 100

// Média
Average(LISTA_PRODUTOS_DEMO, Quantidade)

// Mediana
Median(LISTA_PRODUTOS_DEMO, Preço)

// Valor máximo/mínimo
Max(LISTA_PRODUTOS_DEMO, Quantidade)
Min(LISTA_PRODUTOS_DEMO, Preço)
```

### Manipulação de Strings

```powerfx
// Converter para maiúsculas/minúsculas
Upper(Title)
Lower(Title)

// Remover espaços
Trim(Title)

// Concatenar
Concatenate(FirstName, " ", LastName)
// ou
FirstName & " " & LastName

// Extrair substring
Mid(Title, 1, 3)

// Comprimento
Len(Title)
```

## 📊 Padrões Avançados

### Paginação em Listas Grandes

```powerfx
// Limitar resultados com Skip
Skip(LISTA_PRODUTOS_DEMO, (varCurrentPage - 1) * 20)
```

### Lazy Loading

```powerfx
// Carregar sob demanda
galleryProdutos.OnVisible:
If(
    IsBlank(varProductList),
    Set(varProductList, LISTA_PRODUTOS_DEMO),
    Blank()
)
```

### Performance: AddColumns vs Transformar

```powerfx
// Ruim - cria cálculo para cada linha
items: AddColumns(
    LISTA_PRODUTOS_DEMO,
    "Total", Quantidade * Preço
)

// Melhor - usar no controle
Total.Text: Text(Quantidade * Preço, "$0.00")
```

## 🎨 Boas Práticas

1. ✅ Use nomes descritivos para variáveis (`varCurrentUser` não `x`)
2. ✅ Valide entrada do usuário sempre
3. ✅ Use Notify para feedback do usuário
4. ✅ Treat errors apropriadamente
5. ✅ Minimize queries ao banco de dados
6. ✅ Use caching com variáveis globais
7. ✅ Documente fórmulas complexas

## 📖 Recursos

- [Power Fx Function Reference](https://learn.microsoft.com/power-platform/power-fx/reference)
- [Data Types in Power Fx](https://learn.microsoft.com/power-platform/power-fx/data-types)
- [Power Apps Best Practices](https://learn.microsoft.com/power-apps/guidance/best-practices)

---

**Última atualização**: Agosto 2026

Para mais informações, consulte [ARCHITECTURE.md](ARCHITECTURE.md).

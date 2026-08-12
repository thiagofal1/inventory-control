# Guia de Sanitização - Inventory Control PowerApps

## 🔒 Por Que Sanitizar?

Este projeto foi extraído de um ambiente corporativo real. Para torná-lo seguro para portfólio público, todas as informações sensíveis foram removidas ou substituídas.

## 🚨 Informações Removidas/Substituídas

### 1. **URLs e Endpoints**

| Informação Original | Substituição | Razão |
|---|---|---|
| `https://globalvale.sharepoint.com/...` | `https://tenant-demo.sharepoint.com/sites/controle-estoque-demo` | Expõe tenant real e estrutura corporativa |
| Nomes de sites reais | `controle-estoque-demo` | Identifica ambiente corporativo |
| URLs de ambientes de produção | URLs fictícias/genéricas | Segurança de ambiente |

### 2. **GUIDs e Identificadores Técnicos**

| Tipo | Original | Substituição | Razão |
|---|---|---|---|
| GUID de Listas | `4b50ac7c-2519-4f55-bed9-eb1e80de355f` | `[REMOVED-LIST-GUID]` ou genérico | Identifica tabelas específicas do servidor |
| GUID de Conexão | `a4012fef-7fb1-45e5-aa28-b6cdf5906542` | `[REMOVED-CONNECTION-GUID]` | Conecta a ambiente específico |
| GUID de Ambiente | `bd607221-7bf4-4c53-a8ba-ac862535c4c9` | `[REMOVED-ENVIRONMENT-GUID]` | Identifica tenant PowerApps |
| ID de Conexão Instance | `/providers/microsoft.powerapps/.../1e95face5a624b6bbe73d4a3133fd14e` | Removido ou redacted | Credenciais implícitas |

### 3. **Nomes de Dados Corporativos**

| Nome Original | Substituição | Contexto |
|---|---|---|
| `MOVIMENTAÇÃO ESTOQUE` | `MOVIMENTACAO_ESTOQUE_DEMO` | Tabela sensível corporativa |
| `LISTA DE PRODUTOS` | `LISTA_PRODUTOS_DEMO` | Dados de inventário real |
| `Banco_de_Dados_SO_SerraSul` | `controle-estoque-demo` | Área interna específica |
| `RESPONSÁVEL` (campo com nomes reais) | `RESPONSAVEL` | Não armazena nomes em texto |

### 4. **Informações de Usuário**

| Tipo | Original | Substituição | Razão |
|---|---|---|---|
| UPN/Email | `usuario@empresa.com` | Exemplo genérico | Expõe domínio corporativo |
| Display Name | `João Silva` | Genérico no código | Identifica pessoa real |
| Claims do Office 365 | `Claims: user@tenant.onmicrosoft.com` | Exemplo: `user@tenant-demo.onmicrosoft.com` | Identifica infraestrutura |

### 5. **Referências de Conectores**

| Referência | Tratamento | Razão |
|---|---|---|
| Connection IDs reais | Removidos de DataSources.json | Ligam a ambiente específico |
| Datasets reais | Substituídos por ejemplos | Evitam exposição de infraestrutura |
| Metadata de conexão | Parcialmente redacted | Remove informações de deployment |

## 📋 Arquivos Sanitizados

### ✅ `Properties.json`
- **Removido**: URLs reais de SharePoint
- **Removido**: GUIDs de conexão reais
- **Removido**: GUIDs de ambiente
- **Substituído**: Nomes de tabelas para versions demo
- **Mantido**: Estrutura técnica (AppPreviewFlagsMap, versões)

### ✅ `References/DataSources.json`
- **Removido**: ConnectionInstanceId real
- **Removido**: Dataset URLs reais
- **Removido**: GUID de tabelas
- **Substituído**: Exemplos genéricos de schema
- **Mantido**: Estrutura de metadados para referência

### ✅ `Src/*.pa.yaml`
- **Verificado**: Sem URLs hardcoded
- **Verificado**: Sem GUIDs diretos no código
- **Verificado**: Sem e-mails nos controles
- **Mantido**: Toda lógica Power Fx
- **Mantido**: Padrões de validação
- **Documentado**: Referências de conexão como comentários

### ⏭️ `Assets/Images/`
- **Removido**: Logos corporativos
- **Removido**: Backgrounds com marca
- **Mantido**: Estrutura (assets podem ser adicionados como exemplos genéricos)

### ✅ `.gitignore`
- **Atualizado**: Inclui padrões para evitar commit de:
  - Arquivos de conexão
  - GUIDs de ambiente
  - Credentials
  - Arquivos sensíveis

## 🔑 Chaves de Substituição

Para adaptar este projeto para seu ambiente, substitua:

### URLs
```
BUSCAR:  https://tenant-demo.sharepoint.com/sites/controle-estoque-demo
TROCAR:  https://SEU-TENANT.sharepoint.com/sites/SEU-SITE
```

### Nomes de Listas
```
BUSCAR:  LISTA_PRODUTOS_DEMO
TROCAR:  Sua Lista de Produtos Real

BUSCAR:  MOVIMENTACAO_ESTOQUE_DEMO
TROCAR:  Sua Lista de Movimentações Real
```

### Nomes de Campos
Se seus campos tiverem nomes diferentes, substitua:
```
QUANTIDADE_ANTERIOR → Seu campo
QUANTIDADE_NOVA     → Seu campo
DIFERENÇA           → Seu campo
RESPONSAVEL         → Seu campo
DATA_ATUALIZACAO    → Seu campo
```

## 🛡️ Checklist de Segurança

Antes de adicionar este projeto a um repositório público, certifique-se:

- [ ] Nenhuma URL real de SharePoint/tenant no código
- [ ] Nenhum GUID genuíno em DataSources.json
- [ ] Nenhum e-mail corporativo em strings
- [ ] Nenhuma imagem/logo corporativa em Assets/
- [ ] Nenhum nome de pessoa em controles ou fórmulas
- [ ] Nenhum arquivo de conexão real (.json sensíveis)
- [ ] Nenhum identificador de ambiente PowerApps real
- [ ] .gitignore cobre todos os arquivos sensíveis
- [ ] README.md deixa claro que é versão demo
- [ ] Documentação menciona sanitização

## 🔄 Processo de Sanitização

### Passo 1: Identificar Sensibilidades
```
grep -r "sharepoint.com" .
grep -r "@empresa.com" .
grep -r "globalvale" .
```

### Passo 2: Substituir Globalmente
Usar busca/replace no editor:
- Find: `globalvale.sharepoint.com`
- Replace: `tenant-demo.sharepoint.com`

### Passo 3: Revisar Metadados
- Abrir Properties.json e DataSources.json
- Remover GUIDs sensíveis
- Substituir URLs

### Passo 4: Verificar Código
- Revisar cada tela .pa.yaml
- Confirmar sem hardcoded URLs
- Remover testes sensíveis

### Passo 5: Limpar Assets
- Remover imagens corporativas
- Manter estrutura de pastas

### Passo 6: Documentar
- Criar este guia
- Atualizar README.md
- Indicar substituciones necessárias

## 📖 Para Referência

Documentação oficial:
- [Power Apps Security Best Practices](https://learn.microsoft.com/power-platform/guidance/white-papers/powerapps-security)
- [Secure Development Lifecycle](https://learn.microsoft.com/power-platform/alm/basics-alm)
- [Data Protection & Privacy](https://learn.microsoft.com/power-platform/power-fx/data-types)

---

**Última revisão**: Agosto 2026

Perguntas? Consulte a documentação técnica em [ARCHITECTURE.md](ARCHITECTURE.md).

# Regras de Desenvolvimento

## Isolamento Total

- **Cada módulo é independente**: Links, Portal, Plataforma e Backend não compartilham recursos diretamente.
- **Pastas isoladas**: Cada módulo tem sua própria pasta com seus próprios arquivos.
- **Sem mistura**: Não misturar código, estilos ou lógica entre módulos.

## Checkpoint/Restore

### Arquivo Checkpoint
Existe um arquivo seguro chamado `checkpoint` na raiz do repositório.

### Regras de Ouro

1. **NUNCA modificar diretamente o `checkpoint`**
   - O arquivo `checkpoint` é uma referência do estado seguro/validado.

2. **Toda alteração é feita em cópia de trabalho**
   - Use a branch `work` para desenvolvimento.
   - Modifique arquivos nas pastas do projeto (não no `checkpoint`).

3. **Checkpoint = Promover versão de trabalho**
   - Quando uma versão estiver validada e segura:
     - Copiar o conteúdo da cópia de trabalho para o arquivo `checkpoint`.
     - Atualizar o resumo do estado no `checkpoint`.

4. **Restore = Voltar ao último Checkpoint**
   - Se algo der errado, restaure a partir do `checkpoint`.
   - Não edite o `checkpoint` diretamente; use-o como referência.

## Branch de Trabalho

- **Sempre trabalhar na branch `work`**
- **NÃO tocar na branch `main`** durante desenvolvimento ativo.
- A branch `main` deve conter apenas versões validadas e estáveis.

## Compatibilidade

- **Local e Deploy**: Manter código compatível com execução local e deploy.
- **Sem hardcode de domínio**: Evitar fixar domínios em telas críticas.
- **Configuração via localStorage/env**: Usar variáveis de ambiente ou localStorage para configurações.

## Integrações

- **Não inventar integrações**: Preparar pontos de extensão (GTM, webhooks, SMTP/WhatsApp) com placeholders e flags.
- **Stubs e placeholders**: Integrações futuras devem ter stubs preparados, mas não executar chamadas reais até estar configurado.

## Qualidade

- **Sem prompts picados**: Manter consistência e completude.
- **Documentação**: Atualizar documentação quando necessário.
- **Testes**: Validar fluxos antes de promover para checkpoint.

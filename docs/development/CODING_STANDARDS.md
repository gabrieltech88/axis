# Padrões de código
- Respeitar fronteiras de módulos, contratos e escopo de tarefa. Identificadores técnicos em inglês, interface em português do Brasil; convenção sugerida, ajustar se o mantenedor decidir.
- Backend: DI, async para I/O, CancellationToken quando pertinente, validação de entrada, erros padronizados, regras de domínio testadas, persistência transacional; não expor entidades diretamente como contrato HTTP sem avaliação.
- Segurança: autorização no backend por contexto empresarial, papel, titularidade e parceria; testar negativas. Nunca registrar segredos, credenciais, tokens ou dados pessoais desnecessários. Usar dados fictícios em dev.
- Frontend: componentes acessíveis e responsivos, tokens compartilhados, estados de loading/erro/vazio; tratar respostas reais da API; mocks marcados e isolados.
- Não adicionar dependências, alterar arquitetura ou migrar dados de produção sem aprovação. Não alegar testes que não foram rodados. Preferir mudanças pequenas e verificáveis.

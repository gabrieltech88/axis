# Vyntra — Consolidação de requisitos e decisões

**Versão:** 0.2 — levantamento interno  
**Data de corte:** 15/12/2026  
**Situação:** planejamento preliminar; aprovação do projeto pelo Jeremias ainda pendente.  
**Finalidade:** reunir as regras anteriores, as decisões de hoje, as propostas e as pendências em uma base única para continuidade do planejamento. Não é um compromisso de entrega integral no MVP.

## 1. Critério de consolidação

- **[D] Definido:** decisão expressamente tomada pelo usuário ou regra anteriormente aprovada que não foi substituída.
- **[C] Conceitualmente definido:** direção aceita, sem todos os detalhes operacionais fechados.
- **[P] Pendente:** proposta, alternativa ou regra que ainda exige validação.
- **[F] Fora do escopo:** funcionalidade excluída da visão atual, não devendo entrar no backlog por presunção.
- A decisão mais recente prevalece sobre a anterior quando há conflito. Uma sugestão do assistente, por si só, não revoga uma regra aprovada anteriormente.
- As referências de outubro são mantidas para rastreabilidade. Os documentos originais não foram editados. Esta versão consolida o que é conhecido nesta data; não significa aprovação formal da implementação.
- Valores de preço, identificadores técnicos de exemplo, propostas de prioridade e exemplos comerciais não são requisitos aprovados.

## 2. Visão, objetivo e limites do produto

**[D]** O Vyntra será uma plataforma de gestão comercial, técnica e operacional de redes neutras FTTH, inicialmente desenvolvida para resolver a operação da Rapid Fibra. Após utilização e validação interna, o produto poderá ser comercializado para outras detentoras de infraestrutura, inclusive provedores que atendam assinantes próprios e compartilhem a mesma rede com terceiros.

Objetivos: centralizar operações, reduzir processos manuais, ampliar autonomia dos parceiros, controlar disponibilidade e ocupação, automatizar provisionamento, administrar contratos e cobranças, comunicar problemas de rede, preservar histórico e permitir expansão comercial do software.

**[D]** Núcleo próprio, independente de ERP e de fabricante. O IXC Provedor será a primeira integração de ERP prevista, depois da construção da base funcional própria. O Vyntra não deverá depender exclusivamente do IXC para operar.

**[C]** Produto orientado à gestão de infraestrutura existente, com documentação e edição geográfica suficientes para a operação. Não é necessário competir com ferramentas completas de engenharia de redes.

**[F]** Ordens de serviço: não haverá módulo de OS. Excluem-se gestão de agenda e despacho de técnicos, execução de OS e gestão de equipes de campo como funcionalidades do produto. Ocorrências e manutenções permanecem no escopo.

**[F]** ERP generalista para gestão de assinantes finais, CRM completo, projetos automáticos de redes, dimensionamento de materiais e cálculo de orçamento óptico não integram o escopo inicial discutido. L1/passivo e outras ofertas de camada IP além das modalidades previstas não constituem requisitos atuais.

## 3. Modelo de rede neutra e responsabilidades

### 3.1. Cenário de referência da Rapid Fibra

**[D]** A rede atual é compatível com acesso ativo L2 Bitstream: a detentora controla a rede de acesso e a velocidade na OLT, e o parceiro concentra e autentica as sessões PPPoE em equipamento próprio. A interconexão é óptica. A configuração atual usa VLANs por parceiro e velocidade e scripts dinâmicos de autorização no IXC.

Exemplo informado: VLAN 3010 — 300 Mbps; VLAN 3011 — 500 ou 650 Mbps (a confirmar); VLAN 3012 — 1 Gbps. A implementação Huawei usa Traffic Tables associadas aos perfis de velocidade nas OLTs. Esses números não são parâmetros universais do produto.

### 3.2. Modalidades de oferta

| Modalidade | Acesso FTTH | PPPoE na detentora | Link da detentora |
|---|---|---|---|
| Convencional | Sim | Não | Não |
| Rede neutra + link dedicado | Sim | Não | Sim |
| Rede neutra + autenticação gerenciada | Sim | Sim | Não |
| Rede neutra + autenticação + link dedicado | Sim | Sim | Sim |

**[D]** As quatro combinações devem ser contempladas na visão do produto. A segunda já ocorre na operação de referência. Link dedicado e autenticação gerenciada são serviços adicionais independentes; não mudam o limite de responsabilidade física.

**[C]** Organizar comercialmente essas combinações por catálogo de serviços (acesso, link e autenticação), evitando quatro implementações rígidas. A forma de contratação, a cobrança e a topologia técnica são dimensões distintas.

| Responsabilidade | Detentora | Parceiro |
|---|---|---|
| CPD/POP, OLT, rede óptica, splitters e CTO | Sim | Não |
| Manutenção da rede até a CTO, inclusive | Sim | Não |
| Provisionamento lógico na infraestrutura da detentora | Responsável pela infraestrutura e políticas | Pode executar/solicitar pelo Vyntra conforme autorização |
| Drop, ONU, instalação e técnico após a CTO | Não | Sim |
| Manutenção física após a CTO | Não | Sim |
| Relacionamento, atendimento e cobrança do assinante final | Não | Sim |
| Concentração/autenticação PPPoE e link | Conforme serviço contratado | Conforme serviço contratado |

**[P]** Arquitetura da autenticação gerenciada: BNG/concentrador, RADIUS, titularidade das credenciais, endereçamento, segregação, encaminhamento e saída IP. Definir limites e interfaces do link dedicado, modalidade de entrega, medição e eventual automação. Definir se velocidade poderá ser controlada também pelo BNG/parceiro em versões posteriores. Nenhuma dessas decisões altera a fronteira física da CTO.

## 4. Empresas, papéis, parcerias e três ambientes

### 4.1. Cadastro empresarial único

**[D]** Preservar RN-EMP-001 a 008, documento Empresas e Papéis de 28/10:

- `Empresa` é a identidade jurídica única. A mesma empresa pode atuar como `ProvedorNeutro` (detentora) e `ClienteNeutro` (parceiro), inclusive simultaneamente.
- Cada papel pertence a uma única empresa, com no máximo um cadastro de cada papel por empresa. Dados jurídicos não são duplicados entre os papéis.
- CNPJ obrigatório, válido e único. Documento anterior especificava string sem pontuação, com 14 dígitos; formato de validação deve ser revisitado na implementação para conformidade com o padrão oficial aplicável.
- Campos anteriormente aprovados: `Empresa(Id Guid, RazaoSocial string, NomeFantasia string, Cnpj string, Email string, Telefone string, CriadoEm DateTime, AtualizadoEm DateTime)`; `ProvedorNeutro` e `ClienteNeutro` possuem `Id`, `EmpresaId`, `CriadoEm`, `AtualizadoEm`. E-mail e telefone corporativos não são credenciais de login.
- ProvedorNeutro possui vários projetos; ClienteNeutro possui várias parcerias. ClienteNeutro não possui uma FK fixa para uma única detentora.

**[D]** Preservar RN-PAR-001 a 005: relacionamento muitos-para-muitos entre provedores e clientes neutros; a parceria é um vínculo comercial próprio, não uma nova empresa. O cliente pode contratar diversas redes com uma conta corporativa única; a detentora pode atender vários parceiros. A parceria não libera automaticamente toda a infraestrutura. O proprietário mantém controle da rede, o cliente administra sua equipe.

**[P]** Nome final da entidade de parceria, convite por CNPJ, validação da titularidade por representante, aceite/recusa, status, vigência, quantidade de contratos simultâneos, suspensão e encerramento da parceria, efeitos nas reservas ativas, campos obrigatórios além do CNPJ, alteração cadastral, retenção e normalização dos dados corporativos. Diagrama antigo em Figma foi mencionado pelos documentos, mas não foi inspecionado nesta consolidação.

### 4.2. Três ambientes operacionais

**[D]** O produto terá três ambientes. A existência de três ambientes não determina três backends, bancos ou aplicações independentes.

| Ambiente | Público e responsabilidades |
|---|---|
| Vyntra Admin | Equipe responsável pelo software: cadastro e administração de empresas contratantes, licenciamento, configurações de produto, suporte e acompanhamento de uso da plataforma. |
| Portal do Provedor Neutro | Detentora: infraestrutura, mapa, equipamentos, parceiros, produtos, contratos, reservas, provisionamento, ocorrências, manutenções, financeiro, integrações e administração de usuários. |
| Portal do Cliente Neutro | Parceiro: mapa autorizado, viabilidade, reservas e operações em seus acessos, ocorrências, contratos, faturas, notificações e equipe própria. |

**[D]** Separar administração do produto da operação das empresas e separar faturamento do software do faturamento de rede neutra. As permissões de administração do produto não conferem acesso operacional irrestrito. Suporte com acesso a dados deve ser controlado e auditado.

**[P]** Nomes finais e estrutura das telas, recursos iniciais do Admin, gestão de licenças/assinaturas, configuração de funcionalidades por empresa, monitoramento administrativo e procedimento de acesso de suporte. Sugestão: Admin mínimo na implantação interna; evoluir recursos SaaS conforme aproximação da comercialização.

### 4.3. Identidade e autorização

**[D]** Preservar RN-IAM-001 a 005: identidade e autenticação centrais; `Usuario` distinto de Empresa e papéis; contexto de autorização considera a empresa representada, o papel e a titularidade do recurso. O ClienteNeutro gerencia seus usuários mesmo operando redes de várias detentoras. A mesma Empresa pode alternar entre papéis; a API, não apenas a UI, deve impor segregação.

**[C]** Perfis personalizáveis com permissões específicas; distinguir permissão de usuário e política operacional da parceria. Política de execução automática ou aprovação manual por parceiro/operação; o usuário não pode contornar essas regras. Sugestões de perfis detentora: administrador, comercial, financeiro, NOC, infraestrutura; parceiro: administrador, comercial, técnico, financeiro, operacional. Esses nomes não são cargos obrigatórios.

**[P]** Modelagem de `Usuario`/`UsuarioEmpresa`, múltiplas empresas por pessoa, RBAC/claims, convites, criação de conta, 2FA, recuperação, sessões, ativação e auditoria, permissões exatas de cada ambiente e de cada operação. Definir o modelo de isolamento multi-tenant. ASP.NET Core Identity é candidato, não arquitetura fechada.

## 5. Infraestrutura e mapas

### 5.1. Projetos e municípios

**[D]** Preservar RN-MAP-001 a 005, 028, 034 a 045:

- Projeto é unidade de trabalho geográfico de uma detentora, vinculado a um município; não representa obrigatoriamente toda a cidade. Um município pode conter vários projetos.
- Município escolhido uma única vez ao criar projeto. Abrir pela listagem, recuperando automaticamente cidade e enquadramento geográfico; não exigir selecionar a cidade a cada abertura.
- Base de municípios brasileiros importada do IBGE, armazenada localmente. Não depender de API do IBGE em cada cadastro.
- Campos de Projeto anteriormente aprovados: `Id Guid`, `Nome string`, `ProvedorNeutroId Guid`, `CidadeId Guid`, `EstaHabilitadoParaRedeNeutra bool`, `CriadoEm DateTime`, `AtualizadoEm DateTime`. Sem campo Descricao e sem enum Status, salvo decisão futura explícita.
- Cada CTO, CEO, cabo, reserva técnica (sobra de cabo) e zona comercial pertence a exatamente um projeto. Transferência entre projetos requer operação própria, ainda indefinida.
- Habilitar projeto para rede neutra é condição geral de oferta, não permissão irrestrita. Desabilitar bloqueia novas reservas e ativações comerciais, oculta projeto da descoberta comercial e preserva serviços ativos, ONUs autorizadas e reservas vigentes. Parceiro consulta suas próprias reservas e respectivas CTOs pelo módulo de gestão.
- Reabilitação permite retomar oferta desde que as condições permaneçam válidas. Exclusão proibida se houver recursos em uso por cliente neutro, reservas vigentes ou assinantes ativos; validar demais dependências. Se permitida, exige confirmação, validação no backend e remoção transacional dos elementos associados. Desabilitar não equivale a excluir.

### 5.2. Zonas comerciais e classificação de CTOs

**[D]** Preservar RN-MAP-006 a 010, 014 a 027, 029 a 033 e 047:

- Zona comercial é polígono delimitado pelo proprietário dentro de um projeto. Pode abranger bairro, ruas ou outra região; não equivale a município nem a projeto. Projeto pode possuir zero ou várias zonas.
- Zonas possuem habilitação comercial própria e autorização granular por parceiro. Parceiros distintos podem ter regiões diferentes ou sobrepostas; não há exclusividade territorial obrigatória.
- CTO tem finalidade de uso independente: `Próprio`, `Neutra` ou `Ambos`; `Próprio` nunca aparece no mapa do parceiro. `Neutra` e `Ambos` só são elegíveis se projeto, zona e autorização também permitirem.
- Status operacional da CTO (`Ativa`/`Inativa`) é independente da finalidade de uso, disponibilidade de portas e habilitação do projeto. Alterar status não exclui o equipamento nem altera sua finalidade automaticamente.
- A detentora controla quais CTOs e qual capacidade comercializa. Visibilidade não equivale a disponibilidade para nova ativação.
- O parceiro navega por cidades/áreas autorizadas de forma consolidada, sem depender dos nomes de projetos internos. Pode consultar contornos de zonas autorizadas e CTOs elegíveis. Não recebe cabos, CEOs, reservas técnicas ou topologia interna, inclusive nas APIs, buscas por ID, mapas vetoriais e endpoints geográficos. Também não recebe identidade, acessos ou contratos de outros parceiros.

**[P]** Associação CTO/zona por geometria, vínculo explícito ou híbrido; pontos na borda e zonas sobrepostas; exibição de CTO inativa; divisão exata das portas de CTO `Ambos`; impacto da revogação de zona sobre reservas vigentes; alterações/revisões de projetos compartilhados; cruzamento de limites municipais; atributos e ações expostos ao parceiro; campos e sincronização da entidade Cidade. Avaliar explicitamente o tratamento de reserva vigente quando o projeto é desabilitado, dado que a regra anterior preserva a reserva mas bloqueia novas ativações comerciais.

### 5.3. Mapa e estrutura técnica

**[C]** Visão administrativa: desenho e edição de pontos, linhas e polígonos; cadastro de CTOs, CEOs, cabos, reservas técnicas e zonas; associação a POP/CPD, OLT, placa e porta PON, quando pertinente. Camadas e filtros por projeto, cidade, zona, equipamento e parceiro. Consultar ocupação, reservas e ocorrências. Visão comercial: busca por endereço, CTOs elegíveis, disponibilidade, reserva e consulta aos próprios acessos. Distância aproximada é indicativo, não garantia de viabilidade.

A dimensão territorial (projeto vinculado a município, zonas e CTOs) não substitui a dimensão técnica (POP/OLT/placa/PON/CTO/porta). A associação técnica simplificada não é necessariamente toda a topologia física.

**[P]** Nível de detalhe de cabos, splitters, CEOs e interconexões; ferramentas de edição e camadas; modelagem de POP/CPD, placas e portas PON; busca por endereço e regras de viabilidade; desenho de UI. MapLibre GL JS e ferramentas de edição foram considerados, sem decisão tecnológica final.

### 5.4. Importação de projetos externos

**[D]** Importação KML e KMZ obrigatória na visão do produto, para aproveitar infraestrutura documentada externamente sem redesenhar toda a rede.

**[C]** Fluxo sugerido e aceito como direção: upload → leitura → pré-visualização → classificação/mapeamento → validação → confirmação. Pontos podem representar CTOs, CEOs, reservas técnicas, POPs e splitters; linhas, cabos; polígonos, zonas/áreas; pastas, agrupamentos. Não presumir que todo KML/KMZ traz capacidade, ocupação, vínculo PON ou semântica padronizada. Permitir complementação de dados antes de disponibilizar capacidade comercial.

**[P]** Formatos e atributos suportados, edição em lote, deduplicação, tratamento de reimportação, conflitos, validação mínima, status de itens não validados, limites de arquivo, segurança de arquivos compactados, geometrias inválidas, exportação KML/KMZ (recomendada) e prioridade no MVP.

### 5.5. Disponibilidade, capacidade e ocupação

**[C]** Separar capacidade física total, ocupação própria, ocupação neutra, reserva de porta, bloqueio/indisponibilidade, capacidade comercializada e saldo contratual. A existência de saldo de lote não garante disponibilidade física em determinada CTO. Evitar dupla reserva concorrente.

**[C]** Direção aceita: gestão híbrida da ocupação; Vyntra gerencia reservas/acessos neutros e poderá sincronizar ocupação própria da detentora com o ERP. O núcleo deve funcionar sem integração obrigatória. OLT pode informar ONU/PON/sinal, mas não comprova por si só qual saída física da CTO está ocupada em uma rede convencional.

**[P]** Fonte atual da ocupação física na Rapid Fibra; modelo de PortaCTO e cardinalidades; fonte de verdade de cada dado; conflito entre reserva Vyntra e instalação de cliente próprio no ERP, sincronização, reconciliação, capacidade PON, preservação de portas próprias e comportamento em indisponibilidade da integração. Estratégia de coexistência na fase anterior ao IXC.

## 6. Contratação de rede neutra (detentora → parceiro)

**[D]** Dois modelos de contratação: por demanda e por lote. Não criar subdivisões desnecessárias de lote global/regional/físico; a região de operação já é definida pela autorização territorial.

| Modelo | Conceito |
|---|---|
| Por demanda | Solicitar acessos conforme necessidade, respeitando região e capacidade técnica. |
| Por lote | Contratar uma quantidade de acessos, utilizada nas regiões autorizadas conforme necessidade e disponibilidade. |

**[C]** Lote não significa reservar automaticamente portas físicas específicas. Controlar quantidade contratada, utilizada, reservada e saldo. A contratação híbrida como terceira modalidade não é necessária; excedentes, se permitidos, são regras do contrato, não um terceiro modelo obrigatório.

**[D]** Formas comerciais configuráveis: setup opcional (somente na ativação bem-sucedida), mensalidade, e eventual taxa de manutenção. Permitir contratos sem setup, apenas mensalidade. Produtos/plano de velocidade e serviços adicionais são separados dos parâmetros de equipamentos.

**[P]** Preço real da Rapid Fibra, gatilho da taxa de manutenção, cobrança de lote integral ou outra regra, garantia de capacidade, excedentes, expansão/redução de lote, descontos, agrupamento por velocidade, preços por volume, apuração de uso e revisão contratual. A regra antiga de outubro sobre pacotes fixos, excedentes por demanda, reaproveitamento e preços por volume foi recuperada do histórico, mas precisa ser reconciliada com a simplificação de hoje antes de ser considerada regra vigente de implementação. Não criar tipos de lote extras.

## 7. Reserva e ciclo completo de utilização

### 7.1. Entidade Reserva e segregação

**[D]** Preservar RN-RES-001 a 007 e RN-MAP-046: `Reserva` representa todo o ciclo comercial/operacional, desde solicitação até uso ativo e encerramento. O nome da entidade permanece após autorização da ONU; não impor nova entidade comercial Acesso apenas para representar a ativação. Na interface, “Acessos” pode ser uma visão das reservas em uso. Reserva comercial é diferente de `ReservaTecnica`, sobra física de cabo.

Cada Reserva pertence ao ClienteNeutro e relaciona CTO/porta e vínculo comercial, com cardinalidades ainda a modelar. Titularidade impede consulta às reservas de outros clientes. Manter histórico de provisionamento e de equipamentos, eventos, autorizações e encerramento.

### 7.2. Solicitação e aprovação

**[D]** O parceiro consulta a infraestrutura autorizada, solicita a reserva e seleciona porta/CTO. Prazo de reserva: **10 dias**. A detentora pode configurar aprovação automática ou manual; na manual, usuário autorizado aprova ou reprova. Aprovação automática respeita disponibilidade, região, contrato e permissões.

**[C]** Começar prazo na aprovação, revalidar disponibilidade na aprovação/troca, liberar reserva cancelada/reprovada/expirada quando não houver impedimento físico e manter rastreabilidade. Notificar vencimento próximo. A solicitação manual deve evitar dupla alocação; prazo de espera ainda a definir.

**[D]** Dados mínimos do assinante final: endereço de instalação e dados operacionais da porta/equipamento; não exigir CPF, telefone ou cadastro pessoal completo. Dados adicionais só se houver necessidade operacional legítima. A relação comercial é entre empresas.

**[C]** Dados sugeridos na reserva: parceiro e solicitante automáticos, endereço, CTO, porta, plano, referência externa opcional e observações. Na instalação: serial, fabricante/modelo quando possível, porta efetivamente utilizada e evidências quando necessárias. Referência interna facilita integração sem replicar cadastro do assinante.

**[P]** Se reserva sempre será de porta específica (direção preferida) ou capacidade da CTO; regra exata de início e término de prazo, dias corridos versus úteis (proposta atual: corridos), prazo da aprovação manual, extensão, expiração com instalação em andamento, tratamento de divergência na expiração e lista final de campos obrigatórios.

### 7.3. Instalação e ativação

**[D]** O parceiro instala o drop e sua ONU. O Vyntra intermedeia autorização na OLT; não concede acesso direto do parceiro a equipamentos ou credenciais da detentora. Autonomia automática ou aprovação manual configurável por parceiro e operação, conforme permissão do usuário.

**[C]** Fluxo: reserva aprovada → instalação → identificação da ONU → validação técnica → provisionamento por adaptador da OLT → confirmação do resultado → reserva ativa. Setup, quando contratado, só é gerado na ativação bem-sucedida; não cobrar setup por solicitação, expiração, falha ou troca de equipamento. Mensalidade por demanda associada à prestação do acesso; ONU offline não implica cancelamento nem suspensão financeira automática.

**[P]** Condição exata de ativação (autorização, confirmação óptica, validação adicional), início da competência mensal, provisão em falha parcial, rollback, retentativas, duplicidade de comandos, evidências, ações em lote, critérios de elegibilidade de modelos de ONU e interfaces de aprovação.

### 7.4. Operações sobre a reserva ativa

**[D]** A própria reserva em uso deve possuir ações de **desativar** e **trocar equipamento**, preservando histórico. A autonomia é configurável por operação. A troca não cria novo acesso comercial nem nova cobrança de setup.

**[C]** Outras ações discutidas: consultar ONU/sinal/online-offline, alterar plano, suspender, reativar, reportar problema e consultar histórico. Troca preserva contrato, porta, plano e identificador, atualizando equipamento e registrando o anterior. Validar resultado e tratar falhas. Diferenciar situação física, operacional, contratual e financeira; não equiparar offline a cancelado.

**[P]** Estados e transições definitivos; permissões e políticas por ação (incluindo opção de negar), processo técnico de substituição/recuperação, mudança de endereço, efeitos financeiros de mudança de velocidade, suspensão e reativação.

### 7.5. Desativação e devolução da porta

**[D]** Parceiro comunica a desativação pela plataforma; a partir desse evento dispõe de **3 dias** para retirar o drop da CTO. Foi estabelecida liberação da porta ao comunicar a desativação, sem esperar o término do prazo.

**[C]** Solução proposta para conciliar a liberação imediata com a ocupação física: disponibilidade comercial liberada para nova reserva, mas situação física registrada como “aguardando retirada do drop”. Novo parceiro recebe aviso e não deve ativar sobre um conector ainda ocupado. O parceiro anterior continua responsável pela retirada e confirma sua execução. Pendência deve ser rastreável mesmo após encerramento comercial.

**[P]** Validar formalmente se a comunicação que libera a porta é a da desativação (interpretação adotada no último fluxo) ou a da retirada; regras exatas para reuso antes da retirada, bloqueio por atraso, três dias corridos versus úteis, início do prazo se desativação exigir aprovação, desautorização em falha, penalidades, escalonamento, confirmação da retirada, encerramento do faturamento e responsabilidade pela liberação. Não permitir que uma falha documental seja mascarada como porta fisicamente livre.

## 8. Ocorrências e manutenções — sem ordens de serviço

**[D]** Parceiro pode reportar problemas na infraestrutura da detentora: CTO caída, porta danificada/ocupada indevidamente, divergência de documentação, falta de sinal e outros problemas pertinentes. A detentora também registra ocorrências e é responsável pela correção oficial da documentação e pela manutenção até a CTO. Não haverá módulo de OS nem despacho de técnicos.

**[C]** Ocorrências vinculadas à CTO, porta, reserva ou outro elemento permitido; tipo, descrição, autor, data, evidências, andamento e resolução. Fluxo sugerido: aberta → em análise → em manutenção (quando aplicável) → resolvida ou cancelada. Detentora valida reporte antes de declarar toda a CTO inoperante. Parceiro não modifica documentação oficial diretamente.

**[C]** Divergência porta livre no mapa/ocupada em campo: reportar, bloquear a porta contestada para novas reservas, investigar; se houver outra porta elegível na mesma CTO, permitir troca da reserva preservando histórico e cobrança, com verificação concorrente. Sem alternativa, manter solicitação em tratamento e permitir busca de alternativa elegível. Não registrar ocupação definitiva por mero reporte. Uma porta reportada livre quando documentada ocupada também requer validação.

**[C]** Comunicar manutenções programadas e corretivas, indicar recursos e parceiros potencialmente afetados, agrupar reportes de mesma falha quando possível e preservar histórico. Visão do mapa pode mostrar condição operacional sem revelar dados de outros provedores.

**[P]** Se bloqueio e troca de porta são automáticos ou dependem de aprovação; regras e provas mínimas de ocorrência; prazo de atendimento; notificações, estados e indicadores; tratamento de CTO inoperante; identificação de impacto em rede, manutenção em múltiplos recursos e SLAs. Detecção automática via OLT, correlação de falhas e métricas avançadas são possibilidades de evolução, não compromissos do MVP.

## 9. Financeiro e faturamento

### 9.1. Dois relacionamentos comerciais independentes

| Aspecto | Vyntra → detentora | Detentora → parceiro |
|---|---|---|
| Objeto | Uso/licenciamento do software | Infraestrutura e serviços de rede neutra |
| Receita | Mensalidade fixa + tarifa por porta conforme faixa de quantidade | Lote ou demanda, mensalidades, setup e adicionais conforme contrato |
| Credor | Responsável comercial pelo Vyntra | Empresa detentora |
| Pagador | Empresa detentora | ClienteNeutro |
| Gateway previsto | Litex | Litex |

**[D]** Modelo do software: assinatura mensal fixa mais cobrança unitária por porta, com valor por porta dependente de faixa de quantidade. É uma precificação SaaS híbrida (assinatura + uso/volume), distinta da tarifa de atacado. A nova regra por faixa prevalece sobre qualquer descrição antiga de tarifa unitária fixa universal. Não existem valores definitivos recuperados para a assinatura do software ou suas faixas.

**[P]** Definir o que é porta faturável (ativa, contratada, gerenciada ou outro critério); periodicidade e medição; faixas e valores; preço único da faixa sobre todas as portas versus cálculo progressivo por faixa; pró-rata, data de corte, descontos, implantação, suporte, inadimplência e suspensão da licença. Histórico antigo menciona porta ativa, mas não fechou sua apuração; não tratar como regra final de hoje.

### 9.2. Gateway Litex

**[D]** Litex é o gateway escolhido para emissão de boletos e pagamentos, aproveitando conta e integrações já usadas pela equipe. O Vyntra calcula obrigações, registra cobranças e mantém histórico; o gateway processa o pagamento conforme suas capacidades.

**[P]** Split payment é possibilidade, não requisito confirmado. Validar documentação/API e contrato da Litex, contas/recebedores por detentora, emissão de boleto, formas adicionais (Pix se suportado), webhooks, autenticação, conciliação, idempotência, liquidação, tarifas, reembolso/estorno, duplicidade, ambiente de teste, falhas e segregação dos recursos financeiros. Não presumir que uma conta única pode receber valores de todas as detentoras sem estrutura apropriada. Não foi feita validação técnica da Litex nesta consolidação.

### 9.3. Regras de faturamento de atacado a definir

**[D]** Setup é opcional e ocorre exclusivamente na ativação bem-sucedida. Possibilidade de mensalidade sem setup. Taxa de manutenção configurável se prevista em contrato.

**[P]** Gatilho de manutenção (reserva, suspensão, inadimplência ou outra situação), mensalidade em suspensão, vencimento, competência, ciclo de emissão, pró-rata de ativação/desativação, mudança de velocidade, cobrança integral de lote e excedentes, desconto, negociação, ajustes, juros/multa, isenções, atraso de retirada de drop, contestação, extratos e relatórios. Definir integração financeira com IXC sem emissão duplicada.

## 10. Provisionamento, equipamentos e integrações

### 10.1. Multi-vendor

**[D]** O sistema terá suporte progressivo a múltiplos fabricantes; Huawei, Nokia, ZTE e Cisco foram citados pelo usuário como fabricantes de interesse. FiberHome, Intelbras e outros foram discutidos como possibilidades. Não usar Traffic Table como entidade de domínio universal: é uma nomenclatura/implementação específica da operação Huawei, enquanto outras OLTs usam perfis e mecanismos equivalentes próprios.

**[C]** Separar catálogo de produtos, perfil de velocidade (download/upload), perfil de rede (VLAN e transporte), perfil de provisionamento e mapeamentos técnicos por fabricante, equipamento, modelo e firmware. Suportar VLAN por parceiro/velocidade sem obrigar todas as redes a adotarem essa estratégia. A Rapid Fibra prioriza Huawei como referência de validação inicial; nenhum conjunto multi-vendor completo foi fechado para a primeira entrega.

**[D — histórico recuperado]** Decisões anteriores de 29/10, não contraditas hoje: credenciais de gerenciamento das OLTs mantidas no Vyntra Agent, não no SaaS; SSH preferencial e Telnet somente para equipamentos legados na rede privada; separar `EstaAtiva` (condição administrativa) de `StatusConexao` (conectividade). Essas decisões são restrições a preservar ao detalhar o Agent, não prova de que sua arquitetura já esteja implementada.

**[P]** Portfólio e ordem exatos de fabricantes/modelos/firmwares, homologação e laboratórios, interfaces CLI/API/SNMP conforme equipamento, comandos e perfis, compatibilidade de ONU, estratégia de descoberta, conectividade com o Agent, segurança e rotação de credenciais, logs, idempotência, tratamento de falhas e monitoramento. Cisco deve ser avaliada pela demanda e suporte real de equipamentos antes de priorizar; não há promessa de suporte a qualquer modelo.

### 10.2. Integração IXC e outros ERPs

**[D]** Primeira integração ERP prevista é IXC. Núcleo funcional e dados próprios do Vyntra precedem sua implantação. A integração não deve criar dependência exclusiva de um ERP.

**[C — histórico compatível]** Sincronização bidirecional apenas nos recursos suportados pelas APIs e nas quais as regras de titularidade/fonte de verdade permitam; conciliação, histórico, prevenção de duplicidade de reservas e cobranças. Usar identificadores externos e separar integração do domínio. A regra antiga de integração precisa ser validada para cada recurso concreto.

**[P]** Escopo exato do IXC: CTOs/portas, ocupação própria, contratos, acesso, provisionamento, clientes, financeiro e demais entidades; endpoints reais, limites e direitos de acesso, sentido de sincronização, resolução de conflito, operação offline, periodicidade, migração inicial e testes. Definir como conviver com scripts atuais de autorização sem dois sistemas alterarem a mesma ONU indevidamente.

## 11. Comunicação, relatórios, segurança e auditoria

**[C]** Notificações por aprovação, vencimento da reserva, ocorrência/manutenção, retirada pendente, eventos relevantes de cobrança e situação operacional; comunicação seletiva aos parceiros afetados. Indicadores de reservas, ocupação, acessos, lotes, ocorrências, manutenções e faturamento. Dashboards específicos dos três ambientes.

**[D]** Segregação de dados no backend, respeito ao contexto de empresa/parceria, ausência de acesso direto do parceiro às OLTs, histórico das operações. Coleta mínima de dados do assinante final. As decisões aprovadas de segurança dos documentos de identidade e mapa continuam válidas.

**[P]** Canais, destinatários, preferências, regras de retenção, registros de auditoria detalhados, exportação de relatórios, métricas de SLA, observabilidade, backup/restauração, disponibilidade, LGPD, isolamento de armazenamento e testes de segurança. Não transformar sugestões de relatório ou dashboard em compromisso integral de primeira versão.

## 12. Módulos candidatos — ainda não é a arquitetura

| Área funcional candidata | Responsabilidade |
|---|---|
| Administração do produto | Empresas contratantes, licenças e suporte do Vyntra |
| Identidade e empresas | Usuários, papéis, contexto, permissões e parcerias |
| Infraestrutura e mapa | Projetos, zonas, CTOs, portas, importação e ocupação |
| Reservas e utilização | Ciclo de reserva, aprovação, ativação, troca, suspensão e desativação |
| Catálogo e contratos | Planos, políticas operacionais/comerciais, demanda/lote e serviços |
| Provisionamento e equipamentos | OLTs, perfis, execução e monitoramento técnico, Agent |
| Ocorrências e manutenções | Reporte, análise, bloqueios, resolução e comunicação; sem OS |
| Financeiro | Faturamento SaaS e atacado, conciliação e Litex |
| Integrações | IXC e ERPs futuros, conectores e reconciliação |
| Notificações e indicadores | Comunicação e acompanhamento de eventos |

**[P]** Divisão definitiva de módulos, fronteiras de domínio, compartilhamento de dados, API, processos em background, containers, arquitetura monolítica modular versus serviços separados, modelo de tenancy e estratégia de deploy. A tabela é organização funcional para discussão, não uma decisão de microserviços.

## 13. MVP, implantação e desenvolvimento interno

**[D]** Validar primeiro na Rapid Fibra, depois evoluir para comercialização. Construir base funcional própria antes da integração com o IXC. Manter suporte a outros operadores e papéis desde a concepção. Não iniciar implementação formal sem a aprovação acordada; continuar planejamento preliminar enquanto ela não chega.

**[P]** Sugestão de sequência de MVP para validação futura: identidade/empresas e Admin enxuto → mapas/CTOs/portas e importação KML/KMZ → regiões e parcerias → reserva e provisionamento Huawei → ocorrências e manutenções essenciais → contratos e cobrança → integração Litex e IXC conforme dependências. Prioridade exata, releases e momento de automatizar autenticação/link ou expandir fabricantes ainda não definidos. A modalidade atual L2 é a referência inicial, não a totalidade da visão.

**[P]** Stack anteriormente discutida: .NET 10/ASP.NET Core, EF Core, PostgreSQL, React/TypeScript/Vite, Worker/Agent, Docker/Compose, GitHub Actions, Tailwind/shadcn/ui/TanStack Query; MapLibre como opção de mapa. Validar no System Design antes de fechar stack, armazenamento espacial, mensageria, integração, rede e segurança. Não há definição de número de containers ou serviços.

## 14. Registro de alterações e conflitos

| Tema | Regra consolidada em 15/12 | Efeito sobre histórico |
|---|---|---|
| Ordens de serviço | Excluídas | Revoga sugestão do chat e seção 4.4 da Proposta v0.1 |
| Ambientes | Três: Admin, Provedor Neutro e Cliente Neutro | Substitui proposta de apenas dois; mantém papéis e identidade de outubro |
| Reserva | Ciclo completo com validade de 10 dias antes da ativação | Mantém entidade Reserva antiga; complementa prazos pendentes |
| Aprovação | Automática ou manual configurável por parceiro/operação | Complementa política operacional anterior |
| Desativação | Comunicar, prazo de 3 dias para retirar drop, liberação comercial imediata conforme interpretação registrada | Substitui sugestão de liberar somente após retirada; segurança física pendente |
| Equipamento | Troca dentro da mesma reserva ativa | Não gerar novo acesso comercial/setup |
| Dados finais | Mínimos, sem CPF/telefone obrigatório | Evita transformar Vyntra em cadastro completo do assinante |
| Contratação | Demanda ou lote, zonas autorizadas | Exclui tipos extras de lote; regras antigas de excedente devem ser reconciliadas |
| Financeiro de atacado | Setup opcional somente na ativação; mensalidade e eventual manutenção | Complementa regras comerciais; valores pendentes |
| Receita do software | Mensalidade fixa + valor por porta por faixa | Atualiza formulação anterior de tarifa fixa por porta |
| Gateway | Litex | Escolha atual; split não confirmado |
| Mapa | Importação KML/KMZ necessária; controle de oferta e ocorrência | Resolve intenção de importação antes pendente, sem alterar segregação aprovada em outubro |
| Topologia | Gestão de infraestrutura até CTO; parceiro cuida do trecho posterior | Limite físico único nas quatro modalidades |
| Multi-vendor | Perfis independentes de fabricante | Traffic Table não é conceito universal |
| ERP | IXC primeiro, depois do núcleo próprio | Mantém independência operacional e demanda futura de reconciliação |

## 15. Backlog de decisões pendentes (ordem sugerida)

| ID | Tema | Decisão necessária | Prioridade de planejamento |
|---|---|---|---|
| P-01 | Financeiro SaaS | Portas faturáveis, faixas, tarifa progressiva ou única, mensalidade, apuração e inadimplência | Alta |
| P-02 | Financeiro atacado | Lote, excedente, manutenção/suspensão, competência, pró-rata, vencimento e cobrança | Alta |
| P-03 | Litex | APIs, recebedores, boletos, conciliação e possibilidade de split | Alta |
| P-04 | Ocupação física | Fonte atual da Rapid, controle de portas próprias, integração e concorrência | Alta |
| P-05 | Reserva/desativação | Expiração, aprovações, retirada em 3 dias, reuso e divergência, estados | Alta |
| P-06 | Contratos e parceria | Convites, vigência, saldo, autorização territorial e encerramento | Alta |
| P-07 | Identidade | Contextos, permissões e isolamento entre empresas/papéis | Alta |
| P-08 | Equipamentos | Agent, fabricante/modelo/firmware, perfis e falhas | Alta |
| P-09 | Mapa | Vínculos CTO/zona, classificação, capacidade, regras KML/KMZ | Média/alta |
| P-10 | Ocorrências | Fluxo, bloqueios, manutenção, evidência, comunicação e encerramento | Média |
| P-11 | Modalidades adicionais | PPPoE gerenciado e link dedicado, integração e limites | Média |
| P-12 | IXC | Escopo e fontes de verdade por recurso, sincronização e prevenção de duplicidade | Alta |
| P-13 | Produto | Definir módulos, escopo e critérios de aceite do MVP | Alta, após regras críticas |
| P-14 | System Design | Arquitetura, stack, serviços, containers, tenancy, dados e implantação | Após delimitação de MVP |
| P-15 | Backlog de implementação | Sequência incremental, testes, homologação, documentação e releases | Após arquitetura |

**Recomendação de próximo assunto:** faturamento. Começar pela cobrança detentora → parceiro e depois pelo licenciamento Vyntra → detentora, aproveitando a definição da Litex e deixando claro que são dois domínios comerciais distintos. Resolver em paralelo as ambiguidades de capacidade e retirada de drop que afetam a cobrança e o reuso de portas.

## 16. Fontes e limites desta consolidação

- [Vyntra — Empresas e Papéis | Regras de Negócio](https://docs.google.com/document/d/1orjS38AUlDDhdMS1HxIPuIawnzym_FQ0g9xf5ta2tOU/edit?usp=drivesdk), 28/10/2026.
- [Vyntra — Identidade, Usuários e Acessos | Regras de Negócio](https://docs.google.com/document/d/1DxQik4Mp0Qgp3ez5NRaMYFPMngkrLMQnonmG7ADzBNY/edit?usp=drivesdk), 28/10/2026.
- [Vyntra — Parcerias de Rede Neutra | Regras de Negócio](https://docs.google.com/document/d/1J9ph-YkwEEjHoc4du0CzWfPemwt74d0vezTC-HY0CU4/edit?usp=drivesdk), 28/10/2026.
- [Vyntra — Reservas e Ciclo de Utilização de Portas | Regras de Negócio](https://docs.google.com/document/d/1LfUjzrqvfTvgueuFqv1HetgowNcpXDEI599Nqg92ISU/edit?usp=drivesdk), 28/10/2026.
- [Módulo de Mapas — Regras de Negócio](https://docs.google.com/document/d/10EwEwzcAzuvAltdt-MVXAHp4Bbo3Y5wsHHOXoqP4bJ4/edit?usp=drivesdk), versão 1.0 e complementos, 28/10/2026.
- `Vyntra_Proposta_Inicial_v0.1.md`, 15/12/2026, proposta para aprovação.
- Conversa de 15/12/2026: fonte prioritária das novas decisões e das correções.
- Registros de conversas recuperados de 16/10 e 29/10/2026: decisões comerciais, integração ERP e segurança do Agent. São fontes complementares; não foi localizado documento formal com tabela de preços SaaS nem realizada auditoria de todo o histórico de conversas.

A proposta v0.1 permanece como registro histórico e precisa ser revisada antes de novo envio, particularmente pela exclusão de ordens de serviço e pela inclusão dos três ambientes e da Litex. Nenhum documento original do Drive foi sobrescrito. Não foram verificadas APIs privadas, diagramas Figma, preços reais, equipamentos da Rapid ou capacidades contratuais da Litex. As pendências foram mantidas expressamente para evitar que hipóteses se convertam em requisitos.

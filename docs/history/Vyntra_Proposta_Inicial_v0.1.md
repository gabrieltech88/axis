# Vyntra — Sistema de Gestão de Redes Neutras

**Documento:** Proposta inicial do projeto  
**Versão:** 0.1  
**Data:** 15/12/2026  
**Status:** Proposta para avaliação e aprovação

## 1. Visão do projeto

O Vyntra é uma proposta de desenvolvimento de uma plataforma centralizada para gestão comercial, técnica e operacional de redes neutras FTTH.

Inicialmente, o sistema será desenvolvido para atender às necessidades internas da Rapid Fibra, buscando otimizar a operação, automatizar processos, melhorar o controle da infraestrutura e facilitar o relacionamento com os provedores parceiros.

Após sua validação operacional, a proposta é evoluir o sistema para um produto comercializável, permitindo sua utilização por outras empresas do setor de telecomunicações.

## 2. Objetivos

- Centralizar a gestão da operação de rede neutra.
- Reduzir processos manuais e dependências operacionais.
- Oferecer maior autonomia aos provedores parceiros.
- Melhorar o controle da ocupação e disponibilidade da infraestrutura.
- Automatizar o provisionamento de equipamentos.
- Facilitar a gestão comercial e financeira dos contratos.
- Melhorar a comunicação entre a detentora da infraestrutura e seus parceiros.
- Desenvolver um produto com potencial de comercialização.

## 3. Modalidades de rede neutra

O sistema será estruturado para atender diferentes modalidades de operação:

| Modalidade | Descrição |
|---|---|
| Rede neutra convencional | Disponibilização da infraestrutura de acesso, com autenticação realizada pelo parceiro. |
| Rede neutra + link dedicado | Disponibilização da infraestrutura de acesso e fornecimento de link dedicado. |
| Rede neutra + autenticação gerenciada | Disponibilização da infraestrutura e gerenciamento da autenticação PPPoE pela detentora. |
| Rede neutra + autenticação e link dedicado | Combinação dos serviços de infraestrutura, autenticação e conectividade. |

Independentemente da modalidade contratada, a responsabilidade física da detentora da infraestrutura se estende até a CTO.

O fornecimento de equipamentos do assinante, lançamento do drop, instalação, manutenção após a CTO e relacionamento com o assinante final permanecem sob responsabilidade do provedor parceiro.

## 4. Principais funcionalidades

### 4.1. Gestão de provedores parceiros

- Cadastro e gerenciamento de parceiros.
- Definição das regiões autorizadas de atuação.
- Gerenciamento de usuários e permissões.
- Configuração da autonomia operacional.
- Gestão de contratos e serviços contratados.

### 4.2. Gestão de infraestrutura e mapa

- Visualização geográfica da infraestrutura.
- Importação de projetos nos formatos KML e KMZ.
- Gestão de CTOs e disponibilidade de portas.
- Consulta de viabilidade técnica.
- Controle de ocupação e reservas.

### 4.3. Gestão de acessos

- Reserva de portas com validade de dez dias.
- Fluxos de aprovação automática ou manual.
- Autorização e desautorização de ONUs.
- Substituição de equipamentos.
- Alteração de planos de velocidade.
- Suspensão, reativação e desativação de acessos.
- Histórico das operações realizadas.

### 4.4. Ocorrências e manutenções

- Comunicação de problemas na infraestrutura pelos parceiros.
- Reporte de CTOs inoperantes, portas danificadas, problemas de sinal e divergências de documentação.
- Acompanhamento das ocorrências.
- Gestão de manutenções e ordens de serviço.
- Comunicação com os parceiros afetados.

### 4.5. Gestão comercial e financeira

- Contratação de acessos por demanda ou por lote.
- Cadastro de produtos e planos de velocidade.
- Configuração de mensalidades.
- Cobrança opcional de taxa de setup na ativação.
- Configuração de taxas adicionais.
- Controle de faturamento e inadimplência.
- Relatórios comerciais e financeiros.

### 4.6. Provisionamento e integrações

- Automação do provisionamento de ONUs.
- Suporte progressivo a diferentes fabricantes de OLTs, como Huawei, ZTE, Nokia e FiberHome.
- Gerenciamento de perfis técnicos de provisionamento.
- Integração com concentradores PPPoE, conforme a modalidade contratada.
- Integração com sistemas de gestão externos, tendo o IXC Provedor como primeira integração prevista.

O Vyntra possuirá uma base operacional própria, evitando que seu funcionamento dependa exclusivamente de um ERP ou fabricante específico.

## 5. Estratégia de implantação

O desenvolvimento será realizado progressivamente, priorizando inicialmente as necessidades operacionais da Rapid Fibra.

A estratégia proposta consiste em:

1. Desenvolvimento do núcleo funcional da plataforma.
2. Implantação e utilização interna.
3. Integração com os sistemas e equipamentos utilizados na operação.
4. Validação e aprimoramento do produto em ambiente real.
5. Expansão das funcionalidades e compatibilidade com outros fabricantes.
6. Preparação para comercialização.

As funcionalidades apresentadas representam a visão geral do produto. O escopo da primeira versão será delimitado após a aprovação da proposta.

## 6. Potencial comercial

O Vyntra poderá ser comercializado como uma plataforma especializada em gestão de redes neutras, atendendo tanto empresas dedicadas exclusivamente ao compartilhamento de infraestrutura quanto provedores que desejam disponibilizar suas próprias redes para terceiros.

Entre as possibilidades de comercialização estão:

- Licenciamento mensal da plataforma.
- Cobrança proporcional à quantidade de acessos gerenciados.
- Taxa de implantação e configuração.
- Serviços de integração, suporte e personalização.

O modelo comercial definitivo deverá ser avaliado após a validação interna do produto.

## 7. Resultados esperados

- Redução da carga operacional das equipes.
- Maior autonomia dos provedores parceiros.
- Melhor aproveitamento da infraestrutura existente.
- Redução de inconsistências na documentação da rede.
- Maior controle comercial e financeiro.
- Padronização e rastreabilidade das operações.
- Possibilidade de geração de uma nova fonte de receita por meio da comercialização do software.

## 8. Aprovação do projeto

Este documento tem como finalidade apresentar a proposta inicial do Vyntra para avaliação e aprovação.

Mediante aprovação, serão iniciadas as etapas de detalhamento dos requisitos, definição do escopo inicial, planejamento técnico e desenvolvimento da plataforma.

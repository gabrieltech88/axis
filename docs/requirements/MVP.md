# Axis — MVP operacional aprovado
O MVP deve validar o ciclo completo de um parceiro, da disponibilização de rede à desativação, com dados segregados e histórico.

| Área | Escopo |
|---|---|
| Administração e identidade | Três portais, cadastro empresarial único, papéis, parcerias, usuários e permissões; Admin enxuto |
| Infraestrutura | Projetos, municípios IBGE, zonas, CTOs, portas, CEOs, cabos, reservas técnicas; mapa editável; KML/KMZ importação e exportação; consulta por endereço; capacidade e elegibilidade |
| Catálogo | Produtos, planos, contratos, demanda/lote, saldo e modalidades; sem calcular cobranças |
| Reservas | Aprovação configurável, validade de 10 dias, ativação, troca ONU, alteração de velocidade, suspensão/reativação, desativação, retirada de drop em 3 dias, divergências e histórico |
| Provisionamento | Axis Agent, OLT Huawei MA5800, perfis técnicos, descoberta, autorização, desautorização, status e sinal; adaptadores extensíveis |
| Ocorrências | Reportes, evidências, bloqueios, resolução, manutenção programada/corretiva, parceiros afetados |
| Notificações | Avisos internos, auditoria, histórico técnico e dashboards operacionais básicos |

## Fora do MVP
Billing do Axis e de atacado, Litex, split, IXC, outros fabricantes, automação de PPPoE gerenciado e de link dedicado, inteligência de rede avançada, IA, SLA, WhatsApp e relatórios avançados. Ordens de serviço e ERP generalista estão fora do produto discutido, não apenas adiados.

## Aceite de ponta a ponta
Admin cadastra empresa → detentora configura rede e parceria → disponibiliza zona/plano → parceiro reserva porta → instalação física pelo parceiro → autorização confirmada da ONU no laboratório autorizado → troca/gestão → desativação e controle da devolução. Testar acesso indevido, concorrência, falhas de provisionamento e rastreabilidade. Sem uso de produção enquanto não houver autorização.

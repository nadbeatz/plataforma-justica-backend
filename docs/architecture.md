# Arquitectura e limites

O back-end de testes é independente. Não existe integração com o Front-end actual nem com o Supabase actual. Nesta fase só são permitidos dados fictícios.

## Domínios previstos
1. Painel de Indicadores
2. Registo Civil
3. Bilhete de Identidade
4. Registo Criminal
5. Cartório Notarial
6. Registo Automóvel
7. RUPE e Pagamentos
8. Cofre Geral de Justiça
9. Delegações Provinciais
10. Gestão Documental
11. Sistemas e Integrações
12. Gestão de Utilizadores e Permissões

Implementar cada domínio por etapas, com contratos de API, autenticação, autorização por perfil, auditoria e testes. Não armazenar dados pessoais ou biométricos reais.

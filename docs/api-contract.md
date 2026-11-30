# Contrato inicial da API

Prefixo: `/api/v1`

## Saúde
`GET /api/v1/health` devolve HTTP 200 e um objecto com `status`, `service`, `environment` e `timestamp`.

## Convenções futuras
- Recursos REST com nomes no plural.
- Paginação nas listagens.
- Erros uniformes: `{ "error": { "code": "...", "message": "..." } }`.
- Validar entradas na fronteira da API.
- Operações sensíveis exigem autorização e auditoria.

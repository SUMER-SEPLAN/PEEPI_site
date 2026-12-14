# PEEPI · Portal do Planejamento Eletroenergético do Estado do Piauí

Portal institucional de entrada para o **Planejamento Eletroenergético do Estado do Piauí (PEEPI)**, coordenado pela **SEPLAN-PI / SUMER** em cooperação técnica com o **PNUD (Projeto BRA/19/003)**.

## O que reúne este portal

- **Cadernos Técnicos (01 a 05):** acesso direto à estrutura e aos PDFs dos cadernos de Diagnóstico Eletroenergético, Cenários e Projeções (2035), Componente Social (IVEL), Componente Ambiental (Triagem R1–R4) e Territorialização e Zoneamento Eletroenergético Estratégico.
- **Mapa Eletroenergético Interativo (WebGIS):** visualização de camadas dos Cadernos 1 a 5, Análise de Conexão com rota de menor custo (grade de 100 m), mapas de aptidão C5 e calculadora de obra/ERD/PFC ([acessar mapa](https://magnificent-fox-2c384a.netlify.app/)).
- **Dashboard de Indicadores:** painel analítico com recortes pelos 224 municípios e 12 Territórios de Desenvolvimento ([acessar dashboard](https://pedromenndess.github.io/dashboard_caderno_3/?aba=aptidao&nivel=territorios&mapa=AG-A)).

## Estrutura do projeto

```text
PEEPI_site/
├── index.html          # Página principal do portal (padrão institucional SEPLAN-PI)
├── style.css           # Identidade visual, layout responsivo e animações
├── app.js              # Renderização dos cadernos, prévia animada do Mapa e Dashboard
├── assets/             # Logotipos oficiais (SEPLAN-PI e SUMER)
├── cadernos/           # Cadernos técnicos em PDF para download
└── README.md           # Documentação do repositório
```

## Execução local

Site estático em HTML, CSS e JavaScript puro (sem etapa de build). Basta abrir `index.html` no navegador ou servir a pasta localmente:

```bash
python -m http.server 8080
```

# Signal Chain Story

[Abrir no GitHub Pages](https://leoportogtr86.github.io/signal-chain-story/)

Siga o cabo virtual da guitarra até a saída: **Guitarra → NR → FX → AMP → CAB → DLY → RVB**. Role para seguir o sinal ou pule para um bloco pelo índice. Troque entre Clean ambiente, Crunch vintage e Lead com delay para comparar os parâmetros mantendo o ponto da leitura.

Os presets são **fictícios, para estudo**; não reproduzem equipamentos reais. O projeto não toca áudio, não usa microfone, não tem backend e não mantém cookies, telemetria ou preferências locais.

## Rodar

Com Node.js 22.12+ (ou Node.js 24):

```sh
npm install
npm run dev
```

Abra o endereço indicado pelo Vite. Para verificar a mesma sequência de qualidade do CI:

```sh
npm ci
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

A pasta `dist/` é estática. A configuração do Pages usa **Settings → Pages → GitHub Actions**. O workflow publica a `main` depois das verificações; pull requests só rodam qualidade. O caminho dos arquivos gerados é relativo, para funcionar em subpastas.

## Adicionar um preset

1. Acrescente um objeto a `src/data/presets.ts`, com identificador único, nome, descrição, cor hexadecimal e os sete blocos, mesmo quando desligados.
2. Inclua parâmetros com rótulo e unidade legível em cada bloco. Por exemplo: `375 ms · colcheia pontuada a 120 BPM`. Preserve o contraste AA da cor sobre o fundo claro.
3. Rode `npm test`. Não é necessário duplicar a timeline nem mudar os componentes. Presets inválidos e duplicatas são ignorados em execução, mas fazem os testes dos dados falharem.

## Arquitetura

| Pasta             | Papel                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------- |
| `src/data/`       | Textos, cadeia fixa, presets e validação                                              |
| `src/theatre/`    | Estado da timeline, cálculo de progresso, scroll e carregamento opcional              |
| `src/components/` | Palco, capítulos semânticos, progressão e seletor                                     |
| `tests/`          | Contratos de conteúdo, integração com Theatre.js, mapeamento, contraste e componentes |

[ADR: rolagem, Theatre.js e acessibilidade](docs/adr/001-timeline.md). O React cuida da composição e dos estados discretos; TypeScript protege os contratos; Vite gera os arquivos estáticos; Theatre.js interpola os keyframes e só carrega se o movimento estiver habilitado. Vitest e jsdom verificam lógica e interação DOM sem browser; ESLint/Prettier cuidam da qualidade. Nenhum pacote para UI, fonte externa ou Theatre Studio é necessário.

## Limitações e próximos passos

A posição move um sinal **ilustrativo**, não simula fluxo de áudio nem processamento digital. A taxa de quadros depende do aparelho. Para uma próxima versão: verificar desempenho e acessibilidade em mais dispositivos físicos, com VoiceOver e TalkBack. Não há gravação, editor de preset nem integração com hardware.

Licença [MIT](LICENSE). A build também gera os avisos de licença das dependências.

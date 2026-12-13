# ADR 001 · Timeline reversível com conteúdo independente

**Decisão:** usar `@theatre/core` 0.7 para interpolar duas trilhas numéricas (posição do sinal e intensidade), num único sheet compartilhado pelos presets. Guardamos os keyframes tipados em código; não é necessário usar nem empacotar o Studio. Consulte a [API do Theatre.js](https://www.theatrejs.com/docs/latest/api/core). A troca de preset muda os dados e a cor, não a sequência.

**Rolagem:** medimos os sete capítulos quando tamanho ou fonte mudam, não a cada rolagem. Entre dois capítulos, interpolamos o progresso linearmente. Um listener passivo agrupa eventos em um `requestAnimationFrame`, que posiciona a timeline em vez de mandar dar play. Para o mesmo scroll, o mesmo quadro vale nos dois sentidos. O React atualiza o progresso semântico só quando muda o capítulo. O ponto móvel usa `transform` e `opacity`; a animação não reposiciona o layout.

**Acessibilidade:** a ordem de leitura vem do HTML, com headings, lista de parâmetros, seletor nativo rotulado, links para capítulos, foco visível e estados escritos. Nada essencial fica escondido atrás de animação. Em movimento reduzido, a timeline não é carregada; se o carregamento falhar, paramos o movimento e mantemos capítulos, seletor e navegação. Em telas baixas, o palco deixa de ser fixo para liberar espaço de leitura.

**Alternativas:** controlar tudo com CSS reduziria a dependência, mas não exercitaria o Theatre.js solicitado; ScrollTrigger e canvas acrescentariam complexidade desnecessária. O HTML de conteúdo não depende de nenhum desses mecanismos.

**Limites:** o Theatre.js é opcional, mas o React precisa de JavaScript. O scroll progresso é relativo ao conteúdo, não a tempo ou distância de um cabo físico. Desempenho em celular real não foi assumido a partir da emulação.

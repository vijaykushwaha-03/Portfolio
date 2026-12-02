/* Self-hosted English sentence encoder. Text stays on the device in local mode. */
(() => {
  let vocabulary, weights, scales, passages, intents;
  const width = 64;

  function initialize() {
    if (vocabulary) return true;
    const model = globalThis.portfolioEncoder;
    if (!model) return false;
    vocabulary = new Map(model.tokens.map((token, id) => [token, id]));
    const data = atob(model.weights);
    const buffer = Uint8Array.from(data, char => char.charCodeAt(0));
    weights = new Int8Array(buffer.buffer);
    const view = new DataView(buffer.buffer);
    scales = model.tokens.map((_, i) => view.getFloat32(i * (width + 4), true));
    delete globalThis.portfolioEncoder;
    return true;
  }

  function encode(text) {
    const sum = new Float32Array(width);
    for (const word of text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]+/g) || []) {
      let start = 0;
      const ids = [];
      while (start < word.length && word.length <= 100) {
        let end = word.length, id;
        while (end > start) {
          id = vocabulary.get((start ? '##' : '') + word.slice(start, end));
          if (id !== undefined) break;
          end--;
        }
        if (end === start) break;
        ids.push(id);
        start = end;
      }
      if (start !== word.length) continue;
      for (const id of ids) {
        const offset = id * (width + 4) + 4;
        for (let i = 0; i < width; i++) sum[i] += weights[offset + i] * scales[id];
      }
    }
    const length = Math.hypot(...sum) || 1;
    return sum.map(v => v / length);
  }

  function cosine(a, b) {
    return a.reduce((score, value, i) => score + value * b[i], 0);
  }

  function search(text) {
    if (!initialize()) return [];
    passages ??= globalThis.portfolioEvidence.map(record => {
      const sentences = record.text.split(/(?<=[.!?])\s+|\s+-\s+/).filter(s => s.length > 35);
      const vectors = [encode(record.title + '. ' + record.text),
        ...sentences.slice(0, 10).map(s => encode(s))];
      return { record, vectors };
    });
    const query = encode(text);
    return passages.map(({ record, vectors }) => {
      const similarities = vectors.map(vector => cosine(query, vector));
      return { record, score: 0.3 * similarities[0] + 0.7 * Math.max(...similarities) };
    })
      .sort((a, b) => b.score - a.score);
  }

  // Contrast feedback with topical questions so an emotional word alone cannot trigger a repair.
  const examples = {
    repair: ['You misunderstood my question', 'That is not what I meant', 'You keep repeating the same thing',
      'That answer was frustrating and missed the point', 'You got my question wrong',
      'We are talking past each other', 'You missed my point again', 'This is going in circles'],
    simplify: ['That was too technical for me', 'Could you explain that in everyday language',
      'I am lost in the jargon', 'Explain it like I am new to this'],
    decline: ['I have everything I need thank you', 'No need to continue', 'Maybe another day thanks'],
    positive: ['That helped a lot', 'Now it makes sense', 'That clears things up for me'],
    topic: ['Which project predicts financial risk', 'What technologies did he use', 'Where did he study',
      'What happens if a prediction is wrong', 'How did he solve difficult problems', 'Tell me about his experience']
  };
  function dialogueIntent(text) {
    if (!initialize()) return '';
    intents ??= Object.entries(examples).map(([name, samples]) => [name, samples.map(encode)]);
    const query = encode(text);
    const ranked = intents.map(([name, vectors]) => ({ name, score: Math.max(...vectors.map(v => cosine(query, v))) }))
      .sort((a, b) => b.score - a.score);
    return ranked[0].score >= 0.76 && ranked[0].score - ranked[1].score >= 0.08 ? ranked[0].name : '';
  }
  globalThis.portfolioSemantics = { search, dialogueIntent, initialize };
})();

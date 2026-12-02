/* Shared lexical retriever for the static page and chat Worker. */
(() => {
  const stop = new Set(('a an and are as at be by can could did do does for from had has have he her him his how i in into is it its like me my of on or please she so some tell that the their them there these this to us use used what when where which who why will with work would you your vijay kushwaha github repo repos repository repositories resume cv portfolio project projects about show give explain simple words terms').split(' '));
  const aliases = [
    [/\b(?:padhai|padhaai|studdy|studid|collage)\b/g, 'education'],
    [/\b(?:git hub|githb|githup)\b/g, 'github'],
    [/\b(?:workign|wroking)\b/g, 'working'],
    [/\b(?:study|studied|studies|college|university|degree|graduat\w*|marks|grades|gpa|schooling)\b/g, 'education cgpa'],
    [/\b(?:phone calls?|calls? people|talks? on the phone|voice bot)\b/g, 'asterisk calling agent'],
    [/\b(?:writ\w* (?:a |an? )?books?|book writer)\b/g, 'aiuthor book generation'],
    [/\b(?:hard hats?|safety cameras?|protective gear)\b/g, 'safeeye safety'],
    [/\b(?:late pay\w*|pay(?:s|ing)? late|unpaid bills?)\b/g, 'flow cfo payment risk'],
    [/\b(?:container booking|book containers?|ship cargo)\b/g, 'shiptrade cargofluxx'],
    [/\b(?:past jobs?|previous jobs?|work(?:ed|ing)? before|previous employer)\b/g, 'wisenetic experience'],
    [/\b(?:badges?|certificates?)\b/g, 'certifications']
  ];
  const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const tokens = text => (normalize(text).match(/[a-z0-9]+/g) || []).filter(t => t.length > 1 && !stop.has(t));
  const documents = globalThis.portfolioEvidence.map(record => ({
    record, title: new Set(tokens(record.title)), body: new Set(tokens(record.text))
  }));
  const counts = new Map();
  for (const { title, body } of documents) {
    for (const term of new Set([...title, ...body])) counts.set(term, (counts.get(term) || 0) + 1);
  }
  // One insertion, deletion, substitution or adjacent transposition.
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  function retrieve(question, previous = '') {
    const query = normalize(question);
    const continuation = /\b(it|its|that one|this one|that project|tell me more|go on)\b/.test(query);
    const context = continuation ? previous + ' ' + query : query;
    const expanded = aliases.reduce((s, [pattern, words]) => s.replace(pattern, words), normalize(context));
    const queryTokens = new Set(tokens(expanded).filter(t => !/^(get|got|really|know|wher|was|before|written|built|doesnt|understand|language|find|his|any|available)$/.test(t)));
    const terms = new Map();
    for (let word of queryTokens) {
      let quality = 1;
      if (!counts.has(word) && word.length >= 5) {
        const matches = [...counts.keys()].filter(t => near(word, t));
        if (matches.length !== 1) continue;
        word = matches[0];
        quality = 0.7;
      }
      if (counts.has(word)) terms.set(word, quality * Math.log(1 + documents.length / counts.get(word)));
    }
    const semantic = globalThis.portfolioSemantics?.search(context) || [];
    const kind = /\b(github|githb|repo|repository|source code)\b/.test(query) ? 'github' :
      /\b(resume|cv)\b/.test(query) ? 'resume' : '';
    const ranked = documents.map(({ record, title, body }) => {
      let score = 0;
      let matched = 0;
      for (const [term, weight] of terms) {
        if (title.has(term) || body.has(term)) matched++;
        score += weight * (title.has(term) ? 3 : body.has(term) ? 1 : 0);
      }
      if (matched < queryTokens.size / 2 || terms.size < queryTokens.size / 2) score = 0;
      if (kind === record.kind) score *= 2;
      return { record, score };
    }).filter(hit => hit.score >= 3).sort((a,b) => b.score - a.score);
    const meaning = semantic.filter(hit => hit.score >= 0.45 && hit.score >= semantic[0].score - 0.07);
    if (!ranked.length) return meaning.slice(0, 4).map(hit => hit.record);
    // Reciprocal-rank fusion lets a semantic match win even without shared tokens.
    const fused = new Map();
    for (const [list, weight] of [[ranked, 1], [meaning, kind ? 0.75 : 1.05]]) {
      list.slice(0, 12).forEach(({ record }, i) => {
        const preference = kind && record.kind === kind ? 1.35 : 1;
        fused.set(record, (fused.get(record) || 0) + weight * preference / (3 + i));
      });
    }
    return [...fused].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([record]) => record);
  }
  globalThis.retrievePortfolio = retrieve;
})();

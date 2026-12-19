(() => {
  'use strict';

  const categories = {
    all: { name: 'すべての分野', icon: 'grid' },
    core: { name: 'デベロッパーの基本', icon: 'core', source: 'fundamentals-and-database-modeling' },
    logic: { name: 'プロセスの自動化とロジック', icon: 'logic', source: 'logic-and-process-automation' },
    ui: { name: 'ユーザーインターフェース', icon: 'ui', source: 'user-interfaces' },
    test: { name: 'テスト、デバッグ、リリース', icon: 'test', source: 'testing-debugging-and-deployment' },
  };
  const filters = {
    all: { name: 'すべての問題' },
    saved: { name: 'ブックマーク', icon: 'bookmark' },
    wrong: { name: '間違えた問題', icon: 'redo' },
    fresh: { name: '未学習', icon: 'circle' },
    mastered: { name: '完璧', icon: 'star' },
  };
  const statusNames = { correct: '正解', wrong: '不正解', seen: '解説済み' };
  const diagramDefinitions = {
    join: ['連結オブジェクトで作る多対多', ['親 A', '1 対 多'], ['中間レコード', '関係ごとの情報'], ['親 B', '多 対 1']],
    relation: ['主従関係と集計', ['子レコード', '複数の明細'], ['集計', '件数・合計・最大・最小'], ['親レコード', '集計値を保持']],
    bulk: ['まとめて処理して制限を守る', ['対象を取得', 'SOQL をまとめる'], ['メモリ内で処理', 'リストに貯める'], ['まとめて保存', 'DML をまとめる']],
    order: ['保存トランザクションの流れ', ['保存前', '保存前フロー・before トリガー'], ['レコードを保存', 'コミット前'], ['保存後', 'after トリガーなど']],
    security: ['データアクセスの確認順', ['オブジェクト', '操作できるか'], ['レコード', '対象にアクセスできるか'], ['項目', '値を読めるか・変更できるか']],
    bind: ['検索の構造と値を分ける', ['ユーザー入力', '検索する値'], ['バインド変数', '値として渡す'], ['SOQL', 'クエリの構造は固定']],
    escape: ['ユーザー入力の安全な表示', ['受け取った値', '入力欄・URL など'], ['エスケープ', '表示の文脈に合わせる'], ['画面', '文字として表示']],
    query: ['リレーションをたどる', ['親レコード', '外側の SELECT'], ['子リレーション', '組織で定義された名前'], ['子レコード集合', '内側の SELECT']],
    search: ['データの探し方', ['条件で絞る', 'SOQL'], ['検索要件', 'どこから何を探すか'], ['検索語で探す', 'SOSL']],
    paging: ['大きなデータをページ単位で扱う', ['対象を絞る', '検索条件を決める'], ['次ページを取得', '必要な行だけ読む'], ['一覧に表示', '状態を小さく保つ']],
    mvc: ['画面と処理のつながり', ['画面', '入力と表示'], ['コントローラ', '操作を受けて処理'], ['データ', '参照・保存']],
    async: ['非同期処理の流れ', ['ジョブを登録', 'ジョブ ID を取得'], ['バックグラウンド', '別トランザクションで実行'], ['状態を確認', 'Apex ジョブや SOQL']],
    test: ['Apex テストの組み立て', ['準備', 'テストデータを作成'], ['実行', '対象の処理を呼び出す'], ['検証', '結果をアサート']],
    deploy: ['変更を確認してリリース', ['開発環境', '変更を作る'], ['検証環境', '動作・テストを確認'], ['本番環境', '変更を反映']],
    flow: ['フローの基本構造', ['開始', '起点を決める'], ['分岐・処理', '条件とアクション'], ['結果', '更新・通知など']],
  };

  const content = document.querySelector('#content');
  if (!Array.isArray(window.studyQuestions) || !window.studyQuestions.length) {
    content.append(element('p', 'empty', '問題データを読み込めませんでした。index.html と assets フォルダを同じ場所に置いて開いてください。'));
    return;
  }
  const questions = window.studyQuestions.map(original => {
    // The overlay can never modify source wording, choices, IDs, scoring, or progress.
    const patch = window.studyExplanationUpdates?.[original.id];
    const question = patch ? {
      ...original,
      explanation: patch.explanation ?? original.explanation,
      detail: patch.detail ?? original.detail,
      takeaway: patch.takeaway ?? original.takeaway,
      link: patch.link ?? original.link,
      lesson: { ...original.lesson, ...patch.lesson },
    } : original;
    const { raw, offsets } = question;
    const stem = raw.slice(0, offsets[0] ?? raw.length).trim();
    const choices = offsets.map((start, index) => {
      const block = raw.slice(start, offsets[index + 1]).trim();
      const standard = /^(?:\*\*)?([A-HＡ-Ｈ0-9０-９])[.．)）:：、](?:\*\*)?[ \t]*/;
      const alternate = /^(?:#{2,6}[ \t]+([A-H])(?:\r?\n|$)|[（(]([A-HＡ-Ｈ0-9０-９])[）)][ \t]*)/;
      const label = block.match(standard) ?? block.match(alternate);
      return { label: label?.[1] ?? label?.[2] ?? String.fromCharCode(65 + index), body: label ? block.slice(label[0].length) : block.replace(/^[-*+][ \t]+/, '') };
    });
    const preview = stripMarkdown(stem || choices[0]?.body || raw);
    const searchable = `${question.id} ${number(question.id)} Q.${number(question.id)} ${categories[question.category].name} ${raw} ${question.explanation} ${question.detail ?? ''} ${question.takeaway ?? ''}`;
    return { ...question, stem, choices, preview, searchable: normalize(searchable) };
  });
  const byId = new Map(questions.map(question => [question.id, question]));
  const key = 'sf-platform-developer.study.v1';
  const saved = readStorage();
  const firstCategory = validCategory(saved.category);
  const firstId = validId(saved.id, firstCategory) ? saved.id : categoryDeck(firstCategory)[0].id;
  const session = readSession(saved.session, firstCategory, firstId);
  const state = {
    view: 'practice', category: firstCategory, id: firstId, session,
    mastered: new Set(Array.isArray(saved.mastered) ? saved.mastered.filter(id => byId.has(id)) : []),
    history: saved.history, bookmarks: new Set(saved.bookmarks), ...readAnswer(firstId, saved),
    bankCategory: firstCategory, filter: session && session.kind !== 'drill' ? session.kind : 'all',
    search: session?.search ?? '', page: 0, large: saved.large === true,
  };
  const pageSize = 12;
  const sizeButton = document.querySelector('.font-toggle');
  sizeButton.addEventListener('click', () => {
    state.large = !state.large;
    setTextSize();
    save();
    announce(state.large ? '文字を大きくしました' : '標準の文字サイズに戻しました');
  });
  function setTextSize() {
    document.body.classList.toggle('large-text', state.large);
    sizeButton.setAttribute('aria-pressed', String(state.large));
    sizeButton.title = state.large ? '標準の文字サイズに戻す' : '文字を大きくする';
  }
  setTextSize();
  const categorySelect = document.querySelector('#mobile-category');
  for (const [value, info] of Object.entries(categories)) {
    const option = element('option', '', info.name);
    option.value = value;
    categorySelect.append(option);
  }
  categorySelect.addEventListener('change', () => openCategory(categorySelect.value));

  for (const button of document.querySelectorAll('[data-view]')) {
    button.addEventListener('click', () => openView(button.dataset.view));
  }
  for (const button of document.querySelectorAll('.shuffle-button')) button.addEventListener('click', startDrill);
  render();
  save();

  function element(tag, className = '', text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `#i-${name}`);
    svg.append(use);
    return svg;
  }

  function makeButton(label, action, className = 'button', iconName) {
    const button = element('button', className);
    button.type = 'button';
    if (iconName) button.append(icon(iconName));
    button.append(label);
    button.addEventListener('click', action);
    return button;
  }

  function number(id) {
    return String(id).padStart(3, '0');
  }

  function percentage(part, total) {
    if (!total) return '—';
    const value = part * 100 / total;
    const rounded = Math.round(value);
    // Reserve 0% and 100% for the actual endpoints, even across all 330 questions.
    return (part > 0 && part < total && (rounded === 0 || rounded === 100) ? value.toFixed(1) : rounded) + '%';
  }

  function normalize(text) {
    return text.normalize('NFKC').toLocaleLowerCase('ja');
  }

  function stripMarkdown(text) {
    return text.replace(/```[^\n]*\n[\s\S]*?^```[^\n]*/gm, ' ')
      .replace(/\*\*|`|\\(?=[\s<>*])/g, '').replace(/\s+/g, ' ').trim();
  }

  function readStorage() {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      if (!parsed || typeof parsed !== 'object') return { history: {}, bookmarks: [] };
      const history = Object.fromEntries(Object.entries(parsed.history ?? {}).filter(([id, outcome]) => byId.has(Number(id)) && Object.hasOwn(statusNames, outcome)));
      const bookmarks = Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter(id => byId.has(id)) : [];
      return { ...parsed, history, bookmarks };
    } catch {
      return { history: {}, bookmarks: [] };
    }
  }

  function validCategory(category) {
    return Object.hasOwn(categories, category) ? category : 'all';
  }

  function validId(id, category) {
    return byId.has(id) && (category === 'all' || byId.get(id).category === category);
  }

  function canGrade(question) {
    return !question.status && question.answers.length > 0;
  }

  function mark(question, selection) {
    if (!canGrade(question)) return 'seen';
    if (selection.size !== question.answers.length) return '';
    return question.answers.every(answer => selection.has(answer)) ? 'correct' : 'wrong';
  }

  // Keep storage and scoring in original, one-based choice positions.
  function choiceOrder(question, data) {
    const ids = question.choices.map((_, i) => i + 1);
    const prior = data?.order;
    if (Array.isArray(prior) && prior.length === ids.length && new Set(prior).size === ids.length &&
        prior.every(id => ids.includes(id))) return prior;
    // A pending attempt from a previous version had the original order.
    if (data?.selection?.length || data?.result) return ids;
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids;
  }

  function displayQuestion(source, order) {
    const choices = order.map((original, i) => ({
      original, label: source.choices[i].label, body: source.choices[original - 1].body,
    }));
    const answers = source.answers.map(id => order.indexOf(id) + 1).sort((a, b) => a - b);
    // Only explanatory prose uses isolated letters as choice references.
    // Leave the prompt, examples, code and verbatim source untouched.
    const relabel = text => text?.replace(/(^|[。 ])([A-H])(?= )/g, (full, prefix, letter) => {
      const position = order.indexOf(letter.charCodeAt(0) - 64);
      return position === -1 ? full : prefix + choices[position].label;
    });
    const lesson = source.lesson && { ...source.lesson, optionsNote: relabel(source.lesson.optionsNote) };
    if (lesson?.options) {
      lesson.options = order.map(id => {
        const option = source.lesson.options[id - 1];
        return { ...option, reason: relabel(option.reason) };
      });
    }
    return { ...source, choices, answers, lesson, explanation: relabel(source.explanation) };
  }

  function readAnswer(id, data = {}) {
    const question = byId.get(id);
    const choices = Array.isArray(data?.selection) ? data.selection : [];
    const selection = new Set(choices.filter(n => Number.isInteger(n) && n > 0 && n <= question.offsets.length));
    if (canGrade(question) && question.answers.length === 1 && selection.size > 1) selection.clear();
    const result = data?.result && data.result === mark(question, selection) ? data.result : '';
    return { selection, result, order: choiceOrder(question, data) };
  }

  function readSession(data, category, current) {
    if (!Array.isArray(data?.ids) || !data.ids.includes(current) ||
        data.ids.some(id => !validId(id, category)) || new Set(data.ids).size !== data.ids.length) return null;
    const { kind, ids, origin } = data;
    if (!validId(origin?.id, origin?.category) || !Object.hasOwn(categories, origin.category)) return null;
    if (kind === 'drill' && ids.length <= 10 && ids.every(id => canGrade(byId.get(id)))) {
      const results = {};
      for (const id of ids) {
        if (!data.results?.[id]) continue;
        const { selection, result, order } = readAnswer(id, data.results[id]);
        if (result) results[id] = { selection: [...selection], result, order };
      }
      return { kind, ids, origin, results, finished: data.finished === true && Object.keys(results).length === ids.length };
    }
    const search = typeof data.search === 'string' ? data.search : '';
    return Object.hasOwn(filters, kind) ? { kind, ids, origin, search } : null;
  }

  function currentAnswer() {
    return { selection: [...state.selection], result: state.result, order: state.order };
  }

  function origin() {
    return state.session?.origin ?? { id: state.id, category: state.category, ...currentAnswer() };
  }

  function save() {
    try {
      const { id, category, history, bookmarks, session, large } = state;
      localStorage.setItem(key, JSON.stringify({ id, category, history, bookmarks: [...bookmarks], mastered: [...state.mastered], session, large, ...currentAnswer() }));
    } catch {
      document.querySelector('.site-footer span').textContent = 'このブラウザでは学習記録を保存できません。';
    }
  }

  function announce(text) {
    document.querySelector('#announce').textContent = text;
  }

  function focusTitle(node = content.querySelector('h2')) {
    if (!node) return;
    node.tabIndex = -1;
    node.focus({ preventScroll: true });
  }

  function activeCategory() {
    return state.view === 'bank' ? state.bankCategory : state.category;
  }

  function categoryDeck(category = activeCategory()) {
    return questions.filter(question => category === 'all' || question.category === category);
  }

  function matchesFilter(question, filter) {
    if (filter === 'mastered') return state.mastered.has(question.id);
    if (state.mastered.has(question.id)) return false;
    if (filter === 'saved') return state.bookmarks.has(question.id);
    if (filter === 'wrong') return state.history[question.id] === 'wrong';
    if (filter === 'fresh') return !state.history[question.id];
    return true;
  }

  function setQuestion(id, answer) {
    const retry = state.id === id && state.result && !answer;
    const previousOrder = state.order;
    state.id = id;
    Object.assign(state, readAnswer(id, answer));
    if (retry && state.order.length > 1 && state.order.every((n, i) => n === previousOrder[i])) {
      state.order.push(state.order.shift());
    }
    save();
  }

  function openQuestion(id, answer) {
    state.view = 'practice';
    setQuestion(id, answer);
    render();
    focusTitle();
    const navHeight = document.querySelector('.top-nav').offsetHeight;
    if (content.offsetTop + content.offsetHeight + navHeight <= window.innerHeight) window.scrollTo(0, 0);
    else content.scrollIntoView({ block: 'start' });
  }

  function openCategory(category) {
    state.bankCategory = category;
    if (state.view === 'bank') {
      state.page = 0;
      render();
      focusTitle();
      return;
    }
    state.session = null;
    state.category = category;
    state.filter = 'all';
    state.page = 0;
    state.search = '';
    state.view = 'practice';
    const deck = categoryDeck().filter(q => !state.mastered.has(q.id));
    if (!validId(state.id, category)) setQuestion((deck.find(question => !state.history[question.id]) ?? deck[0] ?? categoryDeck()[0]).id);
    save();
    render();
    focusTitle();
    if (content.getBoundingClientRect().top < 0) content.scrollIntoView({ block: 'start' });
  }

  function openView(view) {
    if (state.view === view) {
      window.scrollTo(0, 0);
      return;
    }
    state.view = view;
    render();
    focusTitle();
    window.scrollTo(0, 0);
  }

  function openFilter(filter, category = activeCategory()) {
    state.bankCategory = category;
    state.view = 'bank';
    state.filter = filter;
    state.search = '';
    state.page = 0;
    render();
    focusTitle();
    if (content.getBoundingClientRect().top < 0) content.scrollIntoView({ block: 'start' });
  }

  function drillPool() {
    return categoryDeck().filter(q => canGrade(q) && !state.mastered.has(q.id));
  }

  function startDrill() {
    if (state.session?.kind === 'drill' && !state.session.finished) {
      openView('practice');
      return;
    }
    const pool = drillPool().map(q => q.id);
    if (!pool.length) return;
    const ids = Array.from({ length: Math.min(10, pool.length) }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    state.session = { kind: 'drill', ids, origin: origin(), results: {}, finished: false };
    state.category = activeCategory();
    openQuestion(ids[0]);
  }

  function returnToPractice() {
    const previous = state.session.origin;
    state.session = null;
    state.category = state.bankCategory = previous.category;
    state.filter = 'all';
    state.search = '';
    state.page = 0;
    openQuestion(previous.id, previous);
  }

  function sessionBar() {
    const { kind, ids } = state.session;
    const bar = element('div', 'session-bar');
    const name = element('span');
    const mode = kind === 'drill' ? `${ids.length}問練習` : kind === 'all' ? '検索結果' : filters[kind].name;
    name.append(icon(kind === 'drill' ? 'shuffle' : filters[kind].icon ?? 'search'), mode);
    bar.append(name, makeButton('元の演習に戻る', returnToPractice, 'text-button', 'left'));
    return bar;
  }

  function categoryTag(category) {
    const tag = element('span', `category-tag tone-${category}`);
    tag.append(icon(categories[category].icon), categories[category].name);
    return tag;
  }

  function sideButton(label, iconName, count, active, action, tone = '') {
    const button = makeButton('', action, 'side-button');
    const marker = element('span', `side-icon ${tone}`);
    const labelNode = element('span', '', label);
    if (iconName === 'logic') {
      labelNode.replaceChildren('プロセスの自動化と', element('wbr'), element('span', 'keep-word', 'ロジック'));
    }
    marker.append(icon(iconName));
    button.replaceChildren(marker, labelNode, element('span', 'side-count', count));
    button.setAttribute('aria-pressed', String(active));
    return button;
  }

  function updateFrame() {
    for (const button of document.querySelectorAll('.top-nav [data-view]')) {
      if (button.dataset.view === state.view) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    categorySelect.value = activeCategory();
    const drillSize = Math.min(10, drillPool().length);
    for (const button of document.querySelectorAll('.shuffle-button')) {
      const ongoing = state.session?.kind === 'drill' && !state.session.finished;
      button.hidden = ongoing && state.view === 'practice';
      button.disabled = !ongoing && !drillSize;
      button.lastChild.textContent = ongoing ? `${state.session.ids.length}問練習に戻る`
        : !drillSize ? '練習対象なし' : (button.closest('.sidebar') ? 'ランダムに' : '') + drillSize + '問練習';
    }
    const categoriesLive = document.querySelector('#categories');
    const reviewLive = document.querySelector('#review-links');
    categoriesLive.replaceChildren(...Object.entries(categories).map(([value, info]) => {
      const count = categoryDeck(value).filter(q => !state.mastered.has(q.id)).length;
      return sideButton(info.name, info.icon, count, activeCategory() === value, () => openCategory(value), `tone-${value}`);
    }));
    const deck = categoryDeck();
    reviewLive.replaceChildren(...Object.entries(filters).filter(([, info]) => info.icon).map(([value, info]) => {
      const count = deck.filter(question => matchesFilter(question, value)).length;
      return sideButton(info.name, info.icon, count, state.view === 'bank' && state.filter === value, () => openFilter(value));
    }));
    const studied = questions.filter(q => state.history[q.id] || state.mastered.has(q.id)).length;
    const percent = studied * 100 / questions.length;
    const countLabel = document.querySelector('#hero-count');
    countLabel.replaceChildren(`${studied} `, element('small', '', `/ ${questions.length} 問`));
    document.querySelector('#hero-fill').style.width = `${percent}%`;
    document.querySelector('#hero-percent').textContent = percentage(studied, questions.length);
    document.querySelector('.hero-progress').setAttribute('aria-label', `学習記録を開く。${questions.length}問中${studied}問学習済み`);
  }

  function render(keepCurrent = false) {
    // Allow finishing the current explanation after marking it. A fresh visit skips it.
    if (state.view === 'practice' && !keepCurrent && !state.session?.finished && state.mastered.has(state.id)) {
      const session = state.session;
      const ids = session?.ids ?? categoryDeck().map(q => q.id);
      const after = ids.indexOf(state.id) + 1;
      const remaining = ids.slice(after).concat(ids.slice(0, after)).filter(id => !state.mastered.has(id));
      if (session?.kind === 'drill' && session.ids.every(id => session.results[id])) {
        session.finished = true;
        save();
      } else if (remaining.length) {
        const next = remaining.find(id => !session?.results?.[id]) ?? remaining[0];
        setQuestion(next, session?.results?.[next]);
      }
    }
    updateFrame();
    if (state.view === 'bank') content.replaceChildren(buildBank());
    else if (state.view === 'progress') content.replaceChildren(buildProgress());
    else if (state.session?.finished) content.replaceChildren(buildSummary());
    else content.replaceChildren(buildPractice(keepCurrent));
  }

  function masteryButton(id) {
    const button = makeButton('', () => {
      const enabled = !state.mastered.has(id);
      if (enabled) state.mastered.add(id);
      else state.mastered.delete(id);
      save();
      updateFrame();
      for (const control of content.querySelectorAll('.master-button')) update(control);
      const note = content.querySelector('.master-note');
      note.hidden = !enabled;
      const retry = content.querySelector('.retry');
      if (retry) retry.hidden = enabled;
      announce(enabled ? '完璧に設定しました。次回から出題しません。' : '完璧を解除しました。');
    }, 'master-button');
    function update(control) {
      const enabled = state.mastered.has(id);
      control.replaceChildren(icon('star'), enabled ? '完璧済み' : '完璧');
      control.setAttribute('aria-pressed', String(enabled));
      control.title = enabled ? '完璧を解除して出題に戻す' : '完璧にして次回から出題しない';
    }
    update(button);
    return button;
  }

  function emptyPractice() {
    const card = element('section', 'panel empty finished');
    card.append(element('h2', 'panel-title', 'この範囲はすべて完璧です'),
      element('p', '', '「完璧」の一覧から、もう一度解きたい問題を出題に戻せます。'));
    if (state.session) card.append(makeButton('元の演習に戻る', returnToPractice, 'button primary', 'practice'));
    else if (state.category !== 'all') card.append(makeButton('すべての分野へ', () => openCategory('all'), 'button primary', 'grid'));
    card.append(makeButton('完璧の一覧を開く', () => openFilter('mastered'), 'button', 'star'));
    return card;
  }

  function bookmark(question, onChange) {
    const button = makeButton('', () => {
      if (state.bookmarks.has(question.id)) state.bookmarks.delete(question.id);
      else state.bookmarks.add(question.id);
      save();
      update();
      updateFrame();
      announce(state.bookmarks.has(question.id) ? 'ブックマークに追加しました' : 'ブックマークから外しました');
      onChange?.();
    }, 'bookmark-button', 'bookmark');
    function update() {
      const isSaved = state.bookmarks.has(question.id);
      button.setAttribute('aria-pressed', String(isSaved));
      button.setAttribute('aria-label', `問題 ${number(question.id)} をブックマーク`);
      button.title = isSaved ? 'ブックマークを外す' : 'ブックマークに追加';
    }
    update();
    return button;
  }

  function appendInline(node, text) {
    const marks = /\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
    let last = 0;
    for (const match of text.matchAll(marks)) {
      node.append(text.slice(last, match.index));
      node.append(match[1] ? element('strong', '', match[1]) : element('code', 'source-inline-code', match[2]));
      last = match.index + match[0].length;
    }
    node.append(text.slice(last));
  }

  function renderSource(node, text) {
    const blocks = /^(?:[ \t]*)```[^\n]*\n([\s\S]*?)^[ \t]*```[ \t]*(?=\r?$)/gm;
    let last = 0;
    const addText = value => {
      const trimmed = value.trim().replace(/\\(?=\r?$)|\\(?=[<>*_])/gm, '');
      if (!trimmed) return;
      for (const block of trimmed.split(/\n[ \t\r]*\n/)) {
        const paragraph = element('span', 'source-paragraph');
        appendInline(paragraph, block);
        node.append(paragraph);
      }
    };
    for (const match of text.matchAll(blocks)) {
      addText(text.slice(last, match.index));
      const code = element('span', 'source-code');
      code.append(element('code', '', match[1].replace(/\r?\n$/, '')));
      node.append(code);
      last = match.index + match[0].length;
    }
    addText(text.slice(last));
  }

  function showOriginal(question) {
    const details = element('details', 'source-details');
    const summary = element('summary');
    const label = element('span', '', '原文');
    summary.append(icon('doc'), label);
    summary.setAttribute('aria-label', '原文を表示');
    details.append(summary, element('pre', 'raw-text', question.raw));
    details.addEventListener('toggle', () => {
      label.textContent = details.open ? '閉じる' : '原文';
      summary.setAttribute('aria-label', details.open ? '原文を閉じる' : '原文を表示');
    });
    return details;
  }

  function diagram(question) {
    let diagramKey = question.diagram;
    const raw = question.stem;
    if (diagramKey === 'join' && /積み上げ|集計項目|ロールアップ/.test(raw)) diagramKey = 'relation';
    if (diagramKey === 'security' && /SOQL.*インジェクション|String\.escape/i.test(raw)) diagramKey = 'bind';
    if (diagramKey === 'security' && /XSS|エスケープ|脆弱性|escape/i.test(raw)) diagramKey = 'escape';
    if (diagramKey === 'query' && /SOSL|検索語|複数オブジェクト/i.test(raw)) diagramKey = 'search';
    if (diagramKey === 'query' && /ページネーション|ビューステート/.test(raw)) diagramKey = 'paging';
    const [label, ...steps] = diagramDefinitions[diagramKey];
    const figure = element('figure', 'diagram');
    const nodes = element('div', 'diagram-steps');
    steps.forEach(([title, detail], index) => {
      if (index) {
        const connector = element('span', 'diagram-connect', ['join', 'search'].includes(diagramKey) ? '↔' : '→');
        connector.setAttribute('aria-hidden', 'true');
        nodes.append(connector);
      }
      const step = element('div', 'diagram-node');
      step.append(element('strong', '', title), element('small', '', detail));
      nodes.append(step);
    });
    figure.append(element('figcaption', '', label), nodes);
    return figure;
  }

  function feedback(question) {
    const { result } = state;
    const lesson = question.lesson ?? {};
    const panel = element('section', `feedback ${result === 'correct' ? 'is-right' : result === 'wrong' ? 'is-wrong' : ''}`);
    const title = element('h3', 'result-label');
    title.append(icon(result === 'correct' ? 'check' : result === 'wrong' ? 'close' : 'tip'), result === 'correct' ? '正解' : result === 'wrong' ? '不正解' : '解説');
    const verdict = element('div', 'verdict');
    verdict.append(title);
    panel.append(verdict);
    if (result !== 'correct' && state.selection.size) {
      const selectedLabels = question.choices.filter(choice => state.selection.has(choice.original)).map(choice => choice.label);
      verdict.append(element('div', 'answer-summary', `あなたの選択　${selectedLabels.join('・')}`));
    }
    if (question.answers.length) {
      const labels = question.answers.map(position => question.choices[position - 1].label);
      verdict.append(element('div', 'answer-summary', `${question.status === 'review' ? '該当する候補' : '正解の選択肢'}　${labels.join('・')}`));
      if (canGrade(question) || lesson.quoteAnswer) {
        for (const answer of question.answers) {
          const { label, body } = question.choices[answer - 1];
          const correctChoice = element('div', 'lesson-answer');
          correctChoice.append(element('strong', '', label));
          const wording = element('span');
          renderSource(wording, body);
          correctChoice.append(wording);
          panel.append(correctChoice);
        }
      }
    }

    verdict.append(masteryButton(question.id));
    if (lesson.primer) {
      const section = lessonSection('初心者向け解説');
      section.append(element('p', '', lesson.primer));
      if (lesson.comparison) section.append(lessonTable(lesson.comparison));
      panel.append(section);
    }

    const reason = lessonSection(question.status ? '判断の理由' : '正解の理由');
    reason.append(element('p', '', lesson.why ?? question.explanation));
    panel.append(reason);

    const example = lessonSection('具体例・補足');
    example.append(element('p', 'explanation-detail', lesson.example ?? question.detail));
    if (lesson.exampleTable) example.append(lessonTable(lesson.exampleTable));
    if (lesson.code) {
      const code = element('pre', 'source-code');
      code.append(element('code', '', lesson.code));
      example.append(element('p', 'lesson-code-label', lesson.codeLabel), code);
    }
    if (lesson.syntax) example.append(lessonTable(lesson.syntax));
    if (lesson.caution) example.append(element('p', 'lesson-caution', lesson.caution));
    if (question.diagram && !lesson.exampleTable) example.append(diagram(question));
    panel.append(example);

    if (question.choices.length) panel.append(choiceReview(question, lesson));
    const takeaway = lessonSection('試験で覚えるポイント');
    takeaway.classList.add('takeaway-box');
    takeaway.querySelector('h4').prepend(icon('tip'));
    takeaway.append(element('p', 'lesson-takeaway', question.takeaway));
    if (lesson.cues) takeaway.append(lessonTable(lesson.cues));
    panel.append(takeaway);

    const reading = element('div', 'official-reading');
    const references = lesson.reading ?? [{
      label: question.link ? '公式資料を読む' : 'この分野の Trailhead',
      href: question.link || `https://trailhead.salesforce.com/content/learn/modules/platform-developer-i-certification-prep-${categories[question.category].source}`,
    }];
    for (const { label, href } of references) {
      const source = element('a', 'official-source');
      source.href = href;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.append(label, icon('link'));
      reading.append(source);
    }
    panel.append(reading);
    return panel;
  }

  function lessonSection(title) {
    const section = element('section', 'lesson-section');
    section.append(element('h4', '', title));
    return section;
  }

  function lessonTable({ caption, columns, rows }) {
    const wrap = element('div', 'lesson-table-wrap');
    if (columns.length > 3) {
      wrap.tabIndex = 0;
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', caption);
    }
    const table = element('table', `lesson-table${columns.length > 3 ? ' lesson-table-wide' : ''}`);
    const head = element('thead');
    const headers = element('tr');
    for (const column of columns) {
      const cell = element('th', '', column);
      cell.scope = 'col';
      headers.append(cell);
    }
    head.append(headers);
    const body = element('tbody');
    for (const [label, ...values] of rows) {
      const row = element('tr');
      const heading = element('th', '', label);
      heading.scope = 'row';
      row.append(heading, ...values.map(value => element('td', '', value)));
      body.append(row);
    }
    table.append(element('caption', '', caption), head, body);
    wrap.append(table);
    return wrap;
  }

  function choiceReview(question, { options, optionsNote }) {
    const section = lessonSection(options ? '各選択肢の解説' : '選択肢の判定');
    const review = element('ul', options ? 'lesson-option-list' : 'lesson-verdicts');
    question.choices.forEach(({ label }, index) => {
      const isAnswer = question.answers.includes(index + 1);
      const option = options?.[index];
      let verdict = '対象外';
      if (question.status) verdict = isAnswer ? '想定候補' : '参照';
      else if (isAnswer) verdict = '正解';
      if (option?.verdict) verdict = option.verdict;

      const item = element('li');
      const badge = element('span', `lesson-verdict${isAnswer ? ' is-answer' : ''}`);
      badge.append(element('strong', '', label), element('span', '', verdict));
      if (state.selection.has(question.choices[index].original)) badge.append(element('span', 'lesson-picked', '選択済み'));
      item.append(badge);
      if (option) item.append(element('p', '', option.reason));
      review.append(item);
    });
    section.append(review);
    if (optionsNote) section.append(element('p', 'lesson-caution', optionsNote));
    return section;
  }

  function buildPractice(keepCurrent) {
    const ids = state.session?.ids ?? categoryDeck().map(question => question.id);
    const deck = ids.filter(id => !state.mastered.has(id) || (keepCurrent && id === state.id));
    if (!deck.length) return emptyPractice();
    const drill = state.session?.kind === 'drill' ? state.session : null;
    if (!deck.includes(state.id)) setQuestion(deck[0], drill?.results[deck[0]]);
    const position = deck.indexOf(state.id);
    const source = byId.get(state.id);
    const question = displayQuestion(source, state.order);
    const gradeable = canGrade(question);
    const selectable = question.choices.length > 0;
    const multi = !gradeable || question.answers.length > 1;
    const card = element('article', 'panel question-card');
    if (state.session) card.append(sessionBar());
    const head = element('header', 'question-head');
    const meta = element('div', 'question-meta');
    meta.append(element('span', 'question-id', `Q.${number(question.id)}`), categoryTag(question.category));
    const controls = element('div', 'question-tools');
    if (!drill || state.result) controls.append(masteryButton(question.id));
    controls.append(bookmark(question));
    head.append(meta, controls, showOriginal(question));
    const note = element('p', 'master-note', '次回から出題しません。「完璧済み」を押すと解除できます。');
    note.hidden = !state.mastered.has(question.id);
    const stem = element('h2', 'question-stem');
    if (question.stem) renderSource(stem, question.stem);
    else stem.textContent = '原文に収録された選択肢';
    card.append(head, note, stem);

    if (question.status) {
      const alert = element('p', 'alert');
      alert.append(icon('warn'), question.status === 'reference' ? '添付原文には選択肢のみが収録されています。' : '原文の表記や出題条件に補足があるため、解説で確認する問題です。');
      card.append(alert);
    }

    const actions = element('div', 'practice-actions');
    const count = element('span', 'choice-count');
    count.setAttribute('aria-live', 'polite');
    const submit = makeButton(gradeable ? '解答する' : '解説を読む', () => {
      if (gradeable && state.selection.size !== question.answers.length) return;
      state.result = mark(source, state.selection);
      state.history[question.id] = state.result;
      if (drill) drill.results[question.id] = currentAnswer();
      save();
      const keepOpen = card.querySelector('.source-details').open;
      render(true);
      if (keepOpen) content.querySelector('.source-details').open = true;
      showFeedback();
    }, 'button primary', gradeable ? 'check' : 'tip');

    function showFeedback() {
      const resultPanel = content.querySelector('.feedback');
      focusTitle(resultPanel.querySelector('h3'));
      resultPanel.scrollIntoView({ block: 'start' });
    }

    function updateSelection() {
      submit.disabled = gradeable && state.selection.size !== question.answers.length;
      const difference = question.answers.length - state.selection.size;
      const excess = gradeable && difference < 0;
      submit.classList.toggle('over-count', excess);
      if (gradeable) submit.lastChild.textContent = excess ? `${-difference}つ外してください` : '解答する';
      count.classList.toggle('excess', excess);
      if (excess) count.textContent = `${-difference}つ選択を外してください`;
      else if (gradeable && multi && difference && state.selection.size) count.textContent = `あと${difference}つ選択`;
      else count.textContent = state.selection.size ? `${state.selection.size}つ選択済み` : '';
    }
    updateSelection();

    if (question.choices.length) {
      const field = element(selectable ? 'fieldset' : 'div', 'choice-area');
      const caption = gradeable ? `${question.answers.length}つ選択してください` : '選択肢を選ぶ（任意）';
      const legend = element('legend', 'choice-caption', state.result ? '選択肢' : caption);
      if (!state.result) legend.append(count);
      else legend.append(makeButton('解説へ', showFeedback, 'text-button', 'down'));
      field.append(legend);
      const list = element('div', 'choice-list');
      question.choices.forEach(({ label, body, original: option }) => {
        const row = element(selectable ? 'label' : 'div', 'choice-row');
        if (selectable) {
          const input = element('input', 'sr-only');
          input.name = 'choice';
          input.type = multi ? 'checkbox' : 'radio';
          input.disabled = !!state.result;
          input.checked = state.selection.has(option);
          input.addEventListener('change', () => {
            if (!multi) state.selection.clear();
            if (input.checked) state.selection.add(option);
            else state.selection.delete(option);
            updateSelection();
            save();
          });
          row.append(input);
        }
        const choice = element('span', 'choice-text');
        renderSource(choice, body);
        row.append(element('span', 'choice-marker', label), choice);
        if (state.result && gradeable) {
          const correct = source.answers.includes(option);
          const chosenWrong = state.selection.has(option) && !correct;
          if (correct || chosenWrong) {
            row.classList.add(correct ? 'is-correct' : 'is-incorrect');
            const outcome = element('span', 'choice-outcome');
            outcome.append(icon(correct ? 'check' : 'close'), element('span', '', correct ? '正解' : '選択済み'));
            row.append(outcome);
          }
        } else if (state.result && state.selection.has(option)) {
          row.classList.add('is-selected');
        } else if (!state.result) {
          const control = element('span', multi ? 'pick-box' : 'pick-box single');
          control.append(icon('check'));
          row.append(control);
        }
        list.append(row);
      });
      field.append(list);
      card.append(field);
    }

    function move(offset) {
      const next = deck[position + offset];
      if (next === undefined) return;
      openQuestion(next, drill?.results[next]);
    }
    const buttons = element('div', 'pager');
    const prev = makeButton('前の問題', () => move(-1), 'button page-prev', 'left');
    prev.title = '前の問題';
    prev.disabled = position === 0;
    const next = makeButton('次の問題', () => move(1), 'button page-next');
    next.title = '次の問題';
    next.append(icon('right'));
    next.disabled = position >= deck.length - 1;
    const step = (drill?.ids ?? deck).indexOf(state.id) + 1;
    const total = drill?.ids.length ?? deck.length;
    const counter = element('span', 'position', `${step} / ${total}`);
    counter.setAttribute('aria-label', `${total}問中${step}問目`);
    buttons.append(prev, counter);
    actions.append(buttons);
    if (!state.result) {
      buttons.append(next);
      actions.append(submit);
    } else {
      card.append(feedback(question));
      if (selectable && !drill) {
        const retry = makeButton('もう一度解く', () => openQuestion(question.id), 'button retry', 'redo');
        retry.title = 'もう一度解く';
        retry.hidden = state.mastered.has(question.id);
        buttons.append(retry);
      }
      if (drill && (next.disabled || Object.keys(drill.results).length === drill.ids.length)) {
        const pending = deck.find(id => !drill.results[id]);
        actions.append(makeButton(pending ? '未解答へ' : '結果を見る', () => {
          if (pending) return openQuestion(pending);
          drill.finished = true;
          save();
          render();
          focusTitle();
          content.scrollIntoView({ block: 'start' });
        }, 'button primary', 'flag'));
      } else if (!next.disabled) {
        next.classList.add('primary');
        actions.append(next);
      } else if (state.session) {
        actions.append(makeButton('一覧に戻る', () => openView('bank'), 'button primary', 'list'));
      } else {
        actions.append(makeButton('学習記録へ', () => openView('progress'), 'button primary', 'progress'));
      }
    }
    card.append(actions);
    return card;
  }

  function buildSummary() {
    const { ids, results } = state.session;
    const right = ids.filter(id => results[id].result === 'correct').length;
    const card = element('section', 'panel');
    const heading = element('h2', 'panel-title', `${ids.length}問練習の結果`);
    card.append(heading, element('p', 'score', `${ids.length}問中${right}問正解`));
    const actions = element('div', 'progress-actions');
    actions.append(makeButton('元の演習に戻る', returnToPractice, 'button primary', 'practice'));
    const available = Math.min(10, drillPool().length);
    if (available) actions.append(makeButton(`新しく${available}問練習`, startDrill, 'button', 'shuffle'));
    card.append(actions, element('h3', 'progress-heading', '解答と解説を振り返る'));
    const list = element('div', 'bank-list');
    for (const id of ids) {
      const outcome = results[id].result;
      const button = makeButton('', () => {
        state.session.finished = false;
        openQuestion(id, results[id]);
      }, 'bank-open');
      button.disabled = state.mastered.has(id);
      button.append(element('span', 'question-id', `Q.${number(id)}`), element('span', 'bank-title', byId.get(id).preview), element('span', `state-tag ${outcome}`, statusNames[outcome] + (button.disabled ? '・完璧' : '')));
      list.append(button);
    }
    card.append(list);
    return card;
  }

  function buildBank() {
    const card = element('section', 'panel');
    card.append(element('h2', 'panel-title', '問題一覧'));
    if (state.filter === 'mastered') card.append(element('p', 'stats-note', '「出題に戻す」で完璧を解除できます。学習記録は残ります。'));
    const controls = element('div', 'bank-controls');
    const searchLabel = element('label', 'search-label');
    const searchWrap = element('div', 'search-wrap');
    const search = element('input');
    search.type = 'search';
    search.placeholder = '問題番号、キーワード';
    search.value = state.search;
    searchWrap.append(icon('search'), search);
    searchLabel.append(element('span', 'field-label', '検索'), searchWrap);
    const filterLabel = element('label', 'filter-label');
    const filterWrap = element('div', 'select-wrap');
    const filter = element('select');
    for (const [value, info] of Object.entries(filters)) {
      const option = element('option', '', info.name);
      option.value = value;
      filter.append(option);
    }
    filter.value = state.filter;
    filterWrap.append(filter, icon('down'));
    filterLabel.append(element('span', 'field-label', '学習状況'), filterWrap);
    controls.append(searchLabel, filterLabel);
    const results = element('div');
    card.append(controls, results);

    search.addEventListener('input', () => {
      state.search = search.value;
      state.page = 0;
      renderResults();
    });
    filter.addEventListener('change', () => {
      state.filter = filter.value;
      state.page = 0;
      render();
      content.querySelector('.filter-label select').focus({ preventScroll: true });
    });

    function renderResults() {
      const query = normalize(state.search).trim();
      const questionNumber = query.match(/^(?:q\.?|#|第|問)?\s*(\d{1,3})\s*問?$/)?.[1];
      const searchTerms = query.split(/\s+/).filter(Boolean);
      const deck = categoryDeck().filter(question => matchesFilter(question, state.filter) && (
        questionNumber ? question.id === Number(questionNumber) : searchTerms.every(term => question.searchable.includes(term))
      ));
      const start = Math.min(state.page, Math.max(0, Math.ceil(deck.length / pageSize) - 1));
      state.page = start;
      const count = element('div', 'bank-count', `${deck.length} 件`);
      count.setAttribute('aria-live', 'polite');
      if (query || state.filter !== 'all' || state.bankCategory !== 'all') {
        count.append(makeButton('絞り込みを解除', () => openFilter('all', 'all'), 'text-button', 'close'));
      }
      results.replaceChildren(count);
      if (!deck.length) {
        results.append(element('p', 'empty', state.filter === 'mastered' && !query ? 'この分野に完璧の問題はありません。' : '条件に一致する問題はありません。'));
        if (state.filter !== 'mastered' && categoryDeck().some(q => state.mastered.has(q.id))) {
          results.append(makeButton('完璧の一覧を開く', () => openFilter('mastered'), 'button', 'star'));
        }
        return;
      }
      const list = element('div', 'bank-list');
      for (const question of deck.slice(start * pageSize, (start + 1) * pageSize)) {
        const row = element('div', 'bank-row');
        if (state.filter === 'mastered') {
          const info = element('div', 'master-info');
          info.append(element('span', 'question-id', `Q.${number(question.id)}`), element('span', 'bank-title', question.preview), showOriginal(question));
          row.append(info, makeButton('出題に戻す', () => {
            state.mastered.delete(question.id);
            save();
            updateFrame();
            renderResults();
            announce(`問題 ${number(question.id)} を出題に戻しました`);
            (results.querySelector('.restore-button') ?? filter).focus({ preventScroll: true });
          }, 'button restore-button', 'redo'));
          list.append(row);
          continue;
        }
        const open = makeButton('', () => {
          const filtered = state.filter !== 'all' || (query && deck.length > 1);
          state.session = filtered ? { ids: deck.map(item => item.id), origin: origin(), kind: state.filter, search: state.search } : null;
          state.category = state.bankCategory;
          openQuestion(question.id);
        }, 'bank-open');
        const detail = element('div');
        detail.append(element('span', 'bank-title', question.preview), categoryTag(question.category));
        const outcome = state.history[question.id];
        open.replaceChildren(element('span', 'question-id', `Q.${number(question.id)}`), detail, element('span', `state-tag ${outcome ?? ''}`, statusNames[outcome] ?? '未学習'));
        row.append(open, bookmark(question, () => {
          if (state.filter === 'saved') {
            renderResults();
            (results.querySelector('.bank-open') ?? filter).focus();
          }
        }));
        list.append(row);
      }
      results.append(list);
      if (deck.length > pageSize) {
        const foot = element('div', 'question-foot');
        const buttons = element('div', 'button-group');
        function changePage(offset) {
          state.page += offset;
          renderResults();
          results.querySelector('.bank-open').focus({ preventScroll: true });
          results.scrollIntoView({ block: 'start' });
        }
        const prev = makeButton('前のページ', () => changePage(-1));
        prev.disabled = start === 0;
        const next = makeButton('次のページ', () => changePage(1));
        next.disabled = (start + 1) * pageSize >= deck.length;
        buttons.append(prev, next);
        foot.append(element('span', 'position', `${start * pageSize + 1}–${Math.min((start + 1) * pageSize, deck.length)} / ${deck.length} 件`), buttons);
        results.append(foot);
      }
    }
    renderResults();
    return card;
  }

  function buildProgress() {
    const card = element('section', 'panel');
    card.append(element('h2', 'panel-title', '学習記録'));
    const outcomes = Object.values(state.history);
    const right = outcomes.filter(outcome => outcome === 'correct').length;
    const wrong = outcomes.filter(outcome => outcome === 'wrong').length;
    const accuracy = percentage(right, right + wrong);
    const stats = element('div', 'stat-grid');
    const studied = questions.filter(q => state.history[q.id] || state.mastered.has(q.id)).length;
    const toReview = questions.filter(q => matchesFilter(q, 'wrong')).length;
    for (const [label, value] of [['学習済み', `${studied}問`], ['正答率', accuracy], ['不正解', `${wrong}問`]]) {
      const stat = element('div', 'stat', label);
      stat.append(element('strong', '', value));
      stats.append(stat);
    }
    card.append(stats, makeButton(`完璧 ${state.mastered.size}問を管理`, () => openFilter('mastered', 'all'), 'text-button master-link', 'star'),
      element('p', 'stats-note', '完璧にした問題も学習済みに含みます。正答率と不正解数には、各問題の直近の採点結果を使います。'),
      element('h3', 'progress-heading', '分野別の進捗'));
    for (const category of Object.keys(categories).filter(key => key !== 'all')) {
      const deck = questions.filter(question => question.category === category);
      const done = deck.filter(q => !matchesFilter(q, 'fresh')).length;
      const mistakes = deck.filter(q => state.history[q.id] === 'wrong').length;
      const reviewCount = deck.filter(q => matchesFilter(q, 'wrong')).length;
      const correct = deck.filter(q => state.history[q.id] === 'correct').length;
      const rate = percentage(correct, mistakes + correct);
      const row = element('div', 'progress-group');
      const meter = element('progress', 'meter');
      meter.value = done;
      meter.max = deck.length;
      meter.setAttribute('aria-label', `${categories[category].name}の学習進捗`);
      const label = element('div');
      label.append(categoryTag(category));
      row.append(label, element('span', '', `${done} / ${deck.length} 問`), meter);
      const detail = element('div', 'progress-detail');
      detail.append(element('span', '', `正答率 ${rate}`));
      if (reviewCount) detail.append(makeButton(`不正解 ${reviewCount}問を復習`, () => openFilter('wrong', category), 'text-button', 'redo'));
      if (done < deck.length) detail.append(makeButton(`未学習 ${deck.length - done}問`, () => openFilter('fresh', category), 'text-button', 'circle'));
      row.append(detail);
      card.append(row);
    }
    const actions = element('div', 'progress-actions');
    const review = makeButton('間違えた問題を確認', () => openFilter('wrong', 'all'), 'button', 'redo');
    review.disabled = toReview === 0;
    actions.append(makeButton('続きから解く', () => openView('practice'), 'button primary', 'practice'), review);
    card.append(actions);
    return card;
  }
})();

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
  const questions = window.studyQuestions.map(question => {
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
  const firstCategory = Object.hasOwn(categories, saved.category) ? saved.category : 'all';
  const state = {
    view: 'practice', category: firstCategory, id: byId.has(saved.id) ? saved.id : questions[0].id,
    history: saved.history, bookmarks: new Set(saved.bookmarks), selection: new Set(), result: '',
    filter: 'all', search: '', page: 0, session: null,
  };
  const pageSize = 12;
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
  render();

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
      return { id: parsed.id, category: parsed.category, history, bookmarks };
    } catch {
      return { history: {}, bookmarks: [] };
    }
  }

  function save() {
    try {
      const { id, category, history, bookmarks } = state;
      localStorage.setItem(key, JSON.stringify({ id, category, history, bookmarks: [...bookmarks] }));
    } catch {
      document.querySelector('.site-footer span').textContent = 'このブラウザでは学習記録を保存できません。';
    }
  }

  function announce(text) {
    document.querySelector('#announce').textContent = text;
  }

  function focusTitle(node = content.querySelector('h2'), scroll = false) {
    if (!node) return;
    node.tabIndex = -1;
    node.focus({ preventScroll: true });
    if (scroll) node.scrollIntoView({ block: 'nearest' });
  }

  function categoryDeck() {
    return questions.filter(question => state.category === 'all' || question.category === state.category);
  }

  function matchesFilter(question, filter) {
    if (filter === 'saved') return state.bookmarks.has(question.id);
    if (filter === 'wrong') return state.history[question.id] === 'wrong';
    if (filter === 'fresh') return !state.history[question.id];
    return true;
  }

  function setQuestion(id) {
    state.id = id;
    state.selection = new Set();
    state.result = '';
    save();
  }

  function openCategory(category) {
    state.session = null;
    if (state.category !== category) {
      state.category = category;
      state.page = 0;
      const deck = categoryDeck();
      if (!deck.some(question => question.id === state.id)) setQuestion((deck.find(question => !state.history[question.id]) ?? deck[0]).id);
    }
    if (state.view === 'progress') state.view = 'practice';
    save();
    render();
    focusTitle();
  }

  function openView(view) {
    if (state.view === view) return;
    state.view = view;
    render();
    focusTitle();
  }

  function openFilter(filter) {
    state.view = 'bank';
    state.filter = filter;
    state.search = '';
    state.page = 0;
    render();
    focusTitle();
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
    categorySelect.value = state.category;
    const categoriesLive = document.querySelector('#categories');
    const reviewLive = document.querySelector('#review-links');
    categoriesLive.replaceChildren(...Object.entries(categories).map(([value, info]) => {
      const count = value === 'all' ? questions.length : questions.filter(question => question.category === value).length;
      return sideButton(info.name, info.icon, count, state.category === value, () => openCategory(value), `tone-${value}`);
    }));
    const deck = categoryDeck();
    reviewLive.replaceChildren(...Object.entries(filters).filter(([, info]) => info.icon).map(([value, info]) => {
      const count = deck.filter(question => matchesFilter(question, value)).length;
      return sideButton(info.name, info.icon, count, state.view === 'bank' && state.filter === value, () => openFilter(value));
    }));
    const studied = Object.keys(state.history).length;
    const percent = Math.round(studied * 100 / questions.length);
    const countLabel = document.querySelector('#hero-count');
    countLabel.replaceChildren(`${studied} `, element('small', '', `/ ${questions.length} 問`));
    document.querySelector('#hero-ring').style.setProperty('--share', `${percent}%`);
    document.querySelector('#hero-percent').textContent = `${percent}%`;
    document.querySelector('.hero-progress').setAttribute('aria-label', `学習記録を開く。${questions.length}問中${studied}問学習済み`);
  }

  function render() {
    updateFrame();
    if (state.view === 'bank') content.replaceChildren(buildBank());
    else if (state.view === 'progress') content.replaceChildren(buildProgress());
    else content.replaceChildren(buildPractice());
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
    const summary = element('summary', '', '原文を表示');
    details.append(summary);
    details.addEventListener('toggle', () => {
      summary.textContent = details.open ? '原文を閉じる' : '原文を表示';
      if (details.open && !details.querySelector('pre')) details.append(element('pre', 'raw-text', question.raw));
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
    panel.append(title);
    if (result === 'seen' && state.selection.size) {
      const selectedLabels = question.choices.filter((_, index) => state.selection.has(index + 1)).map(choice => choice.label);
      panel.append(element('div', 'answer-summary', `選んだ選択肢 ${selectedLabels.join('・')}`));
    }
    if (question.answers.length) {
      const labels = question.answers.map(position => question.choices[position - 1].label);
      panel.append(element('div', 'answer-summary', `${question.status === 'review' ? '原文で該当する候補' : '正解の選択肢'} ${labels.join('・')}`));
      if (lesson.quoteAnswer) {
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
      if (state.selection.has(index + 1)) badge.append(element('span', 'lesson-picked', '選択済み'));
      item.append(badge);
      if (option) item.append(element('p', '', option.reason));
      review.append(item);
    });
    section.append(review);
    if (optionsNote) section.append(element('p', 'lesson-caution', optionsNote));
    return section;
  }

  function buildPractice() {
    const deck = (state.session ?? categoryDeck().map(question => question.id));
    if (!deck.includes(state.id)) setQuestion(deck[0]);
    const position = deck.indexOf(state.id);
    const question = byId.get(state.id);
    const gradeable = !question.status && question.answers.length > 0;
    const selectable = question.choices.length > 0;
    const multi = !gradeable || question.answers.length > 1;
    const card = element('article', 'panel question-card');
    const head = element('header', 'question-head');
    const meta = element('div', 'question-meta');
    meta.append(categoryTag(question.category), element('span', 'question-id', `Q.${number(question.id)}`));
    head.append(meta, bookmark(question));
    const stem = element('h2', 'question-stem');
    if (question.stem) renderSource(stem, question.stem);
    else stem.textContent = '原文に収録された選択肢';
    card.append(head, stem);

    if (question.status) {
      const alert = element('p', 'alert');
      alert.append(icon('warn'), question.status === 'reference' ? '添付原文には選択肢のみが収録されています。' : '原文の表記や出題条件に補足があるため、解説で確認する問題です。');
      card.append(alert);
    }

    const actions = element('div', 'action-row');
    const count = element('span', 'choice-count');
    const submit = makeButton(gradeable ? '解答する' : '解説を読む', () => {
      if (gradeable && state.selection.size !== question.answers.length) return;
      state.result = !gradeable ? 'seen' : question.answers.every(answer => state.selection.has(answer)) ? 'correct' : 'wrong';
      state.history[question.id] = state.result;
      save();
      const keepOpen = card.querySelector('details').open;
      render();
      if (keepOpen) content.querySelector('details').open = true;
      const resultPanel = content.querySelector('.feedback');
      focusTitle(resultPanel.querySelector('h3'), true);
    }, 'button primary', gradeable ? 'check' : 'tip');

    function updateSelection() {
      submit.disabled = gradeable && state.selection.size !== question.answers.length;
      if (gradeable) count.textContent = `${state.selection.size} / ${question.answers.length} 選択`;
      else if (selectable) count.textContent = `${state.selection.size} 件選択`;
    }
    updateSelection();

    if (question.choices.length) {
      const field = element(selectable ? 'fieldset' : 'div', 'choice-area');
      const caption = gradeable ? `${question.answers.length}つ選択` : selectable ? '選択肢を選ぶ' : '選択肢';
      field.append(element(selectable ? 'legend' : 'p', 'choice-caption', caption));
      const list = element('div', 'choice-list');
      question.choices.forEach(({ label, body }, index) => {
        const option = index + 1;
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
          });
          row.append(input);
        }
        const choice = element('span', 'choice-text');
        renderSource(choice, body);
        row.append(element('span', 'choice-marker', label), choice);
        if (state.result && gradeable) {
          const correct = question.answers.includes(option);
          const chosenWrong = state.selection.has(option) && !correct;
          if (correct || chosenWrong) {
            row.classList.add(correct ? 'is-correct' : 'is-incorrect');
            const outcome = element('span', 'choice-outcome');
            outcome.append(icon(correct ? 'check' : 'close'), element('span', '', correct ? '正解' : '選択済み'));
            row.append(outcome);
          }
        } else if (state.result && state.selection.has(option)) {
          row.classList.add('is-selected');
        }
        list.append(row);
      });
      field.append(list);
      card.append(field);
    }

    if (state.result) {
      card.append(feedback(question));
      if (selectable) actions.append(makeButton('もう一度解く', () => {
        setQuestion(question.id);
        render();
        focusTitle(undefined, true);
      }, 'button', 'redo'));
    } else actions.append(submit, count);
    if (actions.childElementCount) card.append(actions);

    function move(offset) {
      const next = deck[position + offset];
      if (next === undefined) return;
      setQuestion(next);
      render();
      focusTitle(undefined, true);
    }
    const foot = element('div', 'question-foot');
    const buttons = element('div', 'button-group');
    const prev = makeButton('前の問題', () => move(-1), 'button', 'left');
    prev.disabled = position === 0;
    const next = makeButton('次の問題', () => move(1));
    next.append(icon('right'));
    next.disabled = position >= deck.length - 1;
    buttons.append(prev, next);
    foot.append(element('span', 'position', `${position + 1} / ${deck.length} 問`), buttons);
    card.append(foot, showOriginal(question));
    return card;
  }

  function buildBank() {
    const card = element('section', 'panel');
    card.append(element('h2', 'panel-title', '問題一覧'));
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
      updateFrame();
      renderResults();
    });

    function renderResults() {
      const query = normalize(state.search).trim();
      const questionNumber = query.match(/^(?:q\.?\s*|#)?(\d{1,3})$/)?.[1];
      const searchTerms = query.split(/\s+/).filter(Boolean);
      const deck = categoryDeck().filter(question => matchesFilter(question, state.filter) && (
        questionNumber ? question.id === Number(questionNumber) : searchTerms.every(term => question.searchable.includes(term))
      ));
      const start = Math.min(state.page, Math.max(0, Math.ceil(deck.length / pageSize) - 1));
      state.page = start;
      const count = element('p', 'bank-count', `${deck.length} 件`);
      count.setAttribute('aria-live', 'polite');
      results.replaceChildren(count);
      if (!deck.length) {
        results.append(element('p', 'empty', '条件に一致する問題はありません。'));
        return;
      }
      const list = element('div', 'bank-list');
      for (const question of deck.slice(start * pageSize, (start + 1) * pageSize)) {
        const row = element('div', 'bank-row');
        const open = makeButton('', () => {
          state.session = deck.map(item => item.id);
          state.view = 'practice';
          setQuestion(question.id);
          render();
          focusTitle(undefined, true);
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
          results.querySelector('.bank-open').focus();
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
    const accuracy = right + wrong ? `${Math.round(right / (right + wrong) * 100)}%` : '—';
    const stats = element('div', 'stat-grid');
    for (const [label, value] of [['学習済み', `${outcomes.length} / ${questions.length}`], ['正答率（直近の解答）', accuracy], ['間違えた問題', `${wrong} 問`]]) {
      const stat = element('div', 'stat', label);
      stat.append(element('strong', '', value));
      stats.append(stat);
    }
    card.append(stats, element('h3', 'progress-heading', '分野別の進捗'));
    for (const category of Object.keys(categories).filter(key => key !== 'all')) {
      const deck = questions.filter(question => question.category === category);
      const done = deck.filter(question => !!state.history[question.id]).length;
      const row = element('div', 'progress-group');
      const meter = element('progress', 'meter');
      meter.value = done;
      meter.max = deck.length;
      meter.setAttribute('aria-label', `${categories[category].name}の学習進捗`);
      const label = element('div');
      label.append(categoryTag(category));
      row.append(label, element('span', '', `${done} / ${deck.length} 問`), meter);
      card.append(row);
    }
    const actions = element('div', 'progress-actions');
    const review = makeButton('間違えた問題を確認', () => {
      state.category = 'all';
      state.session = null;
      openFilter('wrong');
    }, 'button', 'redo');
    review.disabled = wrong === 0;
    actions.append(makeButton('続きから解く', () => openView('practice'), 'button primary', 'practice'), review);
    card.append(actions);
    return card;
  }
})();

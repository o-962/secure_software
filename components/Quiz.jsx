/* Question rendering shared by lesson quizzes, practice sets, mistakes, and exams.
   Options keep their letters (A-F) because answers like "Both B and C" refer to them.
   Questions are controlled: what you picked or typed lives in a saved session (useSession in store.jsx). */

function recordAnswer(up, qid, correct) {
  up(function (st) {
    var prev = st.ans[qid] || { n: 0, w: 0 };
    var ans = Object.assign({}, st.ans);
    ans[qid] = { c: correct, n: prev.n + 1, w: prev.w + (correct ? 0 : 1) };
    return Object.assign({}, st, { ans: ans });
  });
}

/* "Count as correct / wrong": changes the latest result without counting a new attempt. */
function overrideAnswer(up, qid, correct) {
  up(function (st) {
    var prev = st.ans[qid] || { n: 1, w: 0 };
    var w = prev.w || 0;
    if (prev.c === false && correct) w = Math.max(0, w - 1);
    if (prev.c !== false && !correct) w += 1;
    var ans = Object.assign({}, st.ans);
    ans[qid] = { c: correct, n: prev.n || 1, w: w };
    return Object.assign({}, st, { ans: ans });
  });
}

function SourceLink(props) {
  var origin = lessonIndex()[props.q.l];
  if (!origin || !props.onJump) return null;
  return <button type="button" className="link small" onClick={function () { props.onJump(origin.ch.id, props.q.l); }}>Review: {origin.lesson.t}</button>;
}

/* Per-question buttons: override the result, or clear the question. */
function QuestionTools(props) {
  if (!props.onOverride && !props.onReset) return null;
  return (
    <div className="qtools">
      {props.onOverride ? (props.overridden
        ? <button type="button" className="btn ghost small" onClick={function () { props.onOverride(undefined); }}>Undo my marking</button>
        : <button type="button" className="btn ghost small" onClick={function () { props.onOverride(!props.ok); }}>{props.ok ? 'Count as wrong' : 'Count as correct'}</button>) : null}
      {props.onReset ? <button type="button" className="btn ghost small" onClick={props.onReset}>{props.resetLabel || 'Reset question'}</button> : null}
    </div>
  );
}

function QuestionCard(props) {
  var q = props.q, pick = props.pick, reveal = props.reveal, ok = props.ok;
  var state = reveal ? (ok ? ' is-ok' : ' is-bad') : '';
  var verdict;
  if (props.overridden) verdict = (ok ? 'Counted as correct' : 'Counted as wrong') + ' (marked by you). The key says ' + LETTERS[q.a] + '.';
  else if (pick === q.a) verdict = 'Correct';
  else verdict = (pick === undefined ? 'Not answered. The answer is ' : 'Not quite. The answer is ') + LETTERS[q.a];
  return (
    <article id={'q-' + q.id} className={'qcard' + state}>
      <div className="qhead">
        <span className="qnum">Question {props.num}</span>
        {props.showSource && reveal ? <SourceLink q={q} onJump={props.onJump} /> : null}
      </div>
      <p className="qtext">{q.q}</p>
      <p className="muted small hint">Select the most correct answer.</p>
      <div className="opts">
        {q.o.map(function (opt, i) {
          var cls = 'opt';
          if (reveal) cls += i === q.a ? ' ok' : (i === pick ? ' bad' : ' dim');
          else if (i === pick) cls += ' sel';
          return (
            <button key={i} type="button" className={cls} disabled={reveal} aria-pressed={i === pick} onClick={function () { props.onPick(i); }}>
              <span className="letter">{LETTERS[i]}</span>
              <span>{opt[0]}</span>
            </button>
          );
        })}
      </div>
      {reveal ? (
        <div className="explain">
          <p className="verdict">{verdict}</p>
          {q.k ? <p className="idea">{q.k}</p> : null}
          <ul className="whys">
            {q.o.map(function (opt, i) {
              return (
                <li key={i} className={i === q.a ? 'right' : (i === pick ? 'mine' : '')}>
                  <b>{LETTERS[i]}</b>
                  <span dangerouslySetInnerHTML={{ __html: opt[1] }} />
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
      {props.tools}
    </article>
  );
}

/* Calculation question: numeric fields checked against the answer with a tolerance.
   In a quiz it has its own Check button; in an exam it is graded on submit. */
function CalcQuestion(props) {
  var q = props.q, vals = props.vals || {}, reveal = props.reveal, ok = props.ok;
  return (
    <article id={'q-' + q.id} className={'qcard' + (reveal ? (ok ? ' is-ok' : ' is-bad') : '')}>
      <div className="qhead"><span className="qnum">Question {props.num}</span><span className="tag">Calculation</span></div>
      <p className="qtext">{q.q}</p>
      <div className="calc">
        {q.fields.map(function (f, i) {
          var good = calcFieldOk(f, vals[i]);
          return (
            <label key={i} className={'calc-row' + (reveal ? (good ? ' ok' : ' bad') : '')}>
              <span>{f.t}</span>
              <input id={q.id + '-f' + i} type="text" inputMode="decimal" autoComplete="off" value={vals[i] || ''} disabled={reveal}
                onChange={function (e) { props.onVal(i, e.target.value); }} placeholder="Your answer" />
              {reveal ? <span className="calc-ans">{good ? '✓' : 'Answer: ' + f.ans.toLocaleString('en-US')}</span> : null}
            </label>
          );
        })}
      </div>
      {!props.examMode && !reveal ? <button type="button" className="btn" onClick={props.onCheck}>Check answers</button> : null}
      {reveal ? (
        <div className="explain">
          <p className="verdict">{props.overridden ? (ok ? 'Counted as correct' : 'Counted as wrong') + ' (marked by you). Worked solution:' : (ok ? 'All correct' : 'Some answers are off. Worked solution:')}</p>
          <div className="model" dangerouslySetInnerHTML={{ __html: q.sol }} />
          {props.showSource ? <SourceLink q={q} onJump={props.onJump} /> : null}
        </div>
      ) : null}
      {props.tools}
    </article>
  );
}

/* "Describe and explain" question: write, reveal the model answer, then mark yourself. */
function OpenQuestion(props) {
  var q = props.q, mark = props.mark;
  return (
    <article id={'q-' + q.id} className="qcard">
      <div className="qhead"><span className="qnum">Question {props.num}</span><span className="tag">Written answer</span></div>
      <p className="qtext">{q.q}</p>
      <label className="sr" htmlFor={'ta-' + q.id}>Your answer</label>
      <textarea id={'ta-' + q.id} value={props.text || ''} onChange={function (e) { props.onText(e.target.value); }} placeholder="Write your answer as you would in the exam..." rows={5} />
      {!props.shown ? (
        <button type="button" className="btn ghost" onClick={props.onShow}>Show model answer</button>
      ) : (
        <div className="explain">
          <div className="model" dangerouslySetInnerHTML={{ __html: q.m }} />
          <p className="muted">Did your answer cover all of these points?</p>
          <div className="row">
            <button type="button" className={'btn ghost' + (mark === true ? ' on' : '')} onClick={function () { props.onMark(true); }}>Yes, fully</button>
            <button type="button" className={'btn ghost' + (mark === false ? ' on' : '')} onClick={function () { props.onMark(false); }}>Partly / no</button>
          </div>
        </div>
      )}
      {props.tools}
    </article>
  );
}

/* c: { sess, examMode, onPick, onVal, onCheck, onText, onShow, onMark, onOverride, onReset, resetLabel, showSource, onJump } */
function renderQuestion(q, i, c) {
  var s = c.sess, p = s.p || {};
  var submitted = c.examMode && !!s.sub;
  var reveal = c.examMode ? submitted : (q.calc ? !!(s.ck || {})[q.id] : p[q.id] !== undefined);
  var ov = (s.ov || {})[q.id];
  var ok = effectiveOk(q, s);
  var canOverride = reveal && !q.open && c.onOverride;
  var canReset = c.onReset && !submitted && touchedQ(q, s);
  var tools = <QuestionTools ok={ok} overridden={ov !== undefined} resetLabel={c.resetLabel}
    onOverride={canOverride ? function (v) { c.onOverride(q, v); } : null}
    onReset={canReset ? function () { c.onReset(q); } : null} />;
  var common = { q: q, num: i + 1, tools: tools, showSource: c.showSource, onJump: c.onJump };

  if (q.open) {
    return <OpenQuestion key={q.id} {...common} text={(s.tx || {})[q.id]} shown={!!(s.sh || {})[q.id]} mark={p[q.id]}
      onText={function (v) { c.onText(q, v); }} onShow={function () { c.onShow(q); }} onMark={function (v) { c.onMark(q, v); }} />;
  }
  if (q.calc) {
    return <CalcQuestion key={q.id} {...common} vals={(s.cv || {})[q.id]} reveal={reveal} ok={ok} overridden={ov !== undefined} examMode={c.examMode}
      onVal={function (fi, v) { c.onVal(q, fi, v); }} onCheck={function () { c.onCheck(q); }} />;
  }
  return <QuestionCard key={q.id} {...common} pick={p[q.id]} reveal={reveal} ok={ok} overridden={ov !== undefined}
    onPick={function (oi) { c.onPick(q, oi); }} />;
}

/* Handlers shared by Quiz and Exam for typing, written answers, overrides, and clearing. */
function sessionHandlers(store, sess, update) {
  return {
    onVal: function (q, fi, v) {
      update(function (s) { var vals = Object.assign({}, (s.cv || {})[q.id]); vals[fi] = v; return setField(s, 'cv', q.id, vals); });
    },
    onText: function (q, v) { update(function (s) { return setField(s, 'tx', q.id, v); }); },
    onShow: function (q) { update(function (s) { return setField(s, 'sh', q.id, true); }); },
    onMark: function (q, v) {
      var first = (sess.p || {})[q.id] === undefined;
      update(function (s) { return setField(s, 'p', q.id, v); });
      if (first) recordAnswer(store.up, q.id, v); else overrideAnswer(store.up, q.id, v);
    },
    onOverride: function (q, v) {
      update(function (s) { return setField(s, 'ov', q.id, v); });
      overrideAnswer(store.up, q.id, v === undefined ? naturalOk(q, sess) : v);
    },
    onReset: function (q) { update(function (s) { return clearQuestion(s, q.id); }); }
  };
}

/* Two-step button so one mis-click does not wipe an attempt. */
function ConfirmButton(props) {
  var _c = React.useState(false), asking = _c[0], setAsking = _c[1];
  if (!asking) return <button type="button" className="btn ghost" onClick={function () { setAsking(true); }}>{props.label}</button>;
  return (
    <span className="row">
      <button type="button" className="btn danger small" onClick={function () { setAsking(false); props.onConfirm(); }}>{props.confirm}</button>
      <button type="button" className="btn ghost small" onClick={function () { setAsking(false); }}>Cancel</button>
    </span>
  );
}

/* Instant-feedback quiz: each answer is explained as soon as it is picked.
   sessionKey saves the attempt; doneId marks the section complete with its score. */
function Quiz(props) {
  var qs = props.qs;
  var store = useStore();
  var _s = useSession(props.sessionKey), sess = _s[0], update = _s[1];
  var p = sess.p || {};

  var answered = qs.filter(function (q) { return p[q.id] !== undefined; }).length;
  var right = qs.filter(function (q) { return p[q.id] !== undefined && effectiveOk(q, sess); }).length;
  var complete = qs.length > 0 && answered === qs.length;

  /* Keep the section's score in step with the answers, including overrides. */
  React.useEffect(function () {
    if (!complete || !props.doneId) return;
    var pct = Math.round(100 * right / qs.length);
    if (store.st.done[props.doneId] === pct) return;
    store.up(function (st) { var d = Object.assign({}, st.done); d[props.doneId] = pct; return Object.assign({}, st, { done: d }); });
  }, [complete, right]);

  var h = sessionHandlers(store, sess, update);
  h.sess = sess;
  h.showSource = props.showSource;
  h.onJump = props.onJump;
  h.onPick = function (q, oi) {
    if (p[q.id] !== undefined) return;
    update(function (s) { return setField(s, 'p', q.id, oi); });
    recordAnswer(store.up, q.id, oi === q.a);
  };
  h.onCheck = function (q) {
    var ok = calcAllOk(q, (sess.cv || {})[q.id]);
    update(function (s) { return setField(setField(s, 'ck', q.id, true), 'p', q.id, ok); });
    recordAnswer(store.up, q.id, ok);
  };

  function resetAll() {
    update(function () { return null; });
    if (props.doneId) store.up(function (st) { var d = Object.assign({}, st.done); delete d[props.doneId]; return Object.assign({}, st, { done: d }); });
    var top = document.getElementById(props.anchor);
    if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section className="quiz" id={props.anchor}>
      {props.title ? <h3>{props.title}</h3> : null}
      {qs.map(function (q, i) { return renderQuestion(q, i, h); })}
      <div className="summary">
        {complete ? <span><b>{right} of {qs.length}</b> correct</span> : <span className="muted">{answered} of {qs.length} answered{answered ? ' · ' + right + ' correct' : ''}</span>}
        {answered || touchedAny(qs, sess) ? <ConfirmButton label="Reset quiz" confirm="Yes, clear my answers" onConfirm={resetAll} /> : null}
      </div>
    </section>
  );
}

function touchedAny(qs, sess) { return qs.some(function (q) { return touchedQ(q, sess); }); }

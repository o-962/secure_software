/* Exam mode: answer everything, submit, then see the score, lessons to review, and explanations.
   Used for chapter exams and the mock exam. Questions are grouped into the mock exam's parts.
   The attempt (its questions, answers, and whether it was submitted) is saved, so it is still
   there after leaving the page. "Reset exam" clears it and draws new questions. */

function Exam(props) {
  var store = useStore();
  var _s = useSession('exam:' + props.examId), sess = _s[0], update = _s[1];
  var _n = React.useState(0), nonce = _n[0], setNonce = _n[1];
  var built = React.useMemo(function () { return props.build(); }, [nonce]);
  var idx = qIndex();
  var qs = sess.qs
    ? sess.qs.map(function (id) { return idx[id] && idx[id].q; }).filter(Boolean)
    : built;

  /* Save which questions this attempt uses, so the same exam comes back. */
  React.useEffect(function () {
    if (!sess.qs) update(function (s) { return Object.assign({}, s, { qs: built.map(function (q) { return q.id; }) }); });
  }, [!!sess.qs, built]);

  var submitted = !!sess.sub;
  var p = sess.p || {};
  var graded = qs.filter(isGradable);
  function answeredQ(q) { return q.calc ? Object.keys((sess.cv || {})[q.id] || {}).length > 0 : p[q.id] !== undefined; }
  var answered = graded.filter(answeredQ).length;
  var right = graded.filter(function (q) { return effectiveOk(q, sess); }).length;
  var pct = graded.length ? Math.round(100 * right / graded.length) : 0;

  /* After submitting, keep the saved score in step with any "count as correct / wrong". */
  React.useEffect(function () {
    if (!submitted || store.st.done[props.examId] === pct) return;
    store.up(function (st) {
      var done = Object.assign({}, st.done); done[props.examId] = pct;
      var patch = { done: done };
      if (props.isMock) patch.mockBest = Math.max(st.mockBest || 0, pct);
      return Object.assign({}, st, patch);
    });
  }, [submitted, pct]);

  var h = sessionHandlers(store, sess, update);
  h.sess = sess;
  h.examMode = true;
  h.showSource = submitted;
  h.onJump = props.onJump;
  h.resetLabel = 'Clear answer';
  h.onPick = function (q, oi) {
    if (submitted) return;
    update(function (s) { return setField(s, 'p', q.id, oi); });
  };
  h.onCheck = function () {};

  function submit() {
    graded.forEach(function (q) { recordAnswer(store.up, q.id, naturalOk(q, sess)); });
    update(function (s) { return Object.assign({}, s, { sub: true, ov: {} }); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function resetAll() {
    update(function () { return null; });
    setNonce(nonce + 1);
    store.up(function (st) { var d = Object.assign({}, st.done); delete d[props.examId]; return Object.assign({}, st, { done: d }); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  var lidx = lessonIndex();
  var byLesson = {};
  if (submitted) graded.forEach(function (q) { if (!effectiveOk(q, sess)) byLesson[q.l] = (byLesson[q.l] || 0) + 1; });
  var reviewIds = Object.keys(byLesson);

  var parts = [
    { t: 'Question 1 · Select the most correct answer', f: function (q) { return !q.open && !q.calc; } },
    { t: 'Question 2 · Calculation', f: function (q) { return q.calc; } },
    { t: 'Question 2 · Written answer (describe and explain)', f: function (q) { return q.open; } }
  ];
  var n = 0;
  var resetBtn = <ConfirmButton label="Reset exam" confirm="Yes, clear it and draw new questions" onConfirm={resetAll} />;

  return (
    <section className="exam">
      <h2>{props.title}</h2>
      <p className="muted">{props.note}</p>
      {!submitted && touchedAny(qs, sess) ? <p className="muted small">Your answers are saved. You can leave and come back to finish.</p> : null}

      {submitted ? (
        <div className="result">
          <div className="score"><span className="big">{pct}%</span><span className="muted">{right} of {graded.length} correct</span></div>
          {reviewIds.length ? (
            <div>
              <p><b>Review these lessons</b></p>
              <ul className="plain">
                {reviewIds.map(function (id) {
                  var info = lidx[id];
                  return info ? (
                    <li key={id}><button type="button" className="link" onClick={function () { props.onJump(info.ch.id, id); }}>{info.lesson.t}</button> <span className="muted">· {byLesson[id]} wrong</span></li>
                  ) : null;
                })}
              </ul>
            </div>
          ) : <p>Perfect score.</p>}
        </div>
      ) : null}

      {parts.map(function (part) {
        var list = qs.filter(part.f);
        if (!list.length) return null;
        return (
          <div key={part.t} className="part">
            <h3 className="part-title">{part.t}</h3>
            {list.map(function (q) { return renderQuestion(q, n++, h); })}
          </div>
        );
      })}

      <div className="summary sticky-summary">
        {!submitted ? (
          <>
            <span className="muted">{answered} of {graded.length} answered</span>
            <span className="row">
              {touchedAny(qs, sess) ? resetBtn : null}
              <button type="button" className="btn" onClick={submit}>Submit exam</button>
            </span>
          </>
        ) : (
          <>
            <span><b>{pct}%</b> · {right} of {graded.length}</span>
            {resetBtn}
          </>
        )}
      </div>
    </section>
  );
}

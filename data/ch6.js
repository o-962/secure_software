/* Chapter 6: Secure Authentication
   Source: Topic 6 slides (PSUT 13434), based on The Web Application Hacker's Handbook, chapter 6.
   Question format: o[0] is always the correct option (the app shuffles it into the exam format). */
window.COURSE = window.COURSE || { chapters: [], cards: [], mock: [] };
window.COURSE.chapters.push({
  id: 'ch6',
  n: 6,
  label: 'Chapter 6',
  short: 'Chapter 6',
  title: 'Secure Authentication',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'c6l1',
      t: 'Authentication Factors',
      src: 'Slides 4-5',
      body: `
<p><b>Authentication</b> is the process of <b>verifying the identity of a user</b>. Websites are exposed to anyone on the Internet, so robust authentication is integral to web security.</p>
<div class="tbl"><table>
<tr><th>Factor</th><th>Also called</th><th>Examples</th></tr>
<tr><td><b>Something you know</b></td><td><b>Knowledge</b> factors</td><td>Password, answer to a security question</td></tr>
<tr><td><b>Something you have</b></td><td><b>Possession</b> factors</td><td>Mobile phone (OTP), smart card</td></tr>
<tr><td><b>Something you are or do</b></td><td><b>Inherence</b> factors</td><td>Biometrics (fingerprint, face), patterns of behavior (typing rhythm)</td></tr>
</table></div>
<p>Authentication mechanisms use a range of technologies to verify <b>one or more</b> of these factors. Verifying whether a user is <b>allowed to do something</b> is called <b>authorization</b> (a different step).</p>
<div class="trap"><b>Two of the same factor is not MFA.</b> A password plus a security question are both <b>knowledge</b> factors. Real multi-factor authentication combines <b>different</b> types, such as a password (know) and a phone OTP (have).</div>

<h4>Password-based login</h4>
<p>The site relies on a <b>unique username</b> and a <b>secret password</b>. Knowing the correct password is treated as <b>sufficient proof of identity</b>. This model is vulnerable if an attacker can <b>guess or steal</b> credentials, for example through <b>brute force</b> (systematically trying many combinations). Without proper brute-force protections, these attacks can succeed.</p>`,
      quiz: [
        { id: 'c6l1q1', l: 'c6l1', q: 'A smart card used to log in to a workstation is which type of authentication factor?',
          o: [['Something you have (possession factor)', 'Correct.'], ['Something you know (knowledge factor)', 'A password or security answer.'], ['Something you are (inherence factor)', 'Biometrics or behavior.'], ['Authorization', 'Authorization is not a factor.']],
          k: 'Physical object → possession.' },
        { id: 'c6l1q2', l: 'c6l1', q: 'The way a user types (rhythm and speed) is used to confirm their identity. Which factor is this?',
          o: [['Inherence: something you are or do', 'Correct. Patterns of behavior.'], ['Knowledge: something you know', 'Not a secret the user knows.'], ['Possession: something you have', 'Not an object.'], ['None; behavior cannot authenticate', 'The slide includes behavior patterns.']],
          k: 'Behavior → inherence.' },
        { id: 'c6l1q3', l: 'c6l1', q: 'A login requires a password and then the answer to "What was your first pet\'s name?". Is this multi-factor authentication?',
          o: [['No: both are knowledge factors', 'Correct.'], ['Yes: there are two steps', 'Two steps of the same factor type.'], ['Yes: the pet answer is an inherence factor', 'It is something you know.'], ['No: security questions are possession factors', 'They are knowledge factors.']],
          k: 'Same factor twice ≠ MFA.' },
        { id: 'c6l1q4', l: 'c6l1', q: 'What is "verifying whether a user is allowed to do something" called?',
          o: [['Authorization', 'Correct.'], ['Authentication', 'Verifies identity.'], ['Accounting', 'Tracks actions.'], ['Enumeration', 'An attack.']],
          k: 'Allowed → authorization.' },
        { id: 'c6l1q5', l: 'c6l1', q: 'In password-based login, what is considered sufficient proof of identity?',
          o: [['Knowing the correct password for the username', 'Correct. That is also why guessing or stealing it is enough.'], ['Having a phone', 'That is a second factor.'], ['Visiting from a known IP address', 'Not in this model.'], ['Passing a CAPTCHA', 'Not proof of identity.']],
          k: 'Password = proof.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c6l2',
      t: 'Attacks on Password-Based Login',
      src: 'Slides 6-8',
      body: `
<p>Three attacks, usually used in this order:</p>
<figure class="dg"><div class="flow wrap"><div class="bx">1. Username enumeration<br><small>Which accounts exist?</small></div><div class="ar">→</div><div class="bx">2. Weak passwords<br><small>Which accounts are easy?</small></div><div class="ar">→</div><div class="bx hi">3. Brute force<br><small>Try many passwords</small></div></div><figcaption>Enumeration finds targets; brute force breaks in.</figcaption></figure>

<h4>1. Username enumeration (account harvesting)</h4>
<p>The <b>first step</b> in an attack: find which usernames exist, <b>without attempting to log in</b>. Attackers look for:</p>
<ul>
<li><b>Different error messages</b> ("Invalid username" vs "Invalid password").</li>
<li><b>Publicly exposed usernames</b> (URLs, profiles, email addresses).</li>
<li><b>Username patterns</b> such as <code>firstname.lastname</code>.</li>
</ul>
<div class="ex"><b>Enumeration in the reset page.</b> "Forgot password" replies "No account with that email" for unknown emails, and "Reset link sent" for real ones. An attacker feeds it 10,000 emails and gets a list of real customers. The login page could be perfect and the site still leaks usernames.</div>

<h4>2. Weak passwords</h4>
<p>Many applications have <b>no or minimal controls</b> over password quality. Common weak passwords:</p>
<p>Very short or blank · Common dictionary words or names · The same as the username · Still set to a default value</p>
<p>End users show little security awareness, so an app that does not <b>enforce</b> strong passwords will contain many weak ones, which an attacker can easily guess.</p>

<h4>3. Brute-force attacks</h4>
<div class="two">
<div class="card"><h5>Username brute-forcing</h5><p>Guess many common or patterned usernames to find ones that <b>exist</b>, by looking at system responses. <b>No password needed yet.</b></p></div>
<div class="card"><h5>Password brute-forcing</h5><p>After finding a valid username (by enumeration or brute-forcing), try <b>many passwords for that username</b> to break in.</p></div>
</div>
<div class="trap"><b>Enumeration vs username brute-forcing.</b> Both find valid usernames. Enumeration exploits a <b>leak</b> (different messages, public profiles, patterns). Username brute-forcing <b>guesses many names</b> and watches the responses. In practice they overlap; read which one the question describes.</div>`,
      quiz: [
        { id: 'c6l2q1', l: 'c6l2', q: 'A login page says "Username not found" for unknown users and "Wrong password" for real users. Which attack does this enable?',
          o: [['Username enumeration', 'Correct. Different error messages reveal which accounts exist.'], ['Password brute-forcing', 'That comes next, once usernames are known.'], ['OTP switching', 'An MFA attack.'], ['Session fixation', 'Chapter 5.']],
          k: 'Different messages → enumeration.' },
        { id: 'c6l2q2', l: 'c6l2', q: 'What is the goal of username enumeration?',
          o: [['Identify which usernames exist without attempting to log in', 'Correct.'], ['Find the password of a known user', 'That is password brute-forcing.'], ['Steal the session token', 'That is hijacking.'], ['Overload the login server', 'That is DoS.']],
          k: 'Which accounts exist.' },
        { id: 'c6l2q3', l: 'c6l2', q: 'Which of the following is NOT listed as a weak password type?',
          o: [['A long random passphrase', 'Correct. That is strong.'], ['The same as the username', 'Listed.'], ['Still set to a default value', 'Listed.'], ['A common dictionary word', 'Listed.']],
          k: 'Short, blank, dictionary, = username, default.' },
        { id: 'c6l2q4', l: 'c6l2', q: 'An attacker knows the username "s.khalil" exists and tries 100,000 common passwords against it. What is this?',
          o: [['Password brute-forcing', 'Correct.'], ['Username brute-forcing', 'The username is already known.'], ['Username enumeration', 'Already done.'], ['OTP brute-forcing', 'Not an OTP.']],
          k: 'Known user, many passwords.' },
        { id: 'c6l2q5', l: 'c6l2', q: 'An attacker notices staff emails follow firstname.lastname@company.com and builds a list of likely usernames from LinkedIn. Which technique is this?',
          o: [['Username enumeration using username patterns', 'Correct.'], ['Weak password guessing', 'Not passwords.'], ['Reset OTP rate-limit abuse', 'Not OTP.'], ['IDOR', 'Not object references.']],
          k: 'Patterns → enumeration.' },
        { id: 'c6l2q6', l: 'c6l2', q: 'Why does the slide say an app that does not enforce strong passwords will likely contain many weak ones?',
          o: [['End users typically show little awareness of security issues', 'Correct.'], ['Strong passwords are impossible to store', 'Not true.'], ['Browsers reject long passwords', 'Not true.'], ['Weak passwords are required by law', 'Not true.']],
          k: 'Users won\'t do it unless forced.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c6l3',
      t: 'Preventing Password-Based Login Attacks',
      src: 'Slides 9-11',
      body: `
<p>The slides give <b>seven defenses</b>, each with a concrete example. The numbers in the examples are worth remembering.</p>
<div class="tbl"><table>
<tr><th>#</th><th>Defense</th><th>Slide example</th><th>What it stops</th></tr>
<tr><td>1</td><td><b>Username enumeration protection</b></td><td>Same message whether the username exists or not: "Invalid username or password"</td><td>Identifying valid usernames</td></tr>
<tr><td>2</td><td><b>Strong password policy</b></td><td>Long, complex passwords: e.g. min <b>8 characters</b>, mix of letters, numbers, symbols</td><td>Makes password brute-forcing harder</td></tr>
<tr><td>3</td><td><b>Account lockout</b></td><td>After <b>5 failed attempts</b> on the same account, lock it for <b>15 minutes</b></td><td><b>Targeted</b> brute force on specific users</td></tr>
<tr><td>4</td><td><b>IP blocking</b></td><td>More than <b>50 failed attempts</b> from the same IP in <b>10 minutes</b> → block the IP</td><td><b>Large-scale</b> attacks from a single source</td></tr>
<tr><td>5</td><td><b>Rate limiting</b></td><td>Only <b>5 login attempts per minute per IP</b></td><td>Slows <b>automated scripts</b></td></tr>
<tr><td>6</td><td><b>CAPTCHA</b></td><td>Show CAPTCHA after <b>3 failed attempts</b></td><td>Stops <b>bots</b> from continuing</td></tr>
<tr><td>7</td><td><b>Multi-factor authentication</b></td><td>Even with the right username and password, login needs a <b>one-time code from the user's phone</b></td><td>A strong <b>final barrier</b></td></tr>
</table></div>
<div class="trap"><b>Lockout vs IP blocking vs rate limiting.</b> Lockout counts failures <b>per account</b> (stops attacks on one user). IP blocking counts failures <b>per IP</b> and blocks it (stops one noisy source). Rate limiting <b>slows</b> every IP to a fixed pace, without blocking.</div>
<div class="ex"><b>Why several layers?</b> Account lockout alone does not stop an attacker who tries one common password ("Password123") against 10,000 different accounts: each account sees only one failure. IP blocking and rate limiting catch that pattern; MFA stops it even if the password is right.</div>`,
      quiz: [
        { id: 'c6l3q1', l: 'c6l3', q: 'Which error message protects against username enumeration?',
          o: [['"Invalid username or password"', 'Correct. Same message in both cases.'], ['"This username does not exist"', 'Reveals that the username is invalid.'], ['"Wrong password for user ahmad"', 'Confirms the user exists.'], ['"Account locked: user exists"', 'Confirms the user exists.']],
          k: 'One generic message.' },
        { id: 'c6l3q2', l: 'c6l3', q: 'According to the slide\'s example, account lockout happens after how many failed attempts, and for how long?',
          o: [['5 failed attempts, locked for 15 minutes', 'Correct.'], ['3 failed attempts, locked for 1 hour', 'Three is the CAPTCHA threshold.'], ['50 failed attempts, locked for 10 minutes', 'That is the IP blocking example.'], ['5 attempts per minute, no lock', 'That is rate limiting.']],
          k: '5 → 15 min.' },
        { id: 'c6l3q3', l: 'c6l3', q: 'Which defense is designed to stop large-scale attacks coming from a single source?',
          o: [['IP blocking', 'Correct.'], ['Account lockout', 'Protects a specific user.'], ['Strong password policy', 'Makes guessing harder.'], ['Generic error messages', 'Stops enumeration.']],
          k: 'One source → IP blocking.' },
        { id: 'c6l3q4', l: 'c6l3', q: '"Only 5 login attempts per minute per IP address" is an example of:',
          o: [['Rate limiting', 'Correct. It slows automated scripts.'], ['IP blocking', 'IP blocking bans the IP after 50 failures in 10 minutes.'], ['Account lockout', 'Per account, not per IP.'], ['CAPTCHA', 'A challenge, not a limit.']],
          k: 'Per minute cap → rate limiting.' },
        { id: 'c6l3q5', l: 'c6l3', q: 'When does the slide suggest showing a CAPTCHA?',
          o: [['After 3 failed login attempts', 'Correct.'], ['On every page of the site', 'Not the slide.'], ['Only after the account is locked', 'Not the slide.'], ['After 50 failed attempts from an IP', 'That is IP blocking.']],
          k: '3 failures → CAPTCHA.' },
        { id: 'c6l3q6', l: 'c6l3', q: 'An attacker tries the single password "Welcome2024" against 20,000 different accounts. Which defense from the list is LEAST effective against this?',
          o: [['Account lockout after 5 failures per account', 'Correct. Each account sees only one failure.'], ['IP blocking', 'The attacker\'s IP sends 20,000 failures.'], ['Rate limiting', 'Slows the 20,000 attempts.'], ['MFA', 'Even a correct password needs the code.']],
          k: 'One try per account beats lockout.' },
        { id: 'c6l3q7', l: 'c6l3', q: 'Which defense is described as "a strong final barrier to account access"?',
          o: [['Multi-factor authentication', 'Correct.'], ['CAPTCHA', 'Stops bots.'], ['Strong password policy', 'Makes guessing harder.'], ['Generic error messages', 'Stops enumeration.']],
          k: 'MFA = final barrier.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c6l4',
      t: 'Attacks on Multi-Factor Authentication',
      src: 'Slides 12-13',
      body: `
<p><b>MFA</b> requires two steps, usually something you <b>know</b> (password) and something you <b>have</b> (a code from your phone). It is stronger than a password alone, but <b>it can still be weak if not done properly</b>. An <b>OTP</b> (One-Time Password) is a short code valid for one login.</p>
<div class="tbl"><table>
<tr><th>Attack</th><th>What goes wrong</th></tr>
<tr><td><b>OTP brute-forcing</b></td><td>Rapidly trying all possible OTPs (usually <b>4-6 digits</b>) to guess the right one</td></tr>
<tr><td><b>Reusing old OTPs</b></td><td>Using previously valid OTPs when the system does not <b>expire or reject</b> them</td></tr>
<tr><td><b>OTP bypass via OTP generation requests</b></td><td>The app <b>grants a valid session or token right after username/password</b>, before the OTP check is enforced</td></tr>
<tr><td><b>OTP switching</b></td><td>OTPs not linked to a specific account: an OTP from <b>account B</b> unlocks <b>account A</b></td></tr>
<tr><td><b>Reset OTP rate-limiting abuse</b></td><td>Repeatedly requesting OTPs (e.g. for password reset) to <b>flood a user</b> or guess OTPs</td></tr>
<tr><td><b>Weak OTP generation</b></td><td>Short, predictable, or not truly random OTPs; poor algorithms or reused patterns</td></tr>
<tr><td><b>OTP long expiry times</b></td><td>OTPs valid too long widen the window for <b>replay, brute force, or interception</b></td></tr>
</table></div>
<div class="ex"><b>Why 4 digits is weak.</b> A 4-digit OTP has only 10,000 possibilities. With no attempt limit, a script at 20 requests per second tries all of them in about 8 minutes. If the OTP also stays valid for an hour (long expiry), success is almost certain.</div>
<div class="ex"><b>OTP bypass.</b> After the password step, the server already sets <code>logged_in=true</code> in the session and only then shows the OTP page. The attacker skips the OTP page and opens <code>/dashboard</code> directly: it works.</div>
<div class="ex"><b>OTP switching.</b> The attacker logs into their own account B and receives OTP 482913. On the OTP page for victim account A, they enter 482913. The server only checks "is 482913 a valid, unexpired OTP?" and not "was it issued for account A?", so it accepts.</div>`,
      quiz: [
        { id: 'c6l4q1', l: 'c6l4', q: 'An attacker uses an OTP sent to their own account to pass the OTP step on the victim\'s account. Which attack is this?',
          o: [['OTP switching', 'Correct. The OTP is not tied to the account.'], ['Reusing old OTPs', 'The OTP is new, just for the wrong account.'], ['OTP brute-forcing', 'No guessing.'], ['Weak OTP generation', 'Not about randomness.']],
          k: 'Wrong account\'s OTP → switching.' },
        { id: 'c6l4q2', l: 'c6l4', q: 'After entering the correct password, the server already creates an authenticated session before the OTP is checked. The attacker skips the OTP page. Which attack is this?',
          o: [['OTP bypass (session granted before OTP verification)', 'Correct.'], ['OTP long expiry', 'Not about expiry.'], ['Reset OTP rate-limit abuse', 'Not about flooding.'], ['Username enumeration', 'Not about usernames.']],
          k: 'Session before OTP → bypass.' },
        { id: 'c6l4q3', l: 'c6l4', q: 'A user receives 60 OTP text messages in a few minutes because an attacker keeps pressing "Send reset code". Which attack is this?',
          o: [['Reset OTP rate-limiting abuse', 'Correct.'], ['OTP switching', 'Not about using another account\'s OTP.'], ['OTP bypass', 'Not skipping verification.'], ['Weak OTP generation', 'Not about randomness.']],
          k: 'Flood of OTP requests.' },
        { id: 'c6l4q4', l: 'c6l4', q: 'An OTP used yesterday still works today. Which TWO weaknesses does this show?',
          o: [['Reusing old OTPs and long OTP expiry', 'Correct.'], ['OTP switching and username enumeration', 'Not shown.'], ['OTP bypass and weak password policy', 'Not shown.'], ['OTP brute-forcing and IP blocking', 'IP blocking is a defense.']],
          k: 'Not invalidated + too long.' },
        { id: 'c6l4q5', l: 'c6l4', q: 'How many digits do OTPs usually have, according to the OTP brute-forcing slide?',
          o: [['4-6 digits', 'Correct.'], ['1-2 digits', 'Too short.'], ['12-16 digits', 'Not the slide.'], ['32 digits', 'Not the slide.']],
          k: '4-6.' },
        { id: 'c6l4q6', l: 'c6l4', q: 'OTPs generated from the current minute (e.g., 1437 at 14:37) are vulnerable to which attack?',
          o: [['Weak OTP generation: predictable, not truly random', 'Correct.'], ['OTP switching', 'Not the issue.'], ['Reset rate-limit abuse', 'Not the issue.'], ['Session fixation', 'Chapter 5.']],
          k: 'Predictable → weak generation.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c6l5',
      t: 'Preventing MFA Attacks',
      src: 'Slides 14-16',
      body: `
<p>Each defense on the slides answers one of the attacks from the previous lesson:</p>
<div class="tbl"><table>
<tr><th>Defense</th><th>Stops</th></tr>
<tr><td>Use <b>long, random, cryptographically secure</b> OTPs</td><td>OTP brute-forcing; weak OTP generation</td></tr>
<tr><td>Set a <b>short OTP expiry</b> and <b>check expiry before accepting</b></td><td>Replaying, guessing, or intercepting OTPs (long expiry)</td></tr>
<tr><td><b>Tie the OTP strictly to the user/account</b> that requested it</td><td>OTP switching</td></tr>
<tr><td><b>Create the authenticated session only after</b> successful OTP verification</td><td>OTP bypass</td></tr>
<tr><td><b>Invalidate the OTP immediately after use</b></td><td>Reusing old OTPs</td></tr>
<tr><td><b>Limit OTP generation requests</b> per time period</td><td>Flooding a user / guessing (reset rate-limit abuse)</td></tr>
</table></div>

<h4>Why store the OTP in <code>$_SESSION</code>?</h4>
<p>The slide's PHP example keeps the OTP in the server-side session. Three reasons:</p>
<div class="row3"><span class="pill">Isolated per user</span><span class="pill">Kept on the server</span><span class="pill">Short-lived</span></div>
<div class="ex"><b>What that prevents.</b> Per user: account B's OTP lives in B's session, so it cannot unlock A (no switching). On the server: the browser never sees the OTP, so it cannot be read from a hidden field or cookie. Short-lived: the session and the OTP expire together.</div>
<div class="trap"><b>Matching question type.</b> Expect "Which defense prevents OTP switching?" (tie to account) or "Which defense prevents reuse?" (invalidate after use). Learn the pairs from the table, not just the list.</div>`,
      quiz: [
        { id: 'c6l5q1', l: 'c6l5', q: 'Which defense prevents OTP switching?',
          o: [['Tie the OTP strictly to the user/account that requested it', 'Correct.'], ['Invalidate the OTP after use', 'Prevents reuse.'], ['Limit OTP generation requests', 'Prevents flooding.'], ['Use longer OTPs', 'Prevents brute force.']],
          k: 'Switching ← tie to account.' },
        { id: 'c6l5q2', l: 'c6l5', q: 'Which defense prevents OTP bypass?',
          o: [['Create the authenticated session only after successful OTP verification', 'Correct.'], ['Show a CAPTCHA after 3 failures', 'For password bots.'], ['Use generic error messages', 'For enumeration.'], ['Set a short expiry', 'For replay and guessing.']],
          k: 'Bypass ← session after OTP.' },
        { id: 'c6l5q3', l: 'c6l5', q: 'Why does the slide store the OTP in $_SESSION?',
          o: [['It is isolated per user, kept on the server, and short-lived', 'Correct.'], ['It makes the OTP visible to JavaScript for auto-fill', 'The opposite.'], ['It lets any user verify any OTP', 'That would allow switching.'], ['It keeps the OTP forever for auditing', 'OTPs should be short-lived.']],
          k: 'Per user, server-side, short-lived.' },
        { id: 'c6l5q4', l: 'c6l5', q: 'Which defense prevents an attacker from reusing an old OTP?',
          o: [['Invalidate the OTP immediately after use', 'Correct.'], ['Tie the OTP to the account', 'Prevents switching.'], ['Limit generation requests', 'Prevents flooding.'], ['Strong password policy', 'Not about OTPs.']],
          k: 'Reuse ← invalidate.' },
        { id: 'c6l5q5', l: 'c6l5', q: 'Using long, random, cryptographically secure OTPs mainly makes which attack more difficult?',
          o: [['OTP brute-forcing', 'Correct.'], ['OTP switching', 'A random OTP for the wrong account still switches.'], ['OTP bypass', 'Bypass skips the OTP entirely.'], ['Username enumeration', 'Not related.']],
          k: 'Random + long ← brute force.' },
        { id: 'c6l5q6', l: 'c6l5', q: 'What does the slide say must happen before accepting an OTP?',
          o: [['Check that it has not expired', 'Correct. Short expiry, checked before acceptance.'], ['Send a second OTP to confirm', 'Not on the slide.'], ['Show the OTP on screen', 'Never.'], ['Reset the user\'s password', 'Not related.']],
          k: 'Check expiry first.' }
      ]
    }
  ],

  groups: [
    { id: 'c6g1', after: 'c6l3', t: 'Practice: Password Login', qs: [
      { id: 'c6g1q1', l: 'c6l3', q: 'A login page shows "No such user" or "Wrong password", has no attempt limit, and accepts "123" as a password. Which THREE defenses from the slides are missing?',
        o: [['Username enumeration protection, a limit on attempts (lockout / rate limiting), and a strong password policy', 'Correct.'], ['MFA, CAPTCHA, and HTTPS', 'MFA and CAPTCHA help, but the three listed problems map to enumeration, limits, and password policy.'], ['IP blocking, SameSite cookies, and UUIDs', 'Not the matching defenses.'], ['None; the page is acceptable', 'It has three flaws.']],
        k: 'Messages, limits, password quality.' },
      { id: 'c6g1q2', l: 'c6l2', q: 'What is the usual order of a password attack, according to the slides?',
        o: [['Find valid usernames (enumeration or username brute-forcing) → password brute-forcing', 'Correct.'], ['Password brute-forcing → username enumeration', 'Reversed.'], ['OTP brute-forcing → username enumeration', 'OTPs come after the password.'], ['CAPTCHA → lockout', 'Those are defenses.']],
        k: 'Usernames first.' },
      { id: 'c6g1q3', l: 'c6l3', q: 'A botnet tries passwords against one user\'s account from 5,000 different IP addresses, one attempt each. Which defense still protects the user?',
        o: [['Account lockout (5 failed attempts on the same account)', 'Correct. Failures are counted per account.'], ['IP blocking (50 failures per IP)', 'Each IP fails only once.'], ['Rate limiting per IP', 'Each IP is under the limit.'], ['Generic error messages', 'Stops enumeration, not guessing.']],
        k: 'Many IPs, one account → lockout.' },
      { id: 'c6g1q4', l: 'c6l1', q: 'Which combination is real multi-factor authentication?',
        o: [['Password + fingerprint', 'Correct. Knowledge + inherence.'], ['Password + PIN', 'Both knowledge.'], ['Security question + password', 'Both knowledge.'], ['Smart card + key fob', 'Both possession.']],
        k: 'Different factor types.' },
      { id: 'c6g1q5', l: 'c6l2', q: 'A router\'s admin page still uses admin/admin. Which weak password type is this?',
        o: [['Still set to a default value', 'Correct.'], ['A dictionary word only', 'The key issue is that it was never changed from the default.'], ['Blank password', 'It is not blank.'], ['Username enumeration', 'An attack, not a password type.']],
        k: 'Default credentials.' }
    ]},
    { id: 'c6g2', after: 'c6l5', t: 'Practice: MFA Attacks and Defenses', qs: [
      { id: 'c6g2q1', l: 'c6l5', q: 'Match the attack to its defense: "an OTP from yesterday still works".',
        o: [['Invalidate OTPs immediately after use and set a short expiry', 'Correct.'], ['Tie the OTP to the account', 'For switching.'], ['Limit OTP generation requests', 'For flooding.'], ['Create the session after OTP verification', 'For bypass.']],
        k: 'Old OTP → invalidate + expire.' },
      { id: 'c6g2q2', l: 'c6l4', q: 'A 4-digit OTP, valid for 30 minutes, with no limit on attempts. Which attacks become practical?',
        o: [['OTP brute-forcing, helped by the long expiry time', 'Correct.'], ['OTP switching only', 'Nothing about another account.'], ['Session fixation and IDOR', 'Chapter 5 topics.'], ['None; 4 digits is secure', '10,000 options can be tried quickly.']],
        k: 'Short + long-lived + unlimited.' },
      { id: 'c6g2q3', l: 'c6l5', q: 'A developer stores the OTP in a hidden form field so the browser can send it back for checking. What is wrong, according to the slide\'s reasoning?',
        o: [['The OTP should be kept on the server (e.g. in $_SESSION), isolated per user, not sent to the browser', 'Correct.'], ['Nothing; hidden fields are invisible', 'Anyone can read hidden fields.'], ['The OTP should be stored in localStorage instead', 'Still readable by the client.'], ['The OTP should be emailed to the attacker', 'No.']],
        k: 'Server-side OTP.' },
      { id: 'c6g2q4', l: 'c6l4', q: 'Which statement about MFA is on the slides?',
        o: [['MFA is stronger than a password alone, but it can still be weak if not done properly', 'Correct.'], ['MFA makes accounts impossible to break', 'Not true.'], ['MFA replaces the need for passwords entirely', 'Not on the slide.'], ['MFA is only useful for admins', 'Not on the slide.']],
        k: 'Stronger, not perfect.' },
      { id: 'c6g2q5', l: 'c6l5', q: 'An attacker requests 1,000 password-reset OTPs for a victim in one hour. Which defense stops this?',
        o: [['Limit OTP generation requests per time period', 'Correct.'], ['Tie the OTP to the account', 'They are already for the right account.'], ['Invalidate after use', 'They are not being used.'], ['Use generic error messages', 'Not related.']],
        k: 'Flood ← limit generation.' }
    ]}
  ],

  exam: [
    { id: 'c6x1', l: 'c6l1', q: 'Possession factors are:',
      o: [['Something you have, such as a phone or smart card', 'Correct.'], ['Something you know', 'Knowledge.'], ['Something you are', 'Inherence.'], ['Something you do', 'Inherence.']],
      k: 'Have.' },
    { id: 'c6x2', l: 'c6l1', q: 'Knowledge factors include:',
      o: [['Passwords and answers to security questions', 'Correct.'], ['Fingerprints', 'Inherence.'], ['Smart cards', 'Possession.'], ['Typing patterns', 'Inherence.']],
      k: 'Know.' },
    { id: 'c6x3', l: 'c6l2', q: 'Username enumeration is also called:',
      o: [['Account harvesting', 'Correct.'], ['OTP switching', 'MFA attack.'], ['Credential stuffing', 'Reusing leaked passwords.'], ['Session fixation', 'Chapter 5.']],
      k: 'Harvesting.' },
    { id: 'c6x4', l: 'c6l2', q: 'Which brute-force type does not need the password yet?',
      o: [['Username brute-forcing', 'Correct.'], ['Password brute-forcing', 'Needs a known username.'], ['OTP brute-forcing', 'Needs the password step done.'], ['None', 'Username brute-forcing does not.']],
      k: 'Usernames first.' },
    { id: 'c6x5', l: 'c6l3', q: 'The slide\'s strong password policy example requires at minimum:',
      o: [['8 characters with a mix of letters, numbers, and symbols', 'Correct.'], ['4 digits', 'Too weak.'], ['The username plus a number', 'Weak.'], ['Any dictionary word', 'Weak.']],
      k: '8+, mixed.' },
    { id: 'c6x6', l: 'c6l3', q: 'IP blocking on the slide triggers after:',
      o: [['More than 50 failed attempts from the same IP in 10 minutes', 'Correct.'], ['5 failed attempts on one account', 'Lockout.'], ['3 failed attempts', 'CAPTCHA.'], ['5 attempts per minute', 'Rate limiting.']],
      k: '50 / 10 min.' },
    { id: 'c6x7', l: 'c6l3', q: 'Which defense stops bots from continuing automated brute force?',
      o: [['CAPTCHA', 'Correct.'], ['Generic error messages', 'Enumeration.'], ['Strong password policy', 'Makes guessing harder, but does not stop bots.'], ['OTP invalidation', 'MFA defense.']],
      k: 'Bots → CAPTCHA.' },
    { id: 'c6x8', l: 'c6l4', q: 'OTPs that remain valid for too long increase the window for:',
      o: [['Replay, brute-force, or interception attacks', 'Correct.'], ['Username enumeration', 'Not related.'], ['SQL injection', 'Not related.'], ['Directory listing', 'Not related.']],
      k: 'Long expiry.' },
    { id: 'c6x9', l: 'c6l4', q: 'If OTPs are not correctly linked to specific accounts, the result is:',
      o: [['OTP switching', 'Correct.'], ['OTP bypass', 'Session before OTP.'], ['Weak generation', 'Predictable OTPs.'], ['Reset rate-limit abuse', 'Flooding.']],
      k: 'Switching.' },
    { id: 'c6x10', l: 'c6l5', q: 'Which defense makes OTP brute-forcing more difficult?',
      o: [['Long, random, cryptographically secure OTPs', 'Correct.'], ['Tie OTP to the account', 'Switching.'], ['Session only after OTP', 'Bypass.'], ['Generic login messages', 'Enumeration.']],
      k: 'Long + random.' },
    { id: 'c6x11', l: 'c6l3', open: true, q: 'List the seven defenses against password-based login attacks from the slides, with the slide\'s example for each and what it protects against.',
      m: '<p>1. <b>Username enumeration protection</b>: same message whether the user exists or not ("Invalid username or password"); stops identifying valid usernames.</p><p>2. <b>Strong password policy</b>: e.g. min 8 characters with letters, numbers, symbols; makes password brute-forcing harder.</p><p>3. <b>Account lockout</b>: 5 failed attempts on one account → locked 15 minutes; stops targeted brute force on specific users.</p><p>4. <b>IP blocking</b>: more than 50 failures from one IP in 10 minutes → block the IP; stops large-scale attacks from one source.</p><p>5. <b>Rate limiting</b>: 5 login attempts per minute per IP; slows automated scripts.</p><p>6. <b>CAPTCHA</b>: after 3 failed attempts; stops bots.</p><p>7. <b>MFA</b>: even with the right password, a one-time code from the phone is needed; a strong final barrier.</p>' },
    { id: 'c6x12', l: 'c6l4', open: true, q: 'Describe four attacks on multi-factor authentication and the defense that prevents each one.',
      m: '<p><b>OTP brute-forcing</b>: trying all 4-6 digit codes. Defense: long, random, cryptographically secure OTPs (plus attempt limits and short expiry).</p><p><b>Reusing old OTPs</b>: using a previously valid code. Defense: invalidate the OTP immediately after use; short expiry checked before acceptance.</p><p><b>OTP bypass</b>: the app grants a session after the password, before OTP verification. Defense: create the authenticated session only after successful OTP verification.</p><p><b>OTP switching</b>: an OTP from account B accepted for account A. Defense: tie the OTP strictly to the account that requested it (e.g. stored in that user\'s server-side $_SESSION).</p><p>Others: <b>reset OTP rate-limit abuse</b> (limit OTP generation per time period), <b>weak OTP generation</b> (cryptographically secure random OTPs), <b>long expiry</b> (short expiry).</p>' }
  ]
});

window.COURSE.cards.push(
  { c: 6, f: 'Authentication', b: 'The process of verifying the identity of a user. (Authorization = verifying whether the user is allowed to do something.)' },
  { c: 6, f: 'Three authentication factors', b: 'Something you know (knowledge: password) · something you have (possession: phone OTP, smart card) · something you are or do (inherence: biometrics, behavior).' },
  { c: 6, f: 'Password-based login attacks', b: 'Username enumeration (account harvesting) · weak passwords · brute force (username and password).' },
  { c: 6, f: 'Username enumeration signs', b: 'Different error messages · publicly exposed usernames · patterns like firstname.lastname.' },
  { c: 6, f: 'Weak passwords', b: 'Very short or blank · dictionary words or names · same as the username · still the default.' },
  { c: 6, f: 'Username vs password brute-forcing', b: 'Username: guess many names to find valid ones (no password yet). Password: try many passwords for a known valid username.' },
  { c: 6, f: 'Seven login defenses', b: 'Generic error message · strong password policy · account lockout · IP blocking · rate limiting · CAPTCHA · MFA.' },
  { c: 6, f: 'Defense numbers', b: 'Lockout: 5 failures → 15 min · IP block: 50 failures/IP in 10 min · Rate limit: 5 attempts/min/IP · CAPTCHA: after 3 failures · Password: 8+ mixed.' },
  { c: 6, f: 'MFA attacks', b: 'OTP brute-forcing · reusing old OTPs · OTP bypass · OTP switching · reset OTP rate-limit abuse · weak OTP generation · long OTP expiry.' },
  { c: 6, f: 'OTP bypass', b: 'The app grants a valid session after username/password, before the OTP step is enforced.' },
  { c: 6, f: 'OTP switching', b: 'OTPs not tied to an account: an OTP from account B unlocks account A.' },
  { c: 6, f: 'MFA defenses', b: 'Long random secure OTPs · short expiry, checked first · tie OTP to the account · session only after OTP · invalidate after use · limit OTP generation.' },
  { c: 6, f: 'Why OTP in $_SESSION', b: 'Isolated per user · kept on the server · short-lived.' }
);

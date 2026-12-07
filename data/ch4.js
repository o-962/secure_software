/* Chapter 4: Application Security Vulnerabilities (Part 1)
   Source: Topic 4 slides (PSUT 13434).
   Question format: o[0] is always the correct option (the app shuffles it into the exam format). */
window.COURSE = window.COURSE || { chapters: [], cards: [], mock: [] };
window.COURSE.chapters.push({
  id: 'ch4',
  n: 4,
  label: 'Chapter 4',
  short: 'Chapter 4',
  title: 'Application Security Vulnerabilities',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l1',
      t: 'What Is Security? Passive vs Active Attacks',
      src: 'Slides 4-9',
      body: `
<h4>What is security?</h4>
<p>Two definitions on the slide:</p>
<ul>
<li>Security is <b>the process of maintaining an acceptable level of perceived risk</b>. It is a <b>process, not an end state</b> (the same idea as Chapter 1).</li>
<li>"The quality or state of being secure: to be <b>free from danger</b>."</li>
</ul>
<p>Specialized areas: <b>Software</b> security · <b>Physical</b> security · <b>Operations</b> security · <b>Communications</b> security · <b>Network</b> security</p>
<blockquote>No organization can be considered "secure" for any time beyond the <b>last verification</b> of adherence to its security policy.</blockquote>
<div class="ex"><b>What the quote means.</b> A company passes a security audit on 1 March. On 2 March a developer deploys a new feature with an open admin page. The audit only proves the company was secure <i>on 1 March</i>.</div>

<h4>Security attack</h4>
<p>A <b>security attack</b> is any action that <b>compromises the security of information</b> owned by someone (a person or an organization).</p>

<h4>Passive vs active attacks</h4>
<div class="two">
<div class="card"><h5>Passive attacks</h5><p>Eavesdropping on, or monitoring, transmissions. The goal is to <b>obtain information</b> being transmitted; they <b>do not affect system resources</b>.</p><p>Two types:</p><ol><li><b>Obtain message contents</b>: a transferred file may contain sensitive information.</li><li><b>Monitor traffic flows</b>: observe the <b>pattern</b> of messages, even if they are encrypted.</li></ol></div>
<div class="card"><h5>Active attacks</h5><p>Involve some <b>modification of the data stream</b> or creating a <b>false stream</b>. They try to alter system resources or affect their operation.</p><p>Four types:</p><ol><li><b>Masquerade</b>: one entity pretends to be another.</li><li><b>Replay</b>: delay or resend previous messages to misdirect the receiver.</li><li><b>Modify messages</b> in transit.</li><li><b>Denial of service</b>.</li></ol></div>
</div>
<div class="tbl"><table>
<tr><th></th><th>Passive</th><th>Active</th></tr>
<tr><td>Detecting them</td><td><b>Very difficult</b>: no data is altered</td><td>Possible</td></tr>
<tr><td>Preventing them</td><td><b>Feasible</b>, usually by <b>encryption</b></td><td>Quite difficult to prevent absolutely (too many physical, software and network vulnerabilities)</td></tr>
<tr><td>Emphasis</td><td><b>Prevention</b> rather than detection</td><td><b>Detect and recover</b> from disruption or delays</td></tr>
</table></div>
<div class="trap"><b>Traffic analysis beats encryption.</b> Even if every message is encrypted, a passive attacker can still see <i>that</i> a hospital server sends many messages to an oncology clinic every Monday. That is "monitor traffic flows". Encryption hides contents, not patterns.</div>
<div class="ex"><b>Replay example.</b> An attacker records the encrypted request "transfer 100 JD to account X" and sends it again ten times. They never read the message, but the bank processes it eleven times. This is active, because a false stream is created.</div>`,
      quiz: [
        { id: 'c4l1q1', l: 'c4l1', q: 'Which definition of security is given on the slide?',
          o: [['The process of maintaining an acceptable level of perceived risk', 'Correct. A process, not an end state.'], ['A state that is reached once all vulnerabilities are removed', 'Security is not an end state.'], ['The use of encryption on all data at rest', 'Only one control.'], ['The absence of attackers on the network', 'Not the definition.']],
          k: 'Acceptable perceived risk; process.' },
        { id: 'c4l1q2', l: 'c4l1', q: 'An attacker records encrypted traffic between two embassies and notices that message volume spikes before every official visit. What type of attack is this?',
          o: [['Passive: monitoring traffic flows', 'Correct. The pattern leaks information even though contents are encrypted.'], ['Passive: obtaining message contents', 'The contents are encrypted and not read.'], ['Active: replay', 'Nothing is resent.'], ['Active: masquerade', 'No one is impersonated.']],
          k: 'Pattern of encrypted messages → traffic analysis.' },
        { id: 'c4l1q3', l: 'c4l1', q: 'Why is the emphasis for passive attacks on prevention rather than detection?',
          o: [['They are very hard to detect because no data is altered, but encryption can usually prevent them', 'Correct.'], ['They cause the most damage, so they must be stopped first', 'Not the reason given.'], ['Detection tools do not exist for networks', 'Not the reason.'], ['They always come from inside the organization', 'Not on the slide.']],
          k: 'Undetectable → prevent with encryption.' },
        { id: 'c4l1q4', l: 'c4l1', q: 'Which of the following is NOT one of the four types of active attack on the slide?',
          o: [['Monitoring traffic flows', 'Correct. That is passive.'], ['Masquerade', 'Active.'], ['Replay', 'Active.'], ['Denial of service', 'Active.']],
          k: 'Active: masquerade, replay, modify, DoS.' },
        { id: 'c4l1q5', l: 'c4l1', q: 'For active attacks, what goal does the slide recommend?',
          o: [['Detect them and recover from any disruption or delays', 'Correct. They are quite difficult to prevent absolutely.'], ['Prevent them completely with encryption', 'Encryption is the answer for passive attacks.'], ['Ignore them because they cannot be detected', 'They can be detected.'], ['Rely on users to report them', 'Not on the slide.']],
          k: 'Active → detect + recover.' },
        { id: 'c4l1q6', l: 'c4l1', q: '"No organization can be considered secure for any time beyond..."',
          o: [['...the last verification of adherence to its security policy', 'Correct.'], ['...the date its firewall was installed', 'Not the slide.'], ['...one year after its last audit', 'No fixed period.'], ['...its last software release', 'Not the slide.']],
          k: 'Last verification.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l2',
      t: 'Examples of Attacks: DoS to Keylogging',
      src: 'Slides 10-12',
      body: `
<div class="tbl"><table>
<tr><th>Attack</th><th>What the slide says</th><th>Example</th></tr>
<tr><td><b>DoS</b> (Denial of Service)</td><td>Overwhelms a system's resources so it cannot respond to service requests</td><td>A script sends millions of requests to the registration server on enrollment day</td></tr>
<tr><td><b>DDoS</b> (Distributed DoS)</td><td>Launched from <b>many other host machines</b> infected by malicious software</td><td>Thousands of hacked home cameras flood a bank's website at the same time</td></tr>
<tr><td><b>Man-in-the-middle (MitM)</b></td><td>The hacker <b>inserts itself between a client and a server</b>. In HTTP, the target is the <b>TCP connection</b> between them</td><td>A fake café Wi-Fi hotspot relays your traffic and reads it on the way</td></tr>
<tr><td><b>Zero-day exploit</b></td><td>Exploiting a vulnerability when it is <b>new and recently announced, before a patch</b> is released or applied (no solution exists yet). Needs constant monitoring, proactive detection, agile threat management</td><td>A browser flaw is published Monday; attackers use it Tuesday; the patch arrives Friday</td></tr>
<tr><td><b>Sniffing</b></td><td>Like eavesdropping. Attackers examine <b>all network traffic passing through their NIC</b>, whether or not it is addressed to them. Done with software, hardware, or both</td><td>Wireshark on a shared network captures other users' unencrypted logins</td></tr>
<tr><td><b>Spoofing</b></td><td>An <b>impersonation</b> attack that takes advantage of a <b>trusted relationship between two systems</b>: if two systems accept each other's authentication, a user logged into one may not be re-authenticated on the other</td><td>An attacker fakes the IP address of a trusted internal server</td></tr>
<tr><td><b>Keyboard logging</b></td><td>A program (software) or a device physically attached (hardware) that records keystrokes. Often configured to <b>email the log file</b>, revealing usernames, passwords, websites visited</td><td>A USB device between a library PC's keyboard and computer</td></tr>
</table></div>
<div class="trap"><b>DoS vs DDoS.</b> The difference is the number of sources. DDoS comes from <b>many</b> machines infected with malware (usually a botnet, see the next lesson).</div>
<div class="trap"><b>Sniffing vs MitM.</b> A sniffer just <b>listens</b> to traffic passing its NIC (passive). A MitM <b>sits between</b> client and server and can read <b>and change</b> the traffic.</div>
<div class="trap"><b>Spoofing's keyword is "trusted relationship".</b> Masquerade is the general active-attack category; spoofing on this slide specifically abuses the trust between two systems.</div>`,
      quiz: [
        { id: 'c4l2q1', l: 'c4l2', q: 'An attack overwhelms a web server from thousands of malware-infected home devices at once. What is it?',
          o: [['DDoS', 'Correct. Many infected hosts.'], ['DoS', 'DoS comes from one source; many infected hosts make it distributed.'], ['Sniffing', 'Sniffing reads traffic.'], ['Zero-day exploit', 'Not about a new unpatched flaw.']],
          k: 'Many infected hosts → DDoS.' },
        { id: 'c4l2q2', l: 'c4l2', q: 'In an HTTP transaction, what is the target of a man-in-the-middle attack according to the slide?',
          o: [['The TCP connection between client and server', 'Correct.'], ['The database server\'s hard disk', 'Not the target.'], ['The user\'s keyboard', 'That is keylogging.'], ['The DNS cache of the browser', 'Not on the slide.']],
          k: 'TCP connection.' },
        { id: 'c4l2q3', l: 'c4l2', q: 'A vulnerability is announced on Monday, and attackers use it before any patch exists. What is this called?',
          o: [['A zero-day exploit', 'Correct.'], ['A replay attack', 'Replay resends old messages.'], ['Spoofing', 'Impersonation.'], ['A bug bar', 'Chapter 3 quality gate.']],
          k: 'No patch yet → zero-day.' },
        { id: 'c4l2q4', l: 'c4l2', q: 'An attacker logged into System A reaches System B without logging in again, because B accepts A\'s authentication. Which attack exploits this?',
          o: [['Spoofing', 'Correct. It abuses the trusted relationship between two systems.'], ['Sniffing', 'Sniffing reads traffic.'], ['DoS', 'Not about availability.'], ['Keyboard logging', 'Not about keystrokes.']],
          k: 'Trusted relationship → spoofing.' },
        { id: 'c4l2q5', l: 'c4l2', q: 'Which statement about sniffing is correct?',
          o: [['The attacker examines all traffic passing through their NIC, whether or not it is addressed to them', 'Correct.'], ['It only works on traffic addressed to the attacker', 'The opposite.'], ['It requires changing the packets', 'That would be active.'], ['It can only be done with hardware', 'Software, hardware, or both.']],
          k: 'All traffic through the NIC.' },
        { id: 'c4l2q6', l: 'c4l2', q: 'How do criminals usually collect the data from a software keylogger, according to the slide?',
          o: [['The keylogger is configured to email the log file', 'Correct.'], ['They read it from the screen', 'Not on the slide.'], ['It is sent over a DDoS botnet', 'Not on the slide.'], ['It is printed by the local printer', 'Not on the slide.']],
          k: 'Emails the log.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l3',
      t: 'Malware Types and Symptoms',
      src: 'Slides 13-16',
      body: `
<p><b>Malware</b> (malicious software) is any code that can be used to <b>steal data, bypass access controls, cause harm to, or compromise a system</b>. Criminals target users' end devices by installing it.</p>
<div class="tbl"><table>
<tr><th>Type</th><th>Key facts from the slides</th></tr>
<tr><td><b>Virus</b></td><td>Malicious executable code <b>attached to another executable</b> (such as a legitimate program). Most <b>require end-user initiation</b>, and can activate at a specific time or date</td></tr>
<tr><td><b>Worm</b></td><td><b>Replicates by independently exploiting vulnerabilities</b> in networks. Usually <b>slows down networks</b>. Runs <b>by itself</b>; after the initial infection, no user participation is needed</td></tr>
<tr><td><b>Ransomware</b></td><td>Holds a computer system or its data <b>captive until a payment</b> is made. Usually <b>encrypts</b> data with a key unknown to the user</td></tr>
<tr><td><b>Rootkit / backdoor</b></td><td>Code introduced by a criminal who compromised a system, used to <b>access the computer remotely</b>. The backdoor <b>bypasses normal authentication</b>. A <b>rootkit modifies the operating system</b> to create a backdoor</td></tr>
<tr><td><b>Bot</b></td><td>From "robot": malware that <b>automatically performs actions</b>, usually online. Most bots are harmless; malicious ones form <b>botnets</b>: many Internet-connected devices each running bots. Botnets are used for <b>DDoS</b>, stealing data, sending spam, and accessing the device and its connection</td></tr>
</table></div>
<div class="trap"><b>Virus vs worm: the host question.</b> A virus needs a <b>host program</b> and usually needs the user to run it. A worm runs <b>by itself</b> and spreads through network vulnerabilities without user help.</div>
<div class="ex"><b>Worm example.</b> WannaCry (2017) spread from computer to computer through a Windows network vulnerability, with nobody clicking anything, then encrypted files and demanded payment. It was both a worm (how it spread) and ransomware (what it did).</div>

<h4>Malware symptoms</h4>
<p>Increase in CPU usage · Decrease in computer speed · Computer freezes or crashes often · Decrease in web browsing speed · Unexplainable network connection problems · Files are modified · Files are deleted · Unknown files, programs, or desktop icons · Unknown processes running · Programs turning off or reconfiguring themselves · Email being sent without the user's knowledge or consent</p>
<div class="trap"><b>"Which is NOT a symptom" questions.</b> Every listed symptom is something going <i>wrong</i>: more CPU, less speed, crashes, changed files. An option like "CPU usage decreases" or "the computer becomes faster" is not a symptom.</div>`,
      quiz: [
        { id: 'c4l3q1', l: 'c4l3', q: 'Which malware spreads by independently exploiting network vulnerabilities and needs no user participation after the initial infection?',
          o: [['Worm', 'Correct.'], ['Virus', 'Needs a host program and usually user initiation.'], ['Ransomware', 'Defined by what it does (holds data for payment), not how it spreads.'], ['Keylogger', 'Records keystrokes.']],
          k: 'Runs by itself → worm.' },
        { id: 'c4l3q2', l: 'c4l3', q: 'Which malware is attached to a legitimate program and usually requires the user to run it?',
          o: [['Virus', 'Correct.'], ['Worm', 'Worms run by themselves.'], ['Bot', 'Bots perform automatic actions.'], ['Rootkit', 'Modifies the OS for a backdoor.']],
          k: 'Host program → virus.' },
        { id: 'c4l3q3', l: 'c4l3', q: 'A hospital\'s files are suddenly unreadable, and a message demands Bitcoin for the decryption key. What is this?',
          o: [['Ransomware', 'Correct.'], ['Spyware', 'Spyware collects information secretly.'], ['A worm only', 'The spreading method is unknown; the behavior is ransomware.'], ['Spam', 'Unsolicited email.']],
          k: 'Encrypt + pay → ransomware.' },
        { id: 'c4l3q4', l: 'c4l3', q: 'Which malware modifies the operating system to create a backdoor for remote access?',
          o: [['Rootkit', 'Correct.'], ['Virus', 'Attaches to programs.'], ['Bot', 'Automates actions.'], ['Spam', 'Email.']],
          k: 'Modifies OS → rootkit.' },
        { id: 'c4l3q5', l: 'c4l3', q: 'Which of the following is NOT listed as a malware symptom?',
          o: [['CPU usage decreases noticeably', 'Correct. The symptom is an increase in CPU usage.'], ['Email is sent without the user\'s knowledge', 'Listed.'], ['Unknown processes are running', 'Listed.'], ['Programs reconfigure themselves', 'Listed.']],
          k: 'Symptoms = things getting worse.' },
        { id: 'c4l3q6', l: 'c4l3', q: 'What can botnets be used for, according to the slide?',
          o: [['DDoS attacks, stealing data, sending spam, and accessing the device and its connection', 'Correct.'], ['Only for harmless automation such as chat bots', 'Malicious botnets do harm.'], ['Only for encrypting files for ransom', 'That is ransomware.'], ['Only for recording keystrokes', 'That is a keylogger.']],
          k: 'DDoS, data theft, spam, access.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l4',
      t: 'Email and Browser Attacks',
      src: 'Slides 17-19',
      body: `
<p>Email is a universal service used by billions, which makes it a <b>major vulnerability</b> for users and organizations.</p>
<div class="tbl"><table>
<tr><th>Attack</th><th>Slide definition</th></tr>
<tr><td><b>Spam</b></td><td>Junk mail: <b>unsolicited email</b>. Usually advertising, but it can carry harmful links, malware, or deceptive content</td></tr>
<tr><td><b>Spyware</b></td><td>Software that lets a criminal <b>obtain information about a user's computer activities</b>. Often includes activity trackers, keystroke collection, and data capture. Often <b>modifies security settings</b> to get past protections</td></tr>
<tr><td><b>Phishing</b></td><td>A form of <b>fraud</b>: email, IM, or social media used to gather information (credentials, account details) by <b>pretending to be a reputable entity or person</b>. The intent is to trick the recipient into installing malware or sharing personal or financial information</td></tr>
<tr><td><b>Spear phishing</b></td><td>A <b>highly targeted</b> phishing attack: <b>customized emails to a specific person</b>. The difference from phishing is primarily <b>targeting</b></td></tr>
</table></div>
<div class="two">
<div class="card"><h5>Phishing</h5><p>"Dear customer, your bank account is locked. Click here to verify." Sent to 50,000 addresses.</p></div>
<div class="card"><h5>Spear phishing</h5><p>"Hi Rana, as we discussed in Tuesday's finance meeting, please approve the attached invoice from Al-Noor Supplies before 3 pm. — Khaled (CFO)". Sent to one person, using real names and context.</p></div>
</div>
<div class="trap"><b>Both use email.</b> "Spear phishing uses email but phishing does not" is wrong. The difference is targeting: generic mass message vs customized message to one person.</div>`,
      quiz: [
        { id: 'c4l4q1', l: 'c4l4', q: 'What is the main difference between phishing and spear phishing?',
          o: [['Targeting: spear phishing sends customized emails to a specific person', 'Correct.'], ['Spear phishing uses phone calls instead of email', 'Both use email.'], ['Phishing installs malware; spear phishing never does', 'Both can.'], ['Spear phishing is legal penetration testing', 'It is an attack.']],
          k: 'Targeting.' },
        { id: 'c4l4q2', l: 'c4l4', q: 'Software that tracks a user\'s activity, collects keystrokes, and often changes security settings to avoid detection is:',
          o: [['Spyware', 'Correct.'], ['Spam', 'Unsolicited email.'], ['Ransomware', 'Holds data for payment.'], ['A worm', 'Self-spreading.']],
          k: 'Tracks activity → spyware.' },
        { id: 'c4l4q3', l: 'c4l4', q: 'An email pretending to be from a university IT department asks all students to "re-enter your password to keep your account active". What is this?',
          o: [['Phishing', 'Correct. A fraudulent email disguised as a trusted source, sent broadly.'], ['Spear phishing', 'It is sent to all students, not customized for one person.'], ['Spam advertising', 'It is fraud aimed at credentials.'], ['Spoofing between trusted systems', 'Not about two systems trusting each other.']],
          k: 'Generic + fake trusted source → phishing.' },
        { id: 'c4l4q4', l: 'c4l4', q: 'Which statement about spam is correct according to the slide?',
          o: [['It is unsolicited email, usually advertising, but it can carry harmful links or malware', 'Correct.'], ['It is always harmless advertising', 'It can be harmful.'], ['It is a targeted email to one person', 'That is spear phishing.'], ['It only spreads through USB devices', 'It is email.']],
          k: 'Unsolicited; may be harmful.' },
        { id: 'c4l4q5', l: 'c4l4', q: 'What is the intent of a phishing message, according to the slide?',
          o: [['To trick the recipient into installing malware or sharing personal or financial information', 'Correct.'], ['To slow down the network', 'That is a worm symptom.'], ['To encrypt the recipient\'s files', 'That is ransomware.'], ['To advertise a product', 'That is ordinary spam.']],
          k: 'Malware or information.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l5',
      t: 'Types of Attack Surfaces',
      src: 'Slides 21-22',
      body: `
<p>Chapter 1 defined the attack surface as all the points where an attacker could get in or take data out. This chapter divides it into four types:</p>
<div class="tbl"><table>
<tr><th>Type</th><th>What it covers</th><th>Example</th></tr>
<tr><td><b>Digital</b></td><td>External vulnerabilities <b>accessible through the Internet</b>: system access points, websites, ports, and services</td><td>An open database port (3306) reachable from the Internet</td></tr>
<tr><td><b>Physical</b></td><td>Access points into the company's <b>hardware</b>, on-premises and connecting from outside. Also <b>malicious insiders</b>: a rogue employee sharing data or allowing unauthorized entry</td><td>An employee lets a stranger into the server room; a stolen company laptop</td></tr>
<tr><td><b>Social engineering</b></td><td>Uses <b>psychology</b> to convince users to expose sensitive data or passwords: phishing, or sharing infected files with an employee</td><td>A caller pretending to be IT asks for a password</td></tr>
<tr><td><b>Artificial Intelligence (AI)</b></td><td>Uses machine learning to expose weaknesses companies never anticipated. These attacks <b>can't be patched like traditional software</b>. An attacker <b>doesn't need credentials</b>: presenting <b>harmful data</b> is enough to manipulate the AI. Experts claim hacking AI systems is even <b>easier</b> than conventional IT</td><td>Stickers on a stop sign make a self-driving car read it as a speed-limit sign</td></tr>
</table></div>
<div class="trap"><b>Rogue employee = physical.</b> On this slide, malicious insider threats are listed under the <b>physical</b> attack surface, not under social engineering. Social engineering is about tricking someone, not someone who is already malicious.</div>`,
      quiz: [
        { id: 'c4l5q1', l: 'c4l5', q: 'Open ports, websites, and services reachable from the Internet belong to which attack surface?',
          o: [['Digital', 'Correct.'], ['Physical', 'Hardware access points.'], ['Social engineering', 'Psychology.'], ['AI', 'Machine-learning systems.']],
          k: 'Internet-facing → digital.' },
        { id: 'c4l5q2', l: 'c4l5', q: 'According to the slide, a rogue employee sharing data outside the organization is part of which attack surface?',
          o: [['Physical', 'Correct. The slide lists malicious insider threats under physical.'], ['Social engineering', 'Social engineering tricks people; the insider is already malicious.'], ['Digital', 'Digital covers Internet-facing points.'], ['AI', 'Not related.']],
          k: 'Insider → physical (on this slide).' },
        { id: 'c4l5q3', l: 'c4l5', q: 'Why is the AI attack surface described as harder to protect?',
          o: [['Its attacks cannot be patched like traditional software, and the attacker only needs to present harmful data', 'Correct.'], ['AI systems always run on physical hardware', 'Not the reason.'], ['AI systems have no Internet access', 'Not the reason.'], ['AI attacks require stolen credentials', 'The slide says no credentials are needed.']],
          k: 'Unpatchable + harmful data.' },
        { id: 'c4l5q4', l: 'c4l5', q: 'An attacker emails an employee a "salary update" spreadsheet that contains malware. Which attack surface is being used?',
          o: [['Social engineering', 'Correct. Psychology plus sharing an infected file.'], ['Physical', 'No hardware access.'], ['AI', 'No machine learning.'], ['None; email is not an attack surface', 'It is part of social engineering.']],
          k: 'Tricking a person → social engineering.' },
        { id: 'c4l5q5', l: 'c4l5', q: 'Which statement about the AI attack surface appears on the slide?',
          o: [['Experts claim hacking AI systems is even easier than accessing conventional IT systems', 'Correct.'], ['AI systems are immune to manipulation by data', 'The opposite.'], ['AI attacks are the same as traditional SQL injection', 'Not on the slide.'], ['AI systems are protected by firewalls alone', 'Not on the slide.']],
          k: 'Easier than conventional IT.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l6',
      t: 'The CIA Triad and AAA',
      src: 'Slides 24-28',
      body: `
<p>The <b>CIA triad</b> is a security model developed to help people think about the parts of IT security. Securing the <b>confidentiality, integrity, and availability</b> of an organization's digital assets against internal or external threats is the primary objective of any organization.</p>
<div class="tbl"><table>
<tr><th>Goal</th><th>Meaning</th><th>Standard measures on the slide</th></tr>
<tr><td><b>Confidentiality</b></td><td>Prevent <b>disclosure</b> of data to unauthorized parties (people, resources, processes). Also keep the identity of authorized parties private and anonymous. Often compromised by cracking poorly encrypted data, <b>MitM</b> attacks, and disclosing sensitive data</td><td>Data encryption · two-factor authentication · biometric verification · security tokens · access control lists · file permissions</td></tr>
<tr><td><b>Integrity</b></td><td>Protect information from <b>modification</b> by unauthorized parties: accuracy, consistency, and trustworthiness of data over its whole life cycle. Methods: <b>hashing</b> and <b>data validation</b></td><td>Cryptographic checksums · file permissions · data backups · uninterruptible power supplies</td></tr>
<tr><td><b>Availability</b></td><td>Authorized parties can <b>access</b> the information <b>when needed</b>. Attackers and system failures can prevent access</td><td>Backups to external drives · firewalls · backup power supplies · data redundancy · OS and system updates</td></tr>
</table></div>
<div class="ex"><b>One hospital, three goals.</b> A nurse reads a patient file she is not assigned to: <b>confidentiality</b> broken. Someone changes a blood type from A+ to B+: <b>integrity</b> broken. Ransomware locks the system during an emergency: <b>availability</b> broken.</div>
<div class="trap"><b>Integrity is not always required.</b> The slide's example: <b>Facebook does not verify</b> the data users post on their profiles. Some organizations do not care about integrity for some data.</div>
<div class="trap"><b>Measures that appear twice.</b> <b>File permissions</b> appear under both confidentiality and integrity. Backups appear under integrity (data backups) and availability (backups to external drives). Read the question's goal carefully.</div>

<h4>Controlling access: AAA</h4>
<p>Access control prevents unauthorized access. <b>AAA</b> means three security services:</p>
<div class="tbl"><table>
<tr><th>Service</th><th>Question it answers</th><th>Slide definition</th></tr>
<tr><td><b>Authentication</b></td><td>Who are you?</td><td>Verifies the identity of a user (username or ID)</td></tr>
<tr><td><b>Authorization</b></td><td>What can you do?</td><td>Which resources users can access, which operations they can perform, and <b>when</b> they can access a resource</td></tr>
<tr><td><b>Accounting</b></td><td>What did you do?</td><td>Tracks what users do: what they access, how long, and any changes made</td></tr>
</table></div>
<div class="ex"><b>AAA at a university portal.</b> You log in with your student ID and password (authentication). You can view your own grades but not edit them, and registration is open only during the registration week (authorization). The system logs that you viewed your transcript at 10:42 for 3 minutes (accounting).</div>`,
      quiz: [
        { id: 'c4l6q1', l: 'c4l6', q: 'A database administrator secretly changes his own salary in the payroll table. Which CIA goal is violated?',
          o: [['Integrity', 'Correct. Unauthorized modification.'], ['Confidentiality', 'Nothing was disclosed.'], ['Availability', 'The data is still accessible.'], ['Accounting', 'Accounting is part of AAA, not CIA.']],
          k: 'Unauthorized change → integrity.' },
        { id: 'c4l6q2', l: 'c4l6', q: 'Which of the following is listed as a measure for availability?',
          o: [['Data redundancy', 'Correct.'], ['Biometric verification', 'Confidentiality.'], ['Cryptographic checksums', 'Integrity.'], ['Hashing', 'Integrity.']],
          k: 'Redundancy → availability.' },
        { id: 'c4l6q3', l: 'c4l6', q: 'Which methods does the slide name for ensuring data integrity?',
          o: [['Hashing and data validation', 'Correct.'], ['Encryption and two-factor authentication', 'Confidentiality.'], ['Firewalls and OS updates', 'Availability.'], ['Accounting and authorization', 'AAA services.']],
          k: 'Hashing + validation.' },
        { id: 'c4l6q4', l: 'c4l6', q: 'Which AAA service can control when a user has access to a specific resource?',
          o: [['Authorization', 'Correct.'], ['Authentication', 'Verifies identity only.'], ['Accounting', 'Records actions.'], ['Availability', 'A CIA goal, not AAA.']],
          k: 'What + when → authorization.' },
        { id: 'c4l6q5', l: 'c4l6', q: 'A system records how long each user stayed connected and which files they changed. Which AAA service is this?',
          o: [['Accounting', 'Correct.'], ['Authorization', 'Decides permissions.'], ['Authentication', 'Verifies identity.'], ['Integrity', 'A CIA goal.']],
          k: 'Tracking → accounting.' },
        { id: 'c4l6q6', l: 'c4l6', q: 'Which organization does the slide use as an example of not caring about integrity?',
          o: [['Facebook, which does not verify data users post on their profile', 'Correct.'], ['Banks, which do not verify transfers', 'Not on the slide, and false.'], ['Hospitals, which do not verify patient records', 'Not on the slide.'], ['Microsoft, which does not verify updates', 'Not on the slide.']],
          k: 'Facebook profile data.' },
        { id: 'c4l6q7', l: 'c4l6', q: 'Which attack does the slide name as a common way confidentiality is compromised?',
          o: [['Man-in-the-middle (MITM)', 'Correct, along with cracking poorly encrypted data.'], ['DDoS', 'DDoS hits availability.'], ['Ransomware', 'Mainly availability.'], ['Power failure', 'Availability.']],
          k: 'MITM → confidentiality.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l7',
      t: 'The Cybersecurity Cube',
      src: 'Slides 30-32',
      body: `
<p>The <b>Cybersecurity Cube</b> (sometimes called the McCumber cube) has <b>three dimensions</b> and looks somewhat like a Rubik's cube. Each dimension answers a different question.</p>
<div class="tbl"><table>
<tr><th>Dimension</th><th>Question</th><th>Its three parts</th></tr>
<tr><td><b>1st: Principles / goals</b></td><td>What do we protect?</td><td>Confidentiality · Integrity · Availability</td></tr>
<tr><td><b>2nd: States of data</b></td><td>Where is the data?</td><td>At rest (storage) · In transit · In process</td></tr>
<tr><td><b>3rd: Powers (safeguards)</b></td><td>What do we protect it with?</td><td>Technologies · Policies and practices · People</td></tr>
</table></div>
<ul>
<li><b>Technologies</b>: devices and products available to protect systems and fend off cybercriminals.</li>
<li><b>Policies and practices</b>: procedures and guidelines that enable people to stay safe and follow good practices.</li>
<li><b>People</b>: aware and knowledgeable about their world and the dangers that threaten it.</li>
</ul>
<div class="ex"><b>Placing a control in the cube.</b> "Encrypt the laptop's hard disk" = confidentiality × data at rest × technology. "Teach staff not to send patient files over WhatsApp" = confidentiality × data in transit × people. "Every database change must be approved by two people" = integrity × data in process × policies and practices.</div>
<div class="trap"><b>Data in process.</b> Data that is being used right now, in memory or being computed. It is the third state, often forgotten next to "at rest" and "in transit".</div>`,
      quiz: [
        { id: 'c4l7q1', l: 'c4l7', q: 'What does the second dimension of the cybersecurity cube describe?',
          o: [['The states of data: at rest, in transit, in process', 'Correct.'], ['The CIA principles', 'First dimension.'], ['Technologies, policies, and people', 'Third dimension.'], ['Authentication, authorization, and accounting', 'AAA, not the cube.']],
          k: '2nd = data states.' },
        { id: 'c4l7q2', l: 'c4l7', q: 'A company runs a monthly security awareness session for all staff. Which safeguard of the third dimension is this?',
          o: [['People', 'Correct. Making people aware and knowledgeable.'], ['Technologies', 'Devices and products.'], ['Policies and practices', 'Close, but the session builds awareness in people.'], ['Data in process', 'That is a data state.']],
          k: 'Awareness → people.' },
        { id: 'c4l7q3', l: 'c4l7', q: 'A file being uploaded from a phone to a cloud server is in which data state?',
          o: [['In transit', 'Correct.'], ['At rest', 'At rest means stored.'], ['In process', 'Being computed or used.'], ['None; files have no state', 'All data has a state.']],
          k: 'Moving → in transit.' },
        { id: 'c4l7q4', l: 'c4l7', q: 'Which item belongs to the "policies and practices" safeguard?',
          o: [['A written procedure that requires changing default passwords before deployment', 'Correct.'], ['A firewall appliance', 'Technology.'], ['An employee trained to spot phishing', 'People.'], ['Encrypted backups on disk', 'Technology, at rest.']],
          k: 'Procedures and guidelines.' },
        { id: 'c4l7q5', l: 'c4l7', q: 'How many dimensions does the cybersecurity cube have?',
          o: [['Three', 'Correct.'], ['Two', 'There are three.'], ['Four', 'There are three.'], ['Six', 'Six faces, but three dimensions.']],
          k: 'Three dimensions.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l8',
      t: 'Attack Tools',
      src: 'Slides 34-36',
      body: `
<p>To exploit a vulnerability, a threat actor needs a <b>technique or tool</b>. Four facts from the introduction slide:</p>
<ul>
<li>Attack tools have become more <b>sophisticated and highly automated</b>.</li>
<li>New tools <b>require less technical knowledge</b> to use.</li>
<li>Many network <b>penetration testing tools</b>, built to validate security, can also be used by threat actors.</li>
<li>Most tools are <b>UNIX or Linux based</b>, so a security professional should have a strong UNIX/Linux background.</li>
</ul>
<div class="tbl"><table>
<tr><th>Category</th><th>Purpose</th><th>Examples</th></tr>
<tr><td>Password crackers</td><td>Crack or recover passwords</td><td>John the Ripper, Ophcrack</td></tr>
<tr><td>Wireless hacking tools</td><td>Hack into a wireless network to detect vulnerabilities</td><td>Aircrack-ng, Kismet</td></tr>
<tr><td>Network scanning and hacking tools</td><td>Probe devices, servers, and hosts for <b>open TCP or UDP ports</b></td><td>Nmap, SuperScan</td></tr>
<tr><td>Packet crafting tools</td><td>Probe and test a <b>firewall's robustness</b></td><td>Hping, Scapy</td></tr>
<tr><td>Packet sniffers</td><td>Capture and analyze packets in Ethernet LANs or WLANs</td><td>Wireshark, Tcpdump</td></tr>
<tr><td>Rootkit detectors</td><td>Directory and file integrity checker used by white hats to detect installed rootkits</td><td>AIDE, Netfilter</td></tr>
<tr><td>Fuzzers to search vulnerabilities</td><td>Used by threat actors to discover a system's security vulnerabilities</td><td>Skipfish, Wapiti</td></tr>
<tr><td>Forensic tools</td><td>Used by white hats to sniff out any trace of evidence in a computer system</td><td>Sleuth Kit, Helix</td></tr>
<tr><td>Debuggers</td><td>Black hats reverse engineer binaries to write exploits; white hats analyze malware</td><td>GDB, WinDbg</td></tr>
<tr><td>Hacking operating systems</td><td>Preloaded with hacking tools</td><td>Kali Linux, SELinux</td></tr>
<tr><td>Encryption tools</td><td>Encode data to prevent unauthorized access</td><td>VeraCrypt, CipherShed</td></tr>
<tr><td>Vulnerability exploitation tools</td><td>Identify whether a remote host is vulnerable to an attack</td><td>Metasploit, Core Impact</td></tr>
<tr><td>Vulnerability scanners</td><td>Scan a network or system for open ports and known vulnerabilities; scan VMs, BYOD devices, client databases</td><td>Nipper, Secunia PSI</td></tr>
</table></div>
<div class="trap"><b>Close pairs.</b> Network scanners (Nmap) look for <b>open ports</b>. Packet crafting tools (Hping, Scapy) test a <b>firewall</b>. Packet sniffers (Wireshark) <b>capture</b> traffic. Exploitation tools (Metasploit) check whether a host <b>is vulnerable to an attack</b>.</div>
<div class="note">Learn at least one example per category. Questions usually give a tool name and ask for its category, or the reverse.</div>`,
      quiz: [
        { id: 'c4l8q1', l: 'c4l8', q: 'Nmap belongs to which category?',
          o: [['Network scanning and hacking tools', 'Correct. Probes for open TCP/UDP ports.'], ['Packet sniffers', 'Wireshark, Tcpdump.'], ['Packet crafting tools', 'Hping, Scapy.'], ['Password crackers', 'John the Ripper, Ophcrack.']],
          k: 'Nmap → port scanning.' },
        { id: 'c4l8q2', l: 'c4l8', q: 'Which tool captures and analyzes packets on Ethernet LANs and WLANs?',
          o: [['Wireshark', 'Correct.'], ['Metasploit', 'Exploitation.'], ['John the Ripper', 'Password cracker.'], ['VeraCrypt', 'Encryption.']],
          k: 'Wireshark → sniffer.' },
        { id: 'c4l8q3', l: 'c4l8', q: 'Hping and Scapy are used to:',
          o: [['Probe and test a firewall\'s robustness', 'Correct. Packet crafting tools.'], ['Detect installed rootkits', 'AIDE.'], ['Crack passwords', 'John the Ripper.'], ['Collect forensic evidence', 'Sleuth Kit.']],
          k: 'Packet crafting → firewall testing.' },
        { id: 'c4l8q4', l: 'c4l8', q: 'Which statement about modern attack tools is on the slide?',
          o: [['They are more sophisticated and automated and require less technical knowledge', 'Correct.'], ['They require more knowledge than before', 'The opposite.'], ['They are mostly Windows-based', 'Mostly UNIX/Linux.'], ['Penetration testing tools cannot be used by attackers', 'Many can.']],
          k: 'Easier + more automated.' },
        { id: 'c4l8q5', l: 'c4l8', q: 'Debuggers such as GDB and WinDbg are used by:',
          o: [['Black hats to reverse engineer binaries for exploits, and white hats to analyze malware', 'Correct.'], ['Only white hats to detect rootkits', 'That is AIDE.'], ['Only black hats to crack Wi-Fi', 'That is Aircrack-ng.'], ['Only system administrators to encrypt disks', 'Encryption tools.']],
          k: 'Both sides use debuggers.' },
        { id: 'c4l8q6', l: 'c4l8', q: 'Which tool identifies whether a remote host is vulnerable to a security attack?',
          o: [['Metasploit', 'Correct. Vulnerability exploitation tool.'], ['Kismet', 'Wireless.'], ['Tcpdump', 'Sniffer.'], ['Sleuth Kit', 'Forensics.']],
          k: 'Metasploit → exploitation.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l9',
      t: 'Least Privilege and PIM',
      src: 'Slides 38-39',
      body: `
<p>The <b>principle of least privilege</b> means <b>each part of a system has only the privileges needed for its function</b>. Even if an attacker gains access to one part, they get only <b>limited access</b> to the whole system.</p>
<div class="ex"><b>Slide examples (Linux).</b> When a user creates a file in their home directory, the OS grants only <b>read and write</b> access. When you create a script, it gets the least privileges required; to get more than read-write (for example, execute), you must take <b>explicit steps</b> (such as <code>chmod +x</code>). This protects the computer from viruses and malware.</div>
<div class="ex"><b>Web app example.</b> The app's database account can SELECT and INSERT on its own tables only. If an attacker finds a SQL injection, they cannot DROP tables or read other databases, because the account was never given those rights.</div>

<h4>How to implement least privilege</h4>
<ul>
<li>Secure local privileged accounts and groups in <b>Active Directory</b>.</li>
<li>Implement robust authentication controls (<b>multi-factor authentication</b>).</li>
<li>Develop a <b>Privileged Identity Management (PIM)</b>.</li>
</ul>
<p><b>PIM</b> grants accounts <b>temporary</b> rights and permissions needed to perform a task, instead of leaving privileges <b>permanently</b> attached. PIM should provide one or more of:</p>
<p>Time-bound restrictions on privileged credentials · One-time-use credentials · Regular auditing of access permissions · Workflow-generated granting of privilege, with monitoring and reporting, and <b>automatic removal</b> when the task is done or the time expires · Replacing <b>hard-coded credentials</b> in scripts with <b>APIs</b></p>
<div class="ex"><b>PIM in practice.</b> A support engineer requests admin rights to fix a server. A manager approves (workflow), the rights last 2 hours (time-bound), everything is logged (monitoring), and the rights disappear automatically after 2 hours.</div>`,
      quiz: [
        { id: 'c4l9q1', l: 'c4l9', q: 'What does the principle of least privilege mean?',
          o: [['Each part of a system has only the privileges needed for its function', 'Correct.'], ['Users get the privileges of the least experienced administrator', 'Not the definition.'], ['Only one user may have privileges at a time', 'Not the definition.'], ['Privileges are removed from all users after login', 'Not the definition.']],
          k: 'Only what is needed.' },
        { id: 'c4l9q2', l: 'c4l9', q: 'What is the main idea of Privileged Identity Management (PIM)?',
          o: [['Grant temporary rights for a task instead of leaving privileges permanently attached', 'Correct.'], ['Give every administrator permanent full rights', 'The opposite.'], ['Store passwords in scripts so admins do not forget them', 'PIM replaces hard-coded credentials.'], ['Remove the need for authentication', 'Not the idea.']],
          k: 'Temporary privilege.' },
        { id: 'c4l9q3', l: 'c4l9', q: 'Which of the following is NOT a PIM feature listed on the slide?',
          o: [['Permanent administrator rights for all IT staff', 'Correct. PIM avoids permanent privileges.'], ['One-time-use credentials', 'Listed.'], ['Time-bound restrictions on privileged credentials', 'Listed.'], ['Replacing hard-coded credentials in scripts with APIs', 'Listed.']],
          k: 'No permanent privilege.' },
        { id: 'c4l9q4', l: 'c4l9', q: 'On Linux, a new script gets only read-write access, and the user must take explicit steps to make it executable. Which principle is this?',
          o: [['Least privilege', 'Correct, the slide\'s example.'], ['Defense in depth', 'Multiple layers.'], ['Fail securely', 'About errors.'], ['Accounting', 'About tracking actions.']],
          k: 'Minimum by default.' },
        { id: 'c4l9q5', l: 'c4l9', q: 'Which item appears in the list of ways to implement least privilege?',
          o: [['Implementing robust authentication controls such as multi-factor authentication', 'Correct.'], ['Disabling all logging to save storage', 'Not listed.'], ['Giving every service the root account', 'The opposite.'], ['Using DDoS protection', 'Availability, not least privilege.']],
          k: 'AD accounts, MFA, PIM.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c4l10',
      t: 'OWASP and the OWASP Top 10',
      src: 'Slides 41-45',
      body: `
<p><b>OWASP</b> (Open Web Application Security Project) is a <b>nonprofit foundation</b> that works to improve the security of software. Developers recognize it globally as the <b>first step towards more secure coding</b>. Its Top 10 document outlines the <b>10 most critical</b> web application security concerns, determined by security experts worldwide from data contributed by many organizations, and it is <b>continuously updated</b>.</p>
<div class="tbl"><table>
<tr><th>#</th><th>Risk</th><th>Slide description</th><th>Example</th></tr>
<tr><td>1</td><td><b>Broken Access Control</b></td><td>Violating least privilege, or bypassing access checks by <b>modifying the URL</b>, leads to unauthorized modification or acting outside the user's limits</td><td>Changing <code>/account?id=12</code> to <code>id=13</code> shows another user</td></tr>
<tr><td>2</td><td><b>Cryptographic Failures</b></td><td>Weak keys, cryptographic, hash, or protocol algorithms let attackers decrypt information or monitor traffic</td><td>Passwords stored with MD5</td></tr>
<tr><td>3</td><td><b>Injection</b></td><td>Input not correctly checked before being sent to back-end database servers may modify or delete stored data</td><td>SQL injection in a search box</td></tr>
<tr><td>4</td><td><b>Insecure Design</b></td><td>Not considering a secure development lifecycle leads to design flaws (missing or ineffective control design)</td><td>No limit on password reset attempts, by design</td></tr>
<tr><td>5</td><td><b>Security Misconfiguration</b></td><td>Enabling unnecessary features or revealing <b>stack trace errors</b> exposes sensitive information</td><td>A production error page showing the SQL query and file paths</td></tr>
<tr><td>6</td><td><b>Vulnerable and Outdated Components</b></td><td>Unsupported or out-of-date systems (DBMS, APIs, libraries)</td><td>An old Log4j version</td></tr>
<tr><td>7</td><td><b>Identification and Authentication Failures</b></td><td>Weaknesses that allow automated attacks such as <b>credential stuffing</b> or <b>brute force</b></td><td>No lockout or rate limit on login</td></tr>
<tr><td>8</td><td><b>Software and Data Integrity Failures</b></td><td>Code that does not protect against integrity violations from <b>untrusted sources</b>: unauthorized access, malicious code, system compromise</td><td>Auto-updating from an unsigned download</td></tr>
<tr><td>9</td><td><b>Security Logging and Monitoring Failures</b></td><td>Insufficient logging, detection, monitoring, and response: <b>breaches cannot be detected</b></td><td>No log of failed logins</td></tr>
<tr><td>10</td><td><b>Server-Side Request Forgery (SSRF)</b></td><td>Fetching a remote resource <b>without validating the URL</b> lets attackers make the app send crafted requests to unexpected destinations, even behind a firewall</td><td>"Import image from URL" used to read <code>http://localhost/admin</code></td></tr>
</table></div>
<div class="trap"><b>Insecure design vs misconfiguration.</b> Insecure design is a flaw in the <b>design</b> (Chapter 1's "missing or ineffective control design"). Misconfiguration is a good design <b>set up badly</b>: debug features left on, stack traces shown.</div>
<div class="trap"><b>Number 1 is Broken Access Control</b>, not injection. Injection is number 3 in this list.</div>
<p>The lecture ends with demos of: SQL injection · Cross-Site Request Forgery · Cross-Site Scripting (XSS) · Integer arithmetic errors · Buffer overruns · Weak cryptography.</p>`,
      quiz: [
        { id: 'c4l10q1', l: 'c4l10', q: 'Which risk is number 1 in the OWASP Top 10 on the slides?',
          o: [['Broken Access Control', 'Correct.'], ['Injection', 'Number 3.'], ['Cryptographic Failures', 'Number 2.'], ['Insecure Design', 'Number 4.']],
          k: '#1 = Broken Access Control.' },
        { id: 'c4l10q2', l: 'c4l10', q: 'A production website shows a full stack trace, including file paths and the SQL query, when an error occurs. Which OWASP risk is this?',
          o: [['Security Misconfiguration', 'Correct. Revealing stack trace errors.'], ['Insecure Design', 'The design is not the problem; the configuration is.'], ['Injection', 'No input is being injected.'], ['Security Logging and Monitoring Failures', 'About missing logs, not showing errors.']],
          k: 'Stack traces → misconfiguration.' },
        { id: 'c4l10q3', l: 'c4l10', q: 'A "fetch preview from URL" feature lets an attacker make the server request http://localhost/admin, which is behind the firewall. Which risk is this?',
          o: [['Server-Side Request Forgery (SSRF)', 'Correct.'], ['Broken Access Control', 'The core issue is the unvalidated URL the server fetches.'], ['Cryptographic Failures', 'No crypto involved.'], ['Vulnerable and Outdated Components', 'No old component mentioned.']],
          k: 'Server fetches unvalidated URL → SSRF.' },
        { id: 'c4l10q4', l: 'c4l10', q: 'A login page allows unlimited attempts, so attackers run credential stuffing with leaked password lists. Which risk is this?',
          o: [['Identification and Authentication Failures', 'Correct.'], ['Injection', 'No injection.'], ['Software and Data Integrity Failures', 'About untrusted code or data.'], ['Server-Side Request Forgery', 'Not related.']],
          k: 'Brute force / stuffing → authentication failures.' },
        { id: 'c4l10q5', l: 'c4l10', q: 'An attacker stays inside a network for six months, and the company never notices because nothing is logged. Which risk is this?',
          o: [['Security Logging and Monitoring Failures', 'Correct. Breaches cannot be detected.'], ['Security Misconfiguration', 'Close, but the slide puts missing logging in its own category.'], ['Insecure Design', 'Too general.'], ['Broken Access Control', 'Not about permissions.']],
          k: 'Undetected breach → logging failures.' },
        { id: 'c4l10q6', l: 'c4l10', q: 'Which statement about OWASP is correct according to the slide?',
          o: [['A nonprofit foundation whose Top 10 is continuously updated from data and expert analysis', 'Correct.'], ['A government agency that certifies secure software', 'Nonprofit, not a government agency.'], ['A company that sells a static analysis tool', 'Not a company selling tools.'], ['A maturity model developed by Microsoft', 'Not Microsoft.']],
          k: 'Nonprofit; updated list.' },
        { id: 'c4l10q7', l: 'c4l10', q: 'A team keeps using a database driver version that lost vendor support three years ago. Which OWASP risk is this?',
          o: [['Vulnerable and Outdated Components', 'Correct.'], ['Insecure Design', 'The design may be fine.'], ['Cryptographic Failures', 'Not about crypto.'], ['Software and Data Integrity Failures', 'About untrusted sources, not old versions.']],
          k: 'Unsupported library → outdated components.' }
      ]
    }
  ],

  groups: [
    { id: 'c4g1', after: 'c4l4', t: 'Practice: Attacks and Malware', qs: [
      { id: 'c4g1q1', l: 'c4l1', q: 'An attacker intercepts a "change email address" request and alters the new email before it reaches the server. Which kind of attack is this?',
        o: [['Active: modification of messages in transit', 'Correct.'], ['Passive: obtaining message contents', 'The message was changed, so it is active.'], ['Active: denial of service', 'The service is not blocked.'], ['Passive: monitoring traffic flows', 'Data was altered.']],
        k: 'Altered → active.' },
      { id: 'c4g1q2', l: 'c4l3', q: 'A program spreads across a company network on its own and slows the network down, without anyone opening a file. Later, all the infected PCs show a ransom note. Which TWO terms describe it?',
        o: [['Worm and ransomware', 'Correct. Worm for how it spread, ransomware for what it did.'], ['Virus and spyware', 'A virus needs user initiation; spyware does not demand payment.'], ['Bot and spam', 'Not described.'], ['Rootkit and phishing', 'Not described.']],
        k: 'Self-spreading + ransom.' },
      { id: 'c4g1q3', l: 'c4l2', q: 'A user\'s banking password is stolen through a small device plugged between the keyboard and a public library PC. What attack is this?',
        o: [['Hardware keyboard logging', 'Correct.'], ['Sniffing', 'Sniffing reads network traffic.'], ['Spoofing', 'Spoofing abuses trust between systems.'], ['Spear phishing', 'No email.']],
        k: 'Device + keystrokes → keylogger.' },
      { id: 'c4g1q4', l: 'c4l1', q: 'Which pairing of attack type and best defensive goal is correct according to the slides?',
        o: [['Passive → prevent (usually with encryption) · Active → detect and recover', 'Correct.'], ['Passive → detect and recover · Active → prevent with encryption', 'Swapped.'], ['Both → detect only', 'Passive attacks are hard to detect.'], ['Both → prevent absolutely', 'Active attacks are hard to prevent absolutely.']],
        k: 'Passive: prevent. Active: detect.' },
      { id: 'c4g1q5', l: 'c4l4', q: 'An attacker studies an HR manager on LinkedIn, then sends her an email referring to a real job opening and a real colleague\'s name, with a malicious "CV" attached. What is this?',
        o: [['Spear phishing', 'Correct. Customized for a specific person.'], ['Phishing', 'Generic phishing is not customized.'], ['Spam', 'Not unsolicited advertising.'], ['Sniffing', 'Not network capture.']],
        k: 'Customized → spear.' }
    ]},
    { id: 'c4g2', after: 'c4l7', t: 'Practice: Attack Surfaces, CIA, and the Cube', qs: [
      { id: 'c4g2q1', l: 'c4l6', q: 'An e-commerce site goes down for six hours on Black Friday because of a DDoS attack. Which CIA goal is affected, and which measure from the slide helps?',
        o: [['Availability; data redundancy and firewalls', 'Correct.'], ['Confidentiality; biometric verification', 'Nothing was disclosed.'], ['Integrity; hashing', 'Nothing was modified.'], ['Accounting; logging', 'Not a CIA goal.']],
        k: 'Down → availability.' },
      { id: 'c4g2q2', l: 'c4l7', q: 'Using TLS (HTTPS) to protect passwords as they travel from the browser to the server fits which cell of the cybersecurity cube?',
        o: [['Confidentiality × data in transit × technology', 'Correct.'], ['Integrity × data at rest × people', 'Wrong goal, state, and safeguard.'], ['Availability × data in process × policies', 'Wrong goal, state, and safeguard.'], ['Confidentiality × data at rest × policies', 'The data is moving, and TLS is a technology.']],
        k: 'Encrypted transfer → C × transit × technology.' },
      { id: 'c4g2q3', l: 'c4l6', q: 'An employee logs into the HR system successfully but is blocked from opening salary records outside working hours. Which AAA service blocked her?',
        o: [['Authorization', 'Correct. It can control when a user has access.'], ['Authentication', 'She was authenticated successfully.'], ['Accounting', 'Accounting records, it does not block.'], ['Availability', 'A CIA goal.']],
        k: 'When + what → authorization.' },
      { id: 'c4g2q4', l: 'c4l5', q: 'Attackers add a few carefully designed images to a company\'s training data so its fraud-detection model starts approving their fake transactions. No passwords were used. Which attack surface is this?',
        o: [['AI attack surface', 'Correct. Harmful data manipulates the AI without credentials.'], ['Digital attack surface', 'Not about exposed ports or services.'], ['Physical attack surface', 'No hardware access.'], ['Social engineering attack surface', 'No person was tricked.']],
        k: 'Harmful data, no credentials → AI.' },
      { id: 'c4g2q5', l: 'c4l6', q: 'Which measure is listed under BOTH confidentiality and integrity on the slides?',
        o: [['File permissions', 'Correct.'], ['Data encryption', 'Only confidentiality.'], ['Uninterruptible power supplies', 'Only integrity.'], ['Data redundancy', 'Only availability.']],
        k: 'File permissions appear twice.' }
    ]},
    { id: 'c4g3', after: 'c4l10', t: 'Practice: Tools, Least Privilege, OWASP', qs: [
      { id: 'c4g3q1', l: 'c4l10', q: 'A user changes the URL from /orders/view to /orders/delete?id=55 and deletes another customer\'s order. Which TWO ideas from the chapter explain this?',
        o: [['Broken Access Control, and a violation of least privilege', 'Correct.'], ['Injection, and a cryptographic failure', 'No injection or crypto.'], ['SSRF, and a zero-day exploit', 'The server does not fetch a URL; the flaw is not new.'], ['Security logging failure, and spoofing', 'Not the core issue.']],
        k: 'URL tampering → broken access control.' },
      { id: 'c4g3q2', l: 'c4l8', q: 'A security team wants to check its servers for open ports and known vulnerabilities, including BYOD devices. Which category of tool fits best?',
        o: [['Vulnerability scanners (e.g., Nipper, Secunia PSI)', 'Correct.'], ['Forensic tools (e.g., Sleuth Kit)', 'For evidence after an incident.'], ['Encryption tools (e.g., VeraCrypt)', 'For protecting data.'], ['Debuggers (e.g., GDB)', 'For reverse engineering.']],
        k: 'Open ports + known vulns + BYOD → scanner.' },
      { id: 'c4g3q3', l: 'c4l9', q: 'A deployment script contains the database admin password in plain text. Which PIM feature addresses this?',
        o: [['Replacing hard-coded credentials in scripts with APIs', 'Correct.'], ['One-time-use credentials for website visitors', 'Not about scripts.'], ['Data redundancy', 'Availability.'], ['Packet crafting', 'A testing tool category.']],
        k: 'Hard-coded → API.' },
      { id: 'c4g3q4', l: 'c4l10', q: 'An app downloads plugins from any website and runs them without checking where they came from or whether they were altered. Which OWASP risk is this?',
        o: [['Software and Data Integrity Failures', 'Correct. Code from untrusted sources without integrity protection.'], ['Vulnerable and Outdated Components', 'Not about version age.'], ['Injection', 'No input is sent to a back end.'], ['Cryptographic Failures', 'Related but the slide\'s category is integrity failures.']],
        k: 'Untrusted code → integrity failures.' },
      { id: 'c4g3q5', l: 'c4l8', q: 'After a breach, investigators use Sleuth Kit to find traces of what the attacker did. Which tool category is this, and who usually uses it?',
        o: [['Forensic tools, used by white hats', 'Correct.'], ['Rootkit detectors, used by black hats', 'Rootkit detectors are used by white hats; Sleuth Kit is forensic.'], ['Fuzzers, used by threat actors', 'Fuzzers look for new vulnerabilities.'], ['Hacking operating systems, used by black hats', 'Kali Linux is an OS.']],
        k: 'Evidence → forensic, white hat.' }
    ]}
  ],

  exam: [
    { id: 'c4x1', l: 'c4l1', q: 'Which is a passive attack?',
      o: [['Eavesdropping on transmissions', 'Correct.'], ['Replaying a message', 'Active.'], ['Masquerading as another user', 'Active.'], ['Denial of service', 'Active.']],
      k: 'Passive = listen.' },
    { id: 'c4x2', l: 'c4l2', q: 'An attacker inserts itself between a client and a server. This is:',
      o: [['Man-in-the-middle', 'Correct.'], ['Sniffing', 'Sniffing only listens on its own NIC.'], ['DDoS', 'Availability attack.'], ['Keylogging', 'Records keystrokes.']],
      k: 'Between → MitM.' },
    { id: 'c4x3', l: 'c4l3', q: 'Which malware holds data captive until a payment is made?',
      o: [['Ransomware', 'Correct.'], ['Rootkit', 'Backdoor.'], ['Bot', 'Automated actions.'], ['Virus', 'Attached code.']],
      k: 'Ransom.' },
    { id: 'c4x4', l: 'c4l3', q: 'The backdoor installed by a criminal:',
      o: [['Bypasses the normal authentication used to access a system', 'Correct.'], ['Encrypts all files', 'Ransomware.'], ['Sends spam automatically', 'Bots.'], ['Records keystrokes', 'Keylogger.']],
      k: 'Bypass authentication.' },
    { id: 'c4x5', l: 'c4l4', q: 'Phishing is described on the slide as:',
      o: [['A form of fraud using email, IM, or social media while pretending to be a reputable entity', 'Correct.'], ['A self-replicating program', 'Worm.'], ['A tool for probing firewalls', 'Packet crafting.'], ['A type of DoS', 'Not DoS.']],
      k: 'Fraud + disguise.' },
    { id: 'c4x6', l: 'c4l5', q: 'Which attack surface uses psychology to get users to expose sensitive data?',
      o: [['Social engineering', 'Correct.'], ['Digital', 'Internet-facing points.'], ['Physical', 'Hardware and insiders.'], ['AI', 'Machine learning.']],
      k: 'Psychology.' },
    { id: 'c4x7', l: 'c4l6', q: 'Which goal means authorized parties can access the information when needed?',
      o: [['Availability', 'Correct.'], ['Confidentiality', 'Prevent disclosure.'], ['Integrity', 'Prevent modification.'], ['Authorization', 'AAA service.']],
      k: 'When needed.' },
    { id: 'c4x8', l: 'c4l6', q: 'Authentication verifies:',
      o: [['The identity of a user', 'Correct.'], ['What a user can access', 'Authorization.'], ['What a user did', 'Accounting.'], ['Whether data was modified', 'Integrity.']],
      k: 'Who.' },
    { id: 'c4x9', l: 'c4l7', q: 'The third dimension of the cybersecurity cube is:',
      o: [['Technologies, policies and practices, and people', 'Correct.'], ['Confidentiality, integrity, availability', 'First.'], ['At rest, in transit, in process', 'Second.'], ['Authentication, authorization, accounting', 'AAA.']],
      k: 'Powers / safeguards.' },
    { id: 'c4x10', l: 'c4l8', q: 'John the Ripper is a:',
      o: [['Password cracker', 'Correct.'], ['Packet sniffer', 'Wireshark.'], ['Wireless hacking tool', 'Aircrack-ng.'], ['Forensic tool', 'Sleuth Kit.']],
      k: 'Passwords.' },
    { id: 'c4x11', l: 'c4l9', q: 'PIM grants privileges that are:',
      o: [['Temporary, for the task, and removed automatically when done or expired', 'Correct.'], ['Permanent for all administrators', 'The opposite.'], ['Shared by all users of a group forever', 'Not PIM.'], ['Given only to anonymous users', 'Not PIM.']],
      k: 'Temporary.' },
    { id: 'c4x12', l: 'c4l10', q: 'Input not correctly checked before being sent to back-end database servers matches which OWASP risk?',
      o: [['Injection', 'Correct.'], ['Insecure Design', 'Design flaws.'], ['SSRF', 'Unvalidated URLs.'], ['Cryptographic Failures', 'Weak crypto.']],
      k: 'Unchecked input → injection.' },
    { id: 'c4x13', l: 'c4l10', q: 'Not considering a secure development lifecycle, leading to missing or ineffective control design, is:',
      o: [['Insecure Design', 'Correct.'], ['Security Misconfiguration', 'Bad setup of a good design.'], ['Broken Access Control', 'Bypassing access checks.'], ['Vulnerable Components', 'Old libraries.']],
      k: 'No SDL → insecure design.' },
    { id: 'c4x14', l: 'c4l6', open: true, q: 'Explain the CIA triad. For each goal give its meaning, one attack that violates it, and two standard measures from the slides.',
      m: '<p><b>Confidentiality</b>: prevent disclosure of data to unauthorized parties, and keep authorized parties\' identities private. Violated by MitM attacks, cracking poorly encrypted data, or disclosing sensitive data. Measures: data encryption, two-factor authentication, biometric verification, security tokens, access control lists, file permissions.</p><p><b>Integrity</b>: protect data from unauthorized modification; accuracy, consistency and trustworthiness over its life cycle. Violated by an attacker changing records or modifying messages in transit. Methods: hashing and data validation; measures: cryptographic checksums, file permissions, data backups, uninterruptible power supplies.</p><p><b>Availability</b>: authorized parties can access information when needed. Violated by DoS/DDoS, ransomware, or system failures. Measures: backups to external drives, firewalls, backup power, data redundancy, OS and system updates.</p>' },
    { id: 'c4x15', l: 'c4l1', open: true, q: 'Compare passive and active attacks: give the types of each, and explain why the defensive strategy differs.',
      m: '<p><b>Passive</b> attacks (eavesdropping, monitoring) try to obtain information without affecting system resources. Types: obtaining message contents, and monitoring traffic flows (patterns, even if encrypted).</p><p><b>Active</b> attacks modify the data stream or create a false stream. Types: masquerade, replay, modification of messages in transit, denial of service.</p><p>Passive attacks are very hard to detect because nothing is altered, but they can usually be prevented with encryption, so the emphasis is on <b>prevention</b>. Active attacks are hard to prevent absolutely because of the many physical, software and network vulnerabilities, so the goal is to <b>detect</b> them and <b>recover</b> from disruption or delays.</p>' }
  ]
});

window.COURSE.cards.push(
  { c: 4, f: 'Security (Topic 4 definition)', b: 'The process of maintaining an acceptable level of perceived risk. A process, not an end state.' },
  { c: 4, f: 'Specialized areas of security', b: 'Software · physical · operations · communications · network.' },
  { c: 4, f: 'Passive attacks', b: 'Eavesdropping/monitoring; no change to resources. Types: obtain message contents, monitor traffic flows. Hard to detect; prevent with encryption.' },
  { c: 4, f: 'Active attacks', b: 'Modify the data stream or create a false one. Types: masquerade, replay, modify messages, DoS. Hard to prevent; detect and recover.' },
  { c: 4, f: 'DoS vs DDoS', b: 'DoS overwhelms resources so the system cannot respond. DDoS does it from many malware-infected hosts.' },
  { c: 4, f: 'Man-in-the-middle', b: 'Attacker inserts itself between client and server; in HTTP, the target is the TCP connection.' },
  { c: 4, f: 'Zero-day exploit', b: 'Exploiting a new, recently announced vulnerability before a patch exists. Needs monitoring, proactive detection, agile threat management.' },
  { c: 4, f: 'Sniffing vs spoofing', b: 'Sniffing: reading all traffic through the attacker\'s NIC. Spoofing: impersonation abusing a trusted relationship between two systems.' },
  { c: 4, f: 'Virus vs worm', b: 'Virus: attached to a host program, usually needs user initiation. Worm: runs by itself, spreads through network vulnerabilities, slows networks.' },
  { c: 4, f: 'Rootkit / backdoor', b: 'Code left by a criminal for remote access that bypasses normal authentication. A rootkit modifies the OS to create the backdoor.' },
  { c: 4, f: 'Botnet', b: 'Many Internet-connected devices running bots. Used for DDoS, stealing data, spam, accessing the device.' },
  { c: 4, f: 'Phishing vs spear phishing', b: 'Both use email to deceive. Spear phishing sends customized emails to a specific person: the difference is targeting.' },
  { c: 4, f: 'Four attack surfaces', b: 'Digital (Internet-facing) · physical (hardware, malicious insiders) · social engineering (psychology) · AI (harmful data, can\'t be patched).' },
  { c: 4, f: 'Confidentiality measures', b: 'Encryption · 2FA · biometrics · security tokens · ACLs · file permissions.' },
  { c: 4, f: 'Integrity measures', b: 'Hashing and data validation · cryptographic checksums · file permissions · backups · UPS.' },
  { c: 4, f: 'Availability measures', b: 'Backups to external drives · firewalls · backup power · data redundancy · OS and system updates.' },
  { c: 4, f: 'AAA', b: 'Authentication: who are you · Authorization: what and when can you access · Accounting: what did you do, how long, what changed.' },
  { c: 4, f: 'Cybersecurity cube', b: '1st: CIA principles · 2nd: data at rest, in transit, in process · 3rd: technologies, policies and practices, people.' },
  { c: 4, f: 'Attack tools trend', b: 'More sophisticated and automated; need less knowledge; pen-test tools also used by attackers; mostly UNIX/Linux.' },
  { c: 4, f: 'Tool examples', b: 'Nmap: port scan · Wireshark: sniff · Hping/Scapy: firewall test · John the Ripper: passwords · Aircrack-ng: wireless · Metasploit: exploitation · AIDE: rootkit detector · Sleuth Kit: forensics.' },
  { c: 4, f: 'Least privilege', b: 'Each part of a system has only the privileges needed for its function, so a breach of one part gives limited access.' },
  { c: 4, f: 'PIM', b: 'Privileged Identity Management: temporary rights; time-bound, one-time credentials, auditing, workflow with auto-removal, APIs instead of hard-coded credentials.' },
  { c: 4, f: 'OWASP Top 10 (1-5)', b: '1 Broken Access Control · 2 Cryptographic Failures · 3 Injection · 4 Insecure Design · 5 Security Misconfiguration.' },
  { c: 4, f: 'OWASP Top 10 (6-10)', b: '6 Vulnerable and Outdated Components · 7 Identification and Authentication Failures · 8 Software and Data Integrity Failures · 9 Logging and Monitoring Failures · 10 SSRF.' }
);

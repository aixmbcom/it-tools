export interface Guide { slug: string; title: string; description: string; date: string; toolPath: string; toolName: string; body: string; /** Article language; guides exist in English and Chinese only. */ lang?: 'en' | 'zh'; /** Slug of the same guide in the other language, if it exists. */ pairSlug?: string }

// Source order is chronological (append new guides at the end);
// the exported list is sorted newest-first by date for every list view.
const guidesByDate: Guide[] = [
  {
    slug: 'fix-invalid-json-errors',
    lang: 'en',
    title: 'Invalid JSON? Fix the 7 Errors That Break JSON.parse',
    description: 'JSON.parse failing? Fix trailing commas, single quotes, unquoted keys, Python True/None, comments and cut-off responses, with examples for each error.',
    date: '2026-12-26',
    toolPath: '/json-prettify',
    toolName: 'JSON prettify and format',
    body: `<p>Your API returned data, your code called <code>JSON.parse</code>, and everything stopped with an error like <em>Unexpected token</em> or <em>Expected double-quoted property name</em>. The data looks like JSON. It is close to JSON. But JSON is a strict format, and one wrong character is enough to reject the whole document.</p>
<p>This guide walks through the seven mistakes that cause almost every invalid JSON error, how to recognise each one from the error message, and how to fix it. If you just want to find the broken spot quickly, paste the text into our <a href="/json-prettify">JSON formatter</a> — it runs in your browser, so nothing you paste is uploaded — and work through the list below.</p>
<h2>1. Trailing comma after the last item</h2>
<p>JavaScript allows a comma after the last property. JSON does not.</p>
<pre>{ "name": "Alex", "active": true, }</pre>
<p>That final comma before <code>}</code> makes parsers complain about an expected property name, because after a comma they expect another key and find a closing brace instead. The same applies to arrays: <code>[1, 2, 3,]</code> is invalid JSON. Delete the last comma in every object and array. This is the single most common cause when JSON is written by hand or generated from a template with a loop.</p>
<h2>2. Single quotes instead of double quotes</h2>
<p>JSON strings must use double quotes, for keys and for values:</p>
<pre>{ 'name': 'Alex' }</pre>
<p>That is a JavaScript object literal, not JSON. Replace the single quotes with double quotes. Watch out for apostrophes inside values, such as <code>"it's fine"</code> — inside double quotes an apostrophe is fine and needs no escaping, while a double quote inside a value must be escaped as <code>\\"</code>.</p>
<h2>3. Unquoted keys</h2>
<p>Every key must be a quoted string:</p>
<pre>{ name: "Alex", age: 30 }</pre>
<p>Again this works in JavaScript and fails in JSON. Wrap each key in double quotes. If the text came from a log file or a console dump of an object, this is usually the problem: consoles print objects for humans, not for parsers.</p>
<h2>4. Python values: True, False and None</h2>
<p>If the data passed through Python, you may see capitalised values:</p>
<pre>{ "active": True, "deleted": None }</pre>
<p>JSON only accepts lowercase <code>true</code>, <code>false</code> and <code>null</code>. The error usually points at the letter T, F or N. Replace them, and check for <code>NaN</code> and <code>Infinity</code> too — Python and JavaScript both produce them, JSON forbids both. Use <code>null</code> or a quoted string instead, and fix the producer if you control it, ideally with a real JSON serializer rather than string building.</p>
<h2>5. Comments in the data</h2>
<p>Strict JSON has no comments. A line like <code>// production config</code> or <code>/* temporary */</code> will break parsing, even though config formats such as JSONC (used by VS Code settings) allow them. If the file is a config you control, either switch the parser to a JSONC-aware one or strip the comments before parsing. Never strip comments with a naive search-and-replace on data you do not control, because <code>//</code> also appears inside URLs such as <code>"https://example.com"</code>.</p>
<h2>6. Cut-off or empty responses</h2>
<p><em>Unexpected end of JSON input</em> means the parser reached the end while still expecting more: a missing closing <code>}</code> or <code>]</code>, or an empty body. Check the network response first. A 204 No Content, an HTML error page, or a truncated download all produce this error, and no amount of editing the JSON will fix a response that never arrived. Log the status code and the first characters of the body before parsing, and only parse when the content type and status say JSON is actually there.</p>
<h2>7. Raw line breaks and tabs inside strings</h2>
<p>A string value cannot contain a literal newline:</p>
<pre>{ "message": "line one
line two" }</pre>
<p>Write it as <code>"line one\\nline two"</code>. The same goes for tabs (<code>\\t</code>). This often happens when user text, addresses or error messages are pasted into a template. A serializer escapes these for you; hand-built strings do not.</p>
<h2>A quick workflow that finds the problem fast</h2>
<ol>
<li>Copy the exact text that failed, not a retyped version.</li>
<li>Paste it into the <a href="/json-prettify">JSON formatter</a> and read where it stops.</li>
<li>Match the failure to one of the seven causes above and fix that spot.</li>
<li>Format the result. If it formats cleanly with indentation, it parses.</li>
<li>Fix the producer — serializer, template or export — so the next payload is valid too.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>Is my JSON uploaded when I format it here?</h3>
<p>No. Formatting happens locally in your browser tab. That matters when the payload contains tokens, emails or customer data from a production log.</p>
<h3>Can valid JSON still fail in my app?</h3>
<p>Yes. Duplicate keys are technically allowed but most parsers keep only the last one, numbers beyond 2^53 lose precision in JavaScript, and a top-level value that is a bare string or number surprises code expecting an object. Valid syntax is necessary, not sufficient.</p>
<h3>Should I write JSON by hand in code?</h3>
<p>Almost never. Build an object and let a serializer produce the text. Hand-written JSON strings are where trailing commas, unescaped quotes and Python-style values come from.</p>`,
  },
  {
    slug: 'check-jwt-expiration-exp-claim',
    lang: 'en',
    title: 'Has This JWT Expired? Reading the exp Claim Without a Library',
    description: 'Decode a JWT payload, read exp, iat and nbf as Unix seconds, and tell expired from not-yet-valid — plus why decoding is not verifying.',
    date: '2026-12-26',
    toolPath: '/jwt-parser',
    toolName: 'JWT parser',
    body: `<p>A request comes back 401, the token looks fine, and the first question is always the same: has this JWT expired, or is something else wrong? You do not need a library, a secret, or a server round-trip to answer that. The expiry time sits in plain sight inside the token.</p>
<p>Paste the token into our <a href="/jwt-parser">JWT parser</a> to read it in your browser — the token is not uploaded — and use this guide to interpret what you see.</p>
<h2>What the three parts mean</h2>
<p>A JWT is three Base64url-encoded segments joined by dots: <code>header.payload.signature</code>. The header says how it was signed, for example <code>{"alg":"HS256","typ":"JWT"}</code>. The payload holds claims: who issued it, who it is for, and when it is valid. The signature proves it was not tampered with, but you do not need it just to read the times.</p>
<p>Important: Base64url is encoding, not encryption. Anyone holding the token can read the payload, which is exactly why tokens should never contain passwords or secrets, and why pasting a production token into a random website is risky. A local, in-browser parser avoids sending it anywhere.</p>
<h2>The three time claims</h2>
<ul>
<li><code>iat</code> (issued at) — when the token was created.</li>
<li><code>nbf</code> (not before) — the moment before which it must be rejected.</li>
<li><code>exp</code> (expires) — the moment after which it must be rejected.</li>
</ul>
<p>All three are Unix timestamps in <strong>seconds</strong>, not milliseconds. That unit is the classic trap: a value like <code>1766228400</code> is a date in December 2025, while treating it as milliseconds lands you in January 1970. If your decoded date looks like 1970, or like the year 55000, you have the unit wrong by a factor of a thousand.</p>
<h2>Checking expiry by hand</h2>
<ol>
<li>Copy the token without the <code>Bearer </code> prefix.</li>
<li>Paste it into the <a href="/jwt-parser">JWT parser</a> and find <code>exp</code> in the payload.</li>
<li>Convert <code>exp</code> with a <a href="/date-converter">date-time converter</a> if you want it as a readable date in your timezone.</li>
<li>Compare with now: if <code>exp</code> is in the past, the token is expired; if <code>nbf</code> is in the future, it is not valid yet.</li>
</ol>
<p>Remember the times are UTC. A token expiring at 11:00 UTC expires at 19:00 in Shanghai and 06:00 in New York. Half of all "it expired early" reports are timezone confusion, and the other half are clock skew between the issuing server and the verifying server. Most libraries allow a small leeway, often 30 to 60 seconds, for exactly that reason — so a token may still be accepted briefly after <code>exp</code>, and that is normal.</p>
<h2>Expired is not the only 401</h2>
<p>If <code>exp</code> is comfortably in the future and requests still fail, work through the other usual suspects:</p>
<ul>
<li><strong>Wrong audience or issuer.</strong> Check <code>aud</code> and <code>iss</code> against what the API expects; a token minted for staging will not pass in production.</li>
<li><strong>Signature mismatch.</strong> The secret or key rotated, or the token was signed with a different algorithm than the verifier allows.</li>
<li><strong>Truncated token.</strong> Copying from a log line or a wrapped terminal can drop characters. A valid token has exactly two dots.</li>
<li><strong>Bearer prefix problems.</strong> Some APIs want the raw token, some want <code>Bearer &lt;token&gt;</code>, and sending the prefix twice fails everywhere.</li>
</ul>
<h2>Decoding is not verifying</h2>
<p>Reading claims tells you what the token <em>says</em>. It does not prove the token is genuine — anyone can craft a payload claiming to be an admin. Your server must verify the signature with a maintained library, check <code>alg</code> against an allow-list, and only then trust <code>sub</code>, roles or any other claim. Use decoding for debugging, verification for decisions.</p>
<h2>Frequently asked questions</h2>
<h3>What if there is no exp claim?</h3>
<p>Then the token does not expire by itself. That is occasionally intended for API keys, but for session tokens it is a smell: a leaked token works forever unless you maintain a revocation list.</p>
<h3>Is it safe to paste a real token into this parser?</h3>
<p>The parser runs locally in your browser and does not upload the token. Still, prefer test tokens when you can, and never paste signing secrets into any web page.</p>
<h3>Why does my app accept the token after exp?</h3>
<p>Clock leeway, a cached verification result, or a verifier that only checks expiry on refresh. Check the library options before assuming a bug.</p>`,
  },
  {
    slug: 'base64-decode-invalid-character-fix',
    lang: 'en',
    title: 'Base64 Decode Failed? Fix Invalid Character and Padding Errors',
    description: 'atob invalid character, incorrect padding, Base64url dashes and data URI prefixes: diagnose why Base64 decoding fails and fix each cause.',
    date: '2026-12-26',
    toolPath: '/base64-string-converter',
    toolName: 'Base64 string encoder/decoder',
    body: `<p>Base64 looks simple — 64 characters, some equals signs at the end — right up until a decoder throws <em>invalid character</em> or <em>incorrect padding</em> on a string that worked yesterday. The good news: decoding failures come from a short list of causes, and each one has a mechanical fix.</p>
<p>Test your string in our <a href="/base64-string-converter">Base64 encoder/decoder</a>, which runs in your browser, then match the failure to the causes below.</p>
<h2>Cause 1: it is Base64url, not Base64</h2>
<p>Standard Base64 uses <code>+</code> and <code>/</code> as its last two characters. The URL-safe variant, Base64url, swaps them for <code>-</code> and <code>_</code> so the value survives URLs and filenames. JWTs, OAuth tokens and many API keys use Base64url.</p>
<p>Feed a Base64url string to a strict standard decoder such as the browser's <code>atob</code> and it rejects the dashes and underscores as invalid characters. The fix is to translate the alphabet back — <code>-</code> to <code>+</code>, <code>_</code> to <code>/</code> — or use a decoder with a URL-safe mode. In Node.js, <code>Buffer.from(value, 'base64url')</code> handles it directly; in Python, <code>base64.urlsafe_b64decode</code> does.</p>
<h2>Cause 2: missing padding</h2>
<p>Base64 output length is always a multiple of four, padded with <code>=</code> at the end. Base64url usually drops the padding, and plenty of systems strip it to save space. Some decoders tolerate that; Python's default and .NET's do not, and report incorrect padding.</p>
<p>Add the padding back: append <code>=</code> until the length is a multiple of four. One length can never be fixed this way — if the length leaves a remainder of one when divided by four, characters are missing or extra, and the string is damaged rather than unpadded. Go back to the source instead of guessing.</p>
<h2>Cause 3: whitespace and line breaks</h2>
<p>Email-style Base64 wraps lines every 64 or 76 characters, PEM files do the same, and copy-pasting from a terminal, a JSON document or a chat window adds spaces and newlines. Strict decoders reject them; lenient ones silently skip them, which can hide real corruption.</p>
<p>Strip all whitespace before decoding when you know the source wraps lines. But be careful with the opposite trap: a <code>+</code> that travelled through a URL query string without encoding arrives as a space. Deleting those spaces deletes data. If the value came from a URL, URL-decode it properly at the source rather than cleaning it after the fact.</p>
<h2>Cause 4: the data URI prefix is still attached</h2>
<p>In <code>data:image/png;base64,iVBORw0KGgo...</code> only the part after the comma is Base64. Decoding the whole string either fails on the colon and semicolon or, worse, succeeds partially in lenient decoders and produces garbage bytes. Split on the first comma and decode the remainder. The same applies to quoted strings copied from JSON — remove the surrounding quotes first, and unescape <code>\\/</code> sequences that some JSON encoders produce.</p>
<h2>Cause 5: it was never Base64</h2>
<p>Sometimes the input is hex (only 0–9 and a–f), a UUID, already-decoded text, or URL-encoded Base64 full of <code>%2B</code> and <code>%3D</code>. Each needs its own first step: hex decoding, nothing at all, or <code>decodeURIComponent</code> before Base64 decoding. A quick sanity check helps: real Base64 uses only A–Z, a–z, 0–9, <code>+</code>, <code>/</code> and trailing <code>=</code> (or the URL-safe pair). Anything else means the string picked up passengers on its way to you.</p>
<h2>Cause 6: it decodes, but the text is garbled</h2>
<p>Base64 restores bytes exactly, so garbled output means the bytes were turned into text with the wrong encoding. The classic browser trap is <code>btoa</code>/<code>atob</code>, which work on Latin-1, not UTF-8: emoji and most non-English text either throw or come back mangled. Encode with <code>TextEncoder</code> first and decode with <code>TextDecoder</code>. In PowerShell, remember <code>[Text.Encoding]::Unicode</code> means UTF-16LE, which produces Base64 twice as long with a zero byte after every character — use UTF8 unless you specifically need an encoded command.</p>
<h2>A 30-second checklist</h2>
<ol>
<li>Contains <code>-</code> or <code>_</code>? It is Base64url — convert or use a URL-safe decoder.</li>
<li>Length not a multiple of four? Add <code>=</code> padding; remainder one means damaged input.</li>
<li>Spaces or line breaks? Strip whitespace, unless a <code>+</code> became a space in a URL.</li>
<li>Starts with <code>data:</code> or quotes? Remove the prefix and quotes first.</li>
<li>Decodes to garbage? Check the text encoding, UTF-8 versus Latin-1 or UTF-16.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>Is Base64 encryption?</h3>
<p>No. It is an encoding anyone can reverse without a key. Never use it to hide passwords, tokens or personal data.</p>
<h3>Why is the encoded text longer than the original?</h3>
<p>Every three bytes become four characters, so Base64 grows data by about a third, plus padding. That overhead is the price of carrying binary data through text-only channels.</p>
<h3>Is my input uploaded when I decode here?</h3>
<p>No, decoding happens locally in your browser tab, which is the safe way to inspect tokens and payloads from real systems.</p>`,
  },
  {
    slug: 'cron-every-5-minutes-and-why-cron-job-not-running',
    lang: 'en',
    pairSlug: 'cron-every-5-minutes-job-not-running-zh',
    title: 'Cron Every 5 Minutes: What */5 and 0 0 * * * Mean, and Why a Job Does Not Run',
    description: 'Write a cron expression that runs every 5 minutes, read 0 0 * * * correctly, and debug timezone, PATH, percent-sign and permission reasons a cron job never runs.',
    date: '2026-12-28',
    toolPath: '/crontab-generator',
    toolName: 'Crontab generator',
    body: `<p>You need a script to run every five minutes, you search for the expression, and you find <code>*/5 * * * *</code>. That part is easy. The confusing part comes later: the job runs at the wrong hour, runs sixty times instead of once, or does not run at all even though the same command works in your terminal. Almost all of those surprises come from how cron reads its five fields and how little of your shell environment it inherits.</p>
<p>If you want to build or check an expression first, use our <a href="/crontab-generator">crontab generator</a> — it explains the schedule in plain English in your browser — then use the checklist below when a job misbehaves on a real server.</p>
<h2>The five fields, in order</h2>
<p>A classic crontab line is five time fields followed by the command. There is no seconds field:</p>
<pre>minute  hour  day-of-month  month  day-of-week  command
0-59    0-23  1-31          1-12   0-7          /path/to/script.sh</pre>
<p>A star means every allowed value. A comma makes a list (<code>0,30</code>), a hyphen makes a range (<code>1-5</code>), and a slash makes a step (<code>*/5</code>). Hours use a 24-hour clock, so 9 PM is <code>21</code>, never <code>9 PM</code>. In the day-of-week field both <code>0</code> and <code>7</code> mean Sunday on Linux cron; Monday is <code>1</code> and Friday is <code>5</code>, which is why weekday jobs end in <code>1-5</code>. Month and weekday names such as <code>JAN</code> and <code>MON</code> work in many implementations, but numbers travel better between systems.</p>
<h2>Every 5 minutes means on the clock, not from now</h2>
<pre>*/5 * * * * /path/to/script.sh</pre>
<p>The step counts from the start of the minute field, so this runs at minutes 0, 5, 10, 15 and so on up to 55 — twelve times an hour, 288 times a day, always aligned to the clock. If you save the crontab at 10:07, the first run is 10:10, not 10:12. Cron has no memory of when you installed the line, and no expression means five minutes from now; if you truly need a delay relative to an event, that is a queue or a sleep inside a program, not a schedule.</p>
<p>Two look-alikes cause most mistakes. <code>5 * * * *</code> runs once an hour, at five past. <code>* * * * *</code> runs every minute. And steps only divide evenly when the number divides the field: <code>*/7</code> in minutes fires at 0, 7, 14 … 56, then again at 0 of the next hour, leaving one four-minute gap. The safe minute steps are 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30. In the day-of-month field a step starts at 1, so <code>0 0 */5 * *</code> is midnight on the 1st, 6th, 11th, 16th, 21st, 26th and 31st — not every five days across a month boundary.</p>
<h2>What 0 0 * * * and other common lines mean</h2>
<pre>0 * * * *        every hour, on the hour
0 0 * * *        every day at 00:00
0 9 * * 1-5      Monday to Friday at 09:00
30 2 * * 0       Sundays at 02:30
0 0 1 * *        the first day of each month at 00:00
0 */6 * * *      at 00:00, 06:00, 12:00 and 18:00</pre>
<p>Notice the minute is pinned to <code>0</code> in each of these. Leaving it as a star, as in <code>* 9 * * 1-5</code>, runs the job every minute of the 9 AM hour — sixty runs instead of one. The shortcuts <code>@hourly</code>, <code>@daily</code>, <code>@weekly</code> and <code>@monthly</code> mean the same as the matching five-field lines on systems that support them.</p>
<h2>The day-of-month / day-of-week trap</h2>
<p>When both day fields are restricted, classic cron runs the job when <em>either</em> one matches, not when both do. So <code>0 0 13 * 5</code> does not mean Friday the 13th; it runs every Friday and on every 13th of the month. If you really need Friday the 13th, run a daily or weekly job and let the script check the date itself. This either/or rule is documented behaviour, not a bug, and it surprises almost everyone once.</p>
<h2>Which timezone? The server clock, not yours</h2>
<p><code>0 0 * * *</code> is midnight in the timezone the cron daemon uses, which on many cloud servers is UTC. A backup you meant for midnight in Shanghai then runs at 08:00 local time. Check with <code>date</code> and <code>timedatectl</code> on the server before blaming the expression. Some cron implementations accept a <code>CRON_TZ=Asia/Shanghai</code> line at the top of the crontab; support varies, so verify it on your system or simply convert the hour to the server timezone. Daylight-saving changes add one more wrinkle: a job scheduled inside a skipped hour may run late or not at all, and a job in a repeated hour usually runs once. If exact local wall-clock time matters, test around a clock change.</p>
<h2>Why the job does not run: a working checklist</h2>
<ol>
<li><strong>Is it installed for the right user?</strong> <code>crontab -l</code> shows your crontab; a job added as root does not appear there, and a job that needs root will fail silently in yours. Check the cron service itself is running.</li>
<li><strong>Use absolute paths.</strong> Cron starts with a minimal <code>PATH</code> and none of your shell profile. <code>python3 script.py</code> that works in your terminal may fail in cron. Write <code>/usr/bin/python3 /home/you/script.py</code>, and remember the working directory is usually your home directory, not the script folder.</li>
<li><strong>Escape percent signs.</strong> In a crontab, an unescaped <code>%</code> is turned into a newline and everything after it becomes standard input. Date formats are the classic victim: write <code>date +\\%Y-\\%m-\\%d</code> in the crontab, or move the command into a script file where no escaping is needed.</li>
<li><strong>Make the script executable, or call its interpreter.</strong> A script needs the execute permission and a shebang line such as <code>#!/bin/sh</code>, or invoke it as <code>/bin/sh /path/to/script.sh</code>. Our <a href="/chmod-calculator">chmod calculator</a> shows which permission numbers mean what.</li>
<li><strong>Capture the output.</strong> Cron discards or mails output, and on many servers that mail goes nowhere. Append <code>&gt;&gt; /tmp/myjob.log 2&gt;&amp;1</code> while debugging so errors land in a file you can read. Also check the system log with <code>journalctl</code> or the cron entries in <code>/var/log/syslog</code> to confirm the job was even started.</li>
<li><strong>Test as cron would.</strong> Run the exact command line, as the same user, from a different directory. If it only works inside your project folder or with your environment variables set, cron will not reproduce that.</li>
<li><strong>Watch for overlap.</strong> Cron does not wait for the previous run. A five-minute job that sometimes takes seven minutes will eventually run two copies at once. Guard it with <code>flock -n /tmp/myjob.lock /path/to/script.sh</code> so a second copy exits instead of piling up.</li>
</ol>
<h2>Seconds, and other schedulers</h2>
<p>Classic cron cannot run every 30 seconds; its smallest unit is one minute. The usual workaround is two lines, one plain and one with <code>sleep 30</code> before the command, but a systemd timer or a proper job queue is cleaner. Also mind the dialect: Quartz and Spring add a seconds field at the front, AWS EventBridge wraps the expression in <code>cron(...)</code> with a year field, and GitHub Actions uses the classic five fields but may delay or drop runs at busy times. Copying an expression between these systems without adjusting the field count is a reliable way to schedule nonsense.</p>
<h2>Frequently asked questions</h2>
<h3>Does */5 start counting when I save the crontab?</h3>
<p>No. It is aligned to the clock: minutes 0, 5, 10 and so on, regardless of when the line was installed.</p>
<h3>Why did my daily job run at 8 AM instead of midnight?</h3>
<p>Almost certainly timezone: the server clock is probably UTC while you expected local time. Check <code>date</code> on the server and convert the hour, or set a timezone if your cron supports it.</p>
<h3>The command works in my terminal but not in cron. Why?</h3>
<p>Environment. Cron has a short <code>PATH</code>, no shell profile and a different working directory. Absolute paths, an explicit interpreter and output redirected to a log file find the cause quickly.</p>
<h3>How do I check an expression before installing it?</h3>
<p>Paste it into the <a href="/crontab-generator">crontab generator</a> and read the plain-English explanation, then sanity-check the timezone and the day-field rule on the server itself.</p>`,
  },
  {
    slug: 'chmod-755-vs-644-vs-777-permission-denied-fix',
    lang: 'en',
    pairSlug: 'chmod-755-vs-644-vs-777-zh',
    title: 'chmod 755 vs 644 vs 777: Fix Permission Denied Without Opening Everything',
    description: 'What chmod 755, 644, 600 and 777 really allow, why 777 is the wrong fix for permission denied, and how ownership, directory execute and recursive chmod solve it safely.',
    date: '2026-12-28',
    toolPath: '/chmod-calculator',
    toolName: 'Chmod calculator',
    body: `<p>An upload fails, a script will not start, or the web server answers 403 Forbidden, and the first fix the internet offers is <code>chmod -R 777</code>. It often makes the error disappear — by giving every account on the machine permission to read, change and run those files. On a shared server that includes other websites and any compromised process. The real cause is usually smaller: the wrong owner, a directory that cannot be entered, or one missing execute bit.</p>
<p>Use our <a href="/chmod-calculator">chmod calculator</a> to turn checkboxes into the matching command, and this guide to pick numbers you can defend afterwards.</p>
<h2>Three digits: owner, group, others</h2>
<p>Every file and directory on Linux and macOS has three sets of permissions: for its owner, for its group, and for everyone else. Each set is a digit built by adding read (4), write (2) and execute (1):</p>
<pre>7 = rwx   read + write + execute
6 = rw-   read + write
5 = r-x   read + execute
4 = r--   read only
0 = ---   nothing</pre>
<p>So <code>chmod 755 script.sh</code> gives the owner <code>rwx</code> and both the group and others <code>r-x</code>. In <code>ls -l</code> output you see it as <code>-rwxr-xr-x</code>: the first character is the type (<code>-</code> file, <code>d</code> directory), then the three permission groups in the same owner/group/others order. The symbolic form says the same thing in letters: <code>chmod u=rwx,g=rx,o=rx</code> is exactly 755, and <code>chmod u+x</code> adds execute for the owner only. Prefer <code>u+x</code> over a bare <code>+x</code> when only you should run the file, because a bare <code>+x</code> can add execute for group and others too, subject to your umask.</p>
<h2>The numbers you actually need</h2>
<pre>644  rw-r--r--  ordinary files: HTML, images, configs without secrets
755  rwxr-xr-x  directories, and scripts or programs others may run
600  rw-------  private files: SSH keys, .env files, password configs
700  rwx------  private directories: ~/.ssh, personal scripts
775  rwxrwxr-x  shared team directories where the group must write
777  rwxrwxrwx  everyone can do everything — almost never correct</pre>
<p>The everyday server rule is 755 for directories and 644 for files. Directories need the execute bit for a different reason than programs: on a directory, <code>x</code> means you may enter it and reach the files inside, <code>r</code> means you may list the names, and <code>w</code> means you may create or delete entries. That last point surprises people: deleting a file depends on write permission on its directory, not on the file itself, so a read-only file in a writable directory can still be deleted. It also means a directory set to 777 lets anyone remove or replace the files inside it, whatever the files themselves say.</p>
<h2>Why 777 is the wrong fix</h2>
<p>Permission denied usually means the process doing the work is not the file owner and does not have the bit it needs. A PHP site that cannot write its uploads folder is the classic case: the files belong to your login user, but the web server runs as <code>www-data</code> or a similar account. <code>chmod 777</code> hides that mismatch by opening the folder to everyone, including any other site or user on the same machine, who can then drop in a script the server will happily execute.</p>
<p>The smaller fix is ownership. Give the one directory the server must write to the server account, and keep the mode tight:</p>
<pre>sudo chown www-data:www-data /var/www/site/uploads
sudo chmod 755 /var/www/site/uploads</pre>
<p>Use 775 instead only when a group genuinely needs write access as well. Before changing anything, look at what you have: <code>ls -l</code> for files, <code>ls -ld</code> for a directory itself, and check which user the failing process runs as. Half of all permission mysteries end at that step.</p>
<h2>Recursive chmod without making every file executable</h2>
<p><code>chmod -R 755 /var/www/site</code> is another common shortcut, and it marks every image, stylesheet and text file executable. It rarely breaks anything immediately, but it is sloppy and can matter where a server decides what to run by permission bits. Set directories and files separately instead:</p>
<pre>find /var/www/site -type d -exec chmod 755 {} +
find /var/www/site -type f -exec chmod 644 {} +</pre>
<p>Then re-apply 600 to anything holding secrets, because the sweep just made it world-readable. New files get their starting mode from your umask: the common umask of 022 turns the default 666 for files into 644 and 777 for directories into 755, which is why fresh uploads usually arrive with sane permissions already.</p>
<h2>Still denied, even with generous permissions?</h2>
<ul>
<li><strong>A parent directory blocks the path.</strong> Every directory above the file needs execute permission for the process user. <code>namei -l /var/www/site/uploads/file.txt</code> prints each level with its owner and mode, which finds the blocking folder in seconds.</li>
<li><strong>SSH refuses your key.</strong> Private keys must be 600 and the <code>~/.ssh</code> directory 700; SSH deliberately ignores keys that other users could read, with an error about permissions being too open.</li>
<li><strong>The script has no execute bit or a broken first line.</strong> <code>Permission denied</code> when running <code>./script.sh</code> often just needs <code>chmod u+x script.sh</code>. If it then fails with a bad interpreter message, the shebang line may carry Windows line endings from an editor on another machine.</li>
<li><strong>Something else is enforcing rules.</strong> A read-only filesystem, a <code>noexec</code> mount, access control lists shown as a <code>+</code> in <code>ls -l</code>, or SELinux/AppArmor can all deny access that the digits seem to allow. At that point more chmod will not help; read the actual error and the system log.</li>
</ul>
<h2>The extra digits: sticky bit and setgid</h2>
<p>Occasionally you will see four digits. The leading one adds special bits: <code>1777</code> on <code>/tmp</code> is the sticky bit, which lets everyone write to the shared directory but only delete their own files. <code>2775</code> on a team directory is setgid, making new files inherit the directory group so collaborators keep access. These are deliberate designs for shared folders, not stronger versions of 777 to sprinkle on a website.</p>
<h2>Frequently asked questions</h2>
<h3>What is the difference between 755 and 644?</h3>
<p>Only the execute bits. 755 (<code>rwxr-xr-x</code>) suits directories and programs; 644 (<code>rw-r--r--</code>) suits ordinary files that nobody needs to run.</p>
<h3>Is chmod 777 ever acceptable?</h3>
<p>On a throwaway local test folder, maybe. On anything reachable by a web server or shared with other users, it trades a small ownership fix for a standing invitation. Fix the owner instead.</p>
<h3>How do I make a script executable only for me?</h3>
<p><code>chmod 700 script.sh</code>, or <code>chmod u+x script.sh</code> if the read and write bits are already right. The <a href="/chmod-calculator">chmod calculator</a> shows the resulting letters before you run the command.</p>
<h3>I set 777 and it still fails. What now?</h3>
<p>Check the parent directories with <code>namei -l</code>, confirm the process user and file owner, and look for read-only mounts, ACLs or SELinux denials. The digits are only one layer of the decision.</p>`,
  },
  {
    slug: 'cron-every-5-minutes-job-not-running-zh',
    lang: 'zh',
    pairSlug: 'cron-every-5-minutes-and-why-cron-job-not-running',
    title: 'Cron 每 5 分钟执行一次怎么写？*/5、0 0 * * * 是什么意思，任务不跑怎么查',
    description: 'cron 每五分钟执行的表达式怎么写、0 0 * * * 怎么读，以及任务不运行的时区、PATH、百分号和权限原因，逐项排查。',
    date: '2026-12-28',
    toolPath: '/crontab-generator',
    toolName: 'Crontab 生成器',
    body: `<p>你想让一个脚本每五分钟跑一次，搜到的表达式是 <code>*/5 * * * *</code>，这一步不难。真正让人头疼的是后面：任务在错误的整点跑、一个小时跑了六十次、或者在终端里明明能跑的命令放进 crontab 就毫无动静。这些意外大多来自两件事：cron 怎么读它的五个字段，以及它继承到的 shell 环境少得可怜。</p>
<p>先想写好或核对表达式，可以用本站的<a href="/crontab-generator">Crontab 生成器</a>，它会在浏览器里用大白话解释这个计划；服务器上任务不听话时，再按下面这份清单逐项排查。</p>
<h2>五个字段，顺序别记错</h2>
<p>经典 crontab 一行是五个时间字段加命令，没有秒这一位：</p>
<pre>分钟  小时  日  月  星期  命令
0-59  0-23  1-31  1-12  0-7  /path/to/script.sh</pre>
<p>星号表示该字段的每一个取值；逗号是列表（如 <code>0,30</code>），连字符是范围（如 <code>1-5</code>），斜杠是步长（如 <code>*/5</code>）。小时用 24 小时制，晚上 9 点写 <code>21</code>，不能写 <code>9 PM</code>。星期字段里 0 和 7 在 Linux cron 上都表示周日，周一是 1、周五是 5，所以工作日任务以 <code>1-5</code> 结尾。月份和星期的英文缩写（如 <code>JAN</code>、<code>MON</code>）在很多实现里也能用，但数字在不同系统之间更通用。</p>
<h2>每 5 分钟是按时钟对齐，不是保存后 5 分钟</h2>
<pre>*/5 * * * * /path/to/script.sh</pre>
<p>步长从分钟字段的起点数起，所以它在 0、5、10、15……55 分运行，一小时十二次、一天 288 次，永远和时钟对齐。10:07 保存 crontab，第一次运行是 10:10，不是 10:12。cron 不记得你什么时候装的这一行，也没有任何表达式表示“从现在起五分钟”；真需要相对某个事件延迟，那是队列或者程序内部 sleep 的事，不是定时计划的事。</p>
<p>两个长得很像的写法最容易写错：<code>5 * * * *</code> 是每小时的 05 分跑一次；<code>* * * * *</code> 是每分钟都跑。步长还要能整除字段才均匀：分钟里写 <code>*/7</code> 会在 0、7、14……56 分触发，然后下一个整点的 0 分再来，中间留一个四分钟的间隔。分钟字段安全的步长是 2、3、4、5、6、10、12、15、20、30。日字段的步长从 1 数起，所以 <code>0 0 */5 * *</code> 是每月 1、6、11、16、21、26、31 日的零点，并不是跨月连续的每五天。</p>
<h2>0 0 * * * 和其他常见写法是什么意思</h2>
<pre>0 * * * *        每小时整点
0 0 * * *        每天 00:00
0 9 * * 1-5      周一到周五 09:00
30 2 * * 0       每周日 02:30
0 0 1 * *        每月 1 日 00:00
0 */6 * * *      00:00、06:00、12:00、18:00</pre>
<p>注意这些写法的分钟都钉死为 <code>0</code>。如果留成星号，比如 <code>* 9 * * 1-5</code>，任务会在 9 点这一小时里每分钟跑一次，六十次而不是一次。支持简写的系统里，<code>@hourly</code>、<code>@daily</code>、<code>@weekly</code>、<code>@monthly</code> 和对应的五字段写法等价。</p>
<h2>日和星期同时限制时是“或”，不是“且”</h2>
<p>两个日期字段都被限制时，经典 cron 在<em>任意一个</em>匹配时就运行，而不是两个都匹配。所以 <code>0 0 13 * 5</code> 不是“13 号星期五”，而是每个星期五加上每个月的 13 号都跑。真要 13 号星期五，就每天或每周跑一次，让脚本自己检查日期。这是文档里写明的行为，不是 bug，几乎每个人都会被它坑一次。</p>
<h2>时区看服务器时钟，不看你的手表</h2>
<p><code>0 0 * * *</code> 是 cron 守护进程所在时区的零点，很多云服务器是 UTC。于是你以为的上海零点备份，实际在本地早上 8 点跑。先在服务器上用 <code>date</code> 和 <code>timedatectl</code> 确认，再怀疑表达式。有些 cron 实现支持在 crontab 顶部写 <code>CRON_TZ=Asia/Shanghai</code>，但支持情况不一，要么在你的系统上验证，要么直接把小时换算成服务器时区。夏令时切换还会再添一层麻烦：落在被跳过那一小时里的任务可能迟到或不跑，落在重复那一小时里的通常只跑一次。在意本地墙钟时间的任务，切换日前后要实测。</p>
<h2>任务不跑的工作清单</h2>
<ol>
<li><strong>装在对的用户下面了吗？</strong><code>crontab -l</code> 看的是你自己的 crontab；用 root 加的任务不会出现在这里，需要 root 的任务放在你的 crontab 里会静默失败。顺便确认 cron 服务本身在运行。</li>
<li><strong>用绝对路径。</strong>cron 的 <code>PATH</code> 很短，也不加载你的 shell 配置。终端里能跑的 <code>python3 script.py</code> 在 cron 里可能找不到。写成 <code>/usr/bin/python3 /home/you/script.py</code>，并记住工作目录通常是你的家目录，不是脚本所在文件夹。</li>
<li><strong>百分号要转义。</strong>在 crontab 里，未转义的 <code>%</code> 会被变成换行，后面的内容变成标准输入。日期格式是经典受害者：在 crontab 里写 <code>date +\%Y-\%m-\%d</code>，或者把命令搬进脚本文件，就不用转义了。</li>
<li><strong>脚本要可执行，或者写明解释器。</strong>脚本需要执行权限和 <code>#!/bin/sh</code> 这样的 shebang 行，或者用 <code>/bin/sh /path/to/script.sh</code> 调用。本站的 <a href="/chmod-calculator">chmod 计算器</a> 可以查每个权限数字的含义。</li>
<li><strong>把输出记下来。</strong>cron 的输出要么被丢弃要么发邮件，很多服务器上那封邮件无处可去。排查时在命令后加 <code>&gt;&gt; /tmp/myjob.log 2&gt;&amp;1</code>，错误会落进你能看的文件。再用 <code>journalctl</code> 或 <code>/var/log/syslog</code> 里的 cron 记录确认任务到底启动过没有。</li>
<li><strong>按 cron 的方式测试。</strong>用同一个用户、在别的目录里，原样运行那一整行命令。如果它只在你的项目目录里、或只在你设了环境变量时才能跑，cron 是复现不了的。</li>
<li><strong>小心重叠运行。</strong>cron 不等上一次跑完。一个五分钟任务偶尔跑七分钟，早晚会有两个副本同时运行。用 <code>flock -n /tmp/myjob.lock /path/to/script.sh</code> 挡住第二个副本，让它直接退出而不是叠罗汉。</li>
</ol>
<h2>秒级需求和其他调度器</h2>
<p>经典 cron 跑不了每 30 秒，它的最小单位是一分钟。常见凑法是写两行，一行正常、一行在命令前 <code>sleep 30</code>，但 systemd timer 或正经的任务队列更干净。另外注意方言差异：Quartz 和 Spring 在最前面加了秒字段，AWS EventBridge 把表达式包在 <code>cron(...)</code> 里还多一个年份字段，GitHub Actions 用经典五字段但繁忙时可能延迟或丢弃运行。把表达式在这些系统之间原样复制、不调整字段数，是排出一堆莫名其妙计划的可靠方法。</p>
<h2>常见问题</h2>
<h3>*/5 是从我保存 crontab 那一刻开始数吗？</h3>
<p>不是。它和时钟对齐：在 0、5、10……分运行，和这一行什么时候装的无关。</p>
<h3>我的每日任务为什么早上 8 点才跑，而不是零点？</h3>
<p>几乎肯定是时区：服务器时钟多半是 UTC，你以为的是本地时间。在服务器上查 <code>date</code> 并换算小时，或在 cron 支持时设置时区。</p>
<h3>命令在终端能跑，在 cron 里不行，为什么？</h3>
<p>环境不同。cron 的 <code>PATH</code> 很短、没有 shell 配置、工作目录也不一样。绝对路径、写明解释器、把输出重定向到日志文件，很快就能找到原因。</p>
<h3>装之前怎么核对表达式？</h3>
<p>把表达式粘贴到<a href="/crontab-generator">Crontab 生成器</a>里读大白话解释，再在服务器上核对时区和日期字段的“或”规则。</p>`,
  },
  {
    slug: 'chmod-755-vs-644-vs-777-zh',
    lang: 'zh',
    pairSlug: 'chmod-755-vs-644-vs-777-permission-denied-fix',
    title: 'chmod 755、644、777 有什么区别？Permission denied 别乱开 777',
    description: 'chmod 755、644、600、777 分别允许什么，为什么 777 不是权限被拒的正确解法，以及属主、目录执行位和递归 chmod 怎么安全处理。',
    date: '2026-12-28',
    toolPath: '/chmod-calculator',
    toolName: 'chmod 计算器',
    body: `<p>上传失败、脚本起不来、或者 Web 服务器回了个 403 Forbidden，网上给的第一个药方往往是 <code>chmod -R 777</code>。它经常能让报错消失——代价是这台机器上的每个账号都能读、改、运行这些文件。在共享服务器上，这包括其他网站和任何被攻陷的进程。真正的原因通常小得多：属主不对、目录进不去、或者少了一个执行位。</p>
<p>用本站的 <a href="/chmod-calculator">chmod 计算器</a> 把勾选框换算成命令，再用这篇挑一组事后说得清道理的数字。</p>
<h2>三位数字：属主、属组、其他人</h2>
<p>Linux 和 macOS 上每个文件和目录都有三组权限：属主的、属组的、其他所有人的。每组是一个数字，由读（4）、写（2）、执行（1）相加得到：</p>
<pre>7 = rwx   读 + 写 + 执行
6 = rw-   读 + 写
5 = r-x   读 + 执行
4 = r--   只读
0 = ---   什么都没有</pre>
<p>所以 <code>chmod 755 script.sh</code> 给属主 <code>rwx</code>，给属组和其他人 <code>r-x</code>。在 <code>ls -l</code> 的输出里它显示为 <code>-rwxr-xr-x</code>：第一个字符是类型（<code>-</code> 文件、<code>d</code> 目录），后面三组权限按属主/属组/其他人的顺序排列。符号写法用字母表达同样的意思：<code>chmod u=rwx,g=rx,o=rx</code> 恰好就是 755，<code>chmod u+x</code> 只给属主加执行。只想自己能运行文件时，优先写 <code>u+x</code> 而不是光秃秃的 <code>+x</code>，因为裸 <code>+x</code> 在 umask 允许时可能连属组和其他人一起加。</p>
<h2>真正用得上的数字</h2>
<pre>644  rw-r--r--  普通文件：HTML、图片、不含密钥的配置
755  rwxr-xr-x  目录，以及允许别人运行的脚本或程序
600  rw-------  私密文件：SSH 私钥、.env、含密码的配置
700  rwx------  私密目录：~/.ssh、个人脚本目录
775  rwxrwxr-x  属组必须能写的团队共享目录
777  rwxrwxrwx  所有人什么都能做——几乎永远不对</pre>
<p>服务器上的日常规矩是目录 755、文件 644。目录需要执行位的原因和程序不同：在目录上，<code>x</code> 表示能进入并访问里面的文件，<code>r</code> 表示能列出文件名，<code>w</code> 表示能创建或删除条目。最后一点最出人意料：删文件取决于所在目录的写权限，不取决于文件本身，所以可写目录里的只读文件照样能被删。这也意味着目录设成 777 时，任何人都能删掉或替换里面的文件，不管文件本身写的是什么权限。</p>
<h2>为什么 777 是错的解法</h2>
<p>权限被拒，通常意味着干活的进程不是文件属主，又没有它需要的那个位。PHP 站点写不了自己的 uploads 目录是经典场景：文件属于你的登录用户，但 Web 服务器以 <code>www-data</code> 之类的账号运行。<code>chmod 777</code> 用“向所有人敞开”掩盖了这个错位，包括同一台机器上的其他站点和用户，他们随后就能放进一个服务器会乖乖执行的脚本。</p>
<p>更小的修法是改属主。把服务器必须写的那个目录交给服务器账号，权限保持收紧：</p>
<pre>sudo chown www-data:www-data /var/www/site/uploads
sudo chmod 755 /var/www/site/uploads</pre>
<p>只有属组确实也需要写时才用 775。改任何东西之前，先看清现状：文件用 <code>ls -l</code>，目录本身用 <code>ls -ld</code>，再确认出问题的进程以哪个用户运行。一半的权限谜题在这一步就结束了。</p>
<h2>递归 chmod 又不把每个文件都变成可执行</h2>
<p><code>chmod -R 755 /var/www/site</code> 是另一个常见捷径，它会把每张图片、每个样式表和文本文件都标成可执行。通常不会立刻出事，但很邋遢，在按权限位决定运行什么的服务器上还可能真出事。把目录和文件分开设置：</p>
<pre>find /var/www/site -type d -exec chmod 755 {} +
find /var/www/site -type f -exec chmod 644 {} +</pre>
<p>然后把含密钥的文件重新设回 600，因为刚才那一扫已经让它全世界可读了。新文件的起始权限由 umask 决定：常见的 umask 022 会把文件默认的 666 变成 644、目录默认的 777 变成 755，这就是新上传的文件通常自带合理权限的原因。</p>
<h2>权限给得很宽了，还是被拒？</h2>
<ul>
<li><strong>上级目录挡路。</strong>文件之上的每一层目录都需要进程用户的执行权限。<code>namei -l /var/www/site/uploads/file.txt</code> 会逐层打印属主和权限，几秒钟就能找到挡路的那个文件夹。</li>
<li><strong>SSH 拒绝你的私钥。</strong>私钥必须是 600、<code>~/.ssh</code> 目录必须是 700；SSH 会故意忽略其他用户能读的私钥，并报权限太开放的错误。</li>
<li><strong>脚本没有执行位，或者第一行坏了。</strong>运行 <code>./script.sh</code> 报 Permission denied，往往只需要 <code>chmod u+x script.sh</code>。如果随后报解释器错误，shebang 行可能带着在另一台机器编辑时留下的 Windows 换行符。</li>
<li><strong>还有别的规则在执法。</strong>只读文件系统、<code>noexec</code> 挂载、<code>ls -l</code> 里显示为 <code>+</code> 的访问控制列表（ACL）、SELinux/AppArmor，都可能拒绝数字上看似允许的访问。到这一步再 chmod 也没用，要去读真正的报错和系统日志。</li>
</ul>
<h2>多出来的那一位：粘滞位和 setgid</h2>
<p>偶尔你会看到四位数字。最前面一位是特殊位：<code>/tmp</code> 上的 <code>1777</code> 是粘滞位，让所有人都能往共享目录写，但只能删自己的文件。团队目录上的 <code>2775</code> 是 setgid，让新文件继承目录的属组，协作者不至于失去访问权。这些是为共享文件夹刻意设计的东西，不是“更强的 777”，别往网站上撒。</p>
<h2>常见问题</h2>
<h3>755 和 644 有什么区别？</h3>
<p>只差执行位。755（<code>rwxr-xr-x</code>）适合目录和程序；644（<code>rw-r--r--</code>）适合没人需要运行的普通文件。</p>
<h3>chmod 777 有能接受的时候吗？</h3>
<p>一次性的本地测试文件夹，也许。只要 Web 服务器能碰到、或和其他用户共享，它就是拿一个小的属主修法换一张长期敞开的邀请函。改属主吧。</p>
<h3>怎么让脚本只有我能运行？</h3>
<p><code>chmod 700 script.sh</code>；如果读写位已经对了，<code>chmod u+x script.sh</code> 也可以。运行命令前，可以先在 <a href="/chmod-calculator">chmod 计算器</a> 里看它对应的字母形式。</p>
<h3>我设了 777 还是失败，接下来查什么？</h3>
<p>用 <code>namei -l</code> 查上级目录，确认进程用户和文件属主，再看只读挂载、ACL 或 SELinux 的拒绝记录。数字只是判定的一层。</p>`,
  },
];

/** Newest first (date descending); stable sort keeps same-day order. */
export const guides: Guide[] = [...guidesByDate].sort((a, b) => b.date.localeCompare(a.date));

export interface Guide { slug: string; title: string; description: string; date: string; toolPath: string; toolName: string; body: string }

export const guides: Guide[] = [
  {
    slug: 'fix-invalid-json-errors',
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
];

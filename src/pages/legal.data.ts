export interface LegalPage { slug: string; title: string; description: string; date: string; body: string }

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy - Kix Dev Tools',
    description: 'How Kix Dev Tools handles your data: tools run locally in your browser, no account is needed, and only aggregate visit statistics are collected.',
    date: '2026-12-28',
    body: `<p>Last updated: 2026-12-28. Kix Dev Tools is maintained by <a href="https://aixmb.com/">AI星码</a>. This page explains, in plain terms, what happens to the data you type into the tools on this site.</p>
<h2>Your tool input stays in your browser</h2>
<p>The tools on this site run locally in your browser tab. Text, tokens, files and other input you paste or generate are processed on your device and are not uploaded to our server. There is no account system, and we do not ask for your name, email address or payment details to use a tool.</p>
<p>Some tools remember settings or recent input in your browser local storage so they are still there when you return — for example your language choice, dark or light theme, favourite tools, and the last text in certain converters. That storage lives on your device, is not sent to us, and you can clear it at any time through your browser site-data settings. Treat it like any other browser history: on a shared computer, clear it after working with sensitive values.</p>
<h2>Visit statistics</h2>
<p>We use a self-hosted Umami analytics script to count visits in aggregate: which pages are viewed, roughly which country and device type visitors use, and which site referred them. It helps us decide which tools and guides to improve. We do not use it to identify individual visitors, and the tool input described above is never part of these statistics.</p>
<h2>Cookies and advertising</h2>
<p>This site does not set advertising or cross-site tracking cookies. The small amount of storage described above is functional local storage, explained on the <a href="/cookies/">Cookies page</a>. If advertising is ever added, this policy and the Cookies page will be updated before it goes live.</p>
<h2>Hosting and external links</h2>
<p>The site is delivered through a content delivery network, which may keep standard technical logs such as IP address and browser type for security and delivery, under that provider policy. Pages link to sister sites such as <a href="https://aixmb.com/">AI星码</a> and other Kix tools; those sites have their own policies.</p>
<h2>Contact</h2>
<p>Questions about privacy can be sent through the <a href="/contact/">Contact page</a>. Because tool input never reaches us, we cannot recover, delete or look up anything you typed into a tool — clearing your browser site data removes the local copies.</p>`,
  },
  {
    slug: 'terms',
    title: 'Terms of Use - Kix Dev Tools',
    description: 'Terms for using the free Kix Dev Tools utilities: provided as-is, verify important output, and use the tools lawfully.',
    date: '2026-12-28',
    body: `<p>Last updated: 2026-12-28. By using Kix Dev Tools, maintained by <a href="https://aixmb.com/">AI星码</a>, you agree to these terms.</p>
<h2>Free tools, provided as-is</h2>
<p>Every tool and guide on this site is free to use, with no account required. The tools are provided as-is and as available, without warranties of any kind. We work to keep them correct, but we do not guarantee that output is error-free or fit for a particular purpose.</p>
<h2>Verify important output</h2>
<p>Developer utilities sit in the middle of real work: a generated hash, a converted timestamp, a chmod command or a cron schedule can affect production systems. Check important results before relying on them, especially before running commands on a server, changing permissions, or trusting a decoded token. Guides explain concepts and common failure modes; they are general information, not advice for your specific system.</p>
<h2>Acceptable use</h2>
<p>Use the tools lawfully and only on data you are entitled to process. Do not use this site to attack, overload or disrupt the service, to break into systems you do not own, or to process data in ways that violate the rights of others. Security research on your own systems and data is exactly what these tools are for.</p>
<h2>Your data</h2>
<p>Tool input is processed locally in your browser, as described in the <a href="/privacy/">Privacy Policy</a>. You remain responsible for the data you enter and for clearing browser storage on shared devices.</p>
<h2>Open source</h2>
<p>Kix Dev Tools is free and open source under the GPL-3.0 license, based on the original open-source work of Corentin Thomasset. The license governs copying and redistribution of the code; these terms govern use of this website.</p>
<h2>Changes</h2>
<p>Tools, guides and these terms may be updated over time. The date at the top shows the latest revision. Questions can be sent through the <a href="/contact/">Contact page</a>.</p>`,
  },
  {
    slug: 'contact',
    title: 'Contact - Kix Dev Tools',
    description: 'Contact Kix Dev Tools by email for bug reports, tool requests and privacy questions. Tool input is never uploaded, so please describe the problem instead.',
    date: '2026-12-28',
    body: `<p>Kix Dev Tools is maintained by <a href="https://aixmb.com/">AI星码</a>. The fastest way to reach us is email:</p>
<p><a href="mailto:aixmbpro@gmail.com">aixmbpro@gmail.com</a></p>
<h2>Bug reports and tool requests</h2>
<p>Found a tool that gives a wrong result, or a utility you wish existed here? Email us with the tool name, what you entered, what you expected and what happened instead. A small example input that reproduces the problem helps more than a screenshot. Please do not send real passwords, private keys, production tokens or customer data — a made-up example with the same shape is enough, because tool input normally never leaves your browser.</p>
<h2>Privacy questions</h2>
<p>Questions about the <a href="/privacy/">Privacy Policy</a> or the <a href="/cookies/">Cookies page</a> can go to the same address. Note that we cannot look up, recover or delete anything you typed into a tool, since it was processed locally on your device; clearing your browser site data removes local copies.</p>
<h2>More from AI星码</h2>
<p>Guides and tool round-ups are published on the <a href="https://aixmb.com/">AI星码 blog</a>, and the full directory of sister tool sites is at <a href="https://aixmb.cn/">aixmb.cn</a>.</p>`,
  },
  {
    slug: 'cookies',
    title: 'Cookies - Kix Dev Tools',
    description: 'Kix Dev Tools sets no advertising or tracking cookies. It uses functional browser local storage for language, theme, favourites and tool settings.',
    date: '2026-12-28',
    body: `<p>Last updated: 2026-12-28. Short version: Kix Dev Tools, maintained by <a href="https://aixmb.com/">AI星码</a>, does not set advertising cookies or cross-site tracking cookies.</p>
<h2>Local storage the site uses</h2>
<p>To make the tools convenient, your browser stores a few functional items on your own device:</p>
<ul>
<li>your language choice and dark or light theme;</li>
<li>which tools you marked as favourites and which menu categories are collapsed;</li>
<li>settings and recent input for some tools, such as converter options or the last JSON you formatted.</li>
</ul>
<p>This is browser local storage rather than cookies, it is not sent to our server, and it is not used to follow you across other websites. You can remove it at any time by clearing site data for this domain in your browser settings; the tools keep working, they just forget your preferences.</p>
<h2>Statistics</h2>
<p>Visit counting uses a self-hosted Umami script that records aggregate page views without identifying individual visitors, as described in the <a href="/privacy/">Privacy Policy</a>.</p>
<h2>If this changes</h2>
<p>If advertising or any cookie-based feature is added in the future, this page and the Privacy Policy will be updated first, and consent will be requested where the law requires it. Questions can be sent through the <a href="/contact/">Contact page</a>.</p>`,
  },
];

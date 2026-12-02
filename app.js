'use strict';

const navGroups = [
  { title: 'START HERE', items: [
    ['overview', 'Overview', '⌂'],
    ['getting-started', 'Getting started', '↗'],
    ['first-command', 'Your first command', '⌘'],
  ] },
  { title: 'BUILD YOUR BOT', items: [
    ['commands', 'Commands & files', '▤'],
    ['language', 'Command language', 'ƒ'],
    ['interactions', 'Slash commands & buttons', '◇'],
    ['events', 'Events & Gateway', '◉'],
    ['state', 'Saved data', '◫'],
  ] },
  { title: 'REFERENCE', items: [
    ['rest-api', 'REST API', '⇄'],
    ['function-reference', 'All functions', 'ƒ'],
    ['support', 'Permissions & support', '?'],
  ] },
];

const pages = {
  overview: {
    title: 'Overview', section: 'START HERE', description: 'A practical toolkit for building Discord bots with less boilerplate.',
    content: `
      <section class="hero">
        <img class="wordmark-banner" src="assets/wordmark.svg" alt="discord.sr">
        <div class="eyebrow">A small library for big bot ideas</div>
        <h1>Build bots.<br><span class="accent-text">Skip the boilerplate.</span></h1>
        <p class="lead">discord.sr gives you a compact command API, a readable command language, and direct access to Discord's REST and Gateway.</p>
        <div class="hero-actions"><a class="button button-primary" href="#getting-started">Start building <span class="button-arrow">→</span></a><a class="button button-secondary" href="#commands">Explore the API <span class="button-arrow">↗</span></a></div>
        <div class="hero-stats"><span><b>v0.1.0</b> on npm</span><span><b>Node 18+</b> runtime</span><span><b>135</b> built-in helpers</span><span><b>TypeScript</b> declarations</span></div>
      </section>
      <div class="code-window"><div class="code-titlebar"><span class="window-dots"><i></i><i></i><i></i></span><span class="code-filename">index.js</span><button class="copy-button" type="button"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"></path></svg>Copy</button></div><pre><code>const { Client } = require('@discordsr/discord-sr');

const client = new Client({ prefixes: ['!'] });

client.commands.add({
  name: 'ping',
  code: 'Pong! $ping ms',
});

client.login(process.env.DISCORD_TOKEN);</code></pre></div>
      <h2 id="why-sr">A friendlier starting point</h2>
      <p>Write a quick reply as plain text, add a helper only when you need one, or drop down to raw API requests when you want full control. Start simple; extend the bot as you learn.</p>
      <div class="feature-grid">
        <a class="feature-card" href="#commands"><span class="feature-icon">⌘</span><strong>Commands that read cleanly</strong><p>Register commands inline or keep them in files and load a folder.</p><span class="feature-arrow">↗</span></a>
        <a class="feature-card" href="#language"><span class="feature-icon">ƒ</span><strong>A small command language</strong><p>Use text, placeholders, conditions, and actions without writing a handler for every reply.</p><span class="feature-arrow">↗</span></a>
        <a class="feature-card" href="#rest-api"><span class="feature-icon">⇄</span><strong>Direct Discord access</strong><p>Use grouped REST helpers, uploads, interaction tools, or your own request.</p><span class="feature-arrow">↗</span></a>
      </div>
      <div class="callout info"><span class="callout-icon">i</span><p><strong>Released on npm (v0.1.0):</strong> Install <a href="https://www.npmjs.com/package/@discordsr/discord-sr" target="_blank" rel="noreferrer"><code>@discordsr/discord-sr</code></a> with <code>npm install @discordsr/discord-sr</code>. This guide marks what works today and calls out current limits—voice and sharding are not implemented yet.</p></div>
      <h2 id="choose-path">Choose your path</h2>
      <div class="feature-grid">
        <a class="path-card" href="#getting-started"><strong>I'm brand new</strong><p>Install the package, make a client, and run your first command.</p><span class="feature-arrow">01 →</span></a>
        <a class="path-card" href="#commands"><strong>I have commands already</strong><p>Learn command objects, folder loading, prefixes, and options.</p><span class="feature-arrow">02 →</span></a>
        <a class="path-card" href="#rest-api"><strong>I need deeper API access</strong><p>Browse resource methods and the raw REST escape hatch.</p><span class="feature-arrow">03 →</span></a>
      </div>
    `,
  },
  'getting-started': {
    title: 'Getting started', section: 'START HERE', description: 'Install discord.sr, create a Discord application, and connect your first client.',
    content: `
      <div class="eyebrow">Start here · 5 minutes</div><h1>Getting started</h1><p class="lead">A bot needs a Discord application, a private token, and a tiny Node.js entry file. This guide takes you from install to online.</p><div class="page-meta"><span>Beginner</span><i class="meta-dot"></i><span>About 5 minutes</span></div>
      <h2 id="requirements">What you'll need</h2><ul><li>Node.js 18 or newer</li><li>A Discord account and a test server where you can add an app</li><li>A bot token stored outside your source code</li></ul>
      <h2 id="install">Install the package</h2><p>In your bot project folder, install <a href="https://www.npmjs.com/package/@discordsr/discord-sr" target="_blank" rel="noreferrer"><code>@discordsr/discord-sr</code></a> from npm:</p><pre><code>npm init -y
npm install @discordsr/discord-sr</code></pre>
      <h2 id="application">Create a Discord application</h2><ol><li>Open the <a href="https://discord.com/developers/applications" target="_blank" rel="noreferrer">Discord Developer Portal</a> and create an application.</li><li>Open the <strong>Bot</strong> page and add a bot user.</li><li>Copy or reset the token, then save it as the <code>DISCORD_TOKEN</code> environment variable. Treat this token like a password.</li><li>For prefix commands, turn on <strong>Message Content Intent</strong> under Privileged Gateway Intents.</li><li>Use OAuth2 URL Generator to invite the bot to your test server with only the permissions it needs.</li></ol>
      <div class="callout warning"><span class="callout-icon">!</span><p><strong>Never paste a real token into a public chat, repository, screenshot, or bot.json file.</strong> If a token leaks, reset it in the Developer Portal immediately.</p></div>
      <h2 id="create-client">Create the client</h2><p>Create <code>index.js</code> in your project:</p><pre><code>const { Client } = require('@discordsr/discord-sr');

const client = new Client({
  intents: ['Guilds', 'GuildMessages', 'MessageContent'],
  prefixes: ['!'],
});

client.commands.add({
  name: 'hello',
  code: 'Hello there!',
});

client.login(process.env.DISCORD_TOKEN);</code></pre>
      <h2 id="run">Run your bot</h2><p>Set the token in your terminal, then start Node:</p><pre><code># PowerShell
$env:DISCORD_TOKEN = 'your-token-here'
node index.js</code></pre><p>In your server, type <code>!hello</code>. Your bot should answer with <code>Hello there!</code>.</p>
      <h2 id="cli">Optional: run with the CLI</h2><p>The package also ships a <code>discord-sr</code> CLI binary that reads a <code>bot.json</code> file (or a custom path like <code>npx discord-sr ./my-bot.json</code>) containing <code>commands</code> and optional <code>slashCommands</code>, <code>prefix</code>, <code>intents</code>, <code>applicationId</code>, <code>testGuildId</code>, and <code>dataFile</code>. Keep your bot token in <code>DISCORD_TOKEN</code>, never inside <code>bot.json</code>.</p>
      <div class="callout info"><span class="callout-icon">i</span><p>If startup fails, check the token, enabled intents, bot invite permissions, and the <a href="#support">troubleshooting guide</a>.</p></div>
    `,
  },
  'first-command': {
    title: 'Your first command', section: 'START HERE', description: 'Understand the smallest useful discord.sr command and how command code responds.',
    content: `
      <div class="eyebrow">Start here · Your first command</div><h1>Your first command</h1><p class="lead">A command definition is just a name and a response. Plain text in <code>code</code> gets sent automatically.</p>
      <h2 id="inline">Add it inline</h2><pre><code>client.commands.add({
  type: 'messageCreate',
  name: 'ping',
  code: 'Pong! $ping ms',
});</code></pre><p>With the prefix <code>!</code>, type <code>!ping</code>. The helper inserts the latest Gateway heartbeat latency.</p>
      <h2 id="file">Put it in a file</h2><p>Create <code>commands/ping.js</code>:</p><pre><code>module.exports = {
  type: 'messageCreate',
  name: 'ping',
  code: 'Pong! $ping ms',
};</code></pre><p>Then load the folder before connecting:</p><pre><code>client.commands.load('./commands');
client.login(process.env.DISCORD_TOKEN);</code></pre>
      <h2 id="placeholders">Personalize a response</h2><p>Use placeholders in a response template or command code:</p><pre><code>client.commands.add({
  name: 'hello',
  code: 'Hello $getUsername[]! Your ID is $getUserID[]',
});</code></pre>
      <div class="callout info"><span class="callout-icon">i</span><p>See <a href="#language">Command language</a> for all helpers, conditions, and persistent variables.</p></div>
    `,
  },
  commands: {
    title: 'Commands & files', section: 'BUILD YOUR BOT', description: 'Register prefix commands, split them into files, and add cooldowns or role requirements.',
    content: `
      <div class="eyebrow">Build your bot · Commands</div><h1>Commands &amp; files</h1><p class="lead">Keep your entry point small. Register commands directly or organize them into recursively loaded JavaScript files.</p>
      <h2 id="command-shape">Command shape</h2><pre><code>client.commands.add({
  type: 'messageCreate',
  name: 'hello',
  code: 'Hello $getMention[]!',
});</code></pre><p>A command needs <code>name</code> and either <code>code</code> or <code>response</code>. Text is sent automatically; action helpers such as <code>$sendMessage[]</code> send explicitly.</p>
      <h2 id="prefixes">Prefixes</h2><pre><code>const client = new Client({
  prefixes: ['!', '?'],
});</code></pre><p>Prefixes are checked longest-first. Prefix commands require the <code>MessageContent</code> intent enabled in both client options and the Developer Portal.</p>
      <h2 id="folder-loading">Load command folders</h2><p>Each <code>.js</code> file can export one command or an array. Nested folders are supported.</p><pre><code>// commands/fun/coin.js
module.exports = {
  type: 'messageCreate',
  name: 'coin',
  code: 'You got $random[1;2]!',
};</code></pre><pre><code>client.commands.load('./commands');</code></pre>
      <h2 id="access-controls">Cooldowns and role access</h2><pre><code>client.commands.add({
  name: 'staff',
  code: 'Staff command used.',
  cooldown: 10,
  requireRoles: ['STAFF_ROLE_ID'],
});</code></pre><p>Cooldowns are seconds, per user and per command. A member must have at least one role from <code>requireRoles</code>. These controls are stored in memory and reset when the process restarts.</p>
      <h2 id="collection-methods">Collection methods</h2><ul><li><code>client.commands.add(definition)</code> registers one command.</li><li><code>client.commands.load(folder)</code> loads a folder.</li><li><code>client.commands.has(name)</code> and <code>get(name)</code> inspect registered commands.</li><li><code>require('@discordsr/discord-sr/commands')</code> exports <code>loadCommands(bot, dir)</code> and <code>loadSlashCommands(bot, dir)</code> if you load folders via standalone helpers.</li></ul>
    `,
  },
  language: {
    title: 'Command language', section: 'BUILD YOUR BOT', description: 'Use discord.sr helpers for messages, variables, conditions, and custom extensions.',
    content: `
      <div class="eyebrow">Build your bot · Command language</div><h1>Command language</h1><p class="lead">Command code is a string. Plain text is sent; helper calls use <code>$name[arguments]</code>. Separate actions with semicolons.</p>
      <h2 id="messages">Messages and user details</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>What it does</th></tr></thead><tbody><tr><td><code>$sendMessage[text]</code></td><td>Send to the current channel.</td></tr><tr><td><code>$reply[text]</code></td><td>Send a response in the current channel.</td></tr><tr><td><code>$getUsername[]</code></td><td>Get the invoking user's username.</td></tr><tr><td><code>$getMention[]</code></td><td>Mention the invoking user.</td></tr><tr><td><code>$getUserID[]</code></td><td>Get their Discord ID.</td></tr><tr><td><code>$getChannelID[]</code> / <code>$getGuildID[]</code></td><td>Get the current channel or server ID.</td></tr><tr><td><code>$getArg[1]</code> / <code>$getArgs[]</code></td><td>Read command arguments.</td></tr><tr><td><code>$hasRole[roleId]</code></td><td>Check whether the user has a role.</td></tr></tbody></table></div>
      <h2 id="conditions">Conditions</h2><p><code>$when[condition;then;else]</code> evaluates only the selected branch. Supported comparisons include <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, and <code>contains</code>.</p><pre><code>$when[$profileGet[visits;0] > 4;Welcome back!;Welcome!]</code></pre>
      <h2 id="state">Saved values</h2><p>Shared state is global to the bot; profile state is scoped to the invoking user.</p><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Purpose</th></tr></thead><tbody><tr><td><code>$stateGet[key;fallback]</code></td><td>Read shared state.</td></tr><tr><td><code>$stateSet[key;value]</code></td><td>Save shared state.</td></tr><tr><td><code>$stateAdd[key;amount]</code></td><td>Add to shared numeric state.</td></tr><tr><td><code>$stateDelete[key]</code></td><td>Remove shared state.</td></tr><tr><td><code>$profileGet[key;fallback]</code></td><td>Read the current user's value.</td></tr><tr><td><code>$profileSet[key;value]</code></td><td>Save for the current user.</td></tr><tr><td><code>$profileAdd[key;amount]</code></td><td>Add to a user's numeric value.</td></tr><tr><td><code>$profileDelete[key]</code></td><td>Remove a user's value.</td></tr></tbody></table></div><p>State is saved to <code>.discord.sr-data.json</code> by default. Change it with <code>new Client({ dataFile: './data/bot-state.json' })</code>.</p>
      <h2 id="utilities">Utilities</h2><p><code>$ping</code>, <code>$random[min;max]</code>, <code>$upper[text]</code>, <code>$lower[text]</code>, and <code>$trim[text]</code>.</p>
      <h2 id="custom-functions">Add your own helpers</h2><pre><code>client.functions.add('double', ([value]) => String(Number(value) * 2));
client.commands.add({ name: 'twice', code: 'Result: $double[21]' });</code></pre><p>Custom handlers receive evaluated arguments and a command context. Built-in helper names are reserved.</p>
    `,
  },
  interactions: {
    title: 'Slash commands & buttons', section: 'BUILD YOUR BOT', description: 'Create slash commands, define options, add buttons, and respond to interactions.',
    content: `
      <div class="eyebrow">Build your bot · Interactions</div><h1>Slash commands &amp; buttons</h1><p class="lead">Register slash commands in code or load them from a folder. discord.sr syncs definitions registered with <code>applicationCommands</code> when ready.</p>
      <h2 id="slash-command">A basic slash command</h2><pre><code>client.applicationCommands.add({
  name: 'greet',
  description: 'Say hello',
  code: 'Hello $getUsername[]!',
});</code></pre>
      <h2 id="slash-options">Add options</h2><pre><code>client.applicationCommands.add({
  name: 'greet',
  description: 'Greet someone',
  options: [{
    name: 'name',
    description: 'Who to greet',
    type: 'string',
    required: true,
  }],
  code: 'Hello $getOption[name]!',
});</code></pre><p>Supported option types include <code>string</code>, <code>integer</code>, <code>number</code>, <code>boolean</code>, <code>user</code>, <code>channel</code>, <code>role</code>, <code>mentionable</code>, and <code>attachment</code>.</p>
      <h2 id="load-slashes">Load slash files</h2><pre><code>// slashes/ping.js
module.exports = {
  name: 'ping',
  description: 'Check the bot response',
  code: 'Pong! $ping ms',
};

client.applicationCommands.load('./slashes');</code></pre><p>Global command changes can take time to appear. Use <code>client.syncCommands({ guildId: 'TEST_SERVER_ID' })</code> for a test guild.</p>
      <h2 id="buttons">Buttons and callbacks</h2><pre><code>client.buttons.add({ id: 'agree', code: 'Thanks $getUsername[]!' });
client.commands.add({
  name: 'vote',
  code: '$sendButtons[Choose one;agree|Agree]',
});</code></pre><p>Button callbacks are registered by ID. One row supports up to five buttons.</p>
      <h2 id="interaction-responses">Interaction response helpers</h2><p>For more control, use <code>client.interactions</code> with the raw Gateway interaction: <code>respond</code>, <code>defer</code>, <code>deferUpdate</code>, <code>update</code>, <code>autocomplete</code>, <code>modal</code>, <code>followUp</code>, <code>editOriginal</code>, and <code>deleteOriginal</code>.</p><div class="callout warning"><span class="callout-icon">!</span><p>Modal submission routing and the full set of Discord component types are not implemented yet.</p></div>
    `,
  },
  events: {
    title: 'Events & Gateway', section: 'BUILD YOUR BOT', description: 'Configure Gateway intents and events, listen for messages, and understand client lifecycle.',
    content: `
      <div class="eyebrow">Build your bot · Gateway</div><h1>Events &amp; Gateway</h1><p class="lead">The client connects to Discord's Gateway, handles heartbeats and reconnects, and forwards selected events to your listeners.</p>
      <h2 id="intents">Intents</h2><pre><code>const client = new Client({
  intents: ['Guilds', 'GuildMessages', 'MessageContent'],
  events: ['messageCreate', 'interactionCreate'],
});</code></pre><p>Intents limit which event data Discord sends. Some intents are privileged and also need to be enabled in the Developer Portal.</p>
      <h2 id="lifecycle">Client lifecycle</h2><pre><code>client.onReady(({ user }) => {
  console.log('Online as ' + user.username);
});

client.login(process.env.DISCORD_TOKEN);</code></pre><p><code>client.onReady()</code> runs when the Gateway sends READY. <code>client.stop()</code> disconnects the client.</p>
      <h2 id="messages">Message events</h2><pre><code>client.onMessage(async ({ message, user, send }) => {
  if (message.content.toLowerCase().includes('help')) {
    await send('Try !help to see commands.');
  }
});</code></pre><p><code>onMessage</code> receives the simplified message context. Use <code>client.on('messageCreate', handler)</code> to observe the raw Gateway event when <code>messageCreate</code> is selected in <code>events</code>.</p>
      <h2 id="cache">Bounded event cache</h2><p>Gateway events populate <code>client.cache.users</code>, <code>guilds</code>, <code>channels</code>, <code>members</code>, and <code>messages</code>. Each collection is an LRU cache with a configurable <code>cacheSize</code> (default 1,000). This is not a full client-side object manager.</p>
      <h2 id="limits">Current limits</h2><ul><li>Voice connections are not implemented.</li><li>Sharding is not implemented.</li><li>Only the configured event stream is cached; there is no complete guild/member hydration.</li><li>Gateway reconnects are handled, but a full production sharding/session manager is still a future feature.</li></ul>
    `,
  },
  state: {
    title: 'Saved data', section: 'BUILD YOUR BOT', description: 'Save shared bot values and per-user profile values across restarts.',
    content: `
      <div class="eyebrow">Build your bot · Data</div><h1>Saved data</h1><p class="lead">Use state helpers for simple counters, settings, and user profiles. Data is persisted in a local JSON file—no database setup required.</p>
      <h2 id="shared">Shared values</h2><pre><code>client.commands.add({
  name: 'prefix',
  code: 'Current prefix: $stateGet[prefix;!]',
});</code></pre><p>Set values with <code>$stateSet[key;value]</code>, increment numbers with <code>$stateAdd[key;amount]</code>, and remove values with <code>$stateDelete[key]</code>.</p>
      <h2 id="profile">Per-user profiles</h2><pre><code>client.commands.add({
  name: 'visits',
  code: '$profileAdd[visits;1];$when[$profileGet[visits] > 1;Welcome back!;Welcome!]'
});</code></pre><p>Profile keys are stored separately per Discord user. Use <code>$profileGet</code>, <code>$profileSet</code>, <code>$profileAdd</code>, and <code>$profileDelete</code>.</p>
      <h2 id="lists-data">Persistent lists</h2><pre><code>client.commands.add({
  name: 'shopping',
  code: '$listPush[items;$getArgs[]];Items: $listJoin[items;, ]',
});</code></pre><p>Lists are stored in the same data file and can also be managed directly in JavaScript via <code>client.lists</code> (<code>create</code>, <code>get</code>, <code>set</code>, <code>push</code>, <code>pop</code>, <code>join</code>, <code>sort</code>, and more). See <a href="#function-reference">All functions</a> for every list helper.</p>
      <h2 id="file-path">Choose a data file</h2><pre><code>const client = new Client({
  dataFile: './data/bot-state.json',
});</code></pre><div class="callout warning"><span class="callout-icon">!</span><p>JSON-file storage is useful for small bots, not high-traffic multi-process deployments. Back up the file and don't run multiple bot processes writing the same file.</p></div>
    `,
  },
  'rest-api': {
    title: 'REST API', section: 'REFERENCE', description: 'Use resource namespaces, upload files, and call Discord REST endpoints directly.',
    content: `
      <div class="eyebrow">Reference · REST</div><h1>REST API</h1><p class="lead">Use convenience namespaces for common resources, or call any route through the raw REST method.</p>
      <h2 id="namespaces">Resource namespaces</h2><pre><code>const channel = await client.api.channels.get('CHANNEL_ID');
const messages = await client.api.channels.messages.list('CHANNEL_ID', { limit: 25 });
    await client.api.guilds.roles.create('GUILD_ID', { name: 'Helpers' }, 'Initial setup');</code></pre><p>Current groups include channels and messages, guilds, members, roles, users, webhooks, interactions, and moderation tools.</p>
      <h2 id="raw-request">Raw endpoint access</h2><pre><code>const result = await client.request(
  'GET',
  '/guilds/GUILD_ID',
);</code></pre><p>Routes must begin with <code>/</code>. Pass a body object for JSON requests or headers as the fourth argument.</p>
      <h2 id="uploads">File uploads</h2><pre><code>await client.sendFiles('CHANNEL_ID', {
  content: 'Here is the image',
  files: [{ path: './image.png' }],
});</code></pre><p>Supply each file as a local <code>path</code>, byte <code>data</code>, or <code>Blob</code>. Up to 10 files per message.</p>
      <h2 id="rate-limits">Rate limits and errors</h2><p>HTTP 429 responses are retried using Discord's <code>retry_after</code> value, up to eight times. The REST client does not yet schedule proactively by bucket. Other non-success responses reject with a <code>DiscordAPIError</code> containing status, code, and details.</p>
      <h2 id="moderation">Moderation helpers</h2><p><code>client.timeout(guildId, userId, durationMs, reason)</code>, <code>client.kick(...)</code>, and <code>client.ban(...)</code> are simple wrappers. Discord permissions and role hierarchy still apply.</p>
    `,
  },
  'function-reference': {
    title: 'All functions', section: 'REFERENCE', description: 'Complete in-site index of discord.sr command helpers, client methods, events, and REST groups.',
    content: `
      <div class="eyebrow">Reference · Complete index</div><h1>All functions</h1><p class="lead">A categorized index of discord.sr's implemented helpers and methods. The runtime currently has 135 built-in command helpers; this is not full Discord API parity. Use search to find a helper by name or purpose.</p>
      <h2 id="code-actions">Command-code actions</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Purpose</th></tr></thead><tbody><tr><td><code>$sendMessage[text]</code></td><td>Send text to the current channel.</td></tr><tr><td><code>$reply[text]</code></td><td>Send a response in the current channel.</td></tr><tr><td><code>$editMessage[text]</code></td><td>Edit the invoking prefix message.</td></tr><tr><td><code>$deleteMessage[]</code></td><td>Delete the invoking prefix message.</td></tr><tr><td><code>$addReaction[emoji]</code></td><td>React to the invoking prefix message.</td></tr><tr><td><code>$postEmbed[title;description;color]</code></td><td>Post a basic embed.</td></tr><tr><td><code>$sendButtons[text;id|label;...]</code></td><td>Post a row of up to five registered buttons.</td></tr></tbody></table></div>
      <h2 id="identity">Identity and context</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Purpose</th></tr></thead><tbody><tr><td><code>$getUsername[]</code></td><td>Invoking user's username.</td></tr><tr><td><code>$getUserID[]</code></td><td>Invoking user's ID.</td></tr><tr><td><code>$getMention[]</code></td><td>Invoking user's mention.</td></tr><tr><td><code>$getChannelID[]</code></td><td>Current channel ID.</td></tr><tr><td><code>$getGuildID[]</code></td><td>Current guild ID.</td></tr><tr><td><code>$hasRole[roleId]</code></td><td>Whether the invoking user has the role.</td></tr><tr><td><code>$getArg[index]</code></td><td>One prefix-command argument, 1-based.</td></tr><tr><td><code>$getArgs[]</code></td><td>All prefix-command arguments.</td></tr><tr><td><code>$getOption[name]</code></td><td>A slash-command option value.</td></tr></tbody></table></div>
      <h2 id="logic-data">Logic and saved data</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Purpose</th></tr></thead><tbody><tr><td><code>$when[condition;then;else]</code></td><td>Choose one branch using a comparison.</td></tr><tr><td><code>$stateGet[key;fallback]</code></td><td>Read a shared persistent value.</td></tr><tr><td><code>$stateSet[key;value]</code></td><td>Save a shared value.</td></tr><tr><td><code>$stateAdd[key;amount]</code></td><td>Increase shared numeric state.</td></tr><tr><td><code>$stateDelete[key]</code></td><td>Delete shared state.</td></tr><tr><td><code>$profileGet[key;fallback]</code></td><td>Read per-user state.</td></tr><tr><td><code>$profileSet[key;value]</code></td><td>Save per-user state.</td></tr><tr><td><code>$profileAdd[key;amount]</code></td><td>Increase per-user numeric state.</td></tr><tr><td><code>$profileDelete[key]</code></td><td>Delete per-user state.</td></tr></tbody></table></div>
      <h2 id="lists">Persistent lists</h2><p>Lists are saved to the configured data file. Indexes are zero-based; negative indexes work with <code>$listAt</code>.</p><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Arguments</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$listCreate[name;value;...]</code></td><td>Name and starting values</td><td>Create or replace a list.</td></tr><tr><td><code>$listPush[name;value;...]</code>, <code>$listUnshift[name;value;...]</code></td><td>Name and values</td><td>Append or prepend values.</td></tr><tr><td><code>$listPop[name]</code>, <code>$listShift[name]</code></td><td>Name</td><td>Remove and return the final or first value.</td></tr><tr><td><code>$listAt[name;index]</code></td><td>Name and zero-based index</td><td>Read a value; negative indexes count from the end.</td></tr><tr><td><code>$listSet[name;index;value]</code>, <code>$listRemove[name;index]</code></td><td>Name, index, optional value</td><td>Replace or remove one value.</td></tr><tr><td><code>$listSize[name]</code>, <code>$listClear[name]</code></td><td>Name</td><td>Get length or empty the list.</td></tr><tr><td><code>$listHas[name;value]</code>, <code>$listIndexOf[name;value]</code></td><td>Name and value</td><td>Check for a value or return its first index.</td></tr><tr><td><code>$listJoin[name;separator]</code>, <code>$listSlice[name;start;end]</code></td><td>Name and formatting/range arguments</td><td>Join or select part of a list.</td></tr><tr><td><code>$listReverse[name]</code>, <code>$listSort[name]</code>, <code>$listUnique[name]</code>, <code>$listShuffle[name]</code></td><td>Name</td><td>Transform and save the list.</td></tr></tbody></table></div>
      <h2 id="text-json-math">Text helpers</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Arguments</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$textLength[text]</code>, <code>$textCount[text;needle]</code></td><td>Text and optional search</td><td>Count code points or matches.</td></tr><tr><td><code>$textReplace[text;search;replacement]</code></td><td>Text and two strings</td><td>Replace every match.</td></tr><tr><td><code>$textSplit[text;separator]</code>, <code>$textWords[text]</code>, <code>$textLines[text]</code></td><td>Text and optional separator</td><td>Return JSON arrays of segments, words, or lines.</td></tr><tr><td><code>$textIncludes[text;search]</code>, <code>$textStartsWith[text;prefix]</code>, <code>$textEndsWith[text;suffix]</code></td><td>Text and value</td><td>Test a string relationship.</td></tr><tr><td><code>$textCapitalize[text]</code>, <code>$textTitleCase[text]</code>, <code>$textReverse[text]</code>, <code>$textSlug[text]</code></td><td>Text</td><td>Change case, reverse Unicode, or form a slug.</td></tr><tr><td><code>$textRepeat[text;count]</code>, <code>$textSlice[text;start;end]</code></td><td>Text and range arguments</td><td>Repeat or slice code points.</td></tr><tr><td><code>$textPadStart[text;length;fill]</code>, <code>$textPadEnd[text;length;fill]</code></td><td>Text and padding</td><td>Pad to a target length.</td></tr><tr><td><code>$textCharAt[text;index]</code>, <code>$textCodePointAt[text;index]</code>, <code>$textFromCodePoint[n;...]</code></td><td>Text/index or numbers</td><td>Read or construct Unicode characters.</td></tr><tr><td><code>$textEncodeURI</code>, <code>$textDecodeURI</code>, <code>$textEncodeComponent</code>, <code>$textDecodeComponent</code></td><td>Text</td><td>Encode/decode URL text.</td></tr><tr><td><code>$base64Encode[text]</code>, <code>$base64Decode[text]</code></td><td>UTF-8 text</td><td>Convert text to/from Base64.</td></tr><tr><td><code>$upper[text]</code>, <code>$lower[text]</code>, <code>$trim[text]</code></td><td>Text</td><td>Change case or trim outer whitespace.</td></tr></tbody></table></div><p>Example: <code>$textReplace[hello world;world;discord.sr]</code> returns <code>hello discord.sr</code>.</p>
      <h2 id="array-helpers">JSON-array helpers</h2><p>These stateless helpers take a JSON array string. For persistent named lists, use the <code>$list*</code> helpers instead.</p><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$arrayLength[json]</code>, <code>$arrayAt[json;index]</code></td><td>Read length or an item (negative index starts from the end).</td></tr><tr><td><code>$arrayIncludes[json;value]</code>, <code>$arrayIndexOf[json;value]</code></td><td>Search an array.</td></tr><tr><td><code>$arrayJoin[json;separator]</code></td><td>Join array values into text.</td></tr><tr><td><code>$arrayPush[json;value;...]</code>, <code>$arrayUnshift[json;value;...]</code></td><td>Return an array with appended/prepended values.</td></tr><tr><td><code>$arrayPop[json]</code>, <code>$arrayShift[json]</code></td><td>Return an array without its last/first value.</td></tr><tr><td><code>$arraySplice[json;start;count;value;...]</code></td><td>Return an array after splicing.</td></tr><tr><td><code>$arraySlice[json;start;end]</code>, <code>$arrayFlatten[json;depth]</code></td><td>Select or flatten an array.</td></tr><tr><td><code>$arrayConcat[json;json;...]</code></td><td>Concatenate arrays.</td></tr><tr><td><code>$arrayReverse[json]</code>, <code>$arraySort[json;order]</code>, <code>$arrayUnique[json]</code>, <code>$arrayRandom[json]</code></td><td>Transform or select an array value.</td></tr></tbody></table></div>
      <h2 id="json-helpers">JSON helpers</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Arguments</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$jsonParse[text]</code></td><td>JSON text</td><td>Validate and normalize JSON.</td></tr><tr><td><code>$jsonRead[json;path]</code></td><td>JSON and dot path</td><td>Read a value such as <code>user.name</code>.</td></tr><tr><td><code>$jsonHas[json;path]</code></td><td>JSON and dot path</td><td>Check whether a property exists.</td></tr><tr><td><code>$jsonWrite[json;path;value]</code></td><td>JSON, dot path, value</td><td>Return a new JSON string with the value written.</td></tr><tr><td><code>$jsonMerge[json;json;...]</code></td><td>Two or more JSON objects</td><td>Shallow-merge left to right.</td></tr><tr><td><code>$jsonStringify[json;spaces]</code></td><td>JSON and optional indent size</td><td>Format valid JSON.</td></tr></tbody></table></div>
      <h2 id="math-helpers">Math helpers</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Arguments</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$mathAdd</code>, <code>$mathSubtract</code>, <code>$mathMultiply</code>, <code>$mathDivide</code></td><td>Two or more numeric arguments, separated by semicolons</td><td>Arithmetic; division by zero is rejected.</td></tr><tr><td><code>$mathMin</code>, <code>$mathMax</code></td><td>One or more numbers</td><td>Find the minimum or maximum.</td></tr><tr><td><code>$mathAbs[n]</code>, <code>$mathSqrt[n]</code>, <code>$mathPow[base;power;...]</code></td><td>Numeric arguments</td><td>Absolute value, square root, or exponentiation.</td></tr><tr><td><code>$mathRound[n;precision]</code>, <code>$mathFloor[n]</code>, <code>$mathCeil[n]</code></td><td>Number and optional precision</td><td>Round or move to an integer boundary.</td></tr><tr><td><code>$random[min;max]</code>, <code>$ping</code></td><td>Bounds or none</td><td>Random integer or Gateway latency.</td></tr></tbody></table></div>
      <h3 id="math-more">More math</h3><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$mathModulo[a;b]</code>, <code>$mathSign[n]</code>, <code>$mathTrunc[n]</code></td><td>Remainder, sign, and truncate toward zero.</td></tr><tr><td><code>$mathClamp[n;min;max]</code>, <code>$mathInRange[n;min;max]</code></td><td>Clamp or inclusively check bounds.</td></tr><tr><td><code>$mathAverage[n;...]</code>, <code>$mathPercent[value;total]</code></td><td>Average and percentage.</td></tr><tr><td><code>$mathHexToInt[hex]</code>, <code>$mathIntToHex[color]</code></td><td>Convert 24-bit colors.</td></tr><tr><td><code>$mathOrdinal[n]</code>, <code>$mathFactorial[n]</code>, <code>$mathGcd[a;b]</code>, <code>$mathLcm[a;b]</code></td><td>Ordinal suffix, factorial, GCD, and LCM.</td></tr><tr><td><code>$mathLog[n;base]</code>, <code>$mathSin[degrees]</code>, <code>$mathCos[degrees]</code>, <code>$mathTan[degrees]</code></td><td>Logarithm and degree-based trigonometry.</td></tr><tr><td><code>$mathRadians[degrees]</code>, <code>$mathDegrees[radians]</code></td><td>Convert angle units.</td></tr></tbody></table></div>
      <h2 id="time-helpers">Time and duration</h2><div class="table-wrap"><table><thead><tr><th>Helper</th><th>Arguments</th><th>Behavior</th></tr></thead><tbody><tr><td><code>$timeNow[]</code>, <code>$timeUnix[]</code></td><td>None</td><td>Milliseconds or Unix seconds.</td></tr><tr><td><code>$timeISO[timestamp]</code>, <code>$timeParse[date]</code></td><td>Optional timestamp or date string</td><td>ISO date or milliseconds.</td></tr><tr><td><code>$timeFormatDiscord[timestamp;style]</code></td><td>Timestamp; style: t, T, d, D, f, F, R</td><td>Discord timestamp mention.</td></tr><tr><td><code>$durationFormat[milliseconds]</code>, <code>$durationParse[text]</code></td><td>Milliseconds or e.g. <code>1h 30m</code></td><td>Format or parse duration; supported units are ms, s, m, h, d, w.</td></tr></tbody></table></div>
      <h2 id="client-methods">Client methods</h2><div class="table-wrap"><table><thead><tr><th>Group</th><th>Methods</th></tr></thead><tbody><tr><td>Lifecycle</td><td><code>login</code>, <code>start</code>, <code>stop</code>, <code>onReady</code>, <code>onMessage</code>, <code>on</code></td></tr><tr><td>Commands</td><td><code>commands.add</code>, <code>commands.load</code>, <code>commands.get</code>, <code>commands.has</code>, <code>applicationCommands.add</code>, <code>applicationCommands.load</code>, <code>syncCommands</code></td></tr><tr><td>Messages</td><td><code>send</code>, <code>sendFiles</code>, <code>sendEmbed</code>, <code>sendButtons</code>, <code>edit</code>, <code>delete</code>, <code>react</code>, <code>getChannel</code></td></tr><tr><td>Moderation</td><td><code>timeout</code>, <code>kick</code>, <code>ban</code></td></tr><tr><td>Extensions</td><td><code>buttons.add</code>, <code>functions.add</code>, <code>functions.has</code>, <code>functions.remove</code></td></tr><tr><td>Saved data</td><td><code>variables.get/set/add/delete</code>, <code>profiles.get/set/add/delete</code>, <code>lists.*</code></td></tr></tbody></table></div>
      <h2 id="interactions-cache">Interactions and cache</h2><p><code>client.interactions</code> provides <code>respond</code>, <code>defer</code>, <code>deferUpdate</code>, <code>update</code>, <code>autocomplete</code>, <code>modal</code>, <code>followUp</code>, <code>editOriginal</code>, and <code>deleteOriginal</code>.</p><p><code>client.cache</code> has bounded <code>users</code>, <code>guilds</code>, <code>channels</code>, <code>members</code>, and <code>messages</code> collections. Each collection supports <code>get</code>, <code>set</code>, <code>has</code>, <code>delete</code>, <code>clear</code>, and iteration.</p>
      <h2 id="rest-resources">REST resource methods</h2><div class="table-wrap"><table><thead><tr><th>Namespace</th><th>Available operations</th></tr></thead><tbody><tr><td><code>api.channels</code></td><td>Channel CRUD, typing, announcement follow, permission overwrites.</td></tr><tr><td><code>api.channels.messages</code></td><td>Message CRUD, files, pins, reaction listing and deletion, bulk delete, crosspost, poll expiry.</td></tr><tr><td><code>api.channels.invites</code>, <code>webhooks</code>, <code>threads</code></td><td>Create/list invites; list webhooks; create/join/leave threads and list thread members.</td></tr><tr><td><code>api.guilds</code></td><td>Get/update, audit logs, voice-state updates, stage instances, integrations, prune, welcome screen, widget.</td></tr><tr><td><code>api.guilds.channels</code>, <code>members</code>, <code>bans</code></td><td>List/create channels; list/get/update members; timeout/kick/ban/unban; ban list/lookups.</td></tr><tr><td><code>api.guilds.roles</code>, <code>emojis</code></td><td>List/create/update/delete roles and emojis; fetch one emoji.</td></tr><tr><td><code>api.guilds.scheduledEvents</code>, <code>automod</code>, <code>templates</code></td><td>Scheduled event CRUD/users; AutoMod rule CRUD; template list/create/sync.</td></tr><tr><td><code>api.users</code>, <code>api.invites</code>, <code>api.webhooks</code>, <code>api.interactions</code></td><td>User lookup/DM; invite lookup/delete; webhook operations; interaction callbacks.</td></tr></tbody></table></div><p>For methods outside these wrappers, use <code>client.request(method, route, body, headers)</code>. REST calls follow Discord's JSON payloads; 429 rate limits are retried up to eight times.</p>
      <div class="callout info"><span class="callout-icon">i</span><p>This catalog documents implemented features, not every Discord endpoint. Use <code>client.request(method, route, body)</code> for routes without a convenience method.</p></div>
    `,
  },
  support: {
    title: 'Permissions & support', section: 'REFERENCE', description: 'Solve common setup problems and understand what the library does not support yet.',
    content: `
      <div class="eyebrow">Reference · Support</div><h1>Permissions &amp; support</h1><p class="lead">Most first-run issues are token, intent, invite, or permission settings. Check these before debugging command code.</p>
      <h2 id="bot-offline">Bot stays offline</h2><ul><li>Confirm <code>DISCORD_TOKEN</code> is set in the terminal running Node.</li><li>Check the token in the Developer Portal and reset it if it may have leaked.</li><li>Check your network can reach Discord's API and Gateway.</li></ul>
      <h2 id="no-prefix-reply">Prefix command gets no reply</h2><ul><li>Enable <strong>Message Content Intent</strong> in the Developer Portal and pass it in <code>intents</code>.</li><li>Confirm the command prefix matches the configured <code>prefixes</code>.</li><li>Ensure the bot can view the channel and send messages.</li><li>Check the command's name and that its file was loaded before login.</li></ul>
      <h2 id="slash-not-visible">Slash command is missing</h2><ul><li>Use <code>client.applicationCommands.add()</code> or load the slash folder before login.</li><li>Check <code>applicationId</code> and the OAuth invite includes the <code>applications.commands</code> scope.</li><li>Try a test guild; global updates can take time.</li></ul>
      <h2 id="permissions">Moderation or role check fails</h2><p>The bot needs the matching Discord permission. Its highest role must also be above the member or role it is trying to manage.</p>
      <h2 id="known-limits">Known limits</h2><p>discord.sr v0.1.0 is an initial npm release. Voice, sharding, attachment editing, embed images and thumbnails, complete modal/component routing, complete event hydration, and per-bucket rate scheduling are not implemented yet.</p>
      <h2 id="reporting">Report an issue</h2><p>Include your Node version, installed <code>@discordsr/discord-sr</code> version, the smallest reproduction you can provide, and the complete error message. Remove bot tokens and other secrets before sharing logs.</p>
    `,
  },
};

const content = document.querySelector('#doc-content');
const nav = document.querySelector('#sidebar-nav');
const tocNav = document.querySelector('#toc-nav');
const tocPanel = document.querySelector('#toc-panel');
const breadcrumbs = document.querySelector('#breadcrumbs');
const searchBackdrop = document.querySelector('#search-backdrop');
const searchInput = document.querySelector('#search-input');
const searchResults = document.querySelector('#search-results');
let currentPage = 'overview';
let searchItems = [];
let selectedResult = 0;

function renderNavigation() {
  nav.innerHTML = navGroups.map((group) => `
    <section class="nav-group">
      <p class="nav-label">${group.title}</p>
      ${group.items.map(([key, label, icon]) => `<a class="nav-item" data-page="${key}" href="#${key}"><span class="nav-icon">${icon}</span><span>${label}</span>${key === 'function-reference' ? '<span class="nav-count">135</span>' : ''}</a>`).join('')}
    </section>`).join('');
}

function renderPage(key, pushFocus = true) {
  const page = pages[key] || pages.overview;
  currentPage = pages[key] ? key : 'overview';
  document.title = `${page.title} · discord.sr Docs`;
  content.innerHTML = `${page.content}<nav class="doc-pagination" aria-label="Page navigation">${pagination(currentPage)}</nav>`;
  breadcrumbs.innerHTML = `<span>Docs</span><span class="crumb-slash">/</span><strong>${page.title}</strong>`;
  nav.querySelectorAll('[data-page]').forEach((item) => item.classList.toggle('active', item.dataset.page === currentPage));
  renderToc();
  bindCopyButtons();
  if (pushFocus) content.focus({ preventScroll: true });
  closeMobileNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function pagination(key) {
  const keys = Object.keys(pages);
  const index = keys.indexOf(key);
  const previous = keys[index - 1];
  const next = keys[index + 1];
  const link = (target, label, direction) => target
    ? `<a class="page-nav-card ${direction}" href="#${target}"><small>${label}</small><strong>${pages[target].title}</strong></a>`
    : '<span></span>';
  return `${link(previous, '← Previous', 'previous')}${link(next, 'Next →', 'next')}`;
}

function renderToc() {
  const headings = [...content.querySelectorAll('h2, h3')];
  tocPanel.hidden = headings.length < 2;
  tocNav.innerHTML = headings.map((heading) => {
    if (!heading.id) heading.id = slugify(heading.textContent);
    return `<a class="${heading.tagName === 'H3' ? 'toc-h3' : ''}" href="#${heading.id}">${heading.textContent}</a>`;
  }).join('');
}

function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function bindCopyButtons() {
  content.querySelectorAll('pre:not(.code-window pre)').forEach((pre) => {
    if (pre.parentElement.classList.contains('code-snippet')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'code-snippet';
    const button = document.createElement('button');
    button.className = 'copy-button snippet-copy';
    button.type = 'button';
    button.textContent = 'Copy';
    pre.before(wrapper);
    wrapper.append(button, pre);
  });
  content.querySelectorAll('.copy-button').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.closest('.code-window')?.querySelector('pre code')?.textContent
        || button.closest('.code-snippet')?.querySelector('pre code')?.textContent
        || button.parentElement?.nextElementSibling?.querySelector('code')?.textContent;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        const original = button.innerHTML;
        button.textContent = 'Copied!';
        window.setTimeout(() => { button.innerHTML = original; }, 1300);
      } catch {
        button.textContent = 'Copy unavailable';
      }
    });
  });
}

function pageFromHash() {
  const key = window.location.hash.slice(1);
  if (pages[key]) renderPage(key, false);
  else if (key) {
    const target = document.getElementById(decodeURIComponent(key));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openSearch() {
  searchBackdrop.hidden = false;
  searchInput.value = '';
  selectedResult = 0;
  renderSearchResults('');
  window.setTimeout(() => searchInput.focus(), 0);
}

function closeSearch() {
  searchBackdrop.hidden = true;
  document.querySelector('#search-trigger').focus();
}

function buildSearchItems() {
  searchItems = Object.entries(pages).map(([key, page]) => {
    const text = page.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return { key, title: page.title, section: page.section, description: page.description, text };
  });
}

function renderSearchResults(query) {
  const term = query.trim().toLowerCase();
  const matches = searchItems.filter((item) => !term || `${item.title} ${item.section} ${item.description} ${item.text}`.toLowerCase().includes(term));
  if (!matches.length) {
    searchResults.innerHTML = '<div class="search-empty">No pages match that search. Try another word.</div>';
    return;
  }
  selectedResult = Math.min(selectedResult, matches.length - 1);
  searchResults.innerHTML = matches.map((item, index) => {
    const excerpt = term ? excerptFor(item.text, term) : item.description;
    return `<button class="search-result ${index === selectedResult ? 'selected' : ''}" type="button" role="option" data-key="${item.key}" aria-selected="${index === selectedResult}"><strong>${item.title}<small style="display:inline;color:var(--subtle);font-weight:400"> · ${item.section}</small></strong><small>${excerpt}</small></button>`;
  }).join('');
  searchResults.querySelectorAll('.search-result').forEach((item) => item.addEventListener('click', () => goToPage(item.dataset.key)));
}

function excerptFor(text, term) {
  const index = text.toLowerCase().indexOf(term);
  if (index < 0) return text.slice(0, 100);
  const start = Math.max(0, index - 38);
  return `${start ? '…' : ''}${text.slice(start, index + term.length + 75)}…`;
}

function goToPage(key) {
  searchBackdrop.hidden = true;
  window.location.hash = key;
  renderPage(key);
}

function moveSearchSelection(step) {
  const results = [...searchResults.querySelectorAll('.search-result')];
  if (!results.length) return;
  selectedResult = (selectedResult + step + results.length) % results.length;
  results.forEach((result, index) => {
    result.classList.toggle('selected', index === selectedResult);
    result.setAttribute('aria-selected', String(index === selectedResult));
  });
  results[selectedResult].scrollIntoView({ block: 'nearest' });
}

function closeMobileNav() { document.body.classList.remove('nav-open'); }

renderNavigation();
buildSearchItems();
const initialPage = pages[window.location.hash.slice(1)] ? window.location.hash.slice(1) : 'overview';
renderPage(initialPage, false);

window.addEventListener('hashchange', pageFromHash);
document.querySelector('#search-trigger').addEventListener('click', openSearch);
document.querySelector('#search-input').addEventListener('input', (event) => {
  selectedResult = 0;
  renderSearchResults(event.target.value);
});
document.querySelector('#search-backdrop').addEventListener('click', (event) => {
  if (event.target === searchBackdrop) closeSearch();
});
document.querySelector('#search-input').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') { event.preventDefault(); moveSearchSelection(1); }
  if (event.key === 'ArrowUp') { event.preventDefault(); moveSearchSelection(-1); }
  if (event.key === 'Enter') {
    const selected = searchResults.querySelector('.search-result.selected');
    if (selected) goToPage(selected.dataset.key);
  }
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchBackdrop.hidden ? openSearch() : closeSearch();
  }
  if (event.key === 'Escape' && !searchBackdrop.hidden) closeSearch();
});
document.querySelector('#menu-button').addEventListener('click', () => document.body.classList.toggle('nav-open'));
document.querySelector('#sidebar-scrim').addEventListener('click', closeMobileNav);
document.querySelector('#theme-button').addEventListener('click', () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.setItem('discord-sr-theme', theme); } catch { /* Storage may be disabled in file previews. */ }
});
let savedTheme;
try { savedTheme = localStorage.getItem('discord-sr-theme'); } catch { savedTheme = null; }
if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme;

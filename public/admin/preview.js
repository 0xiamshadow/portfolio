/**
 * Custom preview templates for Decap CMS.
 *
 * Decap always shows *some* preview pane, but by default it's unstyled
 * black-on-white text with no relation to the live site. These templates
 * make the preview pane actually look like the real site (same dark
 * background, same accent color, same severity-tag styling for writeups)
 * so editing feels closer to "see it as you type" rather than filling out
 * a blind form and hoping.
 *
 * This is loaded via a plain <script> tag (see admin/index.html), so it
 * uses Decap's global `createClass` / `h` API rather than JSX/npm imports.
 */

var SEVERITY_COLORS = {
  info: '#6b93b0',
  low: '#7fa65c',
  medium: '#d9a441',
  high: '#d9772e',
  critical: '#d2564c',
};

CMS.registerPreviewStyle(`
  body { background: #0d1214; color: #e9ebe7; font-family: Inter, system-ui, sans-serif; padding: 32px; }
  .kicker { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #3fbfae; margin-bottom: 10px; }
  h1 { font-size: 28px; font-weight: 600; margin: 0 0 12px; letter-spacing: -0.01em; }
  .summary { color: #a3ada9; font-size: 15px; line-height: 1.6; margin-bottom: 16px; max-width: 60ch; }
  .chip { display: inline-flex; align-items: center; border: 1px solid #232d31; background: #10161a; color: #a3ada9; font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 2px 8px; border-radius: 4px; margin: 0 6px 6px 0; }
  .severity { display: inline-flex; align-items: center; gap: 6px; border-radius: 4px; padding: 2px 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; margin-right: 8px; }
  .severity::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  .draft-flag { display: inline-block; background: #d9a44122; color: #d9a441; border: 1px solid #d9a44166; font-size: 11px; padding: 2px 8px; border-radius: 4px; margin-bottom: 16px; font-family: monospace; }
  .body { color: #c7cdc9; line-height: 1.75; max-width: 68ch; }
  .body h2 { color: #e9ebe7; font-size: 18px; margin-top: 24px; }
  cover { display: block; max-width: 100%; border-radius: 8px; margin-bottom: 20px; border: 1px solid #232d31; }
`);

var ProjectPreview = createClass({
  render: function () {
    var entry = this.props.entry;
    var draft = entry.getIn(['data', 'draft']);
    var stack = entry.getIn(['data', 'stack']);
    var cover = this.props.getAsset(entry.getIn(['data', 'cover']));

    return h('div', {},
      draft ? h('span', { className: 'draft-flag' }, 'DRAFT — hidden on live site') : null,
      h('div', { className: 'kicker' }, entry.getIn(['data', 'category']) || 'Project'),
      cover ? h('img', { src: cover.toString(), style: { display: 'block', maxWidth: '100%', borderRadius: '8px', marginBottom: '20px', border: '1px solid #232d31' } }) : null,
      h('h1', {}, entry.getIn(['data', 'title']) || 'Untitled project'),
      h('p', { className: 'summary' }, entry.getIn(['data', 'summary'])),
      h('div', {}, stack ? stack.map(function (item, i) {
        return h('span', { className: 'chip', key: i }, item);
      }).toArray() : null),
      h('div', { className: 'body' }, this.props.widgetFor('body'))
    );
  },
});

var WriteupPreview = createClass({
  render: function () {
    var entry = this.props.entry;
    var draft = entry.getIn(['data', 'draft']);
    var severity = entry.getIn(['data', 'severity']) || 'info';
    var color = SEVERITY_COLORS[severity] || SEVERITY_COLORS.info;

    return h('div', {},
      draft ? h('span', { className: 'draft-flag' }, 'DRAFT — hidden on live site') : null,
      h('div', {},
        h('span', { className: 'severity', style: { color: color, background: color + '1a', border: '1px solid ' + color + '66' } }, severity),
        h('span', { className: 'chip' }, entry.getIn(['data', 'vulnClass']) || 'Vulnerability class'),
        h('span', { className: 'kicker', style: { display: 'inline', marginLeft: '8px' } }, entry.getIn(['data', 'source']))
      ),
      h('h1', { style: { marginTop: '14px' } }, entry.getIn(['data', 'title']) || 'Untitled writeup'),
      h('p', { className: 'summary' }, entry.getIn(['data', 'summary'])),
      h('div', { className: 'body' }, this.props.widgetFor('body'))
    );
  },
});

CMS.registerPreviewTemplate('projects', ProjectPreview);
CMS.registerPreviewTemplate('writeups', WriteupPreview);

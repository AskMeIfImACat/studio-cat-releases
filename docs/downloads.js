// Links to the latest release's files. Until GitHub answers, or if it doesn't, the page links to the releases page.
(async () => {
  'use strict';

  const repository = 'AskMeIfImACat/studio-cat-releases';
  const page = `https://github.com/${repository}`;
  const kinds = [['win-x64', 'Download for Windows'], ['win-arm64', 'Download for Windows on ARM']];

  const note = document.querySelector('#release');
  const list = document.querySelector('#files');

  function linkTo(href, label) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    return link;
  }

  async function latest() {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout?.(10000),
    });
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`GitHub answered ${response.status}`);
    }
    return response.json();
  }

  let release;
  try {
    release = await latest();
  } catch {
    note.replaceChildren('GitHub didn\'t say what the latest version is. Get it from the ',
      linkTo(`${page}/releases`, 'releases page'), '.');
    return;
  }
  if (!release) {
    const [watch, custom, releases] = ['Watch', 'Custom', 'Releases'].map((label) => {
      const bold = document.createElement('b');
      bold.textContent = label;
      return bold;
    });
    note.replaceChildren('The first version isn\'t out yet. To hear about it, open ',
      linkTo(page, 'StudioCat on GitHub'), ' and choose ', watch, ', then ', custom, ' and ', releases, '.');
    document.querySelector('#install').hidden = true;
    document.querySelector('#get').textContent = 'Hear about the first version';
    return;
  }

  const tag = release.tag_name;
  const releasePage = `${page}/releases/tag/${encodeURIComponent(tag)}`;
  for (const [rid, label] of kinds) {
    const file = release.assets.find(({ name }) => name === `StudioCat-${tag}-${rid}.zip`);
    if (file) {
      const link = linkTo(`${page}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(file.name)}`,
        `${label}, ${Math.max(1, Math.round(file.size / 1e6))} MB`);
      link.className = 'button';
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
    }
  }
  list.hidden = !list.children.length;

  const date = new Date(release.published_at).toLocaleDateString('en', { dateStyle: 'long' });
  note.replaceChildren(`Version ${tag.replace(/^v/, '')}, released on ${date}. `,
    linkTo(releasePage, list.hidden ? 'Get it on GitHub' : 'See what\'s new'), '.');
})();

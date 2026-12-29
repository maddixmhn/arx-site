export function files(repo, release) {
  if (!release?.tag_name || release.draft || release.prerelease || !Array.isArray(release.assets)) return [];
  const base = `https://github.com/maddixmhn/${repo}/releases/download/`;
  return release.assets.filter(a => {
    if (a?.state !== 'uploaded' || !(a.size > 0) || !/\.(dmg|pkg|exe|msi|deb|rpm|AppImage|iso|apk|zip|tar\.(gz|xz|zst)|tgz)$/i.test(a.name)) return false;
    try {
      const url = new URL(a.browser_download_url);
      return url.href.startsWith(base) && !url.search && !url.hash &&
        decodeURIComponent(url.href.slice(base.length)) === release.tag_name + '/' + a.name &&
        decodeURIComponent(url.pathname.split('/').pop()) === a.name;
    } catch { return false; }
  });
}

export async function latest(repo, request = fetch) {
  try {
    const response = await request(`https://api.github.com/repos/maddixmhn/${repo}/releases/latest`, {signal: AbortSignal.timeout(9000)});
    if (response.status === 404) return {state:'empty'};
    if (!response.ok) return {state:'error'};
    const release = await response.json();
    const assets = files(repo, release);
    return {state:assets.length ? 'ready' : 'empty', assets, tag:release.tag_name};
  } catch { return {state:'error'}; }
}

const messages = {
  error:['Could not check GitHub Releases.', 'بررسی نسخه‌ها در گیت‌هاب ممکن نشد.'],
  empty:['No installer or archive in the latest public release.', 'فایل نصب یا بایگانی در آخرین انتشار عمومی پیدا نشد.'],
  ready:['Download', 'دانلود']
};
async function show(panel) {
  const {state, assets, tag} = await latest(panel.dataset.repo);
  panel.replaceChildren();
  function label(parent, pair) {
    for (const [i,lang] of ['en','fa'].entries()) {
      const span = document.createElement('span');
      span.lang = lang;
      span.textContent = pair[i];
      parent.append(span);
    }
  }
  if (tag) {
    const version = document.createElement('bdi');
    version.textContent = tag;
    panel.append(version,' ');
  }
  if (state !== 'ready') return label(panel,messages[state]);
  for (const asset of assets) {
    const link = document.createElement('a');
    link.className = 'go';
    link.href = asset.browser_download_url;
    label(link,messages.ready);
    const file = document.createElement('bdi');
    file.dir = 'ltr';
    file.textContent = asset.name;
    link.append(file);
    panel.append(link);
  }
}
if (typeof document !== 'undefined') document.querySelectorAll('[data-repo]').forEach(show);

// A code change and a published package can have different dates.
const changed = typeof document !== 'undefined' && document.getElementById('changed');
if (changed) {
  const repo = document.querySelector('[data-repo]').dataset.repo;
  fetch(`https://api.github.com/repos/maddixmhn/${repo}`, {signal:AbortSignal.timeout(9000)})
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      if (!data?.pushed_at || !Number.isFinite(Date.parse(data.pushed_at))) return;
      for (const [lang, prefix] of [['en','Last change'],['fa','آخرین تغییر']]) {
        const span = document.createElement('span');
        span.lang = lang;
        span.textContent = prefix + ' ' + new Date(data.pushed_at).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-GB',{dateStyle:'medium'});
        changed.append(span);
      }
    }).catch(()=>{ /* The release list remains usable without a date. */ });
}

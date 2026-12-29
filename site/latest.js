// Points the download buttons at the newest release. GitHub's own "latest" link skips
// pre-releases, and every SnapScroll beta is one. If this fails, the links in the HTML still work.
fetch('https://api.github.com/repos/ashot12/SnapScroll/releases?per_page=10')
  .then(r => r.ok ? r.json() : [])
  .then(list => {
    for (const rel of list) {
      const zip = !rel.draft && /^v\d+(\.\d+)+$/.test(rel.tag_name) &&
        rel.assets.find(a => a.name === `SnapScroll-${rel.tag_name}.zip`);
      if (!zip) continue;
      document.querySelectorAll('[data-download]').forEach(a => { a.href = zip.browser_download_url; });
      document.querySelectorAll('[data-version]').forEach(e => { e.textContent = rel.tag_name.slice(1); });
      document.querySelectorAll('[data-size]').forEach(e => { e.textContent = Math.round(zip.size / 1024) + ' KB'; });
      return;
    }
  })
  .catch(() => {});

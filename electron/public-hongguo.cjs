'use strict';
const SITE = 'https://hongguoduanju.com';
const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 10000;

function cleanString(value) {
  return String(value || '').replace(/\\u002F/g, '/').replace(/\\u0026/g, '&')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}
function validateSeriesId(value) {
  const id = String(value || '').trim();
  if (!/^\d{1,30}$/.test(id)) throw new Error('Enter a valid numeric Hongguo series ID.');
  return id;
}
async function fetchPage(url, redirects = 0) {
  if (redirects > 4) throw new Error('The source redirected too many times.');
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'hongguoduanju.com' || parsed.username || parsed.password) {
    throw new Error('Only the official Hongguo HTTPS website is supported.');
  }
  const response = await fetch(parsed, {
    redirect: 'manual',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { accept: 'text/html,application/xhtml+xml', 'user-agent': 'HongguaDownloader/0.0.1 (public metadata)' }
  });
  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get('location');
    if (!location) throw new Error('The source returned an invalid redirect.');
    const target = new URL(location, parsed);
    if (target.protocol !== 'https:' || target.hostname !== 'hongguoduanju.com') {
      throw new Error('The source redirected outside the official Hongguo website.');
    }
    return fetchPage(target.href, redirects + 1);
  }
  if (!response.ok) throw new Error('Hongguo website returned HTTP ' + response.status + '.');
  const length = Number(response.headers.get('content-length') || 0);
  if (length > MAX_BYTES) throw new Error('The source page is larger than the allowed limit.');
  const reader = response.body?.getReader();
  if (!reader) throw new Error('The source returned an empty response.');
  const chunks = []; let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) { await reader.cancel(); throw new Error('The source page exceeded the allowed size.'); }
    chunks.push(Buffer.from(value));
  }
  return Buffer.concat(chunks).toString('utf8');
}
function parseEpisodePage(html, seriesId) {
  const id = validateSeriesId(seriesId);
  const match = String(html || '').match(/\"vid_list\"\s*:\s*\[([^\]]*)\]/);
  if (!match) throw new Error('No public episode list was found for this series.');
  const ids = match[1].split(',').map(value => value.trim().replace(/^[\"']|[\"']$/g, '')).filter(value => /^\d{1,30}$/.test(value));
  if (!ids.length || ids.length > 2000) throw new Error('The public episode list was empty or invalid.');
  const titleMatch = String(html || '').match(/\"series_name\"\s*:\s*\"([^\"]*)\"/);
  const coverMatch = String(html || '').match(/\"series_cover\"\s*:\s*\"([^\"]*)\"/);
  return { provider: 'hongguo-public-web', seriesId: id, title: cleanString(titleMatch?.[1]) || 'Hongguo series ' + id,
    cover: cleanString(coverMatch?.[1]), episodes: ids.map((episodeId, index) => ({ id: episodeId, number: index + 1, title: 'Episode ' + (index + 1) })) };
}
async function fetchEpisodeList(seriesId) {
  const id = validateSeriesId(seriesId);
  const html = await fetchPage(SITE + '/player/' + encodeURIComponent(id));
  return parseEpisodePage(html, id);
}
module.exports = { fetchEpisodeList, validateSeriesId, parseEpisodePage };

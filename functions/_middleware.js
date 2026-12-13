// 대표 주소(getmylog.com)와 블로그 경로(/allen)로 한 번에 301 이동시킨다.
const CANONICAL = 'getmylog.com';
const REDIRECT_HOSTS = ['my-log-eir.pages.dev', 'www.getmylog.com'];

// 예전 경로 → 새 경로 (2026-12-13 /allen 이전)
function movePath(path) {
  if (path.startsWith('/posts/')) return '/allen/' + path.slice('/posts/'.length);
  if (path === '/posts') return '/allen/';
  if (path === '/about' || path === '/about/') return '/allen/about/';
  if (path === '/tags' || path.startsWith('/tags/')) return '/allen' + path;
  if (path === '/rss.xml') return '/allen/rss.xml';
  return path;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const newPath = movePath(url.pathname);
  const hostMoves = REDIRECT_HOSTS.includes(url.hostname);
  if (hostMoves || newPath !== url.pathname) {
    if (hostMoves) { url.hostname = CANONICAL; url.protocol = 'https:'; url.port = ''; }
    url.pathname = newPath;
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}

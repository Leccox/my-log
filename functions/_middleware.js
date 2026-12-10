// 기존 주소(my-log-eir.pages.dev)와 www 주소로 들어오면 getmylog.com으로 영구 이동(301)
const CANONICAL = 'getmylog.com';
const REDIRECT_HOSTS = ['my-log-eir.pages.dev', 'www.getmylog.com'];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (REDIRECT_HOSTS.includes(url.hostname)) {
    url.hostname = CANONICAL;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}

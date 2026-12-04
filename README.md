# my.log — 개인 로그 블로그

다크 감성의 개인 블로그입니다. 폰에서 웹으로 글을 쓰고, 검색엔진(구글·네이버)과 AI 검색(ChatGPT·Perplexity·Claude 등)에 잘 노출되도록 만들었습니다.

- 글쓰기: `내주소/admin` 에서 (폰 OK)
- 호스팅: Cloudflare Pages 무료
- 글을 발행하면 1~2분 뒤 자동으로 사이트에 반영

---

## 1. 처음 한 번만 하는 설정 (약 20분)

### ① GitHub에 올리기
1. [github.com](https://github.com) 가입 → 오른쪽 위 **+ → New repository**
2. 이름 예: `my-blog`, **Public** 선택 → Create
3. **uploading an existing file** 링크를 눌러 이 폴더 안의 파일을 전부 끌어다 놓고 **Commit changes**
   (`node_modules`, `dist` 폴더는 없어도 됩니다)

### ② 내 정보 바꾸기
GitHub 웹에서 파일을 열고 연필 아이콘으로 수정:
- `src/site.config.ts` → 블로그 이름, 소개, 작성자 이름, SNS 링크
- `public/admin/config.yml` → `repo: YOUR_GITHUB_ID/YOUR_REPO` 를 본인 것으로 (예: `gildong/my-blog`)

### ③ Cloudflare Pages로 배포
1. [dash.cloudflare.com](https://dash.cloudflare.com) 가입 → **Workers & Pages → Create → Pages → Connect to Git**
2. 방금 만든 저장소 선택
3. 빌드 설정
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `SITE_URL` = `https://내프로젝트.pages.dev` (나중에 도메인을 연결하면 그 주소로 변경)
4. **Save and Deploy** → 1~2분 뒤 사이트 완성

> 개인 도메인(예: `gildong.kr`)은 Cloudflare Pages → Custom domains 에서 연결하세요. SEO에는 개인 도메인이 더 유리합니다.

### ④ 글쓰기 화면 로그인용 토큰 만들기
1. GitHub → 프로필 → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
2. Repository access: **Only select repositories** → 내 블로그 저장소
3. Permissions → Repository permissions → **Contents: Read and write**
4. 생성된 토큰을 복사해 안전한 곳(비밀번호 앱 등)에 보관

이제 `https://내주소/admin` 접속 → **Sign In with Token** → 토큰 붙여넣기. 한 번 로그인하면 그 기기에서는 유지됩니다.

---

## 2. 글 쓰기
1. `/admin` → **기록 → 새 기록**
2. 제목, **요약**(중요!), 태그, 본문 작성 → **저장**
3. 공개하기 싫으면 **임시저장** 체크

**잘 검색되는 글 쓰는 팁**
- **요약**은 검색결과·카톡 공유카드·AI 답변에 그대로 쓰입니다. 글의 핵심을 1~2문장으로.
- 본문은 `##` 소제목으로 나누기 — 구글과 AI가 구조를 이해하기 쉬워집니다.
- 첫 문단에 글의 결론이나 핵심을 먼저 쓰면 AI가 인용하기 좋습니다.
- 이미지에는 설명(대체텍스트)을 적어주세요.

---

## 3. 검색엔진에 등록하기 (배포 후)

**Google**: [Search Console](https://search.google.com/search-console) → 속성 추가(URL 접두어) → HTML 태그 방식의 `content="..."` 값을 `site.config.ts` 의 `verification.google` 에 넣고 저장 → 확인 → **Sitemaps** 메뉴에 `sitemap-index.xml` 제출

**Naver**: [서치어드바이저](https://searchadvisor.naver.com) → 웹마스터 도구 → 사이트 등록 → HTML 태그 값을 `verification.naver` 에 → 확인 → **요청 → 사이트맵 제출**에 `sitemap-index.xml`, **RSS 제출**에 `rss.xml`

**Bing**(ChatGPT 검색이 Bing 색인을 활용): [Bing Webmaster](https://www.bing.com/webmasters) → Google Search Console에서 가져오기로 한 번에 등록

---

## 4. 들어있는 SEO · GEO 기능

| 기능 | 설명 |
|---|---|
| 메타 태그 · canonical | 페이지마다 제목·설명·대표 주소 자동 생성 |
| Open Graph / X 카드 | 카카오톡·인스타·링크드인 공유 시 미리보기 카드 |
| 구조화 데이터 (JSON-LD) | `BlogPosting`, `Person`, `WebSite`, `BreadcrumbList` — 구글 리치결과·AI 인용에 활용 |
| sitemap / RSS | `/sitemap-index.xml`, `/rss.xml` 자동 생성 |
| robots.txt | 검색엔진 + AI 크롤러(GPTBot, ClaudeBot, PerplexityBot 등) 허용, 네이버 Yeti 허용 |
| `llms.txt` / `llms-full.txt` | AI가 블로그 전체를 빠르게 이해하도록 하는 요약 지도와 전체 원문 |
| TL;DR 요약 블록 | 글 상단 요약 — 사람·AI 모두 핵심을 바로 파악 |
| 작성자 정보 | 모든 글에 작성자·작성일·수정일 표시 (신뢰도 신호) |
| 빠른 정적 페이지 | 자바스크립트 거의 없음 → Core Web Vitals 유리 |

---

## 5. 나중에 하고 싶을 때
- **카테고리 나누기**: 글에 이미 `카테고리` 칸이 있습니다. 글이 쌓이면 카테고리별 페이지를 추가하면 됩니다.
- **색 바꾸기**: `src/styles/global.css` 맨 위 `--accent` 값
- **공유 이미지 바꾸기**: `public/og-default.png` (1200×630) 교체

## 내 컴퓨터에서 미리보기 (선택)
```bash
npm install
npm run dev   # http://localhost:4321
```

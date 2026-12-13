// ─────────────────────────────────────────────
//  블로그 기본 정보 — 이 파일만 고치면 사이트 전체에 반영됩니다.
// ─────────────────────────────────────────────
export const SITE = {
  // 블로그 이름 (검색 결과·브라우저 탭·공유 카드에 표시)
  title: 'my.log',
  // 한 줄 소개 (검색 결과 설명문으로 쓰임. 80자 안팎 권장)
  description: 'A personal log of my days, my thoughts, and the stories I am building.',
  // 배포 후 실제 주소로 바꿔 주세요 (끝에 / 없이). 환경변수 SITE_URL이 있으면 그것을 우선 사용
  url: (import.meta.env.SITE_URL as string | undefined) ?? 'https://getmylog.com',
  lang: 'en',
  locale: 'en_US',

  author: {
    name: 'Allen',
    // 자기소개 (About 페이지, 검색엔진·AI가 '누가 쓴 글인지' 파악하는 데 쓰임)
    bio: 'Writing down my thoughts, my days, and the stories I am building.',
    // 있는 것만 채우세요. 비워두면 표시되지 않습니다.
    links: {
      instagram: '',
      x: '',
      linkedin: '',
      email: '',
    },
  },

  // 검색엔진 소유 확인 코드 (Search Console / 네이버 서치어드바이저에서 발급)
  verification: {
    google: '',
    naver: '',
    bing: 'D2CCC802D7F3B80C736A0A8EA488CF4B',
  },

  postsPerPage: 20,
};

// getmylog 플랫폼 정보 (메인 페이지 getmylog.com)
export const PLATFORM = {
  name: 'getmylog',
  tagline: 'Write it like a diary. Receive it like a letter.',
  description: 'Leave a short log at the end of each day. Most stay private. The ones you choose reach the people you pick, in their own language.',
};

// 이 블로그(작가 Allen)의 주소 경로
export const AUTHOR_BASE = '/allen';

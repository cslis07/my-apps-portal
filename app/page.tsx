const apps = [
  {
    title: "주식시장",
    desc: "KOSPI 실시간 시장 데이터",
    icon: "📈",
    url: "https://kospi-lab.vercel.app/",
    tag: "금융",
    color: "from-blue-50 to-indigo-50",
    border: "border-blue-100",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    title: "가계부",
    desc: "수입·지출 관리 가계부",
    icon: "💰",
    url: "https://household-budget-gules.vercel.app/",
    tag: "생활",
    color: "from-emerald-50 to-green-50",
    border: "border-emerald-100",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "여행가이드",
    desc: "맞춤 여행 일정·예약 플랫폼",
    icon: "✈️",
    url: "https://travel-guide-xi-seven.vercel.app/",
    tag: "여행",
    color: "from-sky-50 to-cyan-50",
    border: "border-sky-100",
    tagColor: "bg-sky-100 text-sky-700",
  },
  {
    title: "소싱레이더",
    desc: "상품 소싱 및 시장 조사",
    icon: "🔍",
    url: "https://sourcing-radar-cyan.vercel.app/",
    tag: "비즈니스",
    color: "from-violet-50 to-purple-50",
    border: "border-violet-100",
    tagColor: "bg-violet-100 text-violet-700",
  },
  {
    title: "의약품안전정보포털",
    desc: "의약품 검색 및 안전 정보",
    icon: "💊",
    url: "https://drug-search-app2.vercel.app/",
    tag: "의료",
    color: "from-rose-50 to-pink-50",
    border: "border-rose-100",
    tagColor: "bg-rose-100 text-rose-700",
  },
  {
    title: "이미지분석기",
    desc: "AI 기반 이미지 분석 도구",
    icon: "🖼️",
    url: "https://stock-alert-app-iota.vercel.app/",
    tag: "AI",
    color: "from-orange-50 to-amber-50",
    border: "border-orange-100",
    tagColor: "bg-orange-100 text-orange-700",
  },
  {
    title: "데일리팜뉴스 크롤러",
    desc: "제약·바이오 뉴스 자동 수집",
    icon: "📰",
    url: "https://dailypharm-crawler.vercel.app/",
    tag: "뉴스",
    color: "from-teal-50 to-cyan-50",
    border: "border-teal-100",
    tagColor: "bg-teal-100 text-teal-700",
  },
  {
    title: "네이버블로그 초안 생성기",
    desc: "AI로 블로그 포스팅 초안 작성",
    icon: "✏️",
    url: "https://naver-blog-generator-seven.vercel.app/",
    tag: "AI",
    color: "from-lime-50 to-green-50",
    border: "border-lime-100",
    tagColor: "bg-lime-100 text-lime-700",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <span className="text-xl font-bold text-gray-900">내 앱 모음</span>
          </div>
          <span className="text-sm text-gray-400">{apps.length}개 서비스</span>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white border-b border-gray-100 py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            모든 서비스, 한 곳에서
          </h1>
          <p className="text-lg text-gray-500">
            직접 만든 웹 서비스에 빠르게 접속하세요
          </p>
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {apps.map((app) => (
            <a
              key={app.url}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group bg-gradient-to-br ${app.color} border ${app.border} rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-200`}
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl">{app.icon}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${app.tagColor}`}>
                  {app.tag}
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {app.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed">{app.desc}</p>
              </div>
              <div className="mt-auto flex items-center gap-1 text-xs text-gray-400 group-hover:text-blue-500 transition-colors">
                <span>바로가기</span>
                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-8 text-center text-sm text-gray-400">
        Built with Next.js · Deployed on Vercel
      </footer>
    </div>
  );
}

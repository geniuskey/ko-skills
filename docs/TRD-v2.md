# Ko-Skills TRD v2 - 기술 설계 문서

## 1. 다크 모드 토글

### 1.1 구현 방식
- React Context를 사용한 테마 상태 관리
- `localStorage`에 사용자 선호도 저장
- CSS 변수 또는 Tailwind `dark:` 클래스 활용 (기존 방식 유지)

### 1.2 컴포넌트 구조
```
apps/web/src/
├── contexts/
│   └── ThemeContext.tsx       # 테마 상태 관리
├── components/
│   └── ThemeToggle.tsx        # 토글 버튼 컴포넌트
└── app/
    └── layout.tsx             # Provider 추가
```

### 1.3 구현 상세
```typescript
// ThemeContext.tsx
type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

// 초기 로드 시:
// 1. localStorage에서 저장된 테마 확인
// 2. 없으면 시스템 설정 사용
// 3. HTML 태그에 class="dark" 추가/제거
```

### 1.4 플래시 방지
- `<head>`에 인라인 스크립트로 초기 테마 설정
- SSR/SSG 환경에서도 깜빡임 없이 동작

## 2. 스킬 복사 기능

### 2.1 구현 방식
- Clipboard API 사용 (`navigator.clipboard.writeText`)
- 폴백: `document.execCommand('copy')` (레거시 브라우저)

### 2.2 컴포넌트
```typescript
// CopyButton.tsx
interface CopyButtonProps {
  content: string;
  className?: string;
}

// 상태: idle | copying | copied | error
// copied 상태 2초 후 idle로 복귀
```

### 2.3 복사 대상
- 전체 마크다운 내용 (frontmatter 포함)
- 또는 본문만 (사용자 선택)

### 2.4 UI/UX
- 기본: 복사 아이콘 + "복사"
- 성공: 체크 아이콘 + "복사됨" (녹색)
- 실패: X 아이콘 + "실패" (빨간색)

## 3. 소셜 공유 기능

### 3.1 지원 플랫폼
- Twitter/X: `https://twitter.com/intent/tweet?text=...&url=...`
- LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=...`
- 카카오톡: Kakao SDK 사용 또는 링크 공유
- URL 복사: Clipboard API

### 3.2 컴포넌트
```typescript
// ShareButtons.tsx
interface ShareButtonsProps {
  title: string;
  description: string;
  url: string;
}
```

### 3.3 공유 텍스트 포맷
```
[스킬 제목] - Ko-Skills

[스킬 설명]

#AI에이전트 #스킬 #Claude

[URL]
```

## 4. 트렌딩/신규 스킬 섹션

### 4.1 API 변경
```typescript
// 기존 /api/skills 엔드포인트에 sort 파라미터 추가
GET /api/skills?sort=stars&limit=6     // 인기 스킬
GET /api/skills?sort=recent&limit=6    // 신규 스킬
```

### 4.2 프론트엔드 컴포넌트
```typescript
// TrendingSection.tsx
// - 가로 스크롤 카드 레이아웃
// - HOT/NEW 배지 표시
// - 반응형: 모바일 2개, 태블릿 3개, 데스크톱 4-6개
```

### 4.3 캐싱
- KV 캐시 활용 (기존 인프라)
- TTL: 5분

## 5. 검색 자동완성

### 5.1 구현 방식
- 디바운스된 API 호출 (300ms)
- 클라이언트 사이드 캐싱

### 5.2 API
```typescript
GET /api/skills/autocomplete?q=...&limit=5

Response:
{
  suggestions: [
    { id: string, title: string, title_ko: string, type: 'skill' | 'tag' }
  ]
}
```

### 5.3 컴포넌트
```typescript
// SearchAutocomplete.tsx
// - 드롭다운 UI
// - 키보드 네비게이션 (↑↓ Enter Esc)
// - 하이라이트된 매칭 텍스트
```

### 5.4 매칭 로직
- 제목 (title, title_ko) 부분 매칭
- 태그 완전 매칭
- 결과 정렬: 정확도 > stars

## 6. 파일 변경 목록

### Phase 1 (다크 모드 + 복사)
```
apps/web/src/contexts/ThemeContext.tsx     (신규)
apps/web/src/components/ThemeToggle.tsx    (신규)
apps/web/src/components/CopyButton.tsx     (신규)
apps/web/src/app/layout.tsx                (수정)
apps/web/src/app/skill/page.tsx            (수정)
```

### Phase 2 (소셜 공유 + 트렌딩)
```
apps/web/src/components/ShareButtons.tsx   (신규)
apps/web/src/components/TrendingSection.tsx (신규)
apps/web/src/app/page.tsx                  (수정)
apps/web/src/app/skill/page.tsx            (수정)
```

### Phase 3 (검색 자동완성)
```
apps/web/src/components/SearchAutocomplete.tsx (신규)
apps/web/src/app/page.tsx                      (수정)
apps/worker/src/routes/skills.ts               (수정)
```

## 7. 테스트 계획
- 단위 테스트: ThemeContext, CopyButton
- E2E 테스트: 다크모드 전환, 복사 기능
- 수동 테스트: 소셜 공유 링크, 자동완성 UX

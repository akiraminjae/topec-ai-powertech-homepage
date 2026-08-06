# TOPEC AI POWERTECH 홈페이지 — 유지보수 인계 문서

작성일: 2026-08-06 (관리자 CMS + GitHub 자동배포 반영 후 갱신)
작성자: 김민재 (minjae.kim@topec.co.kr)
대상: 홈페이지 유지보수/호스팅 대행 업체

---

## 1. 프로젝트 개요

- **회사명**: 주식회사 토펙에이아이파워텍 (Topec AI Powertech Co., Ltd.)
- **브랜드명**: TOPEC AI POWERTECH
- **사이트 목적**: 회사소개, 대표이사·경영진 소개, 사업목적/협력체계, AI ESS 토탈케어 3대 비즈니스 모델(ProAudit AI / Insight AI / CarbonSuite) 소개, 오시는 길 및 제안 문의
- **운영 도메인**: https://www.topecai.co.kr (Netlify 호스팅, `topec-ai-powertech` 프로젝트)
- **기술 스택**: 정적 HTML5 / CSS3 / Vanilla JavaScript 프런트엔드 + **Netlify Functions(서버리스) 기반 콘텐츠 관리자(CMS) 백엔드**
- **배포 방식**: **GitHub 저장소 연동 자동배포**입니다. `main` 브랜치에 push하면 Netlify가 자동으로 빌드·배포합니다.
  - GitHub 저장소: https://github.com/akiraminjae/topec-ai-powertech-homepage
  - (참고: 자매 사이트인 TOPEC FMS(topecfms.co.kr)는 Netlify Drop 수동 배포 방식이라 배포 절차가 다릅니다. 혼동하지 않도록 주의해 주세요.)

## 2. 폴더 구조

```
TOPEC_AI_POWERTECH_Website/
├── README.md                 (본 문서)
├── ADMIN_GUIDE.md            (관리자 페이지 사용 매뉴얼 — PDF본 별도 제공)
└── src/                      (GitHub 저장소 루트와 동일한 실제 배포 소스)
    ├── index.html            메인(홈)
    ├── about.html            회사소개 + 대표이사·경영진 소개 + 조직 구성
    ├── business.html         사업분야(시장지표/3대 BM/특허/ESG) + 성장로드맵/매출표(고정)
    ├── location.html         오시는 길 + 제안 문의 폼(Netlify Forms 연동)
    ├── thank-you.html        문의 폼 제출 완료 안내 페이지
    ├── netlify.toml          Netlify Functions 빌드 설정
    ├── package.json          Functions에서 사용하는 npm 의존성(@netlify/blobs)
    ├── css/style.css         전체 스타일시트 (색상/폰트/레이아웃 전부 여기서 관리)
    ├── js/
    │   ├── main.js           모바일 메뉴, 스크롤 애니메이션, 통계 카운터 등 공통 동작 스크립트
    │   └── cms-loader.js     관리자 페이지에서 저장한 콘텐츠를 공개 페이지에 불러와 반영하는 스크립트
    ├── admin/                관리자(CMS) 로그인·편집 화면
    │   ├── index.html
    │   ├── admin.css
    │   └── admin.js
    ├── netlify/functions/    서버리스 백엔드 (아래 6절 참고)
    └── assets/
        ├── logo/             CI(로고) 파일 일체
        └── img/               대표이사·경영진 프로필 사진(현재 "조직 구성" 카드에는 미노출, 4절 참고)
```

## 3. 로컬에서 미리보기 (수정 전 확인용)

`src/index.html`을 브라우저로 열면 정적 페이지는 바로 보이지만, **관리자 페이지(admin)와 콘텐츠 자동 반영 기능은 Netlify Functions가 실제로 배포된 환경에서만 동작**합니다(로컬 파일 열기만으로는 `/.netlify/functions/*` 호출이 실패합니다). 로컬에서 Functions까지 테스트하려면 [Netlify CLI](https://docs.netlify.com/cli/get-started/)의 `netlify dev` 명령을 사용하세요.

## 4. 배포(호스팅) 가이드 — GitHub 연동 자동배포

이 사이트는 **GitHub 저장소(akiraminjae/topec-ai-powertech-homepage)의 `main` 브랜치와 연동**되어 있습니다.

1. `src` 폴더 안의 파일을 수정합니다.
2. 변경사항을 Git으로 커밋하고 `main` 브랜치에 push합니다.
3. Netlify가 push를 감지해 자동으로 빌드·배포합니다(보통 10~20초 내 완료).
4. https://app.netlify.com/projects/topec-ai-powertech/deploys 에서 배포 상태(Published)를 확인할 수 있습니다.
5. 배포 후 https://www.topecai.co.kr 에서 반영을 확인합니다.

> 별도의 빌드 명령이 없는 정적 사이트이므로 Netlify 쪽 Build command는 비워져 있고, Functions directory만 `netlify/functions`로 지정되어 있습니다(`netlify.toml` 참고).

다른 정적 호스팅(Vercel, Cloudflare Pages, 일반 웹호스팅 등)으로 이전할 경우, **관리자 페이지(CMS) 기능은 Netlify Functions + Netlify Blobs에 종속되어 있어 그대로 이전되지 않습니다.** 이전 시 별도의 서버리스 백엔드 재구현이 필요합니다. 정적 페이지(4개 HTML + CSS + JS + assets)만 이전하는 것은 어떤 호스팅에서도 가능합니다.

## 5. 관리자(CMS) 시스템 안내

홈페이지 대부분의 텍스트·목록형 콘텐츠(경영진 약력, 사업목적 카드, 협력사, 시장지표 카드 등)를 코드 수정 없이 웹 화면에서 바로 편집할 수 있는 관리자 페이지가 있습니다.

- **접속 주소**: https://www.topecai.co.kr/admin/
- **로그인 계정**: 아이디 `persiajjang` (비밀번호는 Netlify 환경변수에 별도 보관 — 아래 참고)
- **사용법**: 별도 문서 `ADMIN_GUIDE.md` (및 PDF본) 참고

### 5-1. 아키텍처

```
공개 페이지(index/about/business/location.html)
   └─ js/cms-loader.js 가 페이지 로드 시
        GET /.netlify/functions/content-get 호출
        → 응답받은 콘텐츠로 data-cms / data-cms-list 속성이 붙은 요소를 갱신

관리자 페이지(admin/index.html + admin.js)
   ├─ 로그인:  POST /.netlify/functions/auth-login   (HMAC 서명 세션 쿠키 발급, 쿠키명 topecai_admin)
   ├─ 로그인 상태 확인: GET /.netlify/functions/auth-check
   ├─ 콘텐츠 불러오기: GET /.netlify/functions/content-get
   ├─ 콘텐츠 저장:    POST /.netlify/functions/content-save  (로그인 세션 필요)
   └─ 로그아웃:        POST /.netlify/functions/auth-logout

netlify/functions/lib/
   ├─ defaultContent.js   기본(초기) 콘텐츠 — 관리자가 아직 아무것도 저장하지 않았을 때의 값이자,
   │                       콘텐츠 데이터의 "스키마"(허용되는 필드 구조) 역할도 겸함
   ├─ store.js            Netlify Blobs(관리자가 저장한 콘텐츠의 실제 저장소) 접근
   ├─ merge.js            기본값 + 저장된 값을 병합(배열은 통째로 교체, 객체는 키 단위 병합)
   └─ auth.js             세션 쿠키 서명/검증(HMAC-SHA256), 쿠키 생성/삭제 유틸
```

`store.js`는 FMS와 다르게 **Netlify Blobs 인증을 자동 폴백 방식**으로 처리합니다: `NETLIFY_BLOBS_TOKEN` 환경변수가 있으면 그 토큰으로 접근하고, 없으면 Netlify Functions 실행 환경이 자동으로 주입하는 인증 정보를 사용합니다. 따라서 이 토큰이 만료되어도(개인 액세스 토큰은 기본 7일 만료) 사이트 자체 운영에는 지장이 없습니다.

### 5-2. 필요한 Netlify 환경변수 (Project configuration → Environment variables)

| 변수명 | 용도 |
|---|---|
| `ADMIN_USERNAME` | 관리자 로그인 아이디 (`persiajjang`) |
| `ADMIN_PASSWORD` | 관리자 로그인 비밀번호 (Secret) |
| `SESSION_SECRET` | 로그인 세션 쿠키 서명용 비밀키 |
| `NETLIFY_BLOBS_TOKEN` | (선택) Netlify Personal Access Token — 없어도 Functions가 자동 인증으로 동작하므로 필수는 아닙니다 |

이 값들은 "Same value in all deploy contexts"로 한 번만 입력하도록 설정되어 있습니다. 비밀번호를 변경하려면 `ADMIN_PASSWORD` 값을 편집(Options → Edit) 후 저장하면, 다음 배포부터 자동 반영됩니다(재배포가 필요하면 Deploys 화면에서 "Trigger deploy"를 눌러도 됩니다).

### 5-3. 편집 가능한 항목 / 불가능한 항목

- **편집 가능**: 히어로 문구, 통계 수치, 회사 소개 문단, 대표이사 소개(인용구·인사말·약력), 조직 구성 카드(직책·약력만), 사업목적·협력사·시장지표·특허·ESG 카드(추가/삭제 가능한 목록형 항목 다수 포함)
- **편집 불가(구조상 고정)**: 홈 통계 슬롯 개수(4개 고정), 조직 구성 카드의 사진·이름 필드(2026-08-06부터 정책상 화면에 노출하지 않기로 하여 편집 화면에서도 제거됨 — 4절 참고), about.html의 "설립 배경" 타임라인, business.html의 "성장 로드맵"·"3개년 매출 성장 계획" 표(전략 수치라 관리자 화면 범위에서 제외, 코드 직접 수정 필요)
- **사진 교체**: 관리자 페이지에서 파일 업로드는 지원하지 않습니다. 사진 파일 자체를 바꾸려면 `src/assets/img/`에 새 파일을 넣고 재배포해야 합니다.

## 6. 콘텐츠 수정 가이드 (코드 직접 수정이 필요한 경우)

| 수정하고 싶은 내용 | 위치 |
|---|---|
| 페이지 레이아웃/섹션 구조, 메뉴 | 각 `src/*.html` |
| 색상, 폰트, 여백 등 전체 디자인 | `src/css/style.css` 상단 `:root` 변수 |
| 로고 교체 | `src/assets/logo/` 내 파일 교체, 각 HTML의 `<img src="assets/logo/...">` 경로 유지 확인 |
| 설립 배경 타임라인 / 성장로드맵 / 매출표 | `src/about.html`, `src/business.html` 내 해당 섹션 직접 수정(관리자 페이지 미연동) |
| 관리자 페이지에서 다루는 필드 종류 추가/변경 | `src/netlify/functions/lib/defaultContent.js`(스키마) + `src/js/cms-loader.js`(공개 페이지 반영 로직) + `src/admin/admin.js`(편집 화면) 3곳을 함께 수정해야 합니다 |

수정 후에는 4절의 절차대로 `main` 브랜치에 push하면 자동 배포됩니다.

## 7. 도메인 연결

운영 도메인은 **`www.topecai.co.kr`** 입니다. Netlify DNS/커스텀 도메인 설정으로 연결되어 있습니다.

## 8. 문의 폼 (Netlify Forms)

`location.html`의 제안 문의 폼은 Netlify Forms로 연동되어 있어 제출 시 실제 이메일이 발송됩니다(수신 이메일: minjae.kim@topec.co.kr). 알림 수신 이메일은 Netlify 대시보드 → Project configuration → Notifications → Emails and webhooks에서 확인/변경할 수 있습니다. **Netlify Forms를 쓰려면 프로젝트의 "Forms" 메뉴에서 Form detection이 켜져 있어야 하며, HTML의 `data-netlify="true"` 속성만으로는 부족합니다.** 다른 호스팅사로 이전 시에는 Formspree 등 별도 폼 백엔드로 교체가 필요합니다.

## 9. 남아 있는 참고 사항

- 관리자 페이지는 세션 쿠키(`topecai_admin`) 기반이며 로그인 유지 시간은 12시간입니다.
- Netlify 팀 계정의 결제 크레딧이 소진되면 신규 배포(Production deploys)가 일시 중단될 수 있습니다. 이미 배포된 사이트는 계속 정상 서비스됩니다.
- GitHub 저장소는 소스 코드 이력 관리 겸 배포 트리거 용도입니다. 저장소에 직접 파일을 올리는(웹 UI 편집 포함) 것도 곧바로 배포로 이어지니, 실험적인 수정은 별도 브랜치에서 진행 후 `main`에 병합하는 것을 권장합니다.

## 10. 문의처

- 담당자: 김민재
- 이메일: minjae.kim@topec.co.kr

# MANGOCAR — Beyond the Road

MANGOCAR 시네마틱 프로젝트 인물 도입부 · 고해상도 디테일 인터랙션 버전입니다. React JSX + styled-components로 구성했습니다.
8초 인물 도입 영상, 기존 40초 차량 여정, 48초 통합 MP4 및 실제 영상에서 추출한 모바일 WebP 프레임 시퀀스를 모두 포함합니다.
별도의 API 키, 외부 영상 서비스 또는 로그인 없이 로컬에서 실행할 수 있습니다.

## 실행

Node.js 20.19 이상 또는 22.12 이상 권장.

```bash
npm install
npm run dev
```

터미널에 표시된 주소(보통 http://localhost:5173)를 브라우저에서 엽니다.

```bash
npm run build
npm run preview
```

## 소스 구조

```
src/
├── main.jsx
├── App.jsx / App.styles.js
├── components/
│   ├── common/          # 공용 Button, SelectableButton, Icon, ScrollArea
│   ├── Header.jsx / Header.styles.js
│   ├── CinematicFilm.jsx / CinematicFilm.styles.js
│   ├── IntroStory.jsx / IntroStory.styles.js
│   ├── JourneyStory.jsx / JourneyStory.styles.js
│   └── JourneyControls.jsx / JourneyControls.styles.js
├── styles/
│   ├── global.css       # 글꼴, 기본 스타일, 접근성 설정
│   ├── tokens.css       # 전체 색상 토큰
│   ├── breakpoints.js   # 반응형 기준, 헤더 높이
│   ├── motion.js        # 공용 애니메이션
│   └── scrollbar.js     # 공용 스크롤바 스타일
├── hooks/
│   ├── useCinemaScroll.js
│   └── useMinuteClock.js
├── data/
│   ├── chapters.js / details.js
│   ├── mediaConfig.js / mediaTimeline.js
│   ├── journeyPresentation.js
│   └── siteNavigation.js
└── utils/
    ├── math.js / valueStore.js
    ├── detailScroll.js / cinema.js / autoplay.js
    └── frameRenderer.js / frameSequence.js / frameSequence.worker.js
public/
├── frames-scroll/       # 24fps 스크롤 프레임
├── frames/              # 기존 원본 프레임 시트
├── images/
├── fonts/
└── video/
    ├── intro.mp4 / journey.mp4
    ├── journey-scroll.mp4
    └── journey-scroll-mobile.mp4
```

공용 UI는 `components/common/`, 화면 전용 스타일은 각 컴포넌트의 `.styles.js`에서 관리합니다. 공용 색상 토큰과 기본 CSS는 앱 진입 시 한 번 불러옵니다.

`useCinemaScroll.js`가 스크롤·미디어 동기화 및 장면 상태를 관리합니다. 첫 화면 카피의 페이드, 하단 진행선, 마지막 화면의 이동은 CSS 변수로 업데이트합니다. 자동 재생은 같은 스크롤·미디어 루프에서 실행합니다.

## 변경 사항

- 인물의 대각선 뒷모습에서 정면으로 이동하고, 휴대폰 화면 속 차량으로 들어가는 Flow 실사풍 생성 영상을 추가했습니다. 기존 첫 장면을 참고 프레임으로 사용했습니다. 첫 장면의 공간은 높은 층고와 통유리, 고급 석재, 전시 차량을 배경으로 하는 자동차 전시 공간으로 제작했습니다.
- 기존 망고카 GitHub 프로젝트의 헤더, 로고, 색상 토큰을 반영했습니다. 메뉴 링크는 기존 스테이징 URL로 연결합니다.
- 건너뛰기는 모든 영상 장면에서 표시되며 자동 재생을 멈추고 최종 main test 섹션으로 이동합니다.
- 점검장(3개), 스튜디오(4개)의 설명은 한 번의 휠/스와이프 입력에 하나씩 표시되며, 애니메이션 및 잔여 입력이 끝날 때까지 대기합니다.
- 마지막 흰 화면은 아래에서 위로 올라오면서 main test를 보여줍니다.

- 점검장과 스튜디오의 설명은 왼쪽과 오른쪽으로 번갈아 배치하고, 정차한 영상 프레임에서 느린 카메라 드리프트를 적용합니다. 카메라는 원본 영상의 그릴·휠·차체 등의 좌표를 따라 이동합니다.
- 최대 약 1.74배로 확대하고 상세 장면 사이에서는 확대 상태를 유지한 채 다음 부위로 이동합니다. 카메라 접근부터 복귀까지 하나의 연속된 흐름으로 연결하며, 상세 문구는 정지점에 가까워질 때 나타나고 다음 장면으로 이동하면서 사라집니다.

- 하단 왼쪽의 CINEMATIC JOURNEY 및 화면 우측 챕터 내비게이션을 제거했습니다.
- 첫 장면은 왼쪽에 브랜드 카피와 설명, 시작 버튼을 배치하고 첫 스크롤에 맞춰 서서히 숨깁니다.
- 하단 중앙의 마우스 모션과 스크롤 안내는 첫 화면에서 표시하며, 모바일에서는 위로 밀기 안내를 표시합니다.
- 하단 왼쪽의 영상으로 보기 버튼을 누르면 현재 위치부터 자동 재생하며 각 설명에서 3초 동안 정차합니다. 일시정지, 휠·스와이프·방향키 입력으로 수동 탐색으로 전환할 수 있습니다.
- 스크롤 진행률은 숫자 대신 하단 진행선으로 표시합니다.
- styles/tokens.css에 Gray, Primary, Secondary, System, Text, Overlay 전체 색상 시스템을 등록했습니다. 기존 연두색 포인트는 Secondary 700(#183B56)으로 변경했으며, 어두운 영상 위의 작은 라벨·라인과 포커스 표시에는 Secondary 200(#B5C0C9)을 사용합니다.
- Noto Sans와 Noto Sans KR의 가변 WOFF2 파일을 public/fonts에 포함했습니다. 외부 폰트 서버 없이 영문과 한글을 표시합니다.
- 건너뛰기 버튼은 components/common/Button.jsx의 inverse text variant를 사용합니다.

## 조정

- 전체 스크롤 길이: `App.styles.js`의 Journey 높이 (PC 2150vh / 모바일 1978vh).
- 부드럽게 멈추는 속도: `utils/cinema.js`의 `Math.exp(-dt * 7.2)` 계수. 작을수록 감속이 느려집니다.
- 자동 재생 정차 시간(3000ms)과 상세 구간의 진입·복귀 속도는 `utils/autoplay.js`에서 조정합니다. 자동 및 수동 상세 이동 시간(영상 구간 길이에 따라 780~1800ms)은 `utils/detailScroll.js`에서 공통으로 관리합니다.
- 수동 입력 대기 시간(250ms), 휠 입력 간격(210ms)은 `hooks/useCinemaScroll.js`에서 조정합니다.
- 설명별 줌 배율(최대 약 1.74배), 원본 프레임 포커스 좌표, 진입·이동·복귀 트랙은 `data/details.js`에서 설정합니다. 화면 크기에 따른 포커스 배치는 `utils/cameraFraming.js`에서 계산합니다.
- 영상과 스크롤 구간의 연결: `data/mediaTimeline.js` 및 `data/mediaConfig.js`. 전체 48초를 기준으로 스크롤 거리와 영상 시간을 일대일로 연결합니다. 각 장소가 화면에 들어오는 원본 시각(점검장 14초, 스튜디오 22.5초, 선적 30초, 출항 40초)에 제목을 표시하고, 상세 정지점은 원본 영상 시간에서 계산합니다. 장면 표시 조건은 `data/journeyPresentation.js`에서 관리합니다.
- 모바일/프레임 시퀀스 강제 실행: URL에 `?mode=frames` 추가.

## 현재 영상의 한계

기존 v6 사이트의 실제 영상 자산을 유지합니다. 진입이 끝난 뒤 중간 설명을 표시하도록 타이밍을 맞췄고, 줌인을 완만하게 처리했습니다.
웹 페이지는 실제 생성 영상의 프레임을 스크롤과 동기화하는 방식이며, 실시간 3D 카메라가 아닙니다. 원본 영상은 1280×720(24fps)입니다. 하드웨어 영상 디코딩이 확인된 PC는 1920×1080 보정 영상(Lanczos 확대, 약한 선명도 보정, 8프레임 단위 키프레임)을 사용합니다. GPU 가속 영상 디코딩을 사용할 수 없는 PC와 모바일은 원본 1280×720에서 24fps로 직접 추출한 4프레임 WebP 스프라이트를 사용합니다. 지원 브라우저에서는 Worker에서 프레임을 디코딩하고 BitmapRenderer로 화면에 전달합니다. 저속 네트워크에서는 1280×720 탐색용 영상을 사용합니다. 확대는 디지털 재프레이밍이므로 원본에 없는 세부 정보는 복원하지 못합니다.
점검장 신규 회전 영상은 차량 자체가 회전하는 생성 결과였으므로 본 실행본에 넣지 않았습니다.
따라서 점검장에 완전히 새로운 상단/후면 카메라 궤적이 추가된 상태는 아닙니다. 휴대폰 도입부는 Google Flow의 Omni 1.2 Flash로 생성하여 추가했습니다. 원본 영상에 표시된 생성 워터마크는 유지했습니다.
영상 교체를 위한 mediaConfig 및 프레임 분기 로직은 남겨 두었습니다. 새 영상을 추가할 때는 영상 및 프레임 시트를 함께 교체하고 해당 길이를 갱신해야 합니다.

스크롤용 영상·스프라이트와 UI 폰트는 원본 자산에서 생성합니다. 영상 프레임이나 화면 문구를 교체한 경우 저장소 루트에서 아래 명령으로 갱신합니다.

```bash
python3 scripts/prepare-scroll-media.py
python3 scripts/prepare-ui-fonts.py
```

첫 번째 스크립트는 FFmpeg과 Pillow, 두 번째 스크립트는 fonttools[woff]가 필요합니다.

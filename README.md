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
├── App.jsx
├── App.styles.js
├── GlobalStyles.js
├── components/
│   ├── CinematicFilm.jsx
│   ├── Header.jsx
│   ├── Header.styles.js
│   ├── ColorStyles.js
│   ├── IntroStory.jsx
│   ├── JourneyStory.jsx
│   ├── JourneyControls.jsx
│   └── Icon.jsx
├── hooks/
│   └── useCinemaScroll.js
├── data/
│   ├── chapters.js
│   ├── details.js
│   └── mediaConfig.js
└── utils/
    ├── autoplay.js
    ├── cinema.js
    └── detailScroll.js
public/
├── frames/
├── images/
└── video/
    ├── intro.mp4
    ├── journey.mp4
    └── journey-extended.mp4
```

## 변경 사항

- 인물의 대각선 뒷모습에서 정면으로 이동하고, 휴대폰 화면 속 차량으로 들어가는 Flow 실사풍 생성 영상을 추가했습니다. 기존 첫 장면을 참고 프레임으로 사용했습니다. 첫 장면의 공간은 높은 층고와 통유리, 고급 석재, 전시 차량을 배경으로 하는 자동차 전시 공간으로 제작했습니다.
- 기존 망고카 GitHub 프로젝트의 헤더, 로고, 색상 토큰을 반영했습니다. 메뉴 링크는 기존 스테이징 URL로 연결합니다.
- 첫 장면 오른쪽 아래의 건너뛰기는 최종 main test 섹션으로 바로 이동합니다.
- 점검장(3개), 스튜디오(4개)의 설명은 한 번의 휠/스와이프 입력에 하나씩 표시되며, 애니메이션 및 잔여 입력이 끝날 때까지 대기합니다.
- 마지막 흰 화면은 아래에서 위로 올라오면서 main test를 보여줍니다.

<<<<<<< HEAD
- 점검장과 스튜디오의 설명은 왼쪽과 오른쪽으로 번갈아 배치하고, 정차한 영상 프레임에서 느린 카메라 드리프트를 적용합니다.
- 최대 2.48배의 디테일 줌과 중간 완만한 줌아웃을 적용했습니다.
=======
- 점검장과 스튜디오의 설명은 왼쪽과 오른쪽으로 번갈아 배치하고, 정차한 영상 프레임에서 느린 카메라 드리프트를 적용합니다. 카메라는 원본 영상의 그릴·휠·차체 등의 좌표를 따라 이동합니다.
- 최대 약 1.81배로 확대하고 상세 장면 사이에서는 확대 상태를 유지한 채 다음 부위로 이동합니다. 상세 구간 진입 전부터 접근하고 구간을 벗어날 때 넓은 화면으로 복귀합니다.
>>>>>>> bb6eab68d0b242ff42a620d5b8bdcc25476de31a

- 하단 왼쪽의 CINEMATIC JOURNEY 및 화면 우측 챕터 내비게이션을 제거했습니다.
- 첫 장면은 왼쪽에 THE JOURNEY, 메인 카피, 설명, 시작 버튼을 배치합니다. 첫 스크롤에 맞춰 카피가 점차 숨겨집니다.
- 하단 가운데 마우스 모션과 스크롤 안내는 첫 화면에서만 표시합니다. 모바일에서는 위로 밀기 안내를 표시합니다.
- 하단 왼쪽의 영상으로 보기 버튼으로 현재 위치부터 자동 재생합니다. 일시정지하거나 휠, 스와이프, 방향키를 조작해 수동 탐색으로 전환할 수 있습니다. 정차 설명마다 약 3.8초씩 유지합니다.
- 건너뛰기는 모든 영상 장면에서 유지되며 누르면 자동 재생을 멈추고 main test로 바로 이동합니다. 숫자 대신 하단에 가느다란 진행선을 표시합니다.
- ColorStyles.js에 Gray, Primary, Secondary, System, Text, Overlay 전체 색상 시스템을 등록했습니다. 기존 연두색 포인트는 Secondary 700(#183B56)으로 변경했으며, 어두운 영상 위의 작은 라벨·라인과 포커스 표시에는 Secondary 200(#B5C0C9)을 사용합니다.
- Noto Sans와 Noto Sans KR의 가변 WOFF2 파일을 public/fonts에 포함했습니다. 외부 폰트 서버 없이 영문과 한글을 표시합니다.
- 건너뛰기 버튼은 기존 망고카 공통 Button.jsx의 inverse text variant를 사용합니다.

## 조정

- 전체 스크롤 길이: `App.styles.js`의 Journey 높이 (PC 2150vh / 모바일 1978vh).
<<<<<<< HEAD
- 부드럽게 멈추는 속도: `utils/cinema.js`의 `Math.exp(-dt * 4.3)` 계수. 작을수록 감속이 느려집니다.
- 자동 재생 설명 정차 시간(3800ms), 설명 전환(2100ms): `utils/autoplay.js`에서 조정.
- 설명 이동 시간(1600ms), 대기 시간(550ms), 휠 입력 간격(210ms): `hooks/useCinemaScroll.js`에서 조정.
- 설명별 줌 배율(최대 2.48배), 포커스 및 완급: `data/details.js`의 detail 설정과 cameraAt 함수.
- 영상과 스크롤 구간의 연결: `utils/cinema.js`의 timeline.
=======
- 부드럽게 멈추는 속도: `utils/cinema.js`의 `Math.exp(-dt * 7.2)` 계수. 작을수록 감속이 느려집니다.
- 설명 이동 시간(영상 구간 길이에 따라 650~1150ms), 대기 시간(250ms), 휠 입력 간격(210ms): `hooks/useCinemaScroll.js`에서 조정.
- 설명별 줌 배율(최대 약 1.81배), 원본 프레임 포커스 좌표, 진입·이동·복귀 트랙: `data/details.js`의 detail 설정과 cameraAt 함수. 화면 크기에 따른 포커스 배치는 `utils/cameraFraming.js`에서 계산합니다.
- 영상과 스크롤 구간의 연결: `data/mediaTimeline.js` 및 `data/mediaConfig.js`. 전체 48초를 기준으로 스크롤 거리와 영상 시간을 일대일로 연결합니다. 각 장소가 화면에 들어오는 원본 시각(점검장 14초, 스튜디오 22.5초, 선적 30초, 출항 40초)에 제목을 표시하고, 상세 정지점은 원본 영상 시간에서 계산합니다. 장면 표시 조건은 `data/journeyPresentation.js`에서 관리합니다.
>>>>>>> bb6eab68d0b242ff42a620d5b8bdcc25476de31a
- 모바일/프레임 시퀀스 강제 실행: URL에 `?mode=frames` 추가.

## 현재 영상의 한계

기존 v6 사이트의 실제 영상 자산을 유지합니다. 진입이 끝난 뒤 중간 설명을 표시하도록 타이밍을 맞췄고, 줌인을 완만하게 처리했습니다.
웹 페이지는 실제 생성 영상의 프레임을 스크롤과 동기화하는 방식이며, 실시간 3D 카메라가 아닙니다. 원본 영상은 1280×720이며, 디테일 구간의 프레임 시트는 기존 800×450에서 원본 1280×720으로 높였습니다. PC 디테일 구간은 별도의 1920×1080 보정 영상(Lanczos 확대, 약한 선명도 보정)을 사용하며 지원되지 않으면 기존 영상으로 자동 전환합니다. 확대는 디지털 재프레이밍이므로 원본에 없는 세부 정보는 복원하지 못합니다.
점검장 신규 회전 영상은 차량 자체가 회전하는 생성 결과였으므로 본 실행본에 넣지 않았습니다.
따라서 점검장에 완전히 새로운 상단/후면 카메라 궤적이 추가된 상태는 아닙니다. 휴대폰 도입부는 Google Flow의 Omni 1.2 Flash로 생성하여 추가했습니다. 원본 영상에 표시된 생성 워터마크는 유지했습니다.
영상 교체를 위한 mediaConfig 및 프레임 분기 로직은 남겨 두었습니다. 새 영상을 추가할 때는 영상 및 프레임 시트를 함께 교체하고 해당 길이를 갱신해야 합니다.

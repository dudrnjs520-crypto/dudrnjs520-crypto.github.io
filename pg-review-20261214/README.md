# PROJECT GOD 검수 자료 (2026-12-14)

## 영상 (2026-12-14 실빌드 c1544b, 화면 밖 실행, 테스트 마우스 실제 입력)
- 편집 없는 연속 플레이 3분 18초 (4fps 틱 캡처): https://dudrnjs520-crypto.github.io/pg-review-20261214/video/project_god_play_3m.mp4
- 위 영상의 26.0~37.0초 구간 = 권능 집행 직전~직후 10초(같은 사건·같은 주민): https://dudrnjs520-crypto.github.io/pg-review-20261214/video/project_god_bolt_10s.mp4
- 같은 구간 확대: https://dudrnjs520-crypto.github.io/pg-review-20261214/video/project_god_bolt_10s_zoom.mp4
- 프레임별 틱·초 표: https://dudrnjs520-crypto.github.io/pg-review-20261214/play_3m_times.csv
- 사건 타임스탬프: 0:28 늑대 습격/요청 전, 0:30 요청(틱440), 0:31.5 번개 명중(틱452, 두려움 0.43→0.67), 0:32 불붙음, 0:40 "하늘이 불 속으로" 결과 카드
- 캡처 한계: 게임 창이 숨김 상태라 화면 녹화 불가. 게임이 틱마다 남긴 그림을 이어 붙여 초당 약 4장.

claude-dev 최신 `affe3ac`(c1543) 기준. 모든 이미지는 실빌드 1080p 캡처.

- 하이라이트(편집본, 51.9초): https://dudrnjs520-crypto.github.io/pg-review-20261214/video/project_god_highlight_1m.mp4

- **A1** (1일째 22:52 · 실빌드) — 하늘의 요청 '마른 숲에 번개를 내려라 (3→땅) · 29초'와 잡기 안내 카드가 같은 프레임에 겹쳐 있음. 요청·튜토리얼 중복의 원본 증거.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/A1.jpg
- **A2** (1일째 02:52 · 실빌드) — 응답 없이 지나가면 '1일째 · 신이 침묵했다' 결과 카드가 뜨고, 그 뒤로 빨간 이단자 경보가 함께 걸림(보리 가기 F).
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/A2.jpg
- **A3** (1일째 23:39 · 실빌드) — 번개를 실제로 내린 직후. 불이 번지고 주민 4명에 이단자 ! 표시, 신성력 100→78. 제단 옆 가람이 불붙음.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/A3.jpg
- **A3b** (2일째 09:30 · 실빌드) — 부서진 제단 복구 카드와 빨간 이단자 배너가 두 줄로 겹쳐 읽히지 않던 화면(수정 전).
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/A3b.jpg
- **B1** (2일째 17:19 · 실빌드) — '절대신 등극 — 신전이 세워졌습니다' 엔딩 카드. 살아남은 자/죽은 자/바친 자/일은 것 장부가 한 화면에 남는다.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/B1.jpg
- **B2** (2일째 13:59 · 실빌드) — '잊혀진 신 — 사람이 남지 않았습니다' 엔딩 카드. 신앙 0.00·두려움 0.00, 부서진 제단 경보가 함께 걸림.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/B2.jpg
- **M1** (2일째 00:04 · 실빌드) — 번개 권능 조준 UI. 범위 7.0m·세기 100%·신성 22, 하단에 '번개 ▼ 아래 땅을 클릭하라 · 20초'.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/M1.jpg
- **M2** (2일째 00:06 · 실빌드) — 조준 클릭 직후 '선택한 지역에 번개를 내렸습니다' 안내, 불붙은 가람과 부서진 제단 카드, 다음 권능까지 2초.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/M2.jpg
- **M3** (2일째 00:26 · 실빌드) — 번개 뒤 원경. 불이 오른쪽 집으로 번진 상태로 남아 있고, 신성력 78/100.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/M3.jpg
- **C-회색** (1일째 14:39 · c1358) — 공포선이 회색인 상태. 오른쪽 패널 '공포 0.75↑ 0명 · 3명부터 봉헌 제외'(두려움 0.00).
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/C-c1358-C-fear-line-grey-tick200.jpg
- **C-빨강** (2일째 04:00 · c1358) — 공포선이 빨갛게 켜진 상태. '공포 0.75↑ 7명 · 봉헌 셀 0/10'(두려움 0.71), 위에 '1일째 · 벼락 불 — 새봄네 집 뼈대가 다 타다' 결과 카드.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/C-c1358-C-fear-line-red-tick600.jpg
- **C-하단 크롭** (c1358 프레임 하단 확대) — 하단 권능 바 확대. '권능 준비됨 · 번개 5분 45초 뒤 · 신성력 49/100' — 재사용 대기 시간 문구와 신성력이 같이 표시된다.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/C-bottom-crop.jpg
- **R2-요청만** (1일째 22:52 · c1357) — 한 프레임에 지시 1개 기준 적용 뒤. 튜토리얼 카드 없이 요청 한 줄만 남은 화면.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/R2-c1357-R2-A1-ask-only-tick446.jpg
- **R2-겹침(전)** (2일째 09:30 · c1354 이전) — 부서진 제단 카드가 이단자 배너와 겹쳐 두 줄이 뭉개지던 상태(수정 전).
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/R2-c1357-R2-A3b-before-c1354-tick765.jpg
- **R2-겹침(후)** (2일째 09:30 · c1354 이후) — 같은 상황에서 두 줄이 위아래로 분리돼 겹침이 풀린 상태(수정 후).
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/R2-c1357-R2-A3b-after-tick765.jpg
- **R2-배너 크롭** (겹침 수정 후 확대) — '빈 창고의 아침 …'과 '부서진 제단 · 신성력 멈춤' 두 줄이 겹치지 않고 나뉜 확대 크롭.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/R2-band2.jpg
- **R2-배너 크롭2** (겹침 수정 후 확대(2)) — 같은 배너 영역의 두 번째 확대 크롭.
  https://dudrnjs520-crypto.github.io/pg-review-20261214/img/R2-after-band-crop.jpg

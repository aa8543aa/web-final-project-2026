# HARU PAPER — 브랜드 웹사이트 기획서

> 기초웹개론 기말 프로젝트 · 주제 분류: 쇼핑몰
---

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 브랜드명 | **HARU PAPER** (하루 페이퍼) |
| 한 줄 소개 | 하루를 기록하는 손으로 만든 문구 |
| 판매 상품 | 노트·다이어리, 마스킹테이프·스티커, 편지지·카드, 소품 굿즈 |
| 타깃 | 다이어리 꾸미기를 즐기는 20~30대, 선물용 문구를 찾는 사람 |
| 분위기 | 따뜻한 종이 질감, 미니멀, 아날로그 감성 |

---

## 2. 페이지 구성

### 메인 페이지 `index.html` — 섹션 4개

| # | 섹션 | 레이아웃 | 내용 |
|---|---|---|---|
| 1 | **히어로** | 전체 화면 배경 사진 + 문구 | 브랜드 문구 |
| 2 | **신상품 (NEW ARRIVALS)** | 가로 슬라이더 (Swiper) | 상품 6개 (사진 · 이름 · 가격) |
| 3 | **브랜드 이야기 (STORY)** | 좌우 분할 (사진 \| 글) + 숫자 3개 | 브랜드 소개 |
| 4 | **카테고리 (CATEGORY)** | 벤토 그리드 (크기가 다른 타일 4개) | 노트 · 테이프 · 편지지 · 소품 |

→ 네 섹션의 레이아웃이 모두 달라 디자인 중복 없음

### 문의하기 페이지 `contact.html`

- 상단: 페이지 제목 영역
- 본문: 문의 안내(운영 시간·이메일·답변 기간) + 문의 폼

| 입력 항목 | 필수 | 검사 내용 |
|---|---|---|
| 이름 | ✅ | 빈칸 |
| 이메일 | ✅ | 빈칸, 이메일 형식 |
| 문의 내용 | ✅ | 빈칸, 10자 이상 |

- 검증 통과 시 **성공 모달** 표시 (실제 전송 없음)

### 공통
- 헤더: 로고, 메뉴(홈·문의하기), 다크모드 버튼, 햄버거 버튼(모바일)
- 푸터: 브랜드명, 가상 주소, 저작권 문구

> 장바구니·결제·로그인 기능은 만들지 않음 (화면 중심 제작)

---

## 3. 디자인 가이드

### 색상 (CSS 변수로 관리 → 다크모드는 변수 값만 교체)

| 변수 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--bg` | `#FAF7F2` | `#1C1917` | 페이지 배경 (종이색) |
| `--surface` | `#FFFFFF` | `#26221F` | 폼·모달·브랜드 섹션 배경 |
| `--text` | `#2B2622` | `#F3EEE8` | 본문 글자 |
| `--muted` | `#7A7068` | `#A89F96` | 보조 글자 |
| `--accent` | `#B84A30` | `#E07A5F` | 포인트 (테라코타) |
| `--on-accent` | `#FFFFFF` | `#1C1917` | 포인트 색 버튼의 글자 |
| `--accent-soft` | `#F2D7CE` | `#3A2A25` | 연한 포인트 |
| `--line` | `#E8E1D7` | `#3A3430` | 테두리·구분선 |
| `--error` | `#C0392B` | `#F08A7E` | 에러 문구·테두리 |


### 반응형 기준 (데스크탑 우선)
| 구간 | 너비 | 주요 변화 |
|---|---|---|
| PC | 기본, 1024px~ | 상단 메뉴 펼침, 벤토 3열, 슬라이드 3.5장 + 화살표 |
| 태블릿 | 768px~ | 좌우 분할 시작, 슬라이드 2.2장 |
| 모바일 | ~767px | 햄버거 메뉴, 한 줄 배치, 슬라이드 1.2장 |
---

## 4. 사용 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
|---|---|---|
| **Swiper** | 메인 · 신상품 섹션 | 쇼핑몰은 상품을 넘겨 보는 슬라이더가 자연스럽고, 화면 크기별 장 수 조절(breakpoints)로 반응형 대응이 쉬움 |


---

## 5. 필수 요건 배치 계획

| 요건 | 적용 위치 | 구현 방법 |
|---|---|---|
| ① 반응형 | 두 페이지 전체 | 미디어쿼리 768px / 1024px, 모바일에서 햄버거 메뉴 |
| ② 다크모드 | 헤더 버튼 (두 페이지) | `<body>`에 `.dark`class 붙여서 CSS 변수 교체 |
| ③ 모달 | 문의 제출 성공 | `.open` 클래스 추가·제거, X·확인·배경 클릭으로 닫기 |
| ④ 폼 에러 확인 | 문의 폼 (필수 3칸) | 제출 시 검사, 칸 아래 에러 문구 + 빨간 테두리 |
| ⑤ 라이브러리 | 신상품 섹션 | Swiper 슬라이더 |

---

## 6. 폴더 구조

```
├── index.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── common.js    # 두 페이지 공통: 햄버거 메뉴, 다크모드
│   ├── main.js      # 메인: Swiper
│   └── contact.js   # 문의: 폼 검증, 성공 모달
└── images/
```

## 7. 이미지 계획 (Unsplash · 무료)

| 파일명 | 사용 위치 | 사진 |
|---|---|---|
| `hero.jpg` | 히어로 배경 | https://unsplash.com/photos/-s2_bVURCJs |
| `p1.jpg` | 실 제본 무지 노트 | https://unsplash.com/photos/3ym6i13Y9LU |
| `p2.jpg` | 마스킹테이프 세트 | https://unsplash.com/photos/gBgUy1hrx54 |
| `p3.jpg` | 편지지 세트 | https://unsplash.com/photos/6FpGIdn45_A |
| `p4.jpg` | 스티커 팩 | https://unsplash.com/photos/zzHJ3VSKrZg |
| `p5.jpg` | 노트 작성 필기구 세트 | https://unsplash.com/photos/NP-ANwG4gI8 |
| `p6.jpg` | 편지지 | https://unsplash.com/photos/4dHLTZNNDAQ |
| `story.jpg` | 브랜드 이야기 | https://unsplash.com/photos/pbCg9J2Hxjs |
| `cat-1.jpg` | 노트 · 다이어리 | https://unsplash.com/photos/OnFW5djcAYc |
| `cat-2.jpg` | 테이프 · 스티커 | https://unsplash.com/photos/nxFeMHnu2BA |
| `cat-3.jpg` | 편지지 · 카드 | https://unsplash.com/photos/kP41w58V4jw |
| `cat-4.jpg` | 소품 · 굿즈 | https://unsplash.com/photos/m-jcgSZlLS0 |


---

## 8. 일정

| 날짜 | 작업 |
|---|---|
| 12/4 | 저장소 생성, `dev` 브랜치, 기획서 커밋, 공통 레이아웃(헤더·푸터) |
| 12/8 | 메인 페이지 4섹션 + Swiper + 반응형 |
| 12/11 | 문의 페이지 + 폼 검증 + 성공 모달 + 다크모드 |
| ~12/16 | 마무리, 화면별 점검, 제출 |


## 9. 코드 설명
문항1. JavaScript: 다크모드 토글 흐름
다크모드 버튼을 눌렀을 때의 흐름. 

버튼에 eventlistener가 등록되어 콜백함수 호출하게 될 것임. 

(이벤트)
1. 홈, 문의하기 공통으로 사용하므로 common.js에 작성했음. html에서 button을 class='theme-btn'으로 클래스 올려놓고
    css에서 dark class 기존 css 변수값을 덮어씌울 css변수 값 작성(.dark는 아무곳에도 붙어있지 않아서 기본적으로 적용은 안 됨). 
    이후 body와 class theme-btn은 교안에 나온 방식대로 querySelector()를 통해서 가져옴. 
    이렇게 가져온 객체에 addEventListener(event, callbackF)로 버튼에 대한 'click'이벤트와 콜백 함수 등록.

    themeBtn.addEventListener('click', () => {
        let isDark = body.classList.toggle('dark');
        themeBtn.innerText = isDark ? '☀' : '☾';
    });
    classList로 찾으므로 . 없이 dark만으로도 찾을 수 있음. 이미 class만을 찾기 때문에. 


(함수)
2. theme-btn class를 가진 button 객체에 'click' 이벤트 발생 시 등록된 콜백함수 호출
    함수 내용은 
        let isDark = body.classList.toggle('dark');
        themeBtn.innerText = isDark ? '☀' : '☾';
    으로
    버튼을 누를 때마다 toggle로 dark가 붙어있다면 제거하고 아니라면 붙이는 방식으로 구현.
    toggle의 반환값인 boolean을 이용해서 붙었는지 제거되었는지 확인 후 삼항 연산자 써서 그에 맞는 아이콘 넣어줌.
    (삼항은 교안에서 안 다뤘지만 javascript를 떠나서 존재하고 다 알거라고 생각해서 그냥 유지시킴.)

    
(클래스 변화)
3. 이렇게 body.dark가 붙여져서 적용이 된다면 
    body {
        background-color: var(--bg);
        color: var(--text);
        line-height: 1.6;
    }
    처럼

    :root {
    --bg: #FAF7F2;
    --surface: #FFFFFF;
    --text: #2B2622;
    --muted: #7A7068;
    --accent: #B84A30;
    --on-accent: #FFFFFF;
    --accent-soft: #F2D7CE;
    --line: #E8E1D7;
    --error: #C0392B;
    }의 기존 정의된 값을 변수명으로 가져다 쓰는데 

    값을 사용하기 전에 .dark로 
    .dark {
    --bg: #1C1917;
    --surface: #26221F;
    --text: #F3EEE8;
    --muted: #A89F96;
    --accent: #E07A5F;
    --on-accent: #1C1917;
    --accent-soft: #3A2A25;
    --line: #3A3430;
    --error: #F08A7E;
    }
    기존 변수 값을 그대로 덮어씌워서 최종적으로 적용되는 값은 .dark에 있는 변수값임. 
    
    결과적으로 기본 색상에서 다크모드 버튼을 누르면 

    body.dark{}
    과 같은 효과가 나고 css 적용 우선순위에 따라 body의 DOM-tree 밑에 있는 객체는 전부 .dark에 의해 덮어씌워진 css 색상 변수값을 사용함.


문항2. 
아직 작성한 코드가 없으므로 코드 작성 후 설명.


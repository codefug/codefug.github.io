/** 떨어지는 그림. public/images/seasonal/falling 아래의 파일 이름이다. */
type Falling =
  | "bug"
  | "candy"
  | "cherry-blossom"
  | "chestnut"
  | "cookie"
  | "droplet"
  | "fallen-leaf"
  | "fish"
  | "four-leaf-clover"
  | "frog"
  | "ghost"
  | "ice"
  | "jack-o-lantern"
  | "lady-beetle"
  | "maple-leaf"
  | "paw-prints"
  | "red-heart"
  | "snowflake"
  | "star"
  | "tropical-fish"
  | "tulip"
  | "watermelon"
  | "wrapped-gift";

export type SeasonalEffect =
  | { kind: "confetti" }
  | { kind: "fireworks" }
  | { kind: "falling"; images: Falling[] }
  | { kind: "letters"; letters: string[] };

export type SeasonalFigure = {
  /** public/images/seasonal 아래의 파일 이름. */
  image: string;
  /** 그림을 누르면 생기는 일. 버튼 이름으로도 쓴다. */
  action: string;
  effect: SeasonalEffect;
};

const falling = (...images: Falling[]): SeasonalEffect => ({
  kind: "falling",
  images,
});

/** 특별한 날이 아닐 때 홈에 놓이는 그림. 1월부터 순서대로다. */
export const MONTHS: SeasonalFigure[] = [
  { image: "penguin", action: "눈 내리기", effect: falling("snowflake") },
  { image: "cookie", action: "쿠키 쏟기", effect: falling("cookie") },
  { image: "tulip", action: "튤립 뿌리기", effect: falling("tulip") },
  {
    image: "cherry-blossom",
    action: "벚꽃 날리기",
    effect: falling("cherry-blossom"),
  },
  {
    image: "butterfly",
    action: "네잎클로버 찾기",
    effect: falling("four-leaf-clover"),
  },
  {
    image: "umbrella-with-rain-drops",
    action: "비 내리기",
    effect: falling("droplet"),
  },
  { image: "watermelon", action: "수박 쏟기", effect: falling("watermelon") },
  { image: "shaved-ice", action: "얼음 쏟기", effect: falling("ice") },
  { image: "hedgehog", action: "밤 줍기", effect: falling("chestnut") },
  {
    image: "maple-leaf",
    action: "단풍 떨어뜨리기",
    effect: falling("maple-leaf"),
  },
  {
    image: "roasted-sweet-potato",
    action: "낙엽 떨어뜨리기",
    effect: falling("fallen-leaf"),
  },
  { image: "snowman", action: "눈 내리기", effect: falling("snowflake") },
];

/** 자정부터 새벽 5시 전까지. 특별한 날에는 그날 그림이 먼저다. */
export const NIGHT: SeasonalFigure = {
  image: "owl",
  action: "별 띄우기",
  effect: falling("star"),
};

/** 그림을 이만큼 누르면 모든 달의 그림이 한꺼번에 쏟아진다. */
export const SECRET_PRESS_COUNT = 10;
export const SECRET_EFFECT: SeasonalEffect = falling(
  "cherry-blossom",
  "watermelon",
  "maple-leaf",
  "snowflake",
  "cookie",
  "frog",
  "ghost",
  "wrapped-gift",
  "tropical-fish",
  "candy",
);

export type Occasion = SeasonalFigure & {
  /** 해마다 같은 날은 MM-DD로 적는다. 해마다 바뀌는 날은 lib/occasion-dates.ts가 브라우저에서 계산한다. */
  days: string[] | "seollal" | "chuseok" | "programmers-day";
  /** 다가오는 날 목록에 보이는 이름. 없으면 목록에 넣지 않는다. */
  name?: string;
  /** 여러 날 이어지는 기간의 본래 날(MM-DD). 남은 일수를 이날까지 센다. 없으면 첫날까지다. */
  mainDay?: string;
  title: string;
  message: string;
};

/** 홈 위쪽에 배너가 뜨는 날. 주소에 ?today=12-25를 붙이면 그날 화면을 미리 볼 수 있다. */
export const OCCASIONS = {
  "new-year": {
    days: ["01-01"],
    name: "새해",
    image: "party-popper",
    title: "새해 복 많이 받으세요",
    message: "올해도 배운 것을 하나씩 적어 두겠습니다.",
    action: "폭죽 터뜨리기",
    effect: { kind: "fireworks" },
  },
  "birthday-soon": {
    days: ["01-02", "01-03", "01-04", "01-05", "01-06"],
    image: "wrapped-gift",
    title: "곧 블로그 주인 생일입니다",
    message: "상자는 1월 7일에 열립니다.",
    action: "상자 흔들어 보기",
    effect: falling("wrapped-gift", "star"),
  },
  birthday: {
    days: ["01-07"],
    name: "블로그 주인 생일",
    image: "birthday-cake",
    title: "오늘은 블로그 주인 생일입니다",
    message: "들러 주셔서 고맙습니다. 폭죽은 마음껏 터뜨리셔도 됩니다.",
    action: "폭죽 터뜨리기",
    effect: { kind: "fireworks" },
  },
  seollal: {
    days: "seollal",
    name: "설날 연휴",
    image: "kite",
    title: "설날입니다",
    message: "떡국 한 그릇 드시고 천천히 둘러보세요.",
    action: "복 뿌리기",
    effect: { kind: "letters", letters: ["복"] },
  },
  valentine: {
    days: ["02-14"],
    name: "밸런타인데이",
    image: "heart-with-ribbon",
    title: "밸런타인데이입니다",
    message: "초콜릿은 못 드리지만 하트는 넉넉합니다.",
    action: "하트 뿌리기",
    effect: falling("red-heart"),
  },
  "leap-day": {
    days: ["02-29"],
    name: "윤일",
    image: "frog",
    title: "4년에 한 번 오는 날입니다",
    message: "날짜 계산 코드가 무사한지 확인해 보세요.",
    action: "개구리 풀어 주기",
    effect: falling("frog"),
  },
  "pi-day": {
    days: ["03-14"],
    name: "파이 데이",
    image: "pie",
    title: "파이 데이입니다",
    message: "JavaScript가 아는 원주율은 3.141592653589793까지입니다.",
    action: "원주율 쏟기",
    effect: { kind: "letters", letters: ["3", ".", "1", "4", "5", "9", "π"] },
  },
  "april-fools": {
    days: ["04-01"],
    name: "만우절",
    image: "lady-beetle",
    title: "오늘 이 블로그에는 버그가 없습니다",
    message: "만우절이라 하는 말입니다.",
    action: "버그 풀어 주기",
    effect: falling("lady-beetle"),
  },
  "arbor-day": {
    days: ["04-05"],
    name: "식목일",
    image: "seedling",
    title: "식목일입니다",
    message: "커밋 잔디 말고 진짜 나무를 심는 날입니다.",
    action: "잎 날리기",
    effect: falling("four-leaf-clover"),
  },
  "childrens-day": {
    days: ["05-05"],
    name: "어린이날",
    image: "balloon",
    title: "어린이날입니다",
    message: "오늘은 글을 덜 읽고 더 놀아도 됩니다.",
    action: "색종이 뿌리기",
    effect: { kind: "confetti" },
  },
  "react-day": {
    days: ["05-29"],
    name: "React 공개일",
    image: "atom-symbol",
    title: "React가 공개된 날입니다",
    message: "2013년 오늘 세상에 나왔습니다. 이 블로그도 React로 그립니다.",
    action: "태그 쏟기",
    effect: { kind: "letters", letters: ["<", "/", ">"] },
  },
  "summer-solstice": {
    days: ["06-21"],
    name: "하지",
    image: "sun-with-face",
    title: "해가 가장 긴 날입니다",
    message: "오늘은 퇴근해도 밖이 밝습니다.",
    action: "햇살 뿌리기",
    effect: falling("star"),
  },
  "summer-vacation": {
    days: ["07-28", "07-29", "07-30", "07-31", "08-01", "08-02", "08-03"],
    name: "여름휴가 철",
    image: "beach-with-umbrella",
    title: "휴가 가기 좋은 때입니다",
    message: "글은 어디 안 가니 다녀와서 읽으셔도 됩니다.",
    action: "바다 열기",
    effect: falling("tropical-fish", "droplet"),
  },
  "cat-day": {
    days: ["08-08"],
    name: "세계 고양이의 날",
    image: "cat",
    title: "세계 고양이의 날입니다",
    message: "키보드 위에 앉아 있다면 그대로 두세요.",
    action: "발자국 남기기",
    effect: falling("paw-prints", "fish"),
  },
  "first-bug": {
    days: ["09-09"],
    name: "첫 버그가 잡힌 날",
    image: "bug",
    title: "컴퓨터에서 진짜 벌레가 나온 날입니다",
    message: "1947년 오늘, 고장 난 컴퓨터를 열었더니 나방이 끼어 있었습니다.",
    action: "벌레 풀어 주기",
    effect: falling("bug"),
  },
  "programmers-day": {
    days: "programmers-day",
    name: "프로그래머의 날",
    image: "laptop",
    title: "프로그래머의 날입니다",
    message: "올해의 256번째 날, 1바이트로 셀 수 있는 마지막 날입니다.",
    action: "비트 쏟기",
    effect: { kind: "letters", letters: ["0", "1"] },
  },
  chuseok: {
    days: "chuseok",
    name: "추석 연휴",
    image: "full-moon",
    title: "추석입니다",
    message: "보름달 보고 소원 하나 빌고 가세요.",
    action: "소원 빌기",
    effect: falling("star"),
  },
  "hangul-day": {
    days: ["10-09"],
    name: "한글날",
    image: "crayon",
    title: "한글날입니다",
    message: "이 블로그의 글은 모두 한글로 씁니다.",
    action: "자음과 모음 쏟기",
    effect: {
      kind: "letters",
      letters: ["ㄱ", "ㄴ", "ㄷ", "ㅁ", "ㅎ", "ㅏ", "ㅗ", "ㅣ"],
    },
  },
  halloween: {
    days: ["10-31"],
    name: "핼러윈",
    image: "jack-o-lantern",
    title: "핼러윈입니다",
    message: "사탕은 없고 글만 있습니다.",
    action: "유령 부르기",
    effect: falling("ghost", "jack-o-lantern", "candy"),
  },
  "ones-day": {
    days: ["11-11"],
    name: "1이 네 개인 날",
    image: "chocolate-bar",
    title: "1이 네 개인 날입니다",
    message: "2진수로 읽으면 15입니다.",
    action: "1 쏟기",
    effect: { kind: "letters", letters: ["1"] },
  },
  "javascript-day": {
    days: ["12-04"],
    name: "JavaScript 발표일",
    image: "shortcake",
    title: "JavaScript가 발표된 날입니다",
    message: "1995년 오늘 이름을 알렸습니다. 아직도 현역입니다.",
    action: "괄호 쏟기",
    effect: { kind: "letters", letters: ["{", "}", "(", ")", ";"] },
  },
  christmas: {
    days: ["12-20", "12-21", "12-22", "12-23", "12-24", "12-25"],
    name: "크리스마스",
    mainDay: "12-25",
    image: "christmas-tree",
    title: "메리 크리스마스",
    message: "창밖에 눈이 안 오면 여기서라도 보고 가세요.",
    action: "눈 내리기",
    effect: falling("snowflake", "snowflake", "star", "wrapped-gift"),
  },
  "year-end": {
    days: ["12-31"],
    name: "한 해의 마지막 날",
    image: "star",
    title: "올해 마지막 날입니다",
    message: "한 해 동안 읽어 주셔서 고맙습니다.",
    action: "별 뿌리기",
    effect: falling("star"),
  },
} satisfies Record<string, Occasion>;

export type OccasionId = keyof typeof OCCASIONS;

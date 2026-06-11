const $ = (id) => document.getElementById(id);

const defaults = {
  genre: "副業",
  product: "AI副業note",
  target: "副業初心者",
  pain: "何から始めればいいかわからない",
  goal: "LINE登録"
};

const genreIdeas = {
  "占い": ["恋愛運チェックシート", "あなたの恋愛傾向ミニ診断", "今の悩みに合う鑑定メニュー診断"],
  "恋愛": ["恋愛こじらせタイプ診断", "彼との距離感チェックリスト", "本命度チェックシート"],
  "副業": ["副業スタートチェックリスト", "失敗しない副業選び診断シート", "最初の1円を作る準備シート"],
  "美容": ["肌悩み整理シート", "垢抜け優先順位チェック", "自分に合う美容ルーティン診断"],
  "コーチング": ["現状整理ワークシート", "理想の働き方チェックリスト", "目標達成タイプ診断"],
  "アフィ": ["案件選びチェックリスト", "売れる導線整理シート", "初案件導線チェックシート"]
};

function clean(value, fallback) {
  const text = value.trim();
  return text.length ? text : fallback;
}

function findIdeas(genre, target, pain) {
  const key = Object.keys(genreIdeas).find((name) => genre.includes(name));
  if (key) return genreIdeas[key];

  return [
    `${target}向け ${genre}チェックリスト`,
    `${pain}を整理する無料ワークシート`,
    `${genre}で失敗しないための3分診断`
  ];
}

function makeResult(data) {
  const ideas = findIdeas(data.genre, data.target, data.pain);

  const freebieTitles = ideas
    .map((idea, i) => `${i + 1}. ${idea}`)
    .join("\n");

  const headline = `${data.target}が「${data.product}」を検討する前に、まず受け取るべき無料特典`;

  const body = `${data.pain}と感じている${data.target}に向けて、いきなり${data.product}を案内するのではなく、まず無料で状況を整理できる特典を用意します。

無料特典では、今の悩み・優先順位・次に取るべき行動をわかりやすく整理します。

そのうえで、さらに詳しく知りたい人だけが${data.goal}へ進める流れにすると、売り込み感を抑えながら自然な導線を作れます。`;

  const cta = [
    "無料特典を受け取る",
    "自分に合う改善案を見る",
    "詳しい結果を受け取る"
  ].join("\n");

  const xPost = `${data.target}向けに、無料特典を作りました。

「${data.pain}」という人が、
いきなり商品を買う前に、まず自分の状況を整理できる内容です。

受け取れるもの：
・今の悩みの整理
・優先順位チェック
・次にやることのヒント

気になる方は${data.goal}から受け取れます。`;

  const line = `登録ありがとうございます。

まずは無料特典をお送りします。
「${data.pain}」という状態から抜け出すために、今の状況を整理しながら見てみてください。

必要な方には、あとで${data.product}についてもご案内します。`;

  return [
    { title: "無料特典タイトル案", text: freebieTitles },
    { title: "LPのメイン見出し", text: headline },
    { title: "LP本文", text: body },
    { title: "CTAボタン文", text: cta },
    { title: "X固定ポスト文", text: xPost },
    { title: "LINE登録後の一言", text: line }
  ];
}

function renderResults(items) {
  const resultBlocks = $("resultBlocks");
  resultBlocks.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "result-card";

    const header = document.createElement("div");
    header.className = "result-card-header";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const button = document.createElement("button");
    button.className = "copy-button";
    button.type = "button";
    button.textContent = "コピー";
    button.addEventListener("click", () => copyText(item.text));

    const text = document.createElement("p");
    text.className = "result-text";
    text.textContent = item.text;

    header.appendChild(title);
    header.appendChild(button);
    card.appendChild(header);
    card.appendChild(text);
    resultBlocks.appendChild(card);
  });

  $("result").classList.remove("hidden");
  $("result").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("コピーしました");
  } catch (error) {
    showToast("コピーできませんでした");
  }
}

let toastTimer;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);
}

$("generate").addEventListener("click", () => {
  const data = {
    genre: clean($("genre").value, defaults.genre),
    product: clean($("product").value, defaults.product),
    target: clean($("target").value, defaults.target),
    pain: clean($("pain").value, defaults.pain),
    goal: clean($("goal").value, defaults.goal)
  };

  renderResults(makeResult(data));
});

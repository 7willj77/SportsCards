const WHATNOT_URL = "https://www.whatnot.com/en-GB/user/thecardsocietybreaks?app=android&sender_id=59279311&sharing_channel=copyLink";

const shows = [
  {
    label: "Upcoming",
    title: "Friday Night",
    emphasis: "Breaks",
    kit: "kit-blue",
    player: "Chelsea FC",
    signature: "TCS",
    number: "19"
  },
  {
    label: "Upcoming",
    title: "Sunday Funday",
    emphasis: "Breaks",
    kit: "kit-red",
    player: "Liverpool",
    signature: "Hit",
    number: "9"
  }
];

const reviews = [
  { avatar: "J", name: "joelpratt", date: "04/06/2026", rating: "5.0", text: "Accurate, fast, excellent service. Thanks" },
  { avatar: "T", name: "turkboi", date: "28/05/2026", rating: "5.0", text: "Amazing thanks mate" },
  { avatar: "H", avatarClass: "badge", name: "hillyztcg", date: "28/05/2026", rating: "5.0", text: "anyone want a bergvall party. Great stream. Great prices, great products" },
  { avatar: "", avatarClass: "face", name: "katie92639", date: "21/05/2026", rating: "5.0", text: "thank u amazing cards like always x" },
  { avatar: "1", name: "1outdan", date: "20/05/2026", rating: "5.0", text: "Got great value here, early streamer" },
  { avatar: "C", avatarClass: "badge", name: "chrischels1411", date: "20/05/2026", rating: "5.0", text: "Great quality cards, well packaged and quick delivery" },
  { avatar: "", avatarClass: "face", name: "chrissy1223", date: "17/05/2026", rating: "5.0", text: "super quick very happy" },
  { avatar: "J", name: "joelpratt", date: "16/05/2026", rating: "5.0", text: "5/5 excellent, entertaining seller and great service" },
  { avatar: "J", name: "jameswills86", date: "15/05/2026", rating: "5.0", text: "Perfect" }
];

function buildCardMarkup({ player = "Player", signature = "Auto", number = "10" }) {
  return `
    <div class="card-top"></div>
    <div class="card-frame">
      <div class="card-bg"></div>

      <div class="player-figure">
        <div class="player-head"></div>
        <div class="player-hair"></div>
        <div class="player-neck"></div>
        <div class="player-body"></div>
        <div class="player-chest-number">${number}</div>
        <div class="player-shorts"></div>
        <div class="player-legs"></div>
        <div class="player-socks"></div>
        <div class="player-boots"></div>
      </div>

      <div class="card-shine"></div>
      <div class="card-glow"></div>
    </div>
    <div class="card-rating-bar"></div>
    ${signature ? `<div class="card-signature">${signature}</div>` : ""}
    <div class="card-name">${player}</div>
  `;
}

function hydrateStaticCards() {
  document.querySelectorAll(".slab-card").forEach(card => {
    if (card.children.length > 0) return;
    const player = card.dataset.player || "Player";
    const signature = card.dataset.signature || "";
    const number = card.dataset.number || "10";
    card.innerHTML = buildCardMarkup({ player, signature, number });
  });
}

function createSlabCard({ kit = "kit-red", player = "Player", signature = "Auto", number = "10", extraClass = "" }) {
  const article = document.createElement("article");
  article.className = `slab-card ${kit} ${extraClass}`.trim();
  article.dataset.player = player;
  article.dataset.signature = signature;
  article.dataset.number = number;
  article.innerHTML = buildCardMarkup({ player, signature, number });
  return article;
}

function renderShows() {
  const grid = document.getElementById("showGrid");
  if (!grid) return;

  grid.innerHTML = shows.map((show, index) => `
    <article class="show-card">
      <span class="show-label">${show.label}</span>
      <h3>${show.title} <strong>${show.emphasis}</strong></h3>
      <div class="gold-rule" aria-hidden="true"></div>
      <a class="button button-outline" href="${WHATNOT_URL}" target="_blank" rel="noopener">View Show</a>
      <div class="show-card-holder" data-show-index="${index}"></div>
    </article>
  `).join("");

  document.querySelectorAll(".show-card-holder").forEach(holder => {
    const index = Number(holder.dataset.showIndex);
    const show = shows[index];

    const card = createSlabCard({
      kit: show.kit,
      player: show.player,
      signature: show.signature,
      number: show.number,
      extraClass: "show-mini"
    });

    holder.replaceWith(card);
  });
}

function renderReviews() {
  const grid = document.getElementById("reviewGrid");
  if (!grid) return;

  grid.innerHTML = reviews.map(review => `
    <article class="review-card">
      <div class="review-top">
        <div class="avatar ${review.avatarClass || ""}">${review.avatar || ""}</div>
        <div>
          <div class="review-name">${review.name}</div>
          <div class="review-date">${review.date}</div>
        </div>
        <div class="rating"><span>★</span>${review.rating}</div>
      </div>
      <p>${review.text}</p>
      <a class="see-more" href="#">See more⌄</a>
    </article>
  `).join("");
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

hydrateStaticCards();
renderShows();
renderReviews();
setupMenu();

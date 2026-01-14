const STATE = {
  isAuthenticated: false,
  authMode: "login",
  currentUser: {
    name: "Trader Baru",
    email: ""
  },
  activeTab: "trade",
  xp: 0,
  balanceIdr: 0,
  selectedMarket: "BTCIDR",
  selectedTimeframe: "1D",
  chartMode: "line",
  orderSide: "buy",
  orderType: "limit",
  orderPrice: 925000000,
  orderSize: 0.001,
  tradeView: "default",
  pendingOrder: null,
  transactionsFilter: "all",
  selectedModuleId: "crypto-basic",
  completedModules: {},
  selectedNewsId: "btc-halving",
  completedNews: {},
  chatMessages: [],
  communityMessages: [
    {
      id: "seed-1",
      author: "Moderator FinEdu",
      level: "Moderator",
      text: "Selamat datang di ruang komunitas FinEdu. Gunakan thread ini untuk tanya hal teknis dan berbagi pengalaman trading harian secara santai.",
      timestamp: new Date(),
      likes: 18,
      replies: 5
    },
    {
      id: "seed-2",
      author: "Nadia",
      level: "Trader Pemula",
      text: "Hari ini aku baru pertama kali coba buy BTC pakai aturan risiko 1% per trade. Lumayan deg-degan tapi terasa lebih terkontrol.",
      timestamp: new Date(),
      likes: 9,
      replies: 3
    },
    {
      id: "seed-3",
      author: "Rama",
      level: "Swing Trader",
      text: "Tips kecil: sebelum entry, selalu cek dulu news makro dan likuiditas market supaya tidak kaget kalau volatilitas tiba-tiba naik.",
      timestamp: new Date(),
      likes: 12,
      replies: 4
    }
  ],
  transactions: [],
  learningLevelFilter: "all"
};
const XP_CONFIG = {
moduleComplete: 120,
newsRead: 40,
xpPerRupiah: 50
};
const PAYMENT_CHANNELS = [
{
id: "gopay",
name: "GoPay",
type: "E-Wallet",
eta: "Instant",
feePercent: 0.1
},
{
id: "ovo",
name: "OVO",
type: "E-Wallet",
eta: "Instant",
feePercent: 0.1
},
{
id: "bri",
name: "BRI Virtual Account",
type: "Bank Transfer",
eta: "5–10 menit",
feePercent: 0.5
}
];
const MARKETS = [
{
id: "BTCIDR",
name: "BTC/IDR",
asset: "Bitcoin",
price: 925000000,
changePercent: 2.45,
volume24h: 157.2
},
{
id: "ETHIDR",
name: "ETH/IDR",
asset: "Ethereum",
price: 44500000,
changePercent: 1.12,
volume24h: 92.4
},
{
id: "SOLIDR",
name: "SOL/IDR",
asset: "Solana",
price: 1685000,
changePercent: -3.8,
volume24h: 45.7
}
];
const TIMEFRAMES = ["15M", "1H", "4H", "1D", "1W"];
const LEARNING_MODULES = [
{
id: "crypto-basic",
title: "Dasar Crypto dan Blockchain",
level: "Pemula",
durationMin: 10,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Fundamental",
content: "Pelajari konsep dasar aset crypto, blockchain, dan perbedaannya dengan uang digital biasa.\n\nPoin penting:\n• Blockchain adalah buku besar terdistribusi yang tidak dapat diubah\n• Bitcoin adalah crypto pertama yang berhasil mengimplementasikan blockchain publik\n• Private key adalah kunci utama akses aset, jangan pernah dibagikan\n\nSetelah memahami dasar ini, kamu akan lebih siap membaca grafik dan berita pasar."
},
{
id: "risk-management",
title: "Risk Management untuk Trader Crypto",
level: "Intermediate",
durationMin: 12,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Risk",
content: "Risk management adalah kunci agar akunmu tidak cepat habis ketika pasar bergerak berlawanan.\n\nKonsep inti:\n• Batasi risiko per transaksi, misalnya maksimal 1–2% dari modal\n• Gunakan stop loss yang masuk akal berdasarkan volatilitas, bukan sekadar feeling\n• Diversifikasi antar aset dan timeframe\n\nTrader yang bertahan lama biasanya bukan yang paling sering profit, tetapi yang paling disiplin dengan risiko."
},
{
id: "reading-chart",
title: "Membaca Candlestick dan Trend",
level: "Intermediate",
durationMin: 15,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Teknikal",
content: "Grafik candlestick menyimpan informasi tentang sentimen pasar dalam satu periode.\n\nHal yang perlu kamu perhatikan:\n• Body menunjukkan selisih harga pembukaan dan penutupan\n• Sumbu menunjukkan range tertinggi dan terendah\n• Pola seperti pin bar, engulfing, dan doji sering muncul di area penting\n\nSelalu kombinasikan pola candlestick dengan konteks trend besar dan volume."
},
{
id: "on-chain-metrics",
title: "Mengenal On-chain Metrics Dasar",
level: "Intermediate",
durationMin: 14,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "On-chain",
content: "On-chain metrics membantu kamu membaca perilaku pelaku pasar langsung dari data blockchain.\n\nBeberapa metrik populer:\n• Active addresses: jumlah alamat yang aktif bertransaksi\n• Exchange inflow/outflow: arus dana menuju dan keluar exchange\n• Realized cap dan MVRV: mengukur harga beli rata-rata holder\n\nMenggabungkan data on-chain dengan analisis teknikal bisa memberikan konfirmasi tambahan terhadap sinyal yang kamu lihat di chart."
},
{
id: "trading-journal",
title: "Membangun Trading Journal yang Sehat",
level: "Pemula",
durationMin: 8,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Psikologi",
content: "Trading journal membantu kamu belajar dari setiap transaksi, bukan hanya fokus pada hasil akhir.\n\nHal yang bisa dicatat:\n• Alasan masuk posisi dan konteks pasar saat itu\n• Rencana exit dan risk/reward ratio\n• Kondisi emosi saat entry dan exit\n\nDengan jurnal yang rapi, kamu bisa melihat pola kesalahan berulang dan memperbaikinya secara sistematis."
},
{
id: "dca-vs-lumpsum",
title: "Strategi DCA vs Lump Sum",
level: "Pemula",
durationMin: 9,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Strategi",
content: "Dua pendekatan populer dalam membeli aset crypto adalah dollar cost averaging (DCA) dan lump sum.\n\nPerbedaan utama:\n• DCA: beli berkala dalam jumlah kecil, mengurangi risiko timing yang kurang tepat\n• Lump sum: beli sekaligus ketika kamu merasa harga cukup menarik\n• DCA cocok untuk pemula yang ingin disiplin menabung crypto dari penghasilan bulanan\n\nPoin penting adalah konsistensi dan batasan risiko, bukan menebak titik harga terendah."
},
{
id: "leverage-margin",
title: "Leverage dan Margin: Potensi dan Risiko",
level: "Advanced",
durationMin: 14,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Leverage",
content: "Leverage bisa memperbesar keuntungan sekaligus kerugian. Banyak akun pemula habis karena tidak memahami cara kerjanya.\n\nHal yang wajib kamu pahami:\n• Leverage 10x berarti pergerakan harga 1% setara 10% terhadap modalmu\n• Margin call dan likuidasi terjadi ketika ekuitas turun di bawah batas minimum\n• Biaya pendanaan (funding) bisa menggerus profit jika posisi dibiarkan terlalu lama\n\nGunakan leverage hanya setelah kamu konsisten profit di akun spot tanpa leverage."
},
{
id: "security-scams",
title: "Keamanan: Menghindari Scam dan Phishing",
level: "Pemula",
durationMin: 11,
xpReward: XP_CONFIG.moduleComplete,
topicTag: "Keamanan",
content: "Keamanan adalah fondasi sebelum memperbesar nominal investasi di crypto.\n\nBeberapa praktik dasar yang wajib dilakukan:\n• Aktifkan 2FA di semua exchange dan email utama\n• Jangan pernah mengirim seed phrase atau private key ke siapa pun, dalam kondisi apa pun\n• Waspadai airdrop palsu, situs tiruan (phishing), dan DM yang menawarkan profit instan\n\nTujuan utama modul ini adalah membuatmu lebih sulit tertipu, bukan membuatmu nekat mengambil risiko."
}
];
const NEWS_ITEMS = [
{
id: "btc-halving",
title: "Bitcoin Mendekati Halving, Volume Derivatif Naik",
category: "Bitcoin",
minutesAgo: 38,
xpReward: XP_CONFIG.newsRead,
summary: "Data derivatif menunjukkan lonjakan open interest menjelang event halving Bitcoin, menandakan pelaku pasar institusional mulai memposisikan diri.",
body: "Menjelang halving berikutnya, Bitcoin kembali menjadi pusat perhatian.\n\nData on-chain dan derivatif menunjukkan:\n• Open interest di bursa derivatif utama meningkat lebih dari 18% dalam 24 jam\n• Funding rate mulai naik tipis, menandakan dominasi posisi long\n• Arus keluar Bitcoin dari exchange spot meningkat, mengurangi tekanan jual jangka pendek\n\nBagi trader retail, penting untuk menyadari bahwa volatilitas biasanya meningkat menjelang dan setelah halving. Pastikan ukuran posisi dan penggunaan leverage tetap terkendali."
},
{
id: "eth-upgrade",
title: "Upgrade Ethereum Turunkan Biaya Gas Rata-Rata 25%",
category: "Ethereum",
minutesAgo: 92,
xpReward: XP_CONFIG.newsRead,
summary: "Upgrade jaringan terbaru Ethereum meningkatkan efisiensi pemrosesan transaksi, membuat biaya gas rata-rata turun signifikan dalam seminggu terakhir.",
body: "Upgrade terbaru pada jaringan Ethereum berfokus pada optimasi eksekusi transaksi dan kompresi data.\n\nDampak awal di lapangan:\n• Biaya gas rata-rata turun sekitar 25% dibandingkan pekan lalu\n• Aktivitas DeFi dan NFT menunjukkan tanda awal pemulihan\n• Beberapa L2 menyesuaikan biaya mereka agar tetap kompetitif\n\nBagi trader dan pengguna DeFi, penurunan biaya gas ini membuka peluang untuk kembali melakukan strategi yang sebelumnya kurang efisien karena biaya tinggi."
},
{
id: "macro-news",
title: "Data Inflasi AS Sedikit Di Bawah Ekspektasi Pasar",
category: "Makro",
minutesAgo: 210,
xpReward: XP_CONFIG.newsRead,
summary: "Rilis data inflasi AS yang sedikit lebih rendah dari perkiraan memicu reli singkat pada aset berisiko termasuk crypto.",
body: "Data inflasi terbaru dari Amerika Serikat menunjukkan angka yang sedikit di bawah konsensus analis.\n\nReaksi pasar:\n• Indeks saham utama dibuka menguat\n• Dolar AS melemah tipis terhadap sejumlah mata uang utama\n• Bitcoin dan aset crypto lain mencatat kenaikan cepat sebelum terjadi konsolidasi\n\nTrader crypto perlu memperhatikan data makro seperti inflasi dan kebijakan suku bunga, karena sentimen terhadap risiko sangat memengaruhi arus dana ke aset digital."
},
{
id: "defi-tvls",
title: "Total Value Locked DeFi Naik 12% dalam Sebulan",
category: "DeFi",
minutesAgo: 320,
xpReward: XP_CONFIG.newsRead,
summary: "Kenaikan TVL di beberapa protokol utama DeFi menandakan kembalinya minat yield farming secara selektif.",
body: "Dalam sebulan terakhir, total value locked (TVL) di sektor DeFi naik sekitar 12%.\n\nBeberapa poin penting:\n• Protokol lending blue-chip kembali menjadi tujuan utama likuiditas\n• Yield ekstrem di proyek baru tetap perlu diwaspadai karena risiko smart contract\n• Aktivitas DEX on-chain meningkat seiring menurunnya biaya gas di Ethereum dan L2\n\nBagi trader, peningkatan TVL bisa menjadi indikasi awal rotasi modal ke sektor tertentu di ekosistem crypto."
},
{
id: "sol-nft",
title: "Volume Perdagangan NFT di Solana Melonjak",
category: "NFT",
minutesAgo: 480,
xpReward: XP_CONFIG.newsRead,
summary: "Beberapa koleksi NFT berbasis Solana mencatat volume tertinggi sejak awal tahun, didukung biaya transaksi yang rendah.",
body: "Pasar NFT di jaringan Solana menunjukkan tanda kebangkitan.\n\nPerkembangan terbaru:\n• Volume perdagangan harian melampaui beberapa periode puncak sebelumnya\n• Biaya transaksi yang rendah membuat aktivitas minting dan flipping lebih efisien\n• Sejumlah marketplace menambahkan fitur analitik baru untuk kolektor\n\nBagi pelaku pasar, penting untuk memahami bahwa siklus NFT biasanya lebih volatil dibanding aset utama seperti BTC dan ETH."
},
{
id: "stablecoin-rules",
title: "Regulator Global Bahas Aturan Baru Stablecoin",
category: "Regulasi",
minutesAgo: 540,
xpReward: XP_CONFIG.newsRead,
summary: "Diskusi lintas negara soal aturan stablecoin mulai mengerucut pada standar transparansi cadangan dan pengawasan yang lebih ketat.",
body: "Regulator di beberapa wilayah utama tengah membahas kerangka aturan baru untuk stablecoin.\n\nPoin yang sering muncul dalam diskusi:\n• Kewajiban laporan cadangan secara berkala dan diaudit pihak ketiga\n• Batasan jenis aset yang boleh digunakan sebagai jaminan\n• Koordinasi lintas yurisdiksi untuk mencegah regulatory arbitrage\n\nBagi pengguna, aturan yang jelas bisa menambah rasa aman, tetapi tetap perlu memahami risiko depeg dan risiko pihak penerbit."
},
{
id: "btc-etf-flow",
title: "Arus Dana Masuk ETF Bitcoin Spot Masih Bertahan",
category: "Bitcoin",
minutesAgo: 720,
xpReward: XP_CONFIG.newsRead,
summary: "Produk ETF Bitcoin spot masih mencatat arus masuk bersih, menandakan minat institusional belum surut meski harga berfluktuasi.",
body: "Beberapa ETF Bitcoin spot besar melaporkan arus dana masuk bersih selama beberapa hari berturut-turut.\n\nImplikasi ke pasar:\n• Menunjukkan adanya permintaan jangka menengah dari institusi dan wealth manager\n• Mengurangi tekanan jual di exchange spot karena sebagian BTC disimpan secara kustodial\n• Membuat pergerakan harga lebih sensitif terhadap perubahan arus dana ETF\n\nTrader ritel perlu menyadari bahwa aliran dana ETF sering kali bergerak lebih lambat dibanding trader harian, tetapi bisa memengaruhi tren besar."
},
{
id: "exchange-staking",
title: "Exchange Lokal Rilis Fitur Earn Berbasis Staking",
category: "Exchange",
minutesAgo: 860,
xpReward: XP_CONFIG.newsRead,
summary: "Salah satu exchange lokal menambah fitur earn yang memungkinkan pengguna mendapatkan yield dari staking aset tertentu.",
body: "Fitur earn berbasis staking mulai banyak ditawarkan, termasuk oleh exchange lokal.\n\nHal yang perlu diperhatikan sebelum ikut:\n• Baca syarat dan ketentuan, terutama soal periode penguncian (lock-up)\n• Perhatikan risiko smart contract dan risiko platform jika dana disalurkan ke pihak ketiga\n• Jangan menaruh seluruh portofolio di satu produk yield saja\n\nFitur seperti ini bisa cocok untuk bagian kecil portofolio yang ingin kamu tahan dalam jangka menengah."
}
];
let chartInstance;
function formatIdr(value) {
const formatter = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
return formatter.format(value);
}
function formatNumber(value, digits) {
const formatter = new Intl.NumberFormat("id-ID", { maximumFractionDigits: digits });
return formatter.format(value);
}
function calcProgressPercent() {
const totalXpPossible = LEARNING_MODULES.length * XP_CONFIG.moduleComplete + NEWS_ITEMS.length * XP_CONFIG.newsRead;
if (!totalXpPossible) return 0;
return Math.min(100, Math.round((STATE.xp / totalXpPossible) * 100));
}
function updateBalanceFromXp() {
const rupiah = Math.floor(STATE.xp / XP_CONFIG.xpPerRupiah);
STATE.balanceIdr = rupiah;
}
function getElement(id) {
return document.getElementById(id);
}
function clearElement(el) {
while (el.firstChild) {
el.removeChild(el.firstChild);
}
}
function createElement(tag, className, text) {
const el = document.createElement(tag);
if (className) el.className = className;
if (text !== undefined) el.textContent = text;
return el;
}
function setAuthMode(mode) {
STATE.authMode = mode;
renderApp();
}
function handleLoginSubmit(payload) {
const name = payload.name || "Trader Baru";
const email = payload.email || "";
STATE.currentUser = { name, email };
STATE.isAuthenticated = true;
STATE.activeTab = "trade";
renderApp();
}
function handleRegisterSubmit(payload) {
const name = payload.name || "Trader Baru";
const email = payload.email || "";
STATE.currentUser = { name, email };
STATE.isAuthenticated = true;
STATE.activeTab = "trade";
renderApp();
}
function handleLogout() {
STATE.isAuthenticated = false;
STATE.chatMessages = [];
STATE.transactions = [];
renderApp();
}
function addTransaction(entry) {
const now = new Date();
const id = now.getTime().toString();
STATE.transactions.unshift({
id,
type: entry.type,
asset: entry.asset || "",
amount: entry.amount || 0,
fiatAmount: entry.fiatAmount || 0,
meta: entry.meta || "",
direction: entry.direction || "neutral",
timestamp: now
});
}
function formatDateTime(d) {
if (!d) return "";
const date = new Date(d);
return date.toLocaleString("id-ID", {
day: "2-digit",
month: "short",
hour: "2-digit",
minute: "2-digit"
});
}
function handleTabChange(tab) {
if (tab !== "trade") {
STATE.tradeView = "default";
STATE.pendingOrder = null;
}
STATE.activeTab = tab;
renderApp();
}
function handleRedeemXp() {
const xpNeeded = XP_CONFIG.xpPerRupiah;
if (STATE.xp < xpNeeded) return;
const redeemedRupiah = Math.floor(STATE.xp / xpNeeded);
const xpUsed = redeemedRupiah * xpNeeded;
STATE.xp -= xpUsed;
STATE.balanceIdr += redeemedRupiah;
renderApp();
}
function handleSelectMarket(id) {
const market = MARKETS.find(m => m.id === id);
if (!market) return;
STATE.selectedMarket = id;
STATE.orderPrice = market.price;
renderApp();
}
function handleSelectTimeframe(tf) {
STATE.selectedTimeframe = tf;
renderChart();
updateChartMeta();
const row = document.querySelector(".timeframe-row");
if (row) {
Array.from(row.querySelectorAll("button")).forEach(btn => {
if (btn.textContent === tf) {
btn.classList.add("pill-active");
} else {
btn.classList.remove("pill-active");
}
});
}
}
function handleChartModeChange(mode) {
STATE.chartMode = mode;
renderChart();
}
function handleOrderSideChange(side) {
STATE.orderSide = side;
renderSidePanel();
}
function handleOrderTypeChange(type) {
STATE.orderType = type;
renderSidePanel();
}
function handleOrderInputChange(field, value) {
const numeric = parseFloat(value.replace(",", "."));
if (!isNaN(numeric)) {
if (field === "price") STATE.orderPrice = numeric;
if (field === "size") STATE.orderSize = numeric;
renderSidePanel();
}
}
function prepareOrderForConfirmation() {
const market = MARKETS.find(m => m.id === STATE.selectedMarket) || MARKETS[0];
const notional = STATE.orderPrice * STATE.orderSize;
const fee = notional * 0.001;
const total = STATE.orderSide === "buy" ? notional + fee : notional - fee;
STATE.pendingOrder = {
side: STATE.orderSide,
type: STATE.orderType,
marketId: market.id,
pairName: market.name,
asset: market.asset,
price: STATE.orderPrice,
size: STATE.orderSize,
notional,
fee,
total
};
STATE.tradeView = "order-confirm";
renderApp();
}
function handleOrderConfirm() {
if (!STATE.pendingOrder) return;
const order = STATE.pendingOrder;
const direction = order.side === "buy" ? "negative" : "positive";
addTransaction({
type: order.side === "buy" ? "BUY" : "SELL",
asset: order.asset,
amount: order.size,
fiatAmount: order.total,
meta: order.type.toUpperCase() + " • " + order.pairName,
direction
});
if (order.side === "buy") {
STATE.balanceIdr = Math.max(0, STATE.balanceIdr - Math.round(order.total));
} else {
STATE.balanceIdr += Math.round(order.total);
}
const message = order.side.toUpperCase() + " " + order.asset + " " + order.size.toFixed(3) + " @ " + formatIdr(order.price) + " • Nilai " + formatIdr(order.total);
showOrderModal(message);
STATE.pendingOrder = null;
STATE.tradeView = "default";
renderApp();
}
function handleOrderCancel() {
STATE.pendingOrder = null;
STATE.tradeView = "default";
renderApp();
}
function handleTransactionsFilterChange(filter) {
STATE.transactionsFilter = filter;
if (STATE.activeTab === "transactions") {
renderMainContent();
}
}
function handleSelectModule(id) {
STATE.selectedModuleId = id;
renderMainContent();
}
function handleLearningFilterChange(level) {
STATE.learningLevelFilter = level;
renderMainContent();
}
function handleCompleteModule(id) {
if (STATE.completedModules[id]) return;
STATE.completedModules[id] = true;
STATE.xp += XP_CONFIG.moduleComplete;
updateBalanceFromXp();
renderApp();
}
function handleSelectNews(id) {
STATE.selectedNewsId = id;
renderSidePanel();
}
function handleReadNews(id) {
if (STATE.completedNews[id]) return;
STATE.completedNews[id] = true;
STATE.xp += XP_CONFIG.newsRead;
updateBalanceFromXp();
renderApp();
}
function handleSendChat(messageInputEl) {
const text = messageInputEl.value.trim();
if (!text) return;
messageInputEl.value = "";
const userMessage = {
  id: Date.now() + "-user",
  role: "user",
  text,
  timestamp: new Date()
};
STATE.chatMessages.push(userMessage);
renderMainContent();
renderSidePanel();
const streamAfterUser = document.querySelector(".chat-stream");
if (streamAfterUser) {
  streamAfterUser.scrollTop = streamAfterUser.scrollHeight;
}
setTimeout(() => {
  const botMessage = {
    id: Date.now() + "-bot",
    role: "bot",
    text: generateBotReply(text),
    timestamp: new Date()
  };
  STATE.chatMessages.push(botMessage);
  renderMainContent();
  renderSidePanel();
  const streamAfterBot = document.querySelector(".chat-stream");
  if (streamAfterBot) {
    streamAfterBot.scrollTop = streamAfterBot.scrollHeight;
  }
}, 400);
}
function handleSendCommunityMessage(messageInputEl) {
  const text = messageInputEl.value.trim();
  if (!text) return;
  messageInputEl.value = "";
  const now = new Date();
  const authorName = STATE.currentUser.name || "Member FinEdu";
  const entry = {
    id: now.getTime().toString(),
    author: authorName,
    level: "Member Komunitas",
    text,
    timestamp: now,
    likes: 0,
    replies: 0
  };
  STATE.communityMessages.unshift(entry);
  renderMainContent();
  renderSidePanel();
  const stream = document.querySelector(".community-stream");
  if (stream) {
    stream.scrollTop = 0;
  }
}
function generateBotReply(text) {
  const lower = text.toLowerCase();
const matchedNews = NEWS_ITEMS.filter(item => {
const combined = (item.title + " " + item.summary + " " + item.body).toLowerCase();
return combined.includes("bitcoin") && lower.includes("btc") || combined.includes("ethereum") && lower.includes("eth") || combined.includes("inflasi") && lower.includes("inflasi") || combined.includes("halving") && lower.includes("halving");
});
if (matchedNews.length > 0) {
const picked = matchedNews[0];
return "Ringkasan berita terkait:\n\n" + picked.title + "\n" + picked.summary + "\n\nXP yang bisa kamu dapatkan jika membaca detail berita ini di tab Learning: " + picked.xpReward + " XP.";
}
if (lower.includes("sentimen") || lower.includes("market") || lower.includes("pasar")) {
return "Secara umum, sentimen pasar crypto saat ini dipengaruhi kombinasi faktor on-chain dan makro seperti data inflasi dan kebijakan suku bunga. Coba lihat juga daftar berita di tab Learning untuk konteks lebih lengkap.";
}
if (lower.includes("xp") || lower.includes("reward")) {
return "Kamu mendapatkan XP setiap kali menyelesaikan modul pembelajaran atau membaca berita penuh di tab Learning. XP tersebut bisa kamu tukarkan menjadi saldo rupiah di header aplikasi.";
  }
  return "Aku adalah asisten pasar yang fokus pada berita dan edukasi. Coba tanyakan tentang sentimen BTC, upgrade Ethereum, atau dampak data inflasi ke pasar crypto.";
}
function showOrderModal(message) {
  const existing = document.getElementById("order-modal");
  let modalEl = existing;
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.id = "order-modal";
    modalEl.className = "modal fade";
    modalEl.tabIndex = -1;
    const dialog = document.createElement("div");
    dialog.className = "modal-dialog modal-dialog-centered";
    const content = document.createElement("div");
    content.className = "modal-content order-modal";
    const header = document.createElement("div");
    header.className = "modal-header";
    const title = document.createElement("h5");
    title.className = "modal-title";
    title.textContent = "Ringkasan order";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-close";
    closeBtn.setAttribute("data-bs-dismiss", "modal");
    closeBtn.setAttribute("aria-label", "Close");
    header.appendChild(title);
    header.appendChild(closeBtn);
    const body = document.createElement("div");
    body.className = "modal-body";
    const msg = document.createElement("div");
    msg.className = "order-modal-message";
    body.appendChild(msg);
    const note = document.createElement("div");
    note.className = "order-modal-note";
    note.textContent = "Order ini diproses di dalam aplikasi FinEdu dan tidak terhubung ke exchange sungguhan.";
    body.appendChild(note);
    const footer = document.createElement("div");
    footer.className = "modal-footer";
    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "btn btn-success btn-sm";
    okBtn.setAttribute("data-bs-dismiss", "modal");
    okBtn.textContent = "Oke, mengerti";
    footer.appendChild(okBtn);
    content.appendChild(header);
    content.appendChild(body);
    content.appendChild(footer);
    dialog.appendChild(content);
    modalEl.appendChild(dialog);
    document.body.appendChild(modalEl);
  }
  const msgEl = modalEl.querySelector(".order-modal-message");
  if (msgEl) {
    msgEl.textContent = message;
  }
  const bootstrapGlobal = window.bootstrap;
  if (bootstrapGlobal && bootstrapGlobal.Modal) {
    const instance = bootstrapGlobal.Modal.getOrCreateInstance(modalEl);
    instance.show();
  } else {
    alert("Ringkasan order:\n\n" + message + "\n\nOrder diproses di dalam aplikasi FinEdu (tidak terhubung ke exchange sungguhan).");
  }
}
function renderHeader() {
  const header = createElement("div", "app-header");
  const left = createElement("div", "app-logo");
  const badge = createElement("div", "app-logo-badge", "FE");
  const textWrap = createElement("div");
  const textMain = createElement("div", "app-logo-text-main", "FinEdu");
  textWrap.appendChild(textMain);
  left.appendChild(badge);
  left.appendChild(textWrap);
  const right = createElement("div", "app-header-right");
  const level = Math.max(1, Math.floor(STATE.xp / 250) + 1);
  const progressPercent = calcProgressPercent();
  const xp = createElement("div", "xp-badge");
  const xpTopRow = createElement("div", "xp-badge-top");
  const xpLabel = createElement("span", "", "XP");
  const xpValue = createElement("strong", "", STATE.xp.toString());
  xpTopRow.appendChild(xpLabel);
  xpTopRow.appendChild(xpValue);
  const xpLevel = createElement("div", "xp-badge-level", "Lv. " + level + " • Progress " + progressPercent + "%");
  const xpProgressOuter = createElement("div", "xp-badge-progress");
  const xpProgressInner = createElement("div", "xp-badge-progress-fill");
  xpProgressInner.style.width = progressPercent + "%";
  xpProgressOuter.appendChild(xpProgressInner);
  xp.appendChild(xpTopRow);
  xp.appendChild(xpLevel);
  xp.appendChild(xpProgressOuter);
  const balance = createElement("div", "balance-badge");
  const balLabel = createElement("span", "", "Saldo");
  const balValue = createElement("strong", "", formatIdr(STATE.balanceIdr));
  balance.appendChild(balLabel);
  balance.appendChild(balValue);
  const conversion = createElement("div", "conversion-text", "Setiap " + XP_CONFIG.xpPerRupiah + " XP ≈ Rp1");
  const redeem = createElement("button", "redeem-button", "Tukar XP");
  redeem.disabled = STATE.xp < XP_CONFIG.xpPerRupiah;
  redeem.addEventListener("click", () => handleRedeemXp());
  const avatarWrap = createElement("div", "avatar-menu-wrap");
  const avatarTrigger = createElement("div", "avatar-trigger");
  const avatarInitial = (STATE.currentUser.name || "Trader Demo").charAt(0).toUpperCase();
  const avatar = createElement("div", "profile-avatar profile-avatar-small", avatarInitial);
  const avatarCaret = createElement("span", "avatar-caret", "▾");
  avatarTrigger.appendChild(avatar);
  avatarTrigger.appendChild(avatarCaret);
  const avatarMenu = createElement("div", "avatar-menu");
  const avatarUserBlock = createElement("div", "avatar-menu-user");
  const avatarName = createElement("div", "avatar-menu-name", STATE.currentUser.name || "Trader Demo");
  const avatarEmail = createElement("div", "avatar-menu-email", STATE.currentUser.email || "Email belum diisi");
  avatarUserBlock.appendChild(avatarName);
  avatarUserBlock.appendChild(avatarEmail);
  const avatarMenuList = createElement("div", "avatar-menu-list");
  const profileItem = createElement("button", "avatar-menu-item", "Profil & XP");
  profileItem.addEventListener("click", () => {
    avatarMenu.classList.remove("avatar-menu-open");
    handleTabChange("profile");
  });
  const historyItem = createElement("button", "avatar-menu-item", "Riwayat transaksi");
  historyItem.addEventListener("click", () => {
    avatarMenu.classList.remove("avatar-menu-open");
    handleTabChange("transactions");
  });
  const logoutItem = createElement("button", "avatar-menu-item avatar-menu-logout", "Keluar");
  logoutItem.addEventListener("click", () => {
    avatarMenu.classList.remove("avatar-menu-open");
    handleLogout();
  });
  avatarMenuList.appendChild(profileItem);
  avatarMenuList.appendChild(historyItem);
  avatarMenuList.appendChild(logoutItem);
  avatarMenu.appendChild(avatarUserBlock);
  avatarMenu.appendChild(avatarMenuList);
  avatarTrigger.addEventListener("click", () => {
    avatarMenu.classList.toggle("avatar-menu-open");
  });
  avatarWrap.appendChild(avatarTrigger);
  avatarWrap.appendChild(avatarMenu);
  right.appendChild(xp);
  right.appendChild(balance);
  right.appendChild(conversion);
  right.appendChild(redeem);
  right.appendChild(avatarWrap);
  header.appendChild(left);
  header.appendChild(right);
  return header;
}
function renderTabs() {
  const tabs = createElement("div", "app-tabs");
  const tradeTab = createElement("button", "tab-button tab-trade");
  if (STATE.activeTab === "trade") tradeTab.classList.add("tab-button-active");
  tradeTab.title = "Trading";
  const tradeIcon = createElement("span", "tab-icon", "📈");
  tradeTab.appendChild(tradeIcon);
  tradeTab.addEventListener("click", () => handleTabChange("trade"));
  const learningTab = createElement("button", "tab-button tab-learning");
  if (STATE.activeTab === "learn") learningTab.classList.add("tab-button-active");
  learningTab.title = "Learning";
  const learnIcon = createElement("span", "tab-icon", "📚");
  learningTab.appendChild(learnIcon);
  learningTab.addEventListener("click", () => handleTabChange("learn"));
  const txTab = createElement("button", "tab-button tab-transactions");
  if (STATE.activeTab === "transactions") txTab.classList.add("tab-button-active");
  txTab.title = "Transaksi";
  const txIcon = createElement("span", "tab-icon", "💳");
  txTab.appendChild(txIcon);
  txTab.addEventListener("click", () => handleTabChange("transactions"));
  tabs.appendChild(tradeTab);
  tabs.appendChild(learningTab);
  tabs.appendChild(txTab);
  const communityTab = createElement("button", "tab-button tab-community");
  if (STATE.activeTab === "community") communityTab.classList.add("tab-button-active");
  communityTab.title = "Komunitas";
  const communityIcon = createElement("span", "tab-icon", "💬");
  communityTab.appendChild(communityIcon);
  communityTab.addEventListener("click", () => handleTabChange("community"));
  tabs.appendChild(communityTab);
  return tabs;
}
function renderFooter() {
const footer = createElement("div", "app-footer");
const left = createElement("span", "", "Aplikasi edukasi trading dan belajar crypto. Tidak terhubung ke exchange sungguhan.");
const links = createElement("div", "app-footer-links");
const linkRisk = createElement("span", "", "Disclaimer Risiko");
const linkFaq = createElement("span", "", "FAQ XP & Saldo");
links.appendChild(linkRisk);
links.appendChild(linkFaq);
footer.appendChild(left);
footer.appendChild(links);
return footer;
}
function renderMainShell(root) {
  const header = renderHeader();
  const tabs = renderTabs();
  const bodyClass =
    "app-body" + (STATE.activeTab === "community" ? " app-body-no-side" : "");
  const body = createElement("div", bodyClass);
  body.appendChild(createElement("div", "app-main", ""));
  body.appendChild(createElement("div", "app-side", ""));
  const footer = renderFooter();
  root.appendChild(header);
  root.appendChild(tabs);
  root.appendChild(body);
  root.appendChild(footer);
}
function renderAuth(root) {
  const wrapper = createElement("div", "auth-wrapper");
  wrapper.id = "app-root-auth";
  const container = createElement("div", "container-fluid");
  const row = createElement("div", "row justify-content-center");
  const col = createElement("div", "col-12 col-lg-10 col-xl-9");
  const shell = createElement("div", "card auth-card border-0");
  const innerRow = createElement("div", "row g-0");
  const leftCol = createElement("div", "col-lg-5 d-none d-lg-flex");
  const hero = createElement("div", "auth-hero");
  const brand = createElement("div", "auth-brand");
  const badge = createElement("div", "app-logo-badge", "FE");
  const brandText = createElement("div", "");
  const title = createElement("div", "auth-title", "FinEdu Crypto");
const subtitleTop = createElement("div", "auth-subtitle", "Satu tempat untuk latihan trading, belajar crypto, dan kumpulkan XP.");
  brandText.appendChild(title);
  brandText.appendChild(subtitleTop);
  brand.appendChild(badge);
  brand.appendChild(brandText);
  const heroText = createElement("div", "auth-hero-text", "Latihan trading, belajar, dan kumpulkan XP seperti game RPG, tanpa risiko dana sungguhan.");
  hero.appendChild(brand);
  hero.appendChild(heroText);
  leftCol.appendChild(hero);
  const rightCol = createElement("div", "col-12 col-lg-7");
  const cardBody = createElement("div", "card-body auth-card-body");
  const toggle = createElement("div", "auth-toggle");
  const loginBtn = createElement("button", STATE.authMode === "login" ? "active" : "", "Login");
  const registerBtn = createElement("button", STATE.authMode === "register" ? "active" : "", "Daftar");
  loginBtn.addEventListener("click", () => setAuthMode("login"));
  registerBtn.addEventListener("click", () => setAuthMode("register"));
  toggle.appendChild(loginBtn);
  toggle.appendChild(registerBtn);
  cardBody.appendChild(toggle);
  const isLogin = STATE.authMode === "login";
const formTitle = createElement("div", "section-title", isLogin ? "Masuk ke akun FinEdu" : "Buat akun FinEdu baru");
  cardBody.appendChild(formTitle);
  const form = createElement("div", "");
  const nameGroup = createElement("div", "auth-form-group");
  const nameLabel = createElement("label", "auth-label", isLogin ? "Nama panggilan (opsional)" : "Nama lengkap");
  const nameInput = createElement("input", "auth-input");
  nameInput.type = "text";
  nameInput.placeholder = "Misalnya: Satria Crypto";
nameGroup.appendChild(nameLabel);
nameGroup.appendChild(nameInput);
form.appendChild(nameGroup);
const emailGroup = createElement("div", "auth-form-group");
const emailLabel = createElement("label", "auth-label", "Email");
const emailInput = createElement("input", "auth-input");
emailInput.type = "email";
emailInput.placeholder = "nama@email.com";
emailGroup.appendChild(emailLabel);
emailGroup.appendChild(emailInput);
form.appendChild(emailGroup);
const passwordGroup = createElement("div", "auth-form-group");
const passwordLabel = createElement("label", "auth-label", "Password");
const passwordInput = createElement("input", "auth-input");
passwordInput.type = "password";
passwordInput.placeholder = "Minimal 6 karakter";
passwordGroup.appendChild(passwordLabel);
passwordGroup.appendChild(passwordInput);
form.appendChild(passwordGroup);
const submit = createElement("button", "auth-submit", isLogin ? "Masuk" : "Daftar");
submit.addEventListener("click", () => {
const payload = {
name: nameInput.value.trim(),
email: emailInput.value.trim()
};
    if (isLogin) {
      handleLoginSubmit(payload);
    } else {
      handleRegisterSubmit(payload);
    }
  });
  form.appendChild(submit);
const helper = createElement("div", "auth-helper");
helper.textContent = "Ini aplikasi edukasi. Data akun dan saldo hanya tersimpan di browser ini.";
  cardBody.appendChild(form);
  cardBody.appendChild(helper);
  rightCol.appendChild(cardBody);
  innerRow.appendChild(leftCol);
  innerRow.appendChild(rightCol);
  shell.appendChild(innerRow);
  col.appendChild(shell);
  row.appendChild(col);
  container.appendChild(row);
  wrapper.appendChild(container);
  root.appendChild(wrapper);
}
function renderApp() {
const root = getElement("app-root");
clearElement(root);
if (!STATE.isAuthenticated) {
renderAuth(root);
return;
}
renderMainShell(root);
renderMainContent();
renderSidePanel();
renderChatLauncher(root);
}
function renderMainContent() {
const main = document.querySelector(".app-main");
clearElement(main);
if (STATE.activeTab === "trade") {
if (STATE.tradeView === "order-confirm" && STATE.pendingOrder) {
renderOrderConfirmMain(main);
} else {
renderTradeMain(main);
}
} else if (STATE.activeTab === "learn") {
renderLearningMain(main);
} else if (STATE.activeTab === "transactions") {
renderTransactionsMain(main);
} else if (STATE.activeTab === "profile") {
renderProfileMain(main);
} else if (STATE.activeTab === "community") {
renderCommunityMain(main);
} else if (STATE.activeTab === "chat") {
renderChatMain(main);
} else {
renderTradeMain(main);
}
}
function renderSidePanel() {
const side = document.querySelector(".app-side");
clearElement(side);
if (STATE.activeTab === "trade") {
renderTradeSide(side);
} else if (STATE.activeTab === "learn") {
renderLearningSide(side);
} else if (STATE.activeTab === "transactions") {
renderTransactionsSide(side);
} else if (STATE.activeTab === "profile") {
renderProfileSide(side);
} else if (STATE.activeTab === "community") {
renderCommunitySide(side);
} else if (STATE.activeTab === "chat") {
renderChatSide(side);
}
}
function renderTradeMain(container) {
const sectionTitle = createElement("div", "section-title");
sectionTitle.textContent = "Trading Crypto";
const subtitle = createElement("div", "section-subtitle", "Pantau chart harga, pilih timeframe, dan lakukan order buy/sell seperti aplikasi trading.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const marketHeader = createElement("div", "market-header");
const marketInfo = createElement("div", "market-pair");
const market = MARKETS.find(m => m.id === STATE.selectedMarket) || MARKETS[0];
const pairMain = createElement("div", "market-pair-main", market.name);
const pairSub = createElement("div", "market-pair-sub", market.asset + " • Vol 24J: " + formatNumber(market.volume24h, 1) + " M");
marketInfo.appendChild(pairMain);
marketInfo.appendChild(pairSub);
const priceInfo = createElement("div", "market-price");
const priceMain = createElement("div", "market-price-main", formatIdr(market.price));
const change = createElement("div", "market-price-change");
change.textContent = (market.changePercent > 0 ? "+" : "") + market.changePercent.toFixed(2) + "%";
change.classList.add(market.changePercent >= 0 ? "positive" : "negative");
priceInfo.appendChild(priceMain);
priceInfo.appendChild(change);
marketHeader.appendChild(marketInfo);
marketHeader.appendChild(priceInfo);
container.appendChild(marketHeader);
const marketRow = createElement("div", "pill-row");
MARKETS.forEach(m => {
const pill = createElement("button", "pill", m.name);
if (m.id === STATE.selectedMarket) pill.classList.add("pill-active");
pill.addEventListener("click", () => handleSelectMarket(m.id));
marketRow.appendChild(pill);
});
container.appendChild(marketRow);
const chartWrapper = createElement("div", "chart-container");
const chartHeader = createElement("div", "chart-header");
const headerLeft = createElement("div", "chart-header-left");
const title = createElement("div", "", "Price Chart");
const label = createElement("span", "badge-pill", STATE.chartMode === "line" ? "Line" : "Candlestick");
headerLeft.appendChild(title);
headerLeft.appendChild(label);
const headerRight = createElement("div", "");
const modeToggle = createElement("div", "chart-mode-toggle");
const lineBtn = createElement("button", "chart-mode-button", "Line");
if (STATE.chartMode === "line") lineBtn.classList.add("chart-mode-button-active");
lineBtn.addEventListener("click", () => handleChartModeChange("line"));
const candleBtn = createElement("button", "chart-mode-button", "Candles");
if (STATE.chartMode === "candle") candleBtn.classList.add("chart-mode-button-active");
candleBtn.addEventListener("click", () => handleChartModeChange("candle"));
modeToggle.appendChild(lineBtn);
modeToggle.appendChild(candleBtn);
headerRight.appendChild(modeToggle);
chartHeader.appendChild(headerLeft);
chartHeader.appendChild(headerRight);
const timeframeRow = createElement("div", "pill-row timeframe-row");
TIMEFRAMES.forEach(tf => {
const tfPill = createElement("button", "pill", tf);
if (tf === STATE.selectedTimeframe) tfPill.classList.add("pill-active");
tfPill.addEventListener("click", () => handleSelectTimeframe(tf));
timeframeRow.appendChild(tfPill);
});
const metaRow = createElement("div", "chart-meta");
const metaDot = createElement("div", "chart-meta-dot");
metaRow.appendChild(metaDot);
const metaTimeframe = createElement("span");
const metaOhlc = createElement("span");
metaTimeframe.textContent = "Timeframe: " + STATE.selectedTimeframe;
metaOhlc.textContent = "O/H/L/C: – / – / – / –";
metaRow.appendChild(metaTimeframe);
metaRow.appendChild(metaOhlc);
metaRow.dataset.metaTimeframeId = "chart-meta-timeframe";
metaRow.dataset.metaOhlcId = "chart-meta-ohlc";
const chartCanvas = createElement("canvas");
chartCanvas.id = "price-chart";
chartWrapper.appendChild(chartHeader);
chartWrapper.appendChild(timeframeRow);
chartWrapper.appendChild(metaRow);
chartWrapper.appendChild(chartCanvas);
container.appendChild(chartWrapper);
renderChart();
updateChartMeta();
}
function renderOrderConfirmMain(container) {
const order = STATE.pendingOrder;
if (!order) {
renderTradeMain(container);
return;
}
const sectionTitle = createElement("div", "section-title");
sectionTitle.textContent = "Konfirmasi Order";
const subtitle = createElement("div", "section-subtitle", "Tinjau kembali detail order sebelum mengeksekusi buy/sell di aplikasi ini.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const header = createElement("div", "market-header");
const info = createElement("div", "market-pair");
const pairMain = createElement("div", "market-pair-main", order.pairName);
const pairSub = createElement("div", "market-pair-sub", order.asset + " • " + (order.type === "market" ? "Order Market" : "Order Limit"));
info.appendChild(pairMain);
info.appendChild(pairSub);
const priceInfo = createElement("div", "market-price");
const sideLabel = createElement("div", "market-price-main", order.side === "buy" ? "Buy" : "Sell");
const typeBadge = createElement("div", "market-price-change");
typeBadge.textContent = order.type.toUpperCase();
typeBadge.classList.add(order.side === "buy" ? "positive" : "negative");
priceInfo.appendChild(sideLabel);
priceInfo.appendChild(typeBadge);
header.appendChild(info);
header.appendChild(priceInfo);
container.appendChild(header);
const card = createElement("div", "card");
const cardHeader = createElement("div", "card-header");
const cardTitle = createElement("div", "card-title", "Detail order");
const cardSub = createElement("div", "card-subtitle", "Cek kembali jumlah, harga, dan total sebelum kirim order.");
cardHeader.appendChild(cardTitle);
cardHeader.appendChild(cardSub);
card.appendChild(cardHeader);
const row1 = createElement("div", "order-summary-row");
row1.appendChild(createElement("span", "", "Pair"));
row1.appendChild(createElement("strong", "", order.pairName));
const row2 = createElement("div", "order-summary-row");
row2.appendChild(createElement("span", "", "Jumlah aset"));
row2.appendChild(createElement("strong", "", order.size.toFixed(3) + " " + order.asset));
const row3 = createElement("div", "order-summary-row");
row3.appendChild(createElement("span", "", order.type === "market" ? "Perkiraan harga pasar" : "Harga limit"));
row3.appendChild(createElement("strong", "", formatIdr(order.price)));
const row4 = createElement("div", "order-summary-row");
row4.appendChild(createElement("span", "", "Nilai order"));
row4.appendChild(createElement("strong", "", formatIdr(order.notional)));
const row5 = createElement("div", "order-summary-row");
row5.appendChild(createElement("span", "", "Perkiraan fee (0.1%)"));
row5.appendChild(createElement("strong", "", formatIdr(order.fee)));
const divider = createElement("div", "order-summary-divider");
const row6 = createElement("div", "order-summary-row accent");
row6.appendChild(createElement("span", "", order.side === "buy" ? "Total dibayar" : "Perkiraan diterima"));
row6.appendChild(createElement("strong", "", formatIdr(order.total)));
card.appendChild(row1);
card.appendChild(row2);
card.appendChild(row3);
card.appendChild(row4);
card.appendChild(row5);
card.appendChild(divider);
card.appendChild(row6);
const helper = createElement("div", "auth-helper", "Pastikan detail sudah sesuai dengan rencana dan toleransi risiko kamu. Order di aplikasi ini bersifat edukatif dan tidak terhubung ke exchange sungguhan.");
card.appendChild(helper);
const confirmBtn = createElement("button", "primary-button " + (order.side === "buy" ? "buy" : "sell"), order.side === "buy" ? "Konfirmasi Buy" : "Konfirmasi Sell");
confirmBtn.addEventListener("click", () => handleOrderConfirm());
card.appendChild(confirmBtn);
const cancelBtn = createElement("button", "field-chip", "Batalkan / Ubah order");
cancelBtn.style.width = "100%";
cancelBtn.style.textAlign = "center";
cancelBtn.style.marginTop = "4px";
cancelBtn.addEventListener("click", () => handleOrderCancel());
card.appendChild(cancelBtn);
container.appendChild(card);
}
function generateChartData() {
const baseMarket = MARKETS.find(m => m.id === STATE.selectedMarket) || MARKETS[0];
const points = STATE.selectedTimeframe === "15M" ? 40 : STATE.selectedTimeframe === "1H" ? 60 : STATE.selectedTimeframe === "4H" ? 70 : STATE.selectedTimeframe === "1D" ? 90 : 52;
const labels = [];
const prices = [];
const candles = [];
let current = baseMarket.price;
const now = new Date();
const stepMinutes = STATE.selectedTimeframe === "15M" ? 15 : STATE.selectedTimeframe === "1H" ? 60 : STATE.selectedTimeframe === "4H" ? 240 : STATE.selectedTimeframe === "1D" ? 1440 : 10080;
for (let i = points - 1; i >= 0; i--) {
const t = new Date(now.getTime() - i * stepMinutes * 60000);
const label = STATE.selectedTimeframe === "1W" ? t.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }) : t.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
labels.push(label);
const vol = STATE.selectedTimeframe === "15M" ? 0.003 : STATE.selectedTimeframe === "1H" ? 0.006 : STATE.selectedTimeframe === "4H" ? 0.012 : STATE.selectedTimeframe === "1D" ? 0.02 : 0.05;
const rnd = (Math.random() - 0.5) * vol;
const open = current;
const close = current * (1 + rnd);
const high = Math.max(open, close) * (1 + Math.random() * 0.002);
const low = Math.min(open, close) * (1 - Math.random() * 0.002);
current = close;
prices.push(close);
candles.push({ o: open, h: high, l: low, c: close });
}
return { labels, prices, candles };
}
function renderChart() {
const canvas = document.getElementById("price-chart");
if (!canvas || !window.Chart) return;
const ctx = canvas.getContext("2d");
const { labels, prices, candles } = generateChartData();
if (chartInstance) {
chartInstance.destroy();
}
if (STATE.chartMode === "line") {
chartInstance = new Chart(ctx, {
type: "line",
data: {
labels,
datasets: [
{
label: "Harga",
data: prices,
borderColor: "#22c55e",
borderWidth: 2,
pointRadius: 0,
tension: 0.3,
fill: true,
backgroundColor: ctx.createLinearGradient(0, 0, 0, canvas.height)
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: { display: false },
tooltip: {
mode: "index",
intersect: false,
callbacks: {
label: function (context) {
return formatIdr(context.parsed.y);
}
}
}
},
scales: {
x: {
grid: { color: "rgba(75,85,99,0.4)" },
ticks: { color: "#9ca3af", maxTicksLimit: 6 }
},
y: {
grid: { color: "rgba(55,65,81,0.7)" },
ticks: {
color: "#9ca3af",
callback: function (value) {
return formatNumber(value, 0);
}
}
}
}
}
});
} else {
const candleData = candles.map(c => ({ o: c.o, h: c.h, l: c.l, c: c.c }));
chartInstance = new Chart(ctx, {
type: "bar",
data: {
labels,
datasets: [
{
label: "Candles",
data: candleData.map(c => c.c),
backgroundColor: candleData.map(c => c.c >= c.o ? "rgba(34,197,94,0.8)" : "rgba(248,113,113,0.9)"),
borderColor: candleData.map(c => c.c >= c.o ? "rgba(34,197,94,1)" : "rgba(248,113,113,1)"),
borderWidth: 1
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: { display: false },
tooltip: {
callbacks: {
label: function (context) {
const idx = context.dataIndex;
const c = candleData[idx];
return "O " + formatNumber(c.o, 0) + "  H " + formatNumber(c.h, 0) + "  L " + formatNumber(c.l, 0) + "  C " + formatNumber(c.c, 0);
}
}
}
},
scales: {
x: {
grid: { display: false },
ticks: { color: "#9ca3af", maxTicksLimit: 6 }
},
y: {
grid: { color: "rgba(55,65,81,0.7)" },
ticks: {
color: "#9ca3af",
callback: function (value) {
return formatNumber(value, 0);
}
}
}
}
}
});
}
const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
gradient.addColorStop(0, "rgba(34,197,94,0.25)");
gradient.addColorStop(0.5, "rgba(34,197,94,0.08)");
gradient.addColorStop(1, "rgba(15,23,42,0.6)");
if (STATE.chartMode === "line" && chartInstance && chartInstance.data.datasets[0]) {
chartInstance.data.datasets[0].backgroundColor = gradient;
chartInstance.update();
}
}
function updateChartMeta() {
const metaRow = document.querySelector(".chart-meta");
if (!metaRow) return;
const baseMarket = MARKETS.find(m => m.id === STATE.selectedMarket) || MARKETS[0];
const lastPrice = baseMarket.price;
const high = lastPrice * 1.03;
const low = lastPrice * 0.97;
const ohlcText = "O/H/L/C: " + formatNumber(lastPrice * 0.995, 0) + " / " + formatNumber(high, 0) + " / " + formatNumber(low, 0) + " / " + formatNumber(lastPrice, 0);
const spans = metaRow.querySelectorAll("span");
if (spans.length >= 2) {
spans[0].textContent = "Timeframe: " + STATE.selectedTimeframe;
spans[1].textContent = ohlcText;
}
}
function renderTradeSide(container) {
const sectionTitle = createElement("div", "section-title", "Order");
  const subtitle = createElement("div", "section-subtitle", "Tentukan ukuran posisi dan lihat estimasi nilai order sebelum buy/sell.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const cardOrder = createElement("div", "card");
const header = createElement("div", "card-header");
const title = createElement("div", "card-title", "Order " + STATE.orderSide.toUpperCase());
const typeToggle = createElement("div", "order-type-toggle");
const limitBtn = createElement("button", "order-type-button", "Limit");
if (STATE.orderType === "limit") limitBtn.classList.add("order-type-button-active");
limitBtn.addEventListener("click", () => handleOrderTypeChange("limit"));
const marketBtn = createElement("button", "order-type-button", "Market");
if (STATE.orderType === "market") marketBtn.classList.add("order-type-button-active");
marketBtn.addEventListener("click", () => handleOrderTypeChange("market"));
typeToggle.appendChild(limitBtn);
typeToggle.appendChild(marketBtn);
header.appendChild(title);
header.appendChild(typeToggle);
cardOrder.appendChild(header);
const sideRow = createElement("div", "field-row");
const buySide = createElement("button", "pill " + (STATE.orderSide === "buy" ? "pill-active" : ""), "Buy");
const sellSide = createElement("button", "pill " + (STATE.orderSide === "sell" ? "pill-active" : ""), "Sell");
buySide.addEventListener("click", () => handleOrderSideChange("buy"));
sellSide.addEventListener("click", () => handleOrderSideChange("sell"));
sideRow.appendChild(buySide);
sideRow.appendChild(sellSide);
cardOrder.appendChild(sideRow);
const priceGroup = createElement("div", "field-group");
const priceLabelRow = createElement("div", "field-label-row");
const priceLabelMain = createElement("span", "field-label-main", STATE.orderType === "limit" ? "Harga limit" : "Harga pasar (estimasi)");
const priceLabelSub = createElement("span", "", "IDR");
priceLabelRow.appendChild(priceLabelMain);
priceLabelRow.appendChild(priceLabelSub);
const priceInput = createElement("input", "field-input");
priceInput.type = "text";
priceInput.value = formatNumber(STATE.orderPrice, 0);
priceInput.placeholder = "Masukkan harga";
priceInput.disabled = STATE.orderType === "market";
priceInput.addEventListener("input", e => handleOrderInputChange("price", e.target.value));
priceGroup.appendChild(priceLabelRow);
priceGroup.appendChild(priceInput);
cardOrder.appendChild(priceGroup);
const sizeGroup = createElement("div", "field-group");
const sizeLabelRow = createElement("div", "field-label-row");
const sizeLabelMain = createElement("span", "field-label-main", "Jumlah aset");
const sizeLabelSub = createElement("span", "", MARKETS.find(m => m.id === STATE.selectedMarket)?.asset || "Aset");
sizeLabelRow.appendChild(sizeLabelMain);
sizeLabelRow.appendChild(sizeLabelSub);
const sizeInput = createElement("input", "field-input");
sizeInput.type = "text";
sizeInput.value = STATE.orderSize.toFixed(3);
sizeInput.placeholder = "Misalnya 0.001";
sizeInput.addEventListener("input", e => handleOrderInputChange("size", e.target.value));
sizeGroup.appendChild(sizeLabelRow);
sizeGroup.appendChild(sizeInput);
const quickRow = createElement("div", "field-chip-row");
["0.001", "0.01", "0.05", "0.1"].forEach(val => {
const chip = createElement("button", "field-chip", val);
chip.addEventListener("click", () => {
STATE.orderSize = parseFloat(val);
renderSidePanel();
});
quickRow.appendChild(chip);
});
sizeGroup.appendChild(quickRow);
cardOrder.appendChild(sizeGroup);
  const notional = STATE.orderPrice * STATE.orderSize;
const fee = notional * 0.001;
const total = STATE.orderSide === "buy" ? notional + fee : notional - fee;
  const summaryDivider = createElement("div", "order-summary-divider");
  const summaryRow1 = createElement("div", "order-summary-row");
  summaryRow1.appendChild(createElement("span", "", "Nilai order"));
  summaryRow1.appendChild(createElement("strong", "", formatIdr(notional)));
  const summaryRow2 = createElement("div", "order-summary-row");
  summaryRow2.appendChild(createElement("span", "", "Perkiraan fee (0.1%)"));
  summaryRow2.appendChild(createElement("strong", "", formatIdr(fee)));
  const summaryRow3 = createElement("div", "order-summary-row accent");
  summaryRow3.appendChild(createElement("span", "", STATE.orderSide === "buy" ? "Total dibayar" : "Perkiraan diterima"));
  summaryRow3.appendChild(createElement("strong", "", formatIdr(total)));
  cardOrder.appendChild(summaryDivider);
  cardOrder.appendChild(summaryRow1);
  cardOrder.appendChild(summaryRow2);
  cardOrder.appendChild(summaryRow3);
  const flowCard = createElement("div", "order-flow-card");
  const flowHeader = createElement("div", "order-flow-meta");
  const flowTitle = createElement("span", "", "Order flow hari ini");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const buysToday = STATE.transactions.filter(tx => {
    if (tx.type !== "BUY" || !tx.timestamp) return false;
    const t = new Date(tx.timestamp);
    return t >= today;
  });
  const sellsToday = STATE.transactions.filter(tx => {
    if (tx.type !== "SELL" || !tx.timestamp) return false;
    const t = new Date(tx.timestamp);
    return t >= today;
  });
  let buyVolume = 0;
  let sellVolume = 0;
  buysToday.forEach(tx => {
    buyVolume += tx.fiatAmount || 0;
  });
  sellsToday.forEach(tx => {
    sellVolume += tx.fiatAmount || 0;
  });
  const totalVolume = buyVolume + sellVolume;
  const buyPercent = totalVolume > 0 ? Math.round((buyVolume / totalVolume) * 100) : 0;
  const sellPercent = totalVolume > 0 ? 100 - buyPercent : 0;
  let moodLabel = "Seimbang";
  if (buyPercent >= 60) {
    moodLabel = "Dominan Buy";
  } else if (sellPercent >= 60) {
    moodLabel = "Dominan Sell";
  }
  const flowSummaryText =
    totalVolume > 0
      ? "Buy " + buyPercent + "% • Sell " + sellPercent + "% (" + moodLabel + ")"
      : "Belum ada order buy/sell hari ini";
  const flowSummary = createElement("span", "", flowSummaryText);
  flowHeader.appendChild(flowTitle);
  flowHeader.appendChild(flowSummary);
  const flowBar = createElement("div", "order-flow-bar");
  const flowBuy = createElement("div", "order-flow-bar-buy");
  const flowSell = createElement("div", "order-flow-bar-sell");
  flowBuy.style.width = buyPercent + "%";
  flowSell.style.width = sellPercent + "%";
  flowBar.appendChild(flowBuy);
  flowBar.appendChild(flowSell);
  flowCard.appendChild(flowHeader);
  flowCard.appendChild(flowBar);
  cardOrder.appendChild(flowCard);
const orderButton = createElement("button", "primary-button " + (STATE.orderSide === "buy" ? "buy" : "sell"), STATE.orderSide === "buy" ? "Buy" : "Sell");
orderButton.addEventListener("click", () => {
prepareOrderForConfirmation();
});
cardOrder.appendChild(orderButton);
container.appendChild(cardOrder);
const cardBook = createElement("div", "card");
const headerBook = createElement("div", "card-header");
  const titleBook = createElement("div", "card-title", "Order Book Mini");
  const subtitleBook = createElement("div", "card-subtitle", "Kedalaman harga fiktif yang meniru tampilan order book exchange.");
headerBook.appendChild(titleBook);
headerBook.appendChild(subtitleBook);
cardBook.appendChild(headerBook);
const headerRow = createElement("div", "book-row");
const col1 = createElement("div", "book-col", "Harga");
const col2 = createElement("div", "book-col book-qty", "Qty");
const col3 = createElement("div", "book-col book-total", "Total");
headerRow.appendChild(col1);
headerRow.appendChild(col2);
headerRow.appendChild(col3);
cardBook.appendChild(headerRow);
const basePrice = MARKETS.find(m => m.id === STATE.selectedMarket)?.price || 1;
for (let i = 5; i >= 1; i--) {
const row = createElement("div", "book-row book-row-ask");
row.style.setProperty("--depth", 10 + i * 12 + "%");
const price = basePrice * (1 + i * 0.001);
const qty = 0.05 + i * 0.02;
const priceEl = createElement("div", "book-col book-price-ask", formatNumber(price, 0));
const qtyEl = createElement("div", "book-col book-qty", qty.toFixed(3));
const totalEl = createElement("div", "book-col book-total", formatNumber(price * qty, 0));
row.appendChild(priceEl);
row.appendChild(qtyEl);
row.appendChild(totalEl);
cardBook.appendChild(row);
}
for (let i = 1; i <= 5; i++) {
const row = createElement("div", "book-row book-row-bid");
row.style.setProperty("--depth", 10 + i * 12 + "%");
const price = basePrice * (1 - i * 0.001);
const qty = 0.05 + i * 0.02;
const priceEl = createElement("div", "book-col book-price-bid", formatNumber(price, 0));
const qtyEl = createElement("div", "book-col book-qty", qty.toFixed(3));
const totalEl = createElement("div", "book-col book-total", formatNumber(price * qty, 0));
row.appendChild(priceEl);
row.appendChild(qtyEl);
row.appendChild(totalEl);
cardBook.appendChild(row);
}
container.appendChild(cardBook);
}
function renderTransactionsMain(container) {
const sectionTitle = createElement("div", "section-title", "Transaksi & Topup");
const badge = createElement("span", "badge-pill", "Riwayat & Saldo");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Pantau saldo Rupiah, topup via payment gateway, dan lihat riwayat semua aktivitas trading, deposit, dan withdraw.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const filterRow = createElement("div", "pill-row");
const filters = [
{ id: "all", label: "Semua" },
{ id: "BUY", label: "Buy" },
{ id: "SELL", label: "Sell" },
{ id: "TOPUP", label: "Topup" },
{ id: "DEPOSIT", label: "Deposit" },
{ id: "WITHDRAW", label: "Withdraw" }
];
filters.forEach(f => {
const pill = createElement("button", "pill", f.label);
if (STATE.transactionsFilter === f.id) pill.classList.add("pill-active");
pill.addEventListener("click", () => handleTransactionsFilterChange(f.id));
filterRow.appendChild(pill);
});
container.appendChild(filterRow);
const summaryRow = createElement("div", "transactions-summary");
const cardTotal = createElement("div", "transactions-summary-card");
cardTotal.textContent = "Saldo Rupiah saat ini";
const valTotal = createElement("div", "profile-stat-value", formatIdr(STATE.balanceIdr));
cardTotal.appendChild(valTotal);
const cardCount = createElement("div", "transactions-summary-card");
cardCount.textContent = "Total transaksi";
const valCount = createElement("div", "profile-stat-value", STATE.transactions.length.toString());
cardCount.appendChild(valCount);
summaryRow.appendChild(cardTotal);
summaryRow.appendChild(cardCount);
container.appendChild(summaryRow);
const formsCard = createElement("div", "card");
const formsHeader = createElement("div", "card-header");
const formsTitle = createElement("div", "card-title", "Topup, Deposit, Withdraw");
const formsSub = createElement("div", "card-subtitle", "Semua aksi hanya mempengaruhi simulasi saldo dan riwayat di aplikasi ini. Untuk topup, alurnya meniru payment gateway seperti GoPay, OVO, dan BRI virtual account.");
formsHeader.appendChild(formsTitle);
formsHeader.appendChild(formsSub);
formsCard.appendChild(formsHeader);
const formTopup = createElement("div", "transaction-form");
const labelTopup = createElement("div", "field-label-row");
labelTopup.appendChild(createElement("span", "field-label-main", "Topup saldo Rupiah"));
labelTopup.appendChild(createElement("span", "", "IDR"));
const inputTopup = createElement("input", "field-input");
inputTopup.type = "number";
inputTopup.placeholder = "Contoh: 100000";
formTopup.appendChild(labelTopup);
formTopup.appendChild(inputTopup);
const channelRow = createElement("div", "gateway-row");
const channelLabel = createElement("div", "gateway-label", "Pilih metode pembayaran");
const channelList = createElement("div", "gateway-list");
let selectedChannelId = PAYMENT_CHANNELS[0].id;
PAYMENT_CHANNELS.forEach(ch => {
const chip = createElement("button", "gateway-chip", ch.name + " • " + ch.type);
if (ch.id === selectedChannelId) {
chip.classList.add("gateway-chip-active");
}
chip.addEventListener("click", () => {
selectedChannelId = ch.id;
Array.from(channelList.children).forEach(child => {
child.classList.remove("gateway-chip-active");
});
chip.classList.add("gateway-chip-active");
});
channelList.appendChild(chip);
});
channelRow.appendChild(channelLabel);
channelRow.appendChild(channelList);
formTopup.appendChild(channelRow);
const btnTopup = createElement("button", "primary-button buy", "Topup via Payment Gateway");
btnTopup.addEventListener("click", () => {
const value = parseFloat(inputTopup.value);
if (isNaN(value) || value <= 0) return;
const channel = PAYMENT_CHANNELS.find(c => c.id === selectedChannelId) || PAYMENT_CHANNELS[0];
const fee = Math.round((channel.feePercent / 100) * value);
const netAmount = Math.max(0, Math.round(value - fee));
STATE.balanceIdr += netAmount;
addTransaction({
type: "TOPUP",
asset: "IDR",
amount: value,
fiatAmount: netAmount,
meta: "Topup via " + channel.name + " (" + channel.type + ", " + channel.eta + ", biaya " + channel.feePercent.toFixed(1) + "%)",
direction: "positive"
});
renderApp();
});
formTopup.appendChild(btnTopup);
formsCard.appendChild(formTopup);
const formDeposit = createElement("div", "transaction-form");
const labelDeposit = createElement("div", "field-label-row");
labelDeposit.appendChild(createElement("span", "field-label-main", "Catat deposit aset crypto"));
const rowDeposit = createElement("div", "transaction-form-row");
const inputAsset = createElement("input", "field-input");
inputAsset.placeholder = "Aset, misal BTC";
const inputAmount = createElement("input", "field-input");
inputAmount.placeholder = "Jumlah, misal 0.01";
rowDeposit.appendChild(inputAsset);
rowDeposit.appendChild(inputAmount);
formDeposit.appendChild(labelDeposit);
formDeposit.appendChild(rowDeposit);
const btnDeposit = createElement("button", "primary-button buy", "Catat Deposit");
btnDeposit.addEventListener("click", () => {
const asset = inputAsset.value.trim() || "Aset";
const amount = parseFloat(inputAmount.value);
if (isNaN(amount) || amount <= 0) return;
addTransaction({
type: "DEPOSIT",
asset,
amount,
fiatAmount: 0,
meta: "Deposit " + asset,
direction: "neutral"
});
renderApp();
});
formDeposit.appendChild(btnDeposit);
formsCard.appendChild(formDeposit);
const formWithdraw = createElement("div", "transaction-form");
const labelWithdraw = createElement("div", "field-label-row");
labelWithdraw.appendChild(createElement("span", "field-label-main", "Withdraw saldo Rupiah"));
labelWithdraw.appendChild(createElement("span", "", "IDR"));
const inputWithdraw = createElement("input", "field-input");
inputWithdraw.type = "number";
inputWithdraw.placeholder = "Contoh: 50000";
formWithdraw.appendChild(labelWithdraw);
formWithdraw.appendChild(inputWithdraw);
const btnWithdraw = createElement("button", "primary-button sell", "Withdraw");
btnWithdraw.addEventListener("click", () => {
const value = parseFloat(inputWithdraw.value);
if (isNaN(value) || value <= 0) return;
if (value > STATE.balanceIdr) {
alert("Saldo tidak cukup untuk withdraw simulasi ini.");
return;
}
STATE.balanceIdr -= Math.round(value);
addTransaction({
type: "WITHDRAW",
asset: "IDR",
amount: value,
fiatAmount: value,
meta: "Withdraw saldo Rupiah",
direction: "negative"
});
renderApp();
});
formWithdraw.appendChild(btnWithdraw);
formsCard.appendChild(formWithdraw);
const listCard = createElement("div", "card");
const listHeader = createElement("div", "card-header");
const listTitle = createElement("div", "card-title", "Riwayat transaksi");
listHeader.appendChild(listTitle);
listCard.appendChild(listHeader);
const list = createElement("div", "transactions-list");
const filtered = STATE.transactionsFilter === "all"
? STATE.transactions
: STATE.transactions.filter(tx => tx.type === STATE.transactionsFilter);
if (filtered.length === 0) {
const empty = createElement("div", "section-subtitle", "Belum ada transaksi. Coba lakukan topup atau order buy/sell.");
list.appendChild(empty);
} else {
filtered.forEach(tx => {
const row = createElement("div", "transaction-item");
const mainCol = createElement("div", "transaction-main");
const typeText = createElement("div", "transaction-type", tx.type);
const metaText = createElement("div", "transaction-meta", formatDateTime(tx.timestamp) + " • " + tx.meta);
mainCol.appendChild(typeText);
mainCol.appendChild(metaText);
const amountCol = createElement("div", "transaction-amount " + (tx.direction === "negative" ? "negative" : tx.direction === "positive" ? "positive" : ""));
if (tx.fiatAmount) {
amountCol.textContent = formatIdr(tx.fiatAmount);
} else {
amountCol.textContent = tx.amount.toString() + " " + (tx.asset || "");
}
const tagCol = createElement("div", "transaction-tag", tx.asset || "IDR");
row.appendChild(mainCol);
row.appendChild(amountCol);
row.appendChild(tagCol);
list.appendChild(row);
});
}
listCard.appendChild(list);
const rowCards = createElement("div", "side-by-side");
rowCards.appendChild(formsCard);
rowCards.appendChild(listCard);
container.appendChild(rowCards);
}
function renderTransactionsSide(container) {
const sectionTitle = createElement("div", "section-title", "Ringkasan Akun");
const badge = createElement("span", "badge-pill pill-muted", "Overview");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Lihat sekilas XP, saldo, dan aktivitas terakhir.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const card = createElement("div", "card");
const header = createElement("div", "profile-header");
const avatar = createElement("div", "profile-avatar", STATE.currentUser.name ? STATE.currentUser.name.charAt(0).toUpperCase() : "U");
const textWrap = createElement("div", "");
const name = createElement("div", "profile-name", STATE.currentUser.name || "Trader Demo");
const email = createElement("div", "profile-email", STATE.currentUser.email || "Email belum diisi");
textWrap.appendChild(name);
textWrap.appendChild(email);
header.appendChild(avatar);
header.appendChild(textWrap);
card.appendChild(header);
const stats = createElement("div", "profile-stat-row");
const xpStat = createElement("div", "profile-stat");
xpStat.textContent = "Total XP";
const xpVal = createElement("div", "profile-stat-value", STATE.xp.toString());
xpStat.appendChild(xpVal);
const saldoStat = createElement("div", "profile-stat");
saldoStat.textContent = "Saldo Rupiah";
const saldoVal = createElement("div", "profile-stat-value", formatIdr(STATE.balanceIdr));
saldoStat.appendChild(saldoVal);
stats.appendChild(xpStat);
stats.appendChild(saldoStat);
card.appendChild(stats);
container.appendChild(card);
}
function renderProfileMain(container) {
  const sectionTitle = createElement("div", "section-title", "Profil Pengguna");
  const badge = createElement("span", "badge-pill", "Akun FinEdu");
  sectionTitle.appendChild(badge);
  const subtitle = createElement("div", "section-subtitle", "Atur identitas akun dan lihat ringkasan performa belajar serta aktivitas trading kamu.");
  container.appendChild(sectionTitle);
  container.appendChild(subtitle);
  const card = createElement("div", "card");
  const header = createElement("div", "profile-header");
  const avatar = createElement("div", "profile-avatar", STATE.currentUser.name ? STATE.currentUser.name.charAt(0).toUpperCase() : "U");
  const textWrap = createElement("div", "");
  const name = createElement("div", "profile-name", STATE.currentUser.name || "Trader Crypto");
  const email = createElement("div", "profile-email", STATE.currentUser.email || "Email belum diisi");
  textWrap.appendChild(name);
  textWrap.appendChild(email);
  header.appendChild(avatar);
  header.appendChild(textWrap);
  card.appendChild(header);
  const stats = createElement("div", "profile-stat-row");
  const xpStat = createElement("div", "profile-stat");
  xpStat.textContent = "Total XP";
  const xpVal = createElement("div", "profile-stat-value", STATE.xp.toString());
  xpStat.appendChild(xpVal);
  const saldoStat = createElement("div", "profile-stat");
  saldoStat.textContent = "Saldo Rupiah";
  const saldoVal = createElement("div", "profile-stat-value", formatIdr(STATE.balanceIdr));
  saldoStat.appendChild(saldoVal);
  stats.appendChild(xpStat);
  stats.appendChild(saldoStat);
  card.appendChild(stats);
  const stats2 = createElement("div", "profile-stat-row");
  const levelPerXp = 250;
  const level = Math.floor(STATE.xp / levelPerXp) + 1;
  const xpInLevel = STATE.xp % levelPerXp;
  const xpToNext = levelPerXp - xpInLevel;
  const levelStat = createElement("div", "profile-stat");
  levelStat.textContent = "Level XP";
  const levelVal = createElement("div", "profile-stat-value", "Lv. " + level);
  levelStat.appendChild(levelVal);
  const txCount = STATE.transactions.length;
  const txStat = createElement("div", "profile-stat");
  txStat.textContent = "Jumlah transaksi";
  const txVal = createElement("div", "profile-stat-value", txCount.toString());
  txStat.appendChild(txVal);
  const modulesDone = Object.keys(STATE.completedModules).length;
  const modStat = createElement("div", "profile-stat");
  modStat.textContent = "Modul selesai";
  const modVal = createElement("div", "profile-stat-value", modulesDone.toString());
  modStat.appendChild(modVal);
  stats2.appendChild(levelStat);
  stats2.appendChild(txStat);
  stats2.appendChild(modStat);
  card.appendChild(stats2);
  const progress = createElement("div", "learning-progress");
  progress.textContent = "Butuh " + xpToNext + " XP lagi untuk naik ke level berikutnya.";
  card.appendChild(progress);
  container.appendChild(card);
}
function renderProfileSide(container) {
const sectionTitle = createElement("div", "section-title", "Tips Penggunaan");
const badge = createElement("span", "badge-pill pill-muted", "Panduan");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Kumpulkan XP dari modul dan berita, lalu tukar menjadi saldo Rupiah di dalam aplikasi.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const card = createElement("div", "card");
const text = createElement("div", "news-detail-body", "• Gunakan tab Trading untuk entry/exit dan belajar membaca order book.\n• Gunakan tab Learning untuk membangun fondasi pengetahuan.\n• Tab Transaksi menampilkan semua aktivitas topup, buy, sell, dan withdraw.\n• Gunakan ikon robot di kanan bawah untuk diskusi berita dengan chatbot.");
card.appendChild(text);
container.appendChild(card);
}
function renderLearningMain(container) {
const sectionTitle = createElement("div", "section-title", "Learning Crypto");
const badge = createElement("span", "badge-pill", "XP Rewards");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Selesaikan modul dan baca berita untuk mengumpulkan XP yang bisa ditukar menjadi saldo rupiah.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const path = createElement("div", "learning-path");
const pathSteps = [
{ id: "fondasi", label: "Fondasi" },
{ id: "strategi", label: "Strategi" },
{ id: "risk", label: "Risk & Psikologi" },
{ id: "advanced", label: "Advanced" }
];
pathSteps.forEach(step => {
const stepEl = createElement("div", "learning-path-step", step.label);
path.appendChild(stepEl);
});
container.appendChild(path);
const header = createElement("div", "learning-header");
const left = createElement("div", "learning-progress");
const progressPercent = calcProgressPercent();
left.textContent = "Progress belajar: " + progressPercent + "%";
const right = createElement("div", "badge-pill", "Total XP: " + STATE.xp);
header.appendChild(left);
header.appendChild(right);
container.appendChild(header);
const progressBar = createElement("div", "progress-bar");
const fill = createElement("div", "progress-bar-fill");
fill.style.width = progressPercent + "%";
progressBar.appendChild(fill);
container.appendChild(progressBar);
const completedModulesCount = Object.keys(STATE.completedModules).length;
const completedNewsCount = Object.keys(STATE.completedNews).length;
const metaRow = createElement("div", "learning-meta-row");
const modulesMeta = createElement("div", "learning-meta-item", completedModulesCount + " / " + LEARNING_MODULES.length + " modul selesai");
const newsMeta = createElement("div", "learning-meta-item", completedNewsCount + " / " + NEWS_ITEMS.length + " berita sudah dibaca");
metaRow.appendChild(modulesMeta);
metaRow.appendChild(newsMeta);
container.appendChild(metaRow);
const filterRow = createElement("div", "learning-filter-row");
const levels = [
{ id: "all", label: "Semua level" },
{ id: "Pemula", label: "Pemula" },
{ id: "Intermediate", label: "Intermediate" },
{ id: "Advanced", label: "Advanced" }
];
levels.forEach(level => {
const btn = createElement("button", "learning-filter-pill", level.label);
if (STATE.learningLevelFilter === level.id) {
btn.classList.add("learning-filter-pill-active");
}
btn.addEventListener("click", () => handleLearningFilterChange(level.id));
filterRow.appendChild(btn);
});
container.appendChild(filterRow);
const layout = createElement("div", "learning-layout");
const colModules = createElement("div", "learning-column");
const colDetail = createElement("div", "learning-column");
let visibleModules = LEARNING_MODULES;
if (STATE.learningLevelFilter !== "all") {
visibleModules = LEARNING_MODULES.filter(mod => mod.level === STATE.learningLevelFilter);
}
visibleModules.forEach(mod => {
const card = createElement("div", "learning-module-card");
if (mod.id === STATE.selectedModuleId) card.classList.add("active");
const title = createElement("div", "learning-module-title", mod.title);
const meta = createElement("div", "learning-module-meta");
const leftMeta = createElement("span");
leftMeta.textContent = mod.level + " • " + mod.durationMin + " menit";
const rightMeta = createElement("span");
rightMeta.textContent = "XP +" + mod.xpReward;
meta.appendChild(leftMeta);
meta.appendChild(rightMeta);
const tagRow = createElement("div", "learning-module-meta");
const tag = createElement("span", "learning-module-tag", mod.topicTag);
const status = createElement("span", "learning-module-status");
status.textContent = STATE.completedModules[mod.id] ? "Selesai" : "Belum selesai";
if (STATE.completedModules[mod.id]) {
status.classList.add("learning-module-status-done");
}
tagRow.appendChild(tag);
tagRow.appendChild(status);
card.appendChild(title);
card.appendChild(meta);
card.appendChild(tagRow);
card.addEventListener("click", () => handleSelectModule(mod.id));
colModules.appendChild(card);
});
const selected =
LEARNING_MODULES.find(m => m.id === STATE.selectedModuleId) ||
visibleModules[0] ||
LEARNING_MODULES[0];
const detail = createElement("div", "learning-detail");
const detailHeader = createElement("div", "learning-detail-header");
const title = createElement("div", "learning-detail-title", selected.title);
const levelBadge = createElement("span", "badge-pill", selected.level);
detailHeader.appendChild(title);
detailHeader.appendChild(levelBadge);
const body = createElement("div", "learning-detail-body", selected.content);
const footer = createElement("div", "learning-detail-footer");
const reward = createElement("div", "learning-reward-pill", "+" + selected.xpReward + " XP jika ditandai selesai");
const button = createElement("button", "learning-action-button", STATE.completedModules[selected.id] ? "Sudah mendapatkan XP" : "Tandai modul selesai");
button.disabled = !!STATE.completedModules[selected.id];
button.addEventListener("click", () => handleCompleteModule(selected.id));
footer.appendChild(reward);
footer.appendChild(button);
detail.appendChild(detailHeader);
detail.appendChild(body);
detail.appendChild(footer);
colDetail.appendChild(detail);
const recommendedWrapper = createElement("div", "learning-recommended");
const recTitle = createElement("div", "learning-recommended-title", "Disarankan untuk kamu");
recommendedWrapper.appendChild(recTitle);
const recommendedList = createElement("div", "learning-recommended-list");
const recommended = LEARNING_MODULES.filter(mod => {
const isBeginner = mod.level === "Pemula";
const isAdvanced = mod.level === "Advanced";
if (STATE.xp < 200) {
return isBeginner;
}
if (STATE.xp >= 400) {
return isAdvanced;
}
return !isBeginner && !isAdvanced;
}).slice(0, 2);
recommended.forEach(mod => {
const item = createElement("button", "learning-recommended-item", mod.title);
item.addEventListener("click", () => handleSelectModule(mod.id));
recommendedList.appendChild(item);
});
recommendedWrapper.appendChild(recommendedList);
colDetail.appendChild(recommendedWrapper);
layout.appendChild(colModules);
layout.appendChild(colDetail);
container.appendChild(layout);
}
function renderLearningSide(container) {
const sectionTitle = createElement("div", "section-title", "Berita Pasar Crypto");
const badge = createElement("span", "badge-pill", "XP News");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Baca berita penting dan dapatkan XP tambahan.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
NEWS_ITEMS.forEach(news => {
const card = createElement("div", "news-card");
const title = createElement("div", "news-title", news.title);
const metaRow = createElement("div", "news-meta-row");
const left = createElement("div", "");
const time = createElement("span", "", news.minutesAgo + " menit lalu");
const tag = createElement("span", "news-tag", news.category);
left.appendChild(time);
left.appendChild(document.createTextNode(" • "));
left.appendChild(tag);
const right = createElement("div", "");
const xpText = createElement("span", "", "+" + news.xpReward + " XP");
xpText.style.color = "#bfdbfe";
const status = createElement("span", "news-status", STATE.completedNews[news.id] ? " • Sudah dibaca" : " • Belum dibaca");
if (STATE.completedNews[news.id]) {
status.classList.add("news-status-done");
}
right.appendChild(xpText);
right.appendChild(status);
metaRow.appendChild(left);
metaRow.appendChild(right);
card.appendChild(title);
card.appendChild(metaRow);
card.addEventListener("click", () => handleSelectNews(news.id));
container.appendChild(card);
});
const selected = NEWS_ITEMS.find(n => n.id === STATE.selectedNewsId) || NEWS_ITEMS[0];
if (!selected) return;
const detailCard = createElement("div", "card");
const detailTitle = createElement("div", "news-detail-title", selected.title);
const detailBody = createElement("div", "news-detail-body", selected.body);
const footer = createElement("div", "news-detail-footer");
const leftFooter = createElement("div", "");
leftFooter.textContent = selected.minutesAgo + " menit lalu • " + selected.category;
const rightFooter = createElement("div", "");
const reward = createElement("span", "news-reward-pill", "+" + selected.xpReward + " XP");
const button = createElement("button", "learning-action-button", STATE.completedNews[selected.id] ? "Sudah mendapatkan XP" : "Tandai berita sudah dibaca");
button.disabled = !!STATE.completedNews[selected.id];
button.addEventListener("click", () => handleReadNews(selected.id));
rightFooter.appendChild(reward);
rightFooter.appendChild(button);
footer.appendChild(leftFooter);
footer.appendChild(rightFooter);
detailCard.appendChild(detailTitle);
detailCard.appendChild(detailBody);
detailCard.appendChild(footer);
const relatedWrapper = createElement("div", "learning-related");
const relatedTitle = createElement("div", "learning-related-title", "Modul terkait berita ini");
relatedWrapper.appendChild(relatedTitle);
const relatedList = createElement("div", "learning-related-list");
const relatedModules = LEARNING_MODULES.filter(mod => {
if (selected.category === "Bitcoin" || selected.category === "Ethereum" || selected.category === "Makro") {
return mod.topicTag === "Fundamental" || mod.topicTag === "Strategi";
}
if (selected.category === "DeFi" || selected.category === "NFT" || selected.category === "Exchange") {
return mod.topicTag === "Risk" || mod.topicTag === "Keamanan";
}
return true;
}).slice(0, 2);
relatedModules.forEach(mod => {
const item = createElement("button", "learning-related-item", mod.title);
item.addEventListener("click", () => {
STATE.activeTab = "learn";
STATE.selectedModuleId = mod.id;
renderApp();
});
relatedList.appendChild(item);
});
relatedWrapper.appendChild(relatedList);
detailCard.appendChild(relatedWrapper);
  container.appendChild(detailCard);
}
function renderCommunityMain(container) {
  const sectionTitle = createElement("div", "section-title", "Komunitas Trader");
  const badge = createElement("span", "badge-pill", "Diskusi");
  sectionTitle.appendChild(badge);
  const subtitle = createElement(
    "div",
    "section-subtitle",
    "Ruang ngobrol santai soal strategi, psikologi, dan pengalaman trading. Semua diskusi bersifat edukatif, bukan sinyal beli atau jual."
  );
  container.appendChild(sectionTitle);
  container.appendChild(subtitle);
  const layout = createElement("div", "community-layout");
  const stream = createElement("div", "community-stream");
  const messages = STATE.communityMessages;
  if (!messages || messages.length === 0) {
    const empty = createElement(
      "div",
      "section-subtitle",
      "Belum ada diskusi. Jadilah yang pertama memulai obrolan hari ini."
    );
    stream.appendChild(empty);
  } else {
    messages.forEach(msg => {
      const row = createElement("div", "community-message-row");
      const avatar = createElement(
        "div",
        "community-avatar",
        (msg.author || "U").charAt(0).toUpperCase()
      );
      const mainCol = createElement("div", "community-message-main");
      const name = createElement("div", "community-message-author", msg.author || "Member");
      const metaText =
        formatDateTime(msg.timestamp) +
        (msg.level ? " • " + msg.level : "");
      const meta = createElement("div", "community-message-meta", metaText);
      const body = createElement("div", "community-message-text", msg.text);
      const stats = createElement(
        "div",
        "community-message-stats",
        "👍 " +
          (typeof msg.likes === "number" ? msg.likes : 0) +
          " • 💬 " +
          (typeof msg.replies === "number" ? msg.replies : 0)
      );
      mainCol.appendChild(name);
      mainCol.appendChild(meta);
      mainCol.appendChild(body);
      mainCol.appendChild(stats);
      row.appendChild(avatar);
      row.appendChild(mainCol);
      stream.appendChild(row);
    });
  }
  layout.appendChild(stream);
  const inputRow = createElement("div", "community-input-row");
  const input = createElement(
    "input",
    "community-input"
  );
  input.placeholder = "Bagikan insight, pertanyaan, atau update trading hari ini...";
  const send = createElement("button", "community-send-button", "Kirim");
  send.addEventListener("click", () => handleSendCommunityMessage(input));
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendCommunityMessage(input);
    }
  });
  inputRow.appendChild(input);
  inputRow.appendChild(send);
  layout.appendChild(inputRow);
  container.appendChild(layout);
}
function renderCommunitySide(container) {
}
function renderChatMain(container) {
const sectionTitle = createElement("div", "section-title", "Chatbot Pasar Crypto");
const badge = createElement("span", "badge-pill", "News Assistant");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Tanyakan tentang berita, sentimen pasar, dan konteks makro yang memengaruhi crypto.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
const chatWrapper = createElement("div", "chat-layout");
const summary = createElement("div", "chat-summary", "Fokus chatbot ini adalah memberikan konteks edukatif seputar berita pasar dan sentimen, bukan rekomendasi beli/jual.");
chatWrapper.appendChild(summary);
const chipRow = createElement("div", "chip-small-row");
const suggestions = [
"Bagaimana sentimen pasar BTC sekarang?",
"Apa dampak upgrade Ethereum terbaru?",
"Apa hubungan data inflasi AS dengan harga crypto?",
"Bagaimana cara maksimalin XP dari berita?"
];
suggestions.forEach(text => {
const chip = createElement("button", "chip-small", text);
chip.addEventListener("click", () => {
const input = document.querySelector(".chat-input");
if (!input) return;
input.value = text;
input.focus();
});
chipRow.appendChild(chip);
});
chatWrapper.appendChild(chipRow);
const stream = createElement("div", "chat-stream");
STATE.chatMessages.forEach(msg => {
const row = createElement("div", "chat-message " + (msg.role === "user" ? "user" : "bot"));
const bubble = createElement("div", "chat-bubble " + (msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"));
const content = createElement("div", "", msg.text);
const meta = createElement("div", "chat-bubble-meta", msg.role === "user" ? "Kamu" : "FinEdu Bot");
bubble.appendChild(content);
bubble.appendChild(meta);
row.appendChild(bubble);
stream.appendChild(row);
});
if (STATE.chatMessages.length === 0) {
const welcomeRow = createElement("div", "chat-message chat-message-bot");
const bubble = createElement("div", "chat-bubble chat-bubble-bot");
const content = createElement("div", "", "Halo, aku chatbot berita pasar FinEdu. Tanyakan apa pun seputar sentimen pasar, event penting seperti halving, atau bagaimana berita makro bisa memengaruhi harga crypto.");
const meta = createElement("div", "chat-bubble-meta", "FinEdu Bot");
bubble.appendChild(content);
bubble.appendChild(meta);
welcomeRow.appendChild(bubble);
stream.appendChild(welcomeRow);
}
chatWrapper.appendChild(stream);
const inputRow = createElement("div", "chat-input-row");
const input = createElement("input", "chat-input");
input.placeholder = "Tulis pertanyaan tentang berita atau sentimen pasar di sini...";
const send = createElement("button", "chat-send-button", "Kirim");
send.addEventListener("click", () => handleSendChat(input));
input.addEventListener("keydown", e => {
if (e.key === "Enter") {
e.preventDefault();
handleSendChat(input);
}
});
inputRow.appendChild(input);
inputRow.appendChild(send);
chatWrapper.appendChild(inputRow);
container.appendChild(chatWrapper);
}
function renderChatLauncher(root) {
if (!STATE.isAuthenticated || STATE.activeTab === "chat") return;
const launcher = createElement("div", "chat-launcher");
const icon = createElement("div", "chat-launcher-icon", "🤖");
const badge = createElement("div", "chat-launcher-badge", "1");
launcher.appendChild(icon);
launcher.appendChild(badge);
launcher.addEventListener("click", () => {
STATE.activeTab = "chat";
renderApp();
});
root.appendChild(launcher);
}
function renderChatSide(container) {
const sectionTitle = createElement("div", "section-title", "Feed Berita Ringkas");
const badge = createElement("span", "badge-pill pill-muted", "Ringkasan");
sectionTitle.appendChild(badge);
const subtitle = createElement("div", "section-subtitle", "Highlight berita yang bisa menjadi bahan diskusi dengan chatbot.");
container.appendChild(sectionTitle);
container.appendChild(subtitle);
NEWS_ITEMS.forEach(news => {
const card = createElement("div", "card");
const title = createElement("div", "news-title", news.title);
const metaRow = createElement("div", "news-meta-row");
const left = createElement("div", "", news.category);
const right = createElement("div", "", news.minutesAgo + " menit lalu");
metaRow.appendChild(left);
metaRow.appendChild(right);
const summary = createElement("div", "news-detail-body", news.summary);
card.appendChild(title);
card.appendChild(metaRow);
card.appendChild(summary);
card.addEventListener("click", () => {
STATE.activeTab = "learn";
STATE.selectedNewsId = news.id;
renderApp();
});
container.appendChild(card);
});
}
document.addEventListener("DOMContentLoaded", () => {
renderApp();
});

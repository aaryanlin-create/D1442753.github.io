// 占卜結果資料（集中管理，方便修改）
const fortunes = [
    {
        title: "大吉 🌟",
        work: "計劃順利推進，長官賞識，有升職加薪的機會！",
        study: "思緒清晰，學習效率極高，考試將有意外好成績。",
        love: "桃花朵朵開，單身者有浪漫邂逅，有伴侶者感情升溫。",
        money: "偏財運極佳，投資眼光精準，可能會有意外之財。",
        conclusion: "宇宙正對你微笑，大膽去實現你的夢想吧！"
    },
    {
        title: "中吉 ✨",
        work: "工作穩定發展，雖然有些小挑戰，但都能迎刃而解。",
        study: "穩紮穩打的努力會帶來相對應的回報，繼續保持。",
        love: "感情生活平穩溫馨，適合安排一次小旅行增進感情。",
        money: "正財穩定，適合穩健理財，避免過度冒險的投資。",
        conclusion: "好運就在身邊，保持微笑迎接每一天！"
    },
    {
        title: "小吉 🍀",
        work: "日常瑣事較多，但只要按部就班就能順利完成。",
        study: "需要多花點時間複習，不懂的地方及時發問會有突破。",
        love: "暗戀對象可能會注意到你，有伴侶者需多傾聽對方。",
        money: "收支平衡，偶爾買點小東西犒賞自己是可以的。",
        conclusion: "微小的幸運正在發生，請細心體會生活的美好。"
    },
    {
        title: "半吉 🌱",
        work: "可能面臨一些變動，保持彈性與開放的心態是關鍵。",
        study: "學習遇到瓶頸，建議轉換一下環境或學習方式。",
        love: "關係中可能出現小摩擦，退一步海闊天空。",
        money: "注意控制衝動消費，量入為出是近期的課題。",
        conclusion: "轉機就在轉角處，給自己一點耐心。"
    },
    {
        title: "平 🍃",
        work: "平平淡淡才是真，做好自己份內的事就足夠了。",
        study: "沒有太多起伏，按表操課就能保持水準。",
        love: "平淡如水，可以試著主動準備小驚喜增加情趣。",
        money: "沒有意外之財，也不會有破財發生，安穩度過。",
        conclusion: "平靜也是一種幸福，學會享受當下。"
    },
    {
        title: "潛龍勿用 🐉",
        work: "時機尚未成熟，建議低調行事，默默累積實力。",
        study: "基礎還不夠扎實，這時候不宜好高騖遠，請回到課本。",
        love: "現在不是主動出擊的好時機，先好好愛自己吧。",
        money: "避免任何大型投資或借貸，守成即是賺錢。",
        conclusion: "蟄伏是為了飛得更高，現在正是蓄力的時刻！"
    },
    {
        title: "順水推舟 ⛵",
        work: "與同事合作無間，遇到困難會有貴人相助。",
        study: "找到適合自己的學習節奏，事半功倍，進步神速。",
        love: "順其自然發展最好，不要給對方太大壓力。",
        money: "財運順遂，可以考慮小額投資，會有不錯的收益。",
        conclusion: "順勢而為，宇宙的河流會將你帶往正確的方向。"
    },
    {
        title: "撥雲見日 🌤️",
        work: "之前的困境即將過去，新的機會正在向你招手。",
        study: "終於弄懂了一直卡關的難題，豁然開朗。",
        love: "誤會將被解開，關係會邁入一個新的、更好的階段。",
        money: "財務狀況即將好轉，先前的投資終於看到回報。",
        conclusion: "最黑暗的時刻已經過去，迎接你的將是溫暖的陽光。"
    },
    {
        title: "異軍突起 🚀",
        work: "你的創新想法將獲得認可，有機會成為團隊亮點。",
        study: "在不擅長的科目上突然開竅，成績突飛猛進。",
        love: "可能會在意想不到的地點，遇見完全不同類型的人。",
        money: "有機會從新的領域或副業中獲得額外收入。",
        conclusion: "打破常規，你的與眾不同正是你最大的優勢！"
    },
    {
        title: "返璞歸真 🛖",
        work: "放下對名利的執著，比起成就，更該關注工作與生活的平衡。",
        study: "死背硬記不如理解原理，尋找知識最單純的樂趣。",
        love: "比起華麗的約會，一起在家看電影、煮頓飯更讓你們放鬆。",
        money: "減少不必要的物質慾望，精神富足比存款數字更重要。",
        conclusion: "最簡單的，往往是最美好的。傾聽內心的聲音吧。"
    }
];

// DOM 元素
const startSection = document.getElementById('start-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultConclusion = document.getElementById('result-conclusion');
const starsContainer = document.getElementById('stars');

// 產生背景星星
function createStars() {
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = `${Math.random() * 3 + 1}px`;
        star.style.height = star.style.width;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        starsContainer.appendChild(star);
    }
}

// 抽籤邏輯
function drawFortune() {
    // 隱藏開始區，顯示載入中
    startSection.classList.add('hidden');
    startSection.classList.remove('active');
    loadingSection.classList.remove('hidden');
    loadingSection.classList.add('active');
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');

    // 模擬載入時間（2秒）
    setTimeout(() => {
        // 隨機選擇結果
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        const result = fortunes[randomIndex];

        // 更新畫面資料
        resultTitle.textContent = result.title;
        resultWork.textContent = result.work;
        resultStudy.textContent = result.study;
        resultLove.textContent = result.love;
        resultMoney.textContent = result.money;
        resultConclusion.textContent = result.conclusion;

        // 隱藏載入中，顯示結果
        loadingSection.classList.add('hidden');
        loadingSection.classList.remove('active');
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');
    }, 2000);
}

// 重新開始
function resetFortune() {
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');
    startSection.classList.remove('hidden');
    startSection.classList.add('active');
}

// 事件監聽
drawBtn.addEventListener('click', drawFortune);
retryBtn.addEventListener('click', resetFortune);

// 初始化
createStars();

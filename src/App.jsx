import { useState } from "react";

const SIGNS = [
  { name: "牡羊座", emoji: "♈", element: "fire" },
  { name: "牡牛座", emoji: "♉", element: "earth" },
  { name: "双子座", emoji: "♊", element: "air" },
  { name: "蟹座", emoji: "♋", element: "water" },
  { name: "獅子座", emoji: "♌", element: "fire" },
  { name: "乙女座", emoji: "♍", element: "earth" },
  { name: "天秤座", emoji: "♎", element: "air" },
  { name: "蠍座", emoji: "♏", element: "water" },
  { name: "射手座", emoji: "♐", element: "fire" },
  { name: "山羊座", emoji: "♑", element: "earth" },
  { name: "水瓶座", emoji: "♒", element: "air" },
  { name: "魚座", emoji: "♓", element: "water" },
];

// 金星 = ワクワクの源泉（何にときめくか、どこで心地よくなるか）
const VENUS_DATA = {
  "牡羊座": {
    tokimeki: "挑戦・新しさ・一番乗り。『初めて』がときめきのツボ。",
    place: "オープンしたてのカフェ、朝の公園、スポーツスタジオ。『人より先』を体感できる場所。",
    match: "スピード感のある人、挑戦を応援してくれる人。赤いアイテム、新品の服、スポーツウェア。",
  },
  "牡牛座": {
    tokimeki: "五感の満足・上質さ・ゆっくり味わう時間。美味しい・気持ちいい・心地いいに正直。",
    place: "お気に入りのカフェ、オーガニックレストラン、温泉、自然豊かな場所。",
    match: "穏やかで安定感のある人、センスのいい人。上質なレザー、天然素材、観葉植物。",
  },
  "双子座": {
    tokimeki: "新情報・会話・軽やかさ。『へぇ！』『知らなかった！』にワクワクが弾む。",
    place: "本屋、カフェ、ポップアップ、街歩き。情報と人が行き交う場所。",
    match: "話が面白い人、フットワークの軽い人。本、ノート、スマートなガジェット。",
  },
  "蟹座": {
    tokimeki: "ぬくもり・家族感・思い出。『大切な人との時間』に心がほどける。",
    place: "自分の家、実家、馴染みの店、水辺。『ただいま』が言える場所。",
    match: "優しくて情に厚い人、素を受け入れてくれる人。家族写真、手作りのもの、貝殻。",
  },
  "獅子座": {
    tokimeki: "スポットライト・表現・華やかさ。『主役扱い』で一気にテンション全開。",
    place: "華やかなホテル、ステージ、推しの現場、キラキラしたエリア。",
    match: "あなたをヒーロー扱いしてくれる人、華やかな人。ゴールド、真紅、香水。",
  },
  "乙女座": {
    tokimeki: "整い・丁寧さ・清潔感。『ちゃんとしてる』『スッキリした』で心が整う。",
    place: "整理整頓されたカフェ、図書館、ハーブガーデン。清潔で静かな空間。",
    match: "きちんとしてて思いやりのある人。上質な文房具、ナチュラルコスメ、観葉植物。",
  },
  "天秤座": {
    tokimeki: "美・調和・おしゃれ。『センスのいいもの』『心地よい距離感』にときめく。",
    place: "美術館、ブティック、モダンなカフェ、ギャラリー。",
    match: "センスのいい人、品のある人。アート作品、ピンク系の小物、香りのいいコスメ。",
  },
  "蠍座": {
    tokimeki: "没頭・深さ・秘密の共有。『表面的』では満たされない深い魂。",
    place: "薄暗いバー、隠れ家カフェ、美術館の奥の部屋。秘密基地感のある場所。",
    match: "本音で話せる人、信頼できる少数の人。黒・ワインレッド、香水、パワーストーン。",
  },
  "射手座": {
    tokimeki: "自由・冒険・未知。『見たことない世界』でハートが跳ねる。",
    place: "空港、海外、山、大自然。『ここではないどこか』が魂の故郷。",
    match: "オープンマインドな人、学びのある人。旅の道具、パスポート、哲学書。",
  },
  "山羊座": {
    tokimeki: "本物・品格・成長。『積み上げた先の達成感』が最高のご褒美。",
    place: "老舗ホテル、クラシックな美術館、伝統工芸の街。本物が集まる場所。",
    match: "尊敬できる大人、実力のある人。良質なレザー、上質な時計、クラシックな本。",
  },
  "水瓶座": {
    tokimeki: "独自性・新しさ・自由。『変わってる』『斬新』にニヤリとする。",
    place: "先進的なカフェ、サイエンスミュージアム、サブカル街。クセ強めの空間。",
    match: "自分の世界を尊重してくれる人、ユニークな仲間。ガジェット、シルバー、個性的な服。",
  },
  "魚座": {
    tokimeki: "癒し・ファンタジー・感動。『うっとり』『泣ける』にワクワクを感じる繊細な魂。",
    place: "水族館、海、プラネタリウム、映画館。現実を忘れられる場所。",
    match: "優しくて共感力のある人、アーティスト気質の人。パステルカラー、アロマ、シルバー。",
  },
};

// 火星 = 行動エンジン（どう動くか、何で燃えるか）
const MARS_DATA = {
  "牡羊座": {
    engine: "直感→即行動！考える前に動く爆発力。スタートダッシュが誰より速い。",
    actions: ["朝イチに最重要タスクをぶつける", "『やりたい』と思ったら5秒以内に動く", "毎日『新しいこと』を1つ混ぜる"],
    ng: "順番待ち・マニュアル通り・先送り。動けない時間でエネルギーが腐る。",
    charge: "運動で汗をかく。ランニング・HIIT・格闘技系。体を動かすと脳がリセットされる。",
  },
  "牡牛座": {
    engine: "ゆっくり確実に積み上げる粘り強さ。一度決めたらテコでも動かない安定感。",
    actions: ["毎日同じ時間に少しずつ積む", "五感を満たしてから動く", "休憩を『予定』として入れる"],
    ng: "急かされる・急な予定変更・雑な進め方。ペースを乱されるとフリーズ。",
    charge: "美味しいごはんとぐっすり睡眠。食べる・寝る・触れるの基本を丁寧に。",
  },
  "双子座": {
    engine: "情報を集めて変幻自在に動く器用さ。複数の球を同時に回せる。",
    actions: ["複数タスクを並行で進める", "誰かと話しながら進める", "先にリサーチを徹底する"],
    ng: "単調作業・情報遮断・同じことの繰り返し。飽きが一番の敵。",
    charge: "おしゃべり・ポッドキャスト・新しい本。脳に新しい情報を入れると復活。",
  },
  "蟹座": {
    engine: "情とチームワークで動く母性エネルギー。守りたい人のためなら無敵になる。",
    actions: ["信頼できる仲間と一緒に動く", "家で準備を整えてから出る", "感情に正直に動く"],
    ng: "孤独な作業・冷たい環境・仲間外れ。心を開けない場で一気に消耗。",
    charge: "家族・親友・ペットとのぬくもり時間。安心できる場所に帰ること。",
  },
  "獅子座": {
    engine: "『見られてる』意識で爆発するスターパワー。注目されるほど本気が出る。",
    actions: ["SNSで宣言してから動く", "堂々と主役ムーブで行く", "演出込みで行動をデザイン"],
    ng: "裏方扱い・無視される環境・『誰でもいい』扱い。一気に萎える。",
    charge: "自分へのご褒美・推し活・おしゃれして外出。『私を大事に扱う』が最強。",
  },
  "乙女座": {
    engine: "準備と分析で精度高く動く職人気質。細部まで整えてから勝負する。",
    actions: ["TO DOを細かく作る", "ミスを1つずつ潰す", "朝ルーティンを決めておく"],
    ng: "雑な進め方・曖昧な指示・散らかった環境。モヤモヤが蓄積する。",
    charge: "掃除・整理整頓・スキンケア。『整えた』達成感で心が凪ぐ。",
  },
  "天秤座": {
    engine: "バランスを取りながら優雅に動く外交力。人と組むと力を発揮する。",
    actions: ["人と組んで動く", "選択肢を比較してから決める", "美しく見える動き方を選ぶ"],
    ng: "争い・板挟み・ダサい空間。ギスギスした空気でHP激減。",
    charge: "友達とのおしゃべりと美しいもの。アート・ファッション・カフェ。",
  },
  "蠍座": {
    engine: "一点集中で深く突き抜ける執念パワー。興味が向いたら寝食忘れる。",
    actions: ["1つに絞って深掘りする", "こっそり水面下で進める", "本気モードで没頭する"],
    ng: "浅い付き合い・邪魔される環境・表面的な関係。エネルギーの無駄遣いが何より嫌。",
    charge: "ひとりで深く沈む時間。濃い映画・本・音楽。信頼できる人との本音トーク。",
  },
  "射手座": {
    engine: "目標に向かって大きく跳ぶジャンプ力。スケール感のある挑戦に燃える。",
    actions: ["遠くのゴールを先に設定する", "海外・遠出を混ぜる", "学びながら動く"],
    ng: "束縛・ルール過多・マイクロマネジメント。狭い世界で即逃走。",
    charge: "旅行・新しい場所・学び。視野が広がると元気が戻る。",
  },
  "山羊座": {
    engine: "計画的に頂点を目指す登山家の忍耐力。長期戦で真価を発揮する。",
    actions: ["長期計画から逆算する", "毎日小さな実績を積む", "質の高い道具にこだわる"],
    ng: "場当たり的・軽薄な扱い・努力が報われない環境。理不尽が何より嫌い。",
    charge: "目標達成そのものが充電。実は仕事や勉強が最高のエネルギー源。",
  },
  "水瓶座": {
    engine: "常識を壊してイノベーションする電撃力。『普通』が最大の敵。",
    actions: ["誰もやってない方法を試す", "自分ルールで動く", "テクノロジーを味方にする"],
    ng: "同調圧力・『みんなこうしてる』・プライベートの侵害。",
    charge: "ひとりの思考時間・ガジェットいじり・変わった趣味仲間との交流。",
  },
  "魚座": {
    engine: "流れに乗って直感で動く波のエネルギー。気分と環境が全て。",
    actions: ["気分が乗った瞬間に動く", "ゴールをイメージしてから動く", "BGMで気分を作る"],
    ng: "正論攻め・殺伐とした空気・冷たい態度。感受性が強すぎて環境に飲まれる。",
    charge: "音楽・アート・水辺。お風呂・海・泣ける映画で浄化すると復活。",
  },
};

// 金星エレメント × 火星エレメント = 16パターンの「黄金ワクワクパターン」
const COMBO = {
  fire: {
    fire: { pattern: "ときめいた瞬間に火がつく直情型。情熱が情熱を呼んで、走りながらワクワクが膨らむ。ブレーキがないのが最大の武器。", key: "今すぐ、全力で！" },
    earth: { pattern: "華やかなときめきを現実の成果に変える司令塔型。テンションMAXのまま淡々と積み上げる最強バランス。", key: "熱い想いを、形に。" },
    air: { pattern: "ときめき→発信→拡散の広告塔型。面白いと思ったら即シェア。人を巻き込んでワクワクを大きくする才能。", key: "ひらめいたら、即発信。" },
    water: { pattern: "情熱と感情で動くアーティスト型。ときめきがそのまま作品や愛情になって溢れ出す。", key: "愛こそが、私の爆発力。" },
  },
  earth: {
    fire: { pattern: "じっくり選んで一気に突っ走るスナイパー型。見極めの時間は長いが、決めた瞬間の行動力は誰にも負けない。", key: "見極めたら、一気に。" },
    earth: { pattern: "納得したものをコツコツ形にする職人型。派手じゃないが、気づけば誰よりも遠くに来ている安定感。", key: "コツコツが、私の王道。" },
    air: { pattern: "価値あるものを賢く広める戦略家型。『本当にいいもの』を見抜いて、言葉で価値を伝える地に足ついたインフルエンサー。", key: "賢く、美しく、広げる。" },
    water: { pattern: "愛と実用のハイブリッド型。感じたものを丁寧に形にする力。優しさを結果に変えられる希少タイプ。", key: "優しさを、結果に。" },
  },
  air: {
    fire: { pattern: "アイデアに火をつけて走る開拓者型。ひらめいた瞬間にもう動いてる。新しい価値を最速で世に出す。", key: "発想を、走らせる。" },
    earth: { pattern: "頭の良さを仕組みに変える建築家型。面白いアイデアを、続く仕組みに落とし込める知性派。", key: "アイデアを、仕組みに。" },
    air: { pattern: "情報と発想で世界を広げる自由人型。会話からアイデアへ、軽やかさが最強の武器。", key: "軽やかさが、最強。" },
    water: { pattern: "感性を言葉にする通訳者型。人の気持ちや空気感を、誰にでも届く言葉に翻訳できる繊細な知性。", key: "感性を、言葉にする。" },
  },
  water: {
    fire: { pattern: "感情を燃料にして動くドラマチック型。感動・悲しみ・愛、全部がエネルギーに変わる。情熱で人を巻き込む。", key: "感情が、燃料。" },
    earth: { pattern: "優しさを形にする癒しの職人型。共感力と実行力の両立。『この人がいてくれて助かる』と言われる存在。", key: "共感を、形にする。" },
    air: { pattern: "感性と知性で繋ぐ橋渡し型。人の気持ちを読んで、的確な言葉で動かせるカウンセラー気質の行動派。", key: "心を、繋ぐ。" },
    water: { pattern: "直感と愛で動く魂のアーティスト型。頭より先にハートが動く。感じたことを純度100%で表現できる。", key: "ハートが、すべて。" },
  },
};

function getResult(venusSign, marsSign) {
  const venus = VENUS_DATA[venusSign];
  const mars = MARS_DATA[marsSign];
  const vEl = SIGNS.find(s => s.name === venusSign).element;
  const mEl = SIGNS.find(s => s.name === marsSign).element;
  const combo = COMBO[vEl][mEl];
  return { venus, mars, combo };
}

function SignSelector({ label, icon, desc, color, value, onChange }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontSize: 14, color: color.label, marginBottom: 10, fontWeight: 700,
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <span style={{ fontSize: 16 }}>{icon}</span> {label}
        <span style={{ fontWeight: 400, fontSize: 11, color: color.desc }}>{desc}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {SIGNS.map(s => (
          <button
            key={s.name}
            onClick={() => onChange(s.name)}
            style={{
              padding: "10px 2px",
              borderRadius: 12,
              border: value === s.name ? `2px solid ${color.border}` : `1.5px solid ${color.borderOff}`,
              background: value === s.name ? color.bgOn : "#fff",
              cursor: "pointer",
              fontSize: 11,
              fontWeight: value === s.name ? 700 : 400,
              color: value === s.name ? color.textOn : "#78716c",
              transition: "all .15s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
            }}
          >
            <span style={{ fontSize: 20 }}>{s.emoji}</span>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function FreeSection({ number, title, children }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 14, padding: "18px 20px",
      borderLeft: "4px solid #ec4899", animation: "slideIn .4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{
          width: 26, height: 26, borderRadius: "50%", background: "#ec4899", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 700,
        }}>{number}</span>
        <span style={{ fontWeight: 700, fontSize: 14, color: "#1c1917" }}>{title}</span>
        <span style={{
          fontSize: 10, background: "#f0fdf4", color: "#15803d",
          padding: "2px 8px", borderRadius: 20, fontWeight: 600, marginLeft: "auto",
        }}>FREE</span>
      </div>
      <div style={{ fontSize: 13, color: "#44403c", lineHeight: 1.9, paddingLeft: 36 }}>{children}</div>
    </div>
  );
}

function LockedSection({ number, title, content }) {
  return (
    <div style={{
      background: "#fafaf9", borderRadius: 14, padding: "18px 20px",
      borderLeft: "4px solid #d6d3d1", position: "relative", overflow: "hidden",
      animation: "slideIn .4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{
          width: 26, height: 26, borderRadius: "50%", background: "#d6d3d1", color: "#78716c",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 700,
        }}>{number}</span>
        <span style={{ fontWeight: 700, fontSize: 14, color: "#a8a29e" }}>{title}</span>
        <span style={{ fontSize: 14, marginLeft: "auto" }}>🔒</span>
      </div>
      <div style={{ filter: "blur(5px)", userSelect: "none", pointerEvents: "none", paddingLeft: 36 }}>
        <div style={{ fontSize: 13, color: "#78716c", lineHeight: 1.8 }}>{content}</div>
      </div>
    </div>
  );
}

function UnlockedSection({ number, title, children }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 14, padding: "18px 20px",
      borderLeft: "4px solid #ec4899", animation: "slideIn .4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{
          width: 26, height: 26, borderRadius: "50%", background: "#ec4899", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 700,
        }}>{number}</span>
        <span style={{ fontWeight: 700, fontSize: 14, color: "#1c1917" }}>{title}</span>
      </div>
      <div style={{ fontSize: 13, color: "#44403c", lineHeight: 1.9, paddingLeft: 36 }}>{children}</div>
    </div>
  );
}

const VENUS_COLOR = {
  label: "#9f1239", desc: "#be185d", border: "#ec4899",
  borderOff: "#fbcfe8", bgOn: "#fdf2f8", textOn: "#be185d",
};
const MARS_COLOR = {
  label: "#7c2d12", desc: "#b45309", border: "#f97316",
  borderOff: "#fed7aa", bgOn: "#fff7ed", textOn: "#c2410c",
};

export default function App() {
  const [venus, setVenus] = useState(null);
  const [mars, setMars] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const result = venus && mars ? getResult(venus, mars) : null;
  const venusObj = venus ? SIGNS.find(s => s.name === venus) : null;
  const marsObj = mars ? SIGNS.find(s => s.name === mars) : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fff5f7",
      fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>

      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 16px 60px" }}>
        {/* Header */}
        <div style={{
          textAlign: "center", padding: "36px 0 28px",
          borderBottom: "2px solid #f9a8d4", marginBottom: 28,
        }}>
          <div style={{
            display: "inline-block", background: "#ec4899", color: "#fff",
            fontSize: 11, fontWeight: 700, padding: "4px 14px",
            borderRadius: 20, letterSpacing: 1, marginBottom: 14,
          }}>星読み × ワクワク</div>
          <h1 style={{
            fontSize: 22, fontWeight: 900, color: "#1c1917",
            lineHeight: 1.6, letterSpacing: -0.5,
          }}>
            金星×火星でわかる♡<br />
            <span style={{ color: "#db2777" }}>ワクワクを高める方法</span>
          </h1>
          <p style={{ fontSize: 12, color: "#a8a29e", marginTop: 10, lineHeight: 1.7 }}>
            金星星座と火星星座を選ぶだけ。<br />
            『ときめき × 行動力』の黄金パターンが見つかります。
          </p>
        </div>

        {/* Intro */}
        <div style={{
          background: "#fff", borderRadius: 14, padding: "16px 18px",
          marginBottom: 24, border: "1.5px solid #fbcfe8",
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#be185d", marginBottom: 8 }}>
            ♀ 金星 × ♂ 火星 ってなに？
          </div>
          <div style={{ fontSize: 12, color: "#57534e", lineHeight: 1.8 }}>
            <strong style={{ color: "#be185d" }}>金星</strong>は「好き・ときめき・心地よさ」の源泉。<br />
            <strong style={{ color: "#c2410c" }}>火星</strong>は「情熱・行動・エネルギー」の方向。<br />
            この2つが噛み合うと、<strong>ときめき→行動→結果</strong>のループが回り出します。
          </div>
        </div>

        {/* Selectors */}
        <SignSelector label="金星星座" icon="♀" desc="あなたのときめきを司る星"
          color={VENUS_COLOR} value={venus} onChange={setVenus} />
        <SignSelector label="火星星座" icon="♂" desc="あなたの行動エンジン"
          color={MARS_COLOR} value={mars} onChange={setMars} />

        {/* Selected combo */}
        {venus && mars && (
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 16, padding: "16px", marginBottom: 24,
            background: "#fff", borderRadius: 14,
            border: "1.5px solid #f9a8d4",
            animation: "slideIn .3s ease",
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28 }}>♀{venusObj.emoji}</div>
              <div style={{ fontSize: 10, color: "#9f1239", fontWeight: 600, marginTop: 2 }}>金星・{venus}</div>
            </div>
            <div style={{ fontSize: 20, color: "#db2777", fontWeight: 300 }}>×</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28 }}>♂{marsObj.emoji}</div>
              <div style={{ fontSize: 10, color: "#7c2d12", fontWeight: 600, marginTop: 2 }}>火星・{mars}</div>
            </div>
          </div>
        )}

        {/* Results */}
        {result && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            <FreeSection number="1" title="あなたのワクワクの源泉（金星）">
              <div style={{ marginBottom: 8 }}>
                <span style={{
                  display: "inline-block", padding: "4px 12px",
                  background: "#fdf2f8", borderRadius: 20,
                  fontWeight: 700, color: "#be185d", fontSize: 12,
                  border: "1px solid #fbcfe8",
                }}>♀ ときめきのツボ</span>
              </div>
              {result.venus.tokimeki}
            </FreeSection>

            <FreeSection number="2" title="あなたの行動エンジン（火星）">
              <div style={{ marginBottom: 8 }}>
                <span style={{
                  display: "inline-block", padding: "4px 12px",
                  background: "#fff7ed", borderRadius: 20,
                  fontWeight: 700, color: "#c2410c", fontSize: 12,
                  border: "1px solid #fed7aa",
                }}>♂ 行動の型</span>
              </div>
              {result.mars.engine}
            </FreeSection>

            <FreeSection number="3" title="ときめき→行動の黄金パターン">
              {result.combo.pattern}
            </FreeSection>

            {!unlocked ? (
              <>
                <LockedSection number="4" title="ワクワクが最大化する場所" content={result.venus.place} />
                <LockedSection number="5" title="今すぐできるワクワク行動3つ" content={result.mars.actions.join(" / ")} />
                <LockedSection number="6" title="エネルギーが漏れるNG行動" content={result.mars.ng} />
                <LockedSection number="7" title="エネルギーチャージ方法" content={result.mars.charge} />
                <LockedSection number="8" title="あなただけのワクワク発動キーワード" content={result.combo.key} />
              </>
            ) : (
              <>
                <UnlockedSection number="4" title="ワクワクが最大化する場所">
                  {result.venus.place}
                </UnlockedSection>
                <UnlockedSection number="5" title="今すぐできるワクワク行動3つ">
                  {result.mars.actions.map((a, i) => <div key={i}>・{a}</div>)}
                </UnlockedSection>
                <UnlockedSection number="6" title="エネルギーが漏れるNG行動">
                  {result.mars.ng}
                </UnlockedSection>
                <UnlockedSection number="7" title="エネルギーチャージ方法">
                  {result.mars.charge}
                </UnlockedSection>
                <UnlockedSection number="8" title="あなただけのワクワク発動キーワード">
                  <div style={{
                    padding: "14px 18px",
                    background: "linear-gradient(135deg, #fdf2f8 0%, #fff7ed 100%)",
                    borderRadius: 10, fontWeight: 700, color: "#be185d",
                    fontSize: 15, border: "1px solid #fbcfe8",
                    textAlign: "center", letterSpacing: 1,
                  }}>
                    {result.combo.key}
                  </div>
                </UnlockedSection>
              </>
            )}

            {/* Paywall */}
            {!unlocked && (
              <div style={{
                background: "#fff", borderRadius: 16, padding: 24,
                textAlign: "center", border: "2px solid #ec4899", marginTop: 12,
              }}>
                <div style={{
                  display: "inline-block", background: "#ec4899", color: "#fff",
                  fontSize: 12, fontWeight: 700, padding: "4px 16px",
                  borderRadius: 20, marginBottom: 12,
                }}>PREMIUM</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#1c1917" }}>¥500</div>
                <div style={{ fontSize: 12, color: "#78716c", marginTop: 6, lineHeight: 1.7 }}>
                  場所・行動3つ・NG・チャージ法・キーワード<br />5項目すべてが見られます
                </div>
                <button
                  onClick={() => setShowPayment(true)}
                  style={{
                    marginTop: 18, width: "100%", padding: "15px 0",
                    borderRadius: 12, border: "none", background: "#db2777",
                    color: "#fff", fontSize: 15, fontWeight: 700,
                    cursor: "pointer", letterSpacing: 1,
                  }}
                >
                  すべて見る
                </button>
                <div style={{ fontSize: 10, color: "#a8a29e", marginTop: 10 }}>※ デモ版のため実際の決済は発生しません</div>
              </div>
            )}

            {/* Demo payment modal */}
            {showPayment && !unlocked && (
              <div style={{
                position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                zIndex: 999, padding: 20,
              }} onClick={() => setShowPayment(false)}>
                <div style={{
                  background: "#fff", borderRadius: 20, padding: 28,
                  maxWidth: 340, width: "100%", textAlign: "center",
                }} onClick={e => e.stopPropagation()}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>🔓</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#1c1917", marginBottom: 6 }}>デモ版:無料アンロック</div>
                  <div style={{ fontSize: 13, color: "#78716c", marginBottom: 20 }}>本番では¥500の決済が入ります</div>
                  <button
                    onClick={() => { setUnlocked(true); setShowPayment(false); }}
                    style={{
                      width: "100%", padding: "14px", borderRadius: 12,
                      border: "none", background: "#db2777", color: "#fff",
                      fontSize: 15, fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    アンロックする
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{
          textAlign: "center", marginTop: 40, paddingTop: 20,
          borderTop: "1px solid #fbcfe8",
          fontSize: 11, color: "#a8a29e",
        }}>
          venus-wakuwaku ── 金星 × 火星 × ワクワク
        </div>
      </div>
    </div>
  );
}

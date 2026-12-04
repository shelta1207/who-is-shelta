const sections = [
  {
    number: "01",
    label: "ABOUT ME",
    title: "基本プロフィール",
    subtitle: "まずは気軽に、Sheltaのこと。",
    questions: [
      ["名前の由来は？", 'アルファベット5文字以下&ひらがな4文字以下で、"S"から始まる、誰も付けたことない名前を考えた結果こうなりました！'],
      ["誕生日は？", "12月7日"],
      ["自分を一言で表すと？", "ゲームと喋ることとうたうことが好きな狂人ｗ"],
      ["自分の性格を3つの言葉で表すなら？", "やかましい、ユニーク、笑い上戸"],
      ["周囲からどんな人だと言われる？", "おもろい変人"],
      ["第一印象と実際の性格にギャップはある？", "あると思うよ。"],
      ["自分の長所は？", "身長(188cm)"],
      ["自分の短所は？", "うるさい"],
      ["朝型？夜型？", "夜型"],
      ["インドア派？アウトドア派？", "超インドア"],
      ["文系？理系？", "理系"],
      ["犬派？猫派？", "そもそも動物嫌い"],
      ["甘党？辛党？", "どちらかといえば辛党。どっちも好き。"],
      ["好きな食べ物は？", "コーラ、コーラ、コーラ。"],
      ["苦手な食べ物は？", "特になし。寿司は体質的に食えない。"],
      ["好きな季節は？", "秋"],
      ["好きな色は？", "紺色、黒、時折赤。"],
      ["休日の理想的な過ごし方は？", "みんなでワイワイ通話。"],
      ["最近ハマっていることは？", "ChatGPTに話すこと"],
      ["今、一番欲しいものは？", "愛、夢をかなえる力。"],
    ],
  },
  {
    number: "02",
    label: "HOBBIES",
    title: "趣味・娯楽",
    subtitle: "ゲームも音楽も、好きなものの話。",
    questions: [
      ["一番好きなゲームは？", "その時次第。今はチャンピオンズ。"],
      ["ゲームを好きになったきっかけは？", "スマホゲーム配信でバズったこと"],
      ["今までで一番やり込んだゲームは？", "しょうみどれもそんなに...。しいて言うならハートゴールド？大人になってからだけど。"],
      ["好きなゲームジャンルは？", "RPG、ターン制バトル、アクション"],
      ["ゲームでは勝ちにこだわる？楽しさ重視？", "圧倒的に楽しさ。負けても笑えればそれでいいじゃん？"],
      ["好きなアニメは？", "リゼロ。大好き。"],
      ["好きな漫画は？", "漫画...あっ、チェンソーマンとか？一部だけど。"],
      ["好きな映画は？", "STAR WARS。実はヲタク。"],
      ["好きなキャラクターは？", "推しならゼンゼロのビビアンが一番好き。あとはリゼロのレムとか、学マスの秦谷美鈴とか、etc..."],
      ["好きな音楽のジャンルは？", "ボカロ。たまにJ-POP。いずれもミーハー。"],
      ["最近よく聴いている曲は？", "秦谷美鈴（初星学園）/ヨルニテ"],
      ["カラオケの十八番は？", "いろいろあるよ。金曜日のおはよう、紅、God knows...、FIRE BIRD。"],
      ["YouTubeではどんな動画を見る？", "ゲーム実況（解説）か、音楽。"],
      ["好きなYouTuber・配信者は？", "え、俺（笑）。真面目に話すなら、特に特定の人はいないかな。"],
      ["自分で配信するなら何をしたい？", "ゲーム、雑談"],
      ["好きな作品の共通点はある？", "アニメならシリアスでストーリーが深い奴。ゲームはない。音楽はサブカルチャー（？）"],
      ["創作活動に興味はある？", "ありまくり。趣味で小説書いてるもん。あ、絵は無理よ。専門外。"],
      ["今までで一番お金を使った趣味は？", "スマホゲー...（腹を抑えながら）"],
      ["時間を忘れて没頭できることは？", "時と場じゃない？今はこの質問に答えること。"],
      ["死ぬまでに一度はやってみたい趣味は？", "う～～～～～～ん。地下のスタジオにこもってひたすら配信。"],
    ],
  },
  {
    number: "03",
    label: "PERSONALITY",
    title: "性格・価値観",
    subtitle: "ちょっと内側。考え方や、自分との向き合い方。",
    questions: [
      ["自分のことが好き？", "点数で言うなら20点。"],
      ["自分に自信はある？", "ない。"],
      ["褒められると素直に喜べる？", "まぁ、はい。"],
      ["自分の欠点を指摘されるのは平気？", "まぁ、はい。"],
      ["理屈と感情、どちらを優先する？", "圧倒的理屈。でもたまに壊れる。特に恋愛は怖い。"],
      ["物事を深く考えるタイプ？", "考えすぎるくらい"],
      ["優柔不断？即決タイプ？", "どっちかというと後者。"],
      ["完璧主義なところはある？", "ない。"],
      ["負けず嫌い？", "全く。"],
      ["人に流されやすい？", "全く。"],
      ["一人の時間は必要？", "場合に寄るけど、いらないかな。"],
      ["他人からどう思われるか気になる？", "多少はね？"],
      ["自分の意見をはっきり言える？", "もちろん。それが取りえ。"],
      ["嘘をつくことについてどう思う？", "必要な嘘もあるとは思うけど、基本的に嘘は嫌い。"],
      ["正義感は強い方？", "あんまり。"],
      ["何かを決めるときに大切にしていることは？", "やって後悔するか、やらないで後悔するか、どっちがましか。いろんなパターンで。"],
      ["絶対に譲れない価値観は？", "会話は面白いもの。"],
      ["人生で一番大切にしたいものは？", "「ごめんね」よりも「ありがとう」"],
      ["自分に足りないと思うものは？", "友達。"],
      ["どんな人間になりたい？", "面白い人間。"],
    ],
  },
  {
    number: "04",
    label: "CONNECTIONS",
    title: "人間関係・コミュニケーション",
    subtitle: "人と話すこと、誰かと一緒にいること。",
    questions: [
      ["初対面の人と話すのは得意？", "大得意"],
      ["大人数と少人数、どちらが好き？", "どちらかといえば後者。"],
      ["聞き上手？話し上手？", "話し上手。"],
      ["自分から話しかけることは多い？", "めっちゃ多い。"],
      ["仲良くなるまでに時間がかかる？", "全然。"],
      ["友達に求めるものは？", "話してて面白いこと。嘘つかないこと。"],
      ["どんな人と相性がいいと思う？", "俺がボケた時に突っ込んでくれるか、逆にふざけ倒してくるか。"],
      ["逆に、どんな人が苦手？", "反応薄い人。"],
      ["人付き合いで一番大切にしていることは？", "全員が楽しめること。あとは、つまんない奴だなっておもわれないこと。"],
      ["相談されるのは好き？", "好き"],
      ["自分から人に相談できる？", "できる"],
      ["人に頼ることは得意？", "苦手かも"],
      ["誰かに必要とされたいと思う？", "超思う。"],
      ["どんなときに人との距離を感じる？", "声をかけても反応がない時。"],
      ["喧嘩したときは自分から謝れる？", "長くても次の日には謝ってる。"],
      ["一度嫌いになった人を好きになれる？", "状況次第では全然。"],
      ["人間関係で後悔していることは？", "いっぱいある。特に恋愛絡みで友達失ったりするのは。"],
      ["どんな言葉をかけられると嬉しい？", "「いてくれて、ありがとう。」"],
      ["自分にとって理想的な人間関係とは？", "お互いに居心地のいい存在。"],
      ["友達に自分のことをどう覚えていてほしい？", "なんか一緒にいると笑顔になるやつ。"],
    ],
  },
  {
    number: "05",
    label: "PERSPECTIVE",
    title: "思想・人生観・その他",
    subtitle: "最後は少しだけ、人生の話。",
    questions: [
      ["幸せとは何だと思う？", "満たされること。"],
      ["愛情とは何だと思う？", "自分を犠牲にしてでも、その人だけは絶対に大切にしたいと思う気持ち。"],
      ["優しさとは何だと思う？", "相手に寄り添うこと。"],
      ["努力は必ず報われると思う？", "思う。"],
      ["才能と努力、どちらが重要だと思う？", "どっちも。でも才能は努力で埋められる。"],
      ["人間は変われると思う？", "思う。"],
      ["運命は存在すると思う？", "わからん。"],
      ["人生に正解はあると思う？", "ない。"],
      ["過去に戻れるならいつに戻りたい？", "大学一年生かな。"],
      ["未来を知りたいと思う？", "今は思わない。"],
      ["もし100万円もらったら何に使う？", "投資。1年で10倍にする。"],
      ["もし一日だけ別人になれるなら誰になる？", "誰にもなりたくn...イーロンマスクになって俺に送金するか。"],
      ["もし特殊能力を一つもらえるなら？", "時間操作一択。自由にね。"],
      ["無人島に一つだけ持っていくなら？", "虫眼鏡。火をつけるのに便利。あーでも、晴れてなかったら使えないか..."],
      ["人生で一番印象に残っている出来事は？", "高校生3年間で4回行った海外全て。"],
      ["今までで一番頑張ったことは？", "まだないかな。まだ頑張り足りない。"],
      ["これから挑戦してみたいことは？", "趣味と夢。全部かなえる。"],
      ["10年後、どんな生活を送っていたい？", "お金持ちの私生活十分。"],
      ["自分の人生にタイトルをつけるなら？", "「リベンジ」"],
      ["最後に、あなたにとってSheltaとは何者ですか？", "最も近くて、最も遠い存在。憧れでもあり、アンチでもある。自分であって自分でない。誰だお前。"],
    ],
  },
];

export default function QuestionsPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#252b36]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 md:px-10">
        <a href="/" className="text-lg font-bold tracking-[0.22em]">SHELTA<span className="text-[#7894ad]">.</span></a>
        <a href="/" className="text-xs tracking-[0.18em] text-[#718096] transition hover:text-[#252b36]">BACK TO TOP ↗</a>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20">
        <p className="mb-6 text-xs tracking-[0.28em] text-[#7894ad]">01 / ABOUT ME</p>
        <h1 className="max-w-4xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] md:text-7xl">
          100 Questions<span className="text-[#7894ad]">.</span>
        </h1>
        <p className="mt-5 text-xl text-[#60758b] md:text-2xl">一問一答！100の質問！</p>
        <div className="mt-10 max-w-2xl border-l border-[#7894ad] pl-5 text-sm leading-8 text-[#526174] md:text-base">
          何気ないプロフィールから、ちょっと面倒くさい内面まで。<br />
          100問答えたら、Sheltaという人間が少し見えてくる……かもしれない。
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          {sections.map((section) => (
            <a
              key={section.number}
              href={`#section-${section.number}`}
              className="rounded-full border border-[#d9dfe4] px-4 py-2 text-xs tracking-wide text-[#526174] transition hover:border-[#7894ad] hover:bg-white"
            >
              {section.number} / {section.title}
            </a>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
        {sections.map((section) => (
          <section key={section.number} id={`section-${section.number}`} className="scroll-mt-8 border-t border-[#dfe2e3] py-14 md:py-20">
            <div className="mb-9 grid gap-4 md:grid-cols-[220px_1fr] md:items-end">
              <p className="text-xs tracking-[0.22em] text-[#7894ad]">{section.number} / {section.label}</p>
              <div>
                <h2 className="text-3xl font-medium tracking-tight md:text-4xl">{section.title}</h2>
                <p className="mt-3 text-sm text-[#718096]">{section.subtitle}</p>
              </div>
            </div>

            <div className="grid items-start gap-3 md:grid-cols-2">
              {section.questions.map(([question, answer], index) => {
                const questionNumber = (Number(section.number) - 1) * 20 + index + 1;
                return (
                  <details key={question} className="group border border-[#e0e3e5] bg-white/70 open:bg-white">
                    <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-5 marker:content-none md:px-6">
                      <span className="mt-0.5 min-w-8 text-xs tracking-wider text-[#8ba0b4]">{String(questionNumber).padStart(2, "0")}</span>
                      <span className="flex-1 text-[15px] leading-7">{question}</span>
                      <span className="ml-2 text-xl leading-6 text-[#7894ad] transition-transform group-open:rotate-45">＋</span>
                    </summary>
                    <div className="border-t border-[#edf0f1] px-5 py-5 pl-[4.25rem] text-sm leading-8 text-[#526174] md:px-6 md:pl-[4.75rem]">
                      {answer}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <footer className="bg-[#eeede8] px-6 py-12 text-center">
        <a href="/" className="text-lg font-bold tracking-[0.22em]">SHELTA<span className="text-[#7894ad]">.</span></a>
        <p className="mt-4 text-[10px] tracking-[0.2em] text-[#8b96a3]">THANK YOU FOR GETTING TO KNOW ME.</p>
        <p className="mt-8 text-xs text-[#8b96a3]">© 2026 Shelta. All Rights Reserved.</p>
      </footer>
    </main>
  );
}

/**
 * 英語フレーズ会話ショート: ことにゃんとリリにゃんが、1話に10個の英語フレーズを使っておしゃべりする縦型ショート。
 * Only verified destinations are published: a null `youtubeId` renders no player and no link,
 * and a null `playlistUrl` renders an honest "準備中" label (same rule as `src/lib/projects.ts`).
 */
export interface EnglishPhrase { en: string; ja: string }
export interface EnglishShortEpisode {
  number: number;
  title: string;
  titleEn: string;
  summary: string;
  /** The 11-character YouTube video ID of the uploaded Short, e.g. "dQw4w9WgXcQ". */
  youtubeId: string | null;
  phrases: EnglishPhrase[];
}

export const englishShorts = {
  name: '英語フレーズ会話ショート',
  cast: 'ことにゃん と リリにゃん',
  lead: 'ネイティブがよく使う英語フレーズを、1話に10個。ふたりのおしゃべりで覚える、1分ちょっとの縦型ショートです。',
  format: '英語のセリフは音声つき、日本語は字幕',
  /** Set to the verified https:// playlist or channel URL to publish the watch button. */
  playlistUrl: null as string | null,
};

export const englishShortEpisodes: EnglishShortEpisode[] = [
  {
    number: 1,
    title: "まよなかのパンケーキ",
    titleEn: "Midnight Pancakes",
    summary: "真夜中、寝る前に急にパンケーキを焼くことに。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "hit the sack",
        ja: "寝る"
      },
      {
        en: "on the fence",
        ja: "迷っている"
      },
      {
        en: "a no-brainer",
        ja: "考えるまでもないこと"
      },
      {
        en: "wing it",
        ja: "ぶっつけ本番でやる"
      },
      {
        en: "cut corners",
        ja: "手を抜く"
      },
      {
        en: "My bad",
        ja: "ごめん、私のミス"
      },
      {
        en: "get the hang of it",
        ja: "コツをつかむ"
      },
      {
        en: "under the weather",
        ja: "体調がいまいち"
      },
      {
        en: "call it a day",
        ja: "今日はここまでにする"
      },
      {
        en: "rain check",
        ja: "また今度"
      }
    ]
  },
  {
    number: 2,
    title: "あめの日のゲームたいかい",
    titleEn: "Rainy Day Game Battle",
    summary: "雨の日、アイスを賭けてレースゲームで勝負。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "sleep in",
        ja: "朝寝坊する"
      },
      {
        en: "hang out",
        ja: "一緒に遊ぶ"
      },
      {
        en: "I'm down",
        ja: "いいね、乗った"
      },
      {
        en: "You're on",
        ja: "受けて立つ"
      },
      {
        en: "a piece of cake",
        ja: "楽勝"
      },
      {
        en: "give it a shot",
        ja: "試しにやってみる"
      },
      {
        en: "on a roll",
        ja: "絶好調"
      },
      {
        en: "Hang in there",
        ja: "がんばれ、あきらめないで"
      },
      {
        en: "a bummer",
        ja: "がっかり、残念"
      },
      {
        en: "on me",
        ja: "私のおごり"
      }
    ]
  },
  {
    number: 3,
    title: "おかいものびより",
    titleEn: "Shopping Day",
    summary: "おやつを買いに出たのに、寄り道ばかり。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "run out of",
        ja: "〜を切らす"
      },
      {
        en: "grab a bite",
        ja: "軽く食べる"
      },
      {
        en: "Make up your mind",
        ja: "はっきり決める"
      },
      {
        en: "On second thought",
        ja: "やっぱり"
      },
      {
        en: "a rip-off",
        ja: "ぼったくり"
      },
      {
        en: "a steal",
        ja: "掘り出し物、激安"
      },
      {
        en: "I'm broke",
        ja: "金欠"
      },
      {
        en: "can't help it",
        ja: "どうしようもない"
      },
      {
        en: "owe me one",
        ja: "貸しひとつね"
      },
      {
        en: "a lifesaver",
        ja: "恩人、助かる存在"
      }
    ]
  },
  {
    number: 4,
    title: "おそうじ大さくせん",
    titleEn: "Cleaning Day",
    summary: "友だちが来る前に、大急ぎで部屋を片づける。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Count me out",
        ja: "私は抜ける、パス"
      },
      {
        en: "freaking out",
        ja: "パニックになる"
      },
      {
        en: "First things first",
        ja: "まずは大事なことから"
      },
      {
        en: "No wonder",
        ja: "どうりで"
      },
      {
        en: "got carried away",
        ja: "つい夢中になる"
      },
      {
        en: "Kill two birds with one stone",
        ja: "一石二鳥"
      },
      {
        en: "almost there",
        ja: "あと少し"
      },
      {
        en: "as good as new",
        ja: "新品同様"
      },
      {
        en: "Better late than never",
        ja: "やらないよりまし"
      },
      {
        en: "Just in time",
        ja: "ぎりぎり間に合う"
      }
    ]
  },
  {
    number: 5,
    title: "テストべんきょう",
    titleEn: "Study Night",
    summary: "テスト前夜の猛勉強。でも教科は合ってる？",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "hit the books",
        ja: "勉強する"
      },
      {
        en: "pull an all-nighter",
        ja: "徹夜する"
      },
      {
        en: "zoning out",
        ja: "ぼーっとする"
      },
      {
        en: "My brain is fried",
        ja: "頭がパンク"
      },
      {
        en: "take five",
        ja: "ひと休みする"
      },
      {
        en: "pays off",
        ja: "報われる"
      },
      {
        en: "ace this test",
        ja: "テストで満点"
      },
      {
        en: "You've got this",
        ja: "きっとできる"
      },
      {
        en: "Fingers crossed",
        ja: "うまくいけ！"
      },
      {
        en: "slipped my mind",
        ja: "うっかり忘れた"
      }
    ]
  },
  {
    number: 6,
    title: "ホラーえいがナイト",
    titleEn: "Movie Night",
    summary: "ホラー映画の夜。こわがっているのはどっち？",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "not my cup of tea",
        ja: "好みじゃない"
      },
      {
        en: "chicken out",
        ja: "怖じ気づく"
      },
      {
        en: "hog",
        ja: "独り占めする"
      },
      {
        en: "gives me the creeps",
        ja: "ぞっとする"
      },
      {
        en: "on the edge of my seat",
        ja: "ハラハラする"
      },
      {
        en: "jumped out of my skin",
        ja: "飛び上がる"
      },
      {
        en: "pulling your leg",
        ja: "からかう"
      },
      {
        en: "Keep it down",
        ja: "静かにして"
      },
      {
        en: "No big deal",
        ja: "大したことない"
      },
      {
        en: "Just in case",
        ja: "念のため"
      }
    ]
  },
  {
    number: 7,
    title: "ピクニックびより",
    titleEn: "Picnic Day",
    summary: "ピクニックに出かけたら、空があやしくなってきた。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Rise and shine",
        ja: "さあ起きて"
      },
      {
        en: "running late",
        ja: "遅れそう"
      },
      {
        en: "from scratch",
        ja: "一から"
      },
      {
        en: "went all out",
        ja: "全力を出した"
      },
      {
        en: "Good call",
        ja: "いい判断"
      },
      {
        en: "dig in",
        ja: "食べ始める"
      },
      {
        en: "hits the spot",
        ja: "これが欲しかった"
      },
      {
        en: "play it by ear",
        ja: "様子を見て決める"
      },
      {
        en: "raining cats and dogs",
        ja: "土砂降り"
      },
      {
        en: "Look on the bright side",
        ja: "いい面を見る"
      }
    ]
  },
  {
    number: 8,
    title: "あさのランニング",
    titleEn: "Morning Run",
    summary: "走りに出たはずが、パン屋さんに吸い込まれる。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "out of shape",
        ja: "運動不足"
      },
      {
        en: "a couch potato",
        ja: "ごろごろする人"
      },
      {
        en: "take it easy",
        ja: "無理しない"
      },
      {
        en: "No pain, no gain",
        ja: "楽して成果なし"
      },
      {
        en: "out of breath",
        ja: "息切れ"
      },
      {
        en: "broken a sweat",
        ja: "汗をかく"
      },
      {
        en: "a sweet tooth",
        ja: "甘党"
      },
      {
        en: "second wind",
        ja: "元気が復活"
      },
      {
        en: "worth it",
        ja: "その価値あり"
      },
      {
        en: "back to square one",
        ja: "振り出しに戻る"
      }
    ]
  },
  {
    number: 9,
    title: "なくしものたんてい",
    titleEn: "The Missing Phone",
    summary: "なくしたスマホを、探偵ごっこで探す。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Beats me",
        ja: "さっぱりわからない"
      },
      {
        en: "retrace your steps",
        ja: "足取りをたどる"
      },
      {
        en: "Long story short",
        ja: "手短に言うと"
      },
      {
        en: "ring a bell",
        ja: "ピンとくる"
      },
      {
        en: "on the tip of my tongue",
        ja: "思い出せそう"
      },
      {
        en: "head in the clouds",
        ja: "うわの空"
      },
      {
        en: "right under your nose",
        ja: "すぐ目の前"
      },
      {
        en: "What a relief",
        ja: "ほっとした"
      },
      {
        en: "Case closed",
        ja: "一件落着"
      },
      {
        en: "nailed it",
        ja: "お見事"
      }
    ]
  },
  {
    number: 10,
    title: "ひみつのパーティー",
    titleEn: "Secret Party",
    summary: "リリにゃんが、第10話のお祝いをこっそり準備。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "My lips are sealed",
        ja: "口は固いよ"
      },
      {
        en: "Caught red-handed",
        ja: "現行犯でばれる"
      },
      {
        en: "Spill the beans",
        ja: "秘密を話す"
      },
      {
        en: "The cat's out of the bag",
        ja: "秘密がばれた"
      },
      {
        en: "Time flies",
        ja: "あっという間"
      },
      {
        en: "you shouldn't have",
        ja: "そんな、わざわざ"
      },
      {
        en: "over the moon",
        ja: "大喜び"
      },
      {
        en: "made my day",
        ja: "最高の気分にした"
      },
      {
        en: "from the bottom of my heart",
        ja: "心の底から"
      },
      {
        en: "Here's to",
        ja: "〜に乾杯"
      }
    ]
  },
  {
    number: 11,
    title: "カレーをつくろう",
    titleEn: "Curry Night",
    summary: "リリにゃんのカレーが激辛に。ことにゃんが助け舟。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "whip up",
        ja: "さっと作る"
      },
      {
        en: "not rocket science",
        ja: "難しくない"
      },
      {
        en: "eyeball it",
        ja: "目分量でやる"
      },
      {
        en: "a recipe for disaster",
        ja: "大失敗のもと"
      },
      {
        en: "spice things up",
        ja: "刺激を加える"
      },
      {
        en: "bit off more than I can chew",
        ja: "手に負えない"
      },
      {
        en: "saved the day",
        ja: "窮地を救った"
      },
      {
        en: "to die for",
        ja: "たまらなく良い"
      },
      {
        en: "easy-peasy",
        ja: "超かんたん"
      },
      {
        en: "all yours",
        ja: "全部まかせた"
      }
    ]
  },
  {
    number: 12,
    title: "ねむれないよる",
    titleEn: "Sleepless Night",
    summary: "眠れないリリにゃんを寝かしつけたら、今度は自分が。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "wide awake",
        ja: "目がさえている"
      },
      {
        en: "sleeping like a baby",
        ja: "ぐっすり眠る"
      },
      {
        en: "tossing and turning",
        ja: "何度も寝返り"
      },
      {
        en: "night owl",
        ja: "夜型の人"
      },
      {
        en: "counting sheep",
        ja: "羊を数える"
      },
      {
        en: "Sleep on it",
        ja: "一晩考える"
      },
      {
        en: "don't sleep a wink",
        ja: "一睡もしない"
      },
      {
        en: "Out like a light",
        ja: "すぐ寝落ち"
      },
      {
        en: "an early bird",
        ja: "早起きの人"
      },
      {
        en: "catch some Z's",
        ja: "ひと眠りする"
      }
    ]
  },
  {
    number: 13,
    title: "ダンスのれんしゅう",
    titleEn: "Dance Practice",
    summary: "発表会の前日、ダンスの練習。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "two left feet",
        ja: "ダンスが苦手"
      },
      {
        en: "Practice makes perfect",
        ja: "習うより慣れよ"
      },
      {
        en: "From the top",
        ja: "最初から"
      },
      {
        en: "butterflies in my stomach",
        ja: "緊張でドキドキ"
      },
      {
        en: "get cold feet",
        ja: "怖じ気づく"
      },
      {
        en: "showing off",
        ja: "見せびらかす"
      },
      {
        en: "in sync",
        ja: "息ぴったり"
      },
      {
        en: "You rock",
        ja: "最高だよ"
      },
      {
        en: "steal the show",
        ja: "主役をさらう"
      },
      {
        en: "Break a leg",
        ja: "がんばって"
      }
    ]
  },
  {
    number: 14,
    title: "ちょきん大さくせん",
    titleEn: "Saving Up",
    summary: "ヘッドホンがほしくて、貯金をがんばる。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "an arm and a leg",
        ja: "すごく高い"
      },
      {
        en: "burning a hole in my pocket",
        ja: "お金を使いたい"
      },
      {
        en: "Money doesn't grow on trees",
        ja: "楽には稼げない"
      },
      {
        en: "save up",
        ja: "貯金する"
      },
      {
        en: "impulse buys",
        ja: "衝動買い"
      },
      {
        en: "on a budget",
        ja: "節約中"
      },
      {
        en: "tightening your belt",
        ja: "切りつめる"
      },
      {
        en: "chip in",
        ja: "お金を出し合う"
      },
      {
        en: "Worth every penny",
        ja: "値段の価値あり"
      },
      {
        en: "Easy come, easy go",
        ja: "得やすく失いやすい"
      }
    ]
  },
  {
    number: 15,
    title: "うみにいこう",
    titleEn: "Beach Day",
    summary: "暑い日は海へ。浮き輪でのんびりしていたら。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "beat the heat",
        ja: "暑さをしのぐ"
      },
      {
        en: "dive right in",
        ja: "すぐ飛び込む"
      },
      {
        en: "test the waters",
        ja: "様子を見る"
      },
      {
        en: "Sink or swim",
        ja: "一か八か"
      },
      {
        en: "a fish out of water",
        ja: "場違いな人"
      },
      {
        en: "in the same boat",
        ja: "同じ立場"
      },
      {
        en: "Go with the flow",
        ja: "流れに任せる"
      },
      {
        en: "chill out",
        ja: "のんびりする"
      },
      {
        en: "soak up the sun",
        ja: "日光浴を楽しむ"
      },
      {
        en: "having a blast",
        ja: "最高に楽しむ"
      }
    ]
  },
  {
    number: 16,
    title: "プリンじけん",
    titleEn: "The Pudding Case",
    summary: "プリンをめぐる、けんかと仲直り。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "crosses the line",
        ja: "一線を越える"
      },
      {
        en: "Give me a break",
        ja: "勘弁してよ"
      },
      {
        en: "the last straw",
        ja: "我慢の限界"
      },
      {
        en: "The silent treatment",
        ja: "だんまり、無視"
      },
      {
        en: "overreacted",
        ja: "怒りすぎた"
      },
      {
        en: "clear the air",
        ja: "わだかまりを解く"
      },
      {
        en: "meet halfway",
        ja: "歩み寄る"
      },
      {
        en: "No hard feelings",
        ja: "恨みっこなし"
      },
      {
        en: "bury the hatchet",
        ja: "仲直りする"
      },
      {
        en: "start over",
        ja: "やり直す"
      }
    ]
  },
  {
    number: 17,
    title: "しゃしんをとろう",
    titleEn: "Photo Time",
    summary: "チャンネル用の写真を、何度も撮り直す。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "camera-shy",
        ja: "写真が苦手"
      },
      {
        en: "Strike a pose",
        ja: "ポーズを決める"
      },
      {
        en: "a bad hair day",
        ja: "髪がきまらない日"
      },
      {
        en: "Say cheese",
        ja: "はい、チーズ"
      },
      {
        en: "Third time's the charm",
        ja: "三度目の正直"
      },
      {
        en: "keep a straight face",
        ja: "真顔を保つ"
      },
      {
        en: "cracked up",
        ja: "爆笑した"
      },
      {
        en: "picture-perfect",
        ja: "絵のように完璧"
      },
      {
        en: "all smiles",
        ja: "満面の笑み"
      },
      {
        en: "went viral",
        ja: "バズった"
      }
    ]
  },
  {
    number: 18,
    title: "ゆきのひ",
    titleEn: "Snow Day",
    summary: "雪の日。雪合戦と雪だるま、そのあとは。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "chilled to the bone",
        ja: "芯まで冷える"
      },
      {
        en: "bundle up",
        ja: "暖かく着込む"
      },
      {
        en: "cozy up",
        ja: "ぬくぬくする"
      },
      {
        en: "walking on thin ice",
        ja: "危ない橋を渡る"
      },
      {
        en: "the tip of the iceberg",
        ja: "氷山の一角"
      },
      {
        en: "it's on",
        ja: "勝負だ"
      },
      {
        en: "hands down",
        ja: "文句なしに"
      },
      {
        en: "one of a kind",
        ja: "唯一無二"
      },
      {
        en: "warm up",
        ja: "温まる"
      },
      {
        en: "read my mind",
        ja: "心を読んだ"
      }
    ]
  },
  {
    number: 19,
    title: "うたをつくろう",
    titleEn: "Our Song",
    summary: "リリにゃんの作った曲を、ふたりで歌う。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Turn it up",
        ja: "音量を上げる"
      },
      {
        en: "off-key",
        ja: "音程が外れた"
      },
      {
        en: "face the music",
        ja: "現実を受け入れる"
      },
      {
        en: "blew me away",
        ja: "感動させた"
      },
      {
        en: "strikes a chord",
        ja: "心に響く"
      },
      {
        en: "music to my ears",
        ja: "うれしい知らせ"
      },
      {
        en: "Sing your heart out",
        ja: "思い切り歌う"
      },
      {
        en: "in tune",
        ja: "音が合っている"
      },
      {
        en: "stuck in my head",
        ja: "頭から離れない"
      },
      {
        en: "get ahead of yourself",
        ja: "先走る"
      }
    ]
  },
  {
    number: 20,
    title: "20話きねんび",
    titleEn: "Episode 20",
    summary: "20話のきねんに、これまでをふり返る。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "come a long way",
        ja: "大きく成長した"
      },
      {
        en: "down memory lane",
        ja: "思い出をたどる"
      },
      {
        en: "So far, so good",
        ja: "今のところ順調"
      },
      {
        en: "couldn't have done it without you",
        ja: "あなたのおかげ"
      },
      {
        en: "bucket list",
        ja: "やりたいことリスト"
      },
      {
        en: "The sky's the limit",
        ja: "可能性は無限"
      },
      {
        en: "Last but not least",
        ja: "最後に大事なこと"
      },
      {
        en: "The best is yet to come",
        ja: "お楽しみはこれから"
      },
      {
        en: "Stay tuned",
        ja: "お楽しみに"
      },
      {
        en: "wrap it up",
        ja: "締めくくる"
      }
    ]
  },
  {
    number: 21,
    title: "みちにまよった",
    titleEn: "Lost Again",
    summary: "クレープ屋さんを探して、町でまいご。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "like the back of my hand",
        ja: "知り尽くしている"
      },
      {
        en: "Lead the way",
        ja: "案内して"
      },
      {
        en: "took a wrong turn",
        ja: "道を間違えた"
      },
      {
        en: "going in circles",
        ja: "堂々めぐり"
      },
      {
        en: "Your guess is as good as mine",
        ja: "私にもわからない"
      },
      {
        en: "a dead end",
        ja: "行き止まり"
      },
      {
        en: "the middle of nowhere",
        ja: "何もない場所"
      },
      {
        en: "back on track",
        ja: "軌道に戻る"
      },
      {
        en: "right around the corner",
        ja: "すぐそこ"
      },
      {
        en: "a stone's throw away",
        ja: "目と鼻の先"
      }
    ]
  },
  {
    number: 22,
    title: "たなをつくろう",
    titleEn: "Building a Shelf",
    summary: "新しい棚を組み立てる。ネジが余るのはなぜ。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Lend me a hand",
        ja: "手を貸して"
      },
      {
        en: "a breeze",
        ja: "楽勝"
      },
      {
        en: "by the book",
        ja: "手順どおりに"
      },
      {
        en: "Easier said than done",
        ja: "言うは易し"
      },
      {
        en: "upside down",
        ja: "逆さま"
      },
      {
        en: "screwed up",
        ja: "失敗した"
      },
      {
        en: "trial and error",
        ja: "試行錯誤"
      },
      {
        en: "falling apart",
        ja: "バラバラになる"
      },
      {
        en: "Rome wasn't built in a day",
        ja: "一日では成らない"
      },
      {
        en: "the finishing touch",
        ja: "最後の仕上げ"
      }
    ]
  },
  {
    number: 23,
    title: "ガチャガチャうんだめし",
    titleEn: "Capsule Luck",
    summary: "ガチャガチャで金の猫をねらう。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "lucky charm",
        ja: "お守り"
      },
      {
        en: "Better luck next time",
        ja: "次はがんばって"
      },
      {
        en: "jinx it",
        ja: "不吉なことを言う"
      },
      {
        en: "out of luck",
        ja: "ついてない"
      },
      {
        en: "push your luck",
        ja: "調子に乗る"
      },
      {
        en: "Knock on wood",
        ja: "幸運のおまじない"
      },
      {
        en: "What are the odds",
        ja: "すごい偶然"
      },
      {
        en: "Beginner's luck",
        ja: "初心者の幸運"
      },
      {
        en: "hit the jackpot",
        ja: "大当たり"
      },
      {
        en: "a blessing in disguise",
        ja: "災い転じて福"
      }
    ]
  },
  {
    number: 24,
    title: "こねこがきた",
    titleEn: "A Tiny Guest",
    summary: "玄関に子猫がやってきた。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "love at first sight",
        ja: "一目ぼれ"
      },
      {
        en: "puppy-dog eyes",
        ja: "おねだりの目"
      },
      {
        en: "think twice",
        ja: "よく考える"
      },
      {
        en: "a handful",
        ja: "手がかかる"
      },
      {
        en: "keep an eye on",
        ja: "見守る"
      },
      {
        en: "copycat",
        ja: "まねっこ"
      },
      {
        en: "a cat nap",
        ja: "うたた寝"
      },
      {
        en: "Cat got your tongue",
        ja: "なぜ黙ってるの"
      },
      {
        en: "grew on me",
        ja: "だんだん好きに"
      },
      {
        en: "part of the family",
        ja: "家族の一員"
      }
    ]
  },
  {
    number: 25,
    title: "しゅくだいピンチ",
    titleEn: "Homework Panic",
    summary: "しめきり前夜、宿題に追われる。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "putting it off",
        ja: "先延ばしにする"
      },
      {
        en: "at the last minute",
        ja: "ぎりぎりで"
      },
      {
        en: "The clock is ticking",
        ja: "時間がないよ"
      },
      {
        en: "dragging your feet",
        ja: "ぐずぐずする"
      },
      {
        en: "buckle down",
        ja: "本気で取り組む"
      },
      {
        en: "get it over with",
        ja: "さっさと終える"
      },
      {
        en: "One step at a time",
        ja: "一歩ずつ"
      },
      {
        en: "crunch time",
        ja: "追い込みの時"
      },
      {
        en: "light at the end of the tunnel",
        ja: "先が見えてきた"
      },
      {
        en: "In the nick of time",
        ja: "間一髪で"
      }
    ]
  },
  {
    number: 26,
    title: "なつまつり",
    titleEn: "Summer Festival",
    summary: "屋台に輪投げに花火。夏祭りの夜。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "like a kid in a candy store",
        ja: "大はしゃぎ"
      },
      {
        en: "Go big or go home",
        ja: "やるなら思い切り"
      },
      {
        en: "eyes are bigger than your stomach",
        ja: "欲張りすぎ"
      },
      {
        en: "I'm stuffed",
        ja: "おなかいっぱい"
      },
      {
        en: "missed by a mile",
        ja: "大はずれ"
      },
      {
        en: "Close, but no cigar",
        ja: "惜しい！"
      },
      {
        en: "Bull's-eye",
        ja: "ど真ん中"
      },
      {
        en: "worth the wait",
        ja: "待ったかいがある"
      },
      {
        en: "took my breath away",
        ja: "息をのむ"
      },
      {
        en: "the icing on the cake",
        ja: "うれしいおまけ"
      }
    ]
  },
  {
    number: 27,
    title: "はじめてのキャンプ",
    titleEn: "Camping Trip",
    summary: "はじめてのキャンプ。大自然は楽しいけれど。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "the great outdoors",
        ja: "大自然"
      },
      {
        en: "roughing it",
        ja: "不便を楽しむ"
      },
      {
        en: "pitch in",
        ja: "協力する"
      },
      {
        en: "a bright idea",
        ja: "名案"
      },
      {
        en: "barking up the wrong tree",
        ja: "見当違い"
      },
      {
        en: "bugging me",
        ja: "イライラさせる"
      },
      {
        en: "a happy camper",
        ja: "大満足の人"
      },
      {
        en: "under the stars",
        ja: "星空の下で"
      },
      {
        en: "out of the woods",
        ja: "危機を脱した"
      },
      {
        en: "Home sweet home",
        ja: "やっぱり家が一番"
      }
    ]
  },
  {
    number: 28,
    title: "ほんのむし",
    titleEn: "Bookworms",
    summary: "本に夢中のことにゃんと、推理するリリにゃん。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "a bookworm",
        ja: "本の虫"
      },
      {
        en: "page-turner",
        ja: "夢中になる本"
      },
      {
        en: "can't put it down",
        ja: "やめられない"
      },
      {
        en: "Don't judge a book by its cover",
        ja: "見かけで判断しない"
      },
      {
        en: "In a nutshell",
        ja: "要するに"
      },
      {
        en: "Spoiler alert",
        ja: "ネタバレ注意"
      },
      {
        en: "an open book",
        ja: "わかりやすい人"
      },
      {
        en: "read between the lines",
        ja: "行間を読む"
      },
      {
        en: "on the same page",
        ja: "同じ考え"
      },
      {
        en: "turned over a new leaf",
        ja: "心を入れ替えた"
      }
    ]
  },
  {
    number: 29,
    title: "でんしゃでおでかけ",
    titleEn: "Train Trip",
    summary: "電車でおでかけ。うとうとしていたら。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "in a rush",
        ja: "急いでいる"
      },
      {
        en: "Better safe than sorry",
        ja: "念には念を"
      },
      {
        en: "a close call",
        ja: "危機一髪"
      },
      {
        en: "made it",
        ja: "間に合った"
      },
      {
        en: "packed like sardines",
        ja: "すし詰め"
      },
      {
        en: "sit back and relax",
        ja: "ゆったりくつろぐ"
      },
      {
        en: "kill time",
        ja: "時間をつぶす"
      },
      {
        en: "lost my train of thought",
        ja: "何の話か忘れた"
      },
      {
        en: "dozed off",
        ja: "うとうとした"
      },
      {
        en: "the end of the line",
        ja: "終点"
      }
    ]
  },
  {
    number: 30,
    title: "しょうらいのゆめ",
    titleEn: "Dream Big",
    summary: "30話のきねんに、将来の夢の話。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Dream big",
        ja: "夢は大きく"
      },
      {
        en: "When pigs fly",
        ja: "ありえない"
      },
      {
        en: "You never know",
        ja: "わからないよ"
      },
      {
        en: "baby steps",
        ja: "小さな一歩"
      },
      {
        en: "go for it",
        ja: "やってみる"
      },
      {
        en: "Reach for the stars",
        ja: "高みを目指す"
      },
      {
        en: "keep your chin up",
        ja: "元気を出す"
      },
      {
        en: "make it happen",
        ja: "実現させる"
      },
      {
        en: "A dream come true",
        ja: "夢がかなう"
      },
      {
        en: "In your dreams",
        ja: "夢でも見てて"
      }
    ]
  },
  {
    number: 31,
    title: "てづくりチョコ",
    titleEn: "Homemade Chocolate",
    summary: "手作りチョコに挑戦。隠し味は、まさかの。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "a labor of love",
        ja: "愛情こめた作業"
      },
      {
        en: "secret ingredient",
        ja: "隠し味"
      },
      {
        en: "taste test",
        ja: "味見"
      },
      {
        en: "sugarcoat it",
        ja: "遠回しに言う"
      },
      {
        en: "To be honest",
        ja: "正直に言うと"
      },
      {
        en: "bittersweet",
        ja: "ほろ苦い"
      },
      {
        en: "too good to be true",
        ja: "出来すぎた話"
      },
      {
        en: "melted my heart",
        ja: "胸がじーん"
      },
      {
        en: "It's the thought that counts",
        ja: "気持ちが大事"
      },
      {
        en: "a heart of gold",
        ja: "優しい心"
      }
    ]
  },
  {
    number: 32,
    title: "はじめてのライブはいしん",
    titleEn: "Going Live",
    summary: "はじめてのライブ配信。視聴者は何人？",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "break the ice",
        ja: "場を和ませる"
      },
      {
        en: "crack a joke",
        ja: "冗談を言う"
      },
      {
        en: "a tough crowd",
        ja: "ウケない客"
      },
      {
        en: "put me on the spot",
        ja: "急に振らないで"
      },
      {
        en: "Off the top of your head",
        ja: "思いつきで"
      },
      {
        en: "think on your feet",
        ja: "とっさに考える"
      },
      {
        en: "Bear with us",
        ja: "少々お待ちを"
      },
      {
        en: "roll with it",
        ja: "そのまま続ける"
      },
      {
        en: "The show must go on",
        ja: "それでも続けよう"
      },
      {
        en: "shout-out",
        ja: "感謝の一言"
      }
    ]
  },
  {
    number: 33,
    title: "うんどうかい",
    titleEn: "Sports Day",
    summary: "運動会の最後のレース。賞品を聞いて大逆転。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "rooting for you",
        ja: "応援してる"
      },
      {
        en: "jump the gun",
        ja: "フライングする"
      },
      {
        en: "neck and neck",
        ja: "接戦"
      },
      {
        en: "the home stretch",
        ja: "最後の直線"
      },
      {
        en: "Give it your all",
        ja: "全力を尽くす"
      },
      {
        en: "throwing in the towel",
        ja: "降参する"
      },
      {
        en: "coming from behind",
        ja: "逆転する"
      },
      {
        en: "won by a nose",
        ja: "僅差で勝った"
      },
      {
        en: "a sore loser",
        ja: "負け惜しみの人"
      },
      {
        en: "a good sport",
        ja: "潔い人"
      }
    ]
  },
  {
    number: 34,
    title: "あまやどり",
    titleEn: "Rainy Shelter",
    summary: "突然の雨。カフェで雨やどり。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "out of the blue",
        ja: "突然"
      },
      {
        en: "soaked to the skin",
        ja: "ずぶぬれ"
      },
      {
        en: "When it rains, it pours",
        ja: "悪いことは重なる"
      },
      {
        en: "a storm in a teacup",
        ja: "から騒ぎ"
      },
      {
        en: "blow over",
        ja: "過ぎ去る"
      },
      {
        en: "Every cloud has a silver lining",
        ja: "悪い事にも良い面"
      },
      {
        en: "on cloud nine",
        ja: "最高に幸せ"
      },
      {
        en: "a ray of sunshine",
        ja: "明るくしてくれる人"
      },
      {
        en: "a breath of fresh air",
        ja: "さわやかな存在"
      },
      {
        en: "Come rain or shine",
        ja: "どんな時でも"
      }
    ]
  },
  {
    number: 35,
    title: "はじめてのおつかい",
    titleEn: "The Errand",
    summary: "リリにゃん、ひとりでおつかいへ。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "jot it down",
        ja: "メモする"
      },
      {
        en: "keep it in mind",
        ja: "覚えておく"
      },
      {
        en: "in one ear and out the other",
        ja: "右から左へ抜ける"
      },
      {
        en: "good to go",
        ja: "準備OK"
      },
      {
        en: "My mind went blank",
        ja: "頭が真っ白"
      },
      {
        en: "Refresh my memory",
        ja: "思い出させて"
      },
      {
        en: "lost track of time",
        ja: "時間を忘れた"
      },
      {
        en: "Double-check",
        ja: "念入りに確認"
      },
      {
        en: "Cross it off",
        ja: "リストから消す"
      },
      {
        en: "Mission accomplished",
        ja: "任務完了"
      }
    ]
  },
  {
    number: 36,
    title: "ファッションショー",
    titleEn: "Fashion Show",
    summary: "昔の服でファッションショー。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "try it on",
        ja: "試着する"
      },
      {
        en: "fits like a glove",
        ja: "ぴったり合う"
      },
      {
        en: "suits you",
        ja: "似合う"
      },
      {
        en: "over the top",
        ja: "やりすぎ"
      },
      {
        en: "stand out",
        ja: "目立つ"
      },
      {
        en: "Tone it down",
        ja: "控えめにする"
      },
      {
        en: "mix and match",
        ja: "組み合わせる"
      },
      {
        en: "caught my eye",
        ja: "目を引いた"
      },
      {
        en: "from head to toe",
        ja: "全身"
      },
      {
        en: "pull it off",
        ja: "着こなす"
      }
    ]
  },
  {
    number: 37,
    title: "おるすばん",
    titleEn: "Home Alone",
    summary: "おるすばん中に、花びんが。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "Hold down the fort",
        ja: "留守を守る"
      },
      {
        en: "behave yourself",
        ja: "いい子にしてて"
      },
      {
        en: "When the cat's away",
        ja: "鬼の居ぬ間に"
      },
      {
        en: "The coast is clear",
        ja: "今なら大丈夫"
      },
      {
        en: "Act natural",
        ja: "自然にふるまう"
      },
      {
        en: "up to no good",
        ja: "悪だくみしてる"
      },
      {
        en: "a white lie",
        ja: "罪のないうそ"
      },
      {
        en: "Busted",
        ja: "ばれた"
      },
      {
        en: "come clean",
        ja: "白状する"
      },
      {
        en: "off the hook",
        ja: "おとがめなし"
      }
    ]
  },
  {
    number: 38,
    title: "マンガをかこう",
    titleEn: "Drawing Manga",
    summary: "ふたりでマンガを描く。主人公はどうする？",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "drew a blank",
        ja: "何も浮かばない"
      },
      {
        en: "hit a wall",
        ja: "壁にぶつかる"
      },
      {
        en: "Think outside the box",
        ja: "自由な発想で"
      },
      {
        en: "A light bulb moment",
        ja: "ひらめきの瞬間"
      },
      {
        en: "run with it",
        ja: "その案で進める"
      },
      {
        en: "a work in progress",
        ja: "制作途中"
      },
      {
        en: "the big picture",
        ja: "全体像"
      },
      {
        en: "Less is more",
        ja: "シンプルが一番"
      },
      {
        en: "back to the drawing board",
        ja: "一からやり直し"
      },
      {
        en: "a stroke of genius",
        ja: "天才的ひらめき"
      }
    ]
  },
  {
    number: 39,
    title: "ていでんのよる",
    titleEn: "Blackout Night",
    summary: "停電の夜、ろうそくの明かりでピクニック。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "pitch-black",
        ja: "真っ暗"
      },
      {
        en: "Stay put",
        ja: "その場にいて"
      },
      {
        en: "feel my way",
        ja: "手探りで進む"
      },
      {
        en: "bumped into",
        ja: "ぶつかった"
      },
      {
        en: "a shot in the dark",
        ja: "当てずっぽう"
      },
      {
        en: "make the best of it",
        ja: "今を楽しむ"
      },
      {
        en: "once in a blue moon",
        ja: "めったにない"
      },
      {
        en: "It could be worse",
        ja: "まだましだよ"
      },
      {
        en: "in no time",
        ja: "すぐに"
      },
      {
        en: "back to normal",
        ja: "元どおり"
      }
    ]
  },
  {
    number: 40,
    title: "40話きねんび",
    titleEn: "Episode 40",
    summary: "40話のきねんに、ふたりのこれまで。",
    youtubeId: null as string | null,
    phrases: [
      {
        en: "hit it off",
        ja: "意気投合した"
      },
      {
        en: "two peas in a pod",
        ja: "似たもの同士"
      },
      {
        en: "ups and downs",
        ja: "山あり谷あり"
      },
      {
        en: "through thick and thin",
        ja: "どんな時も"
      },
      {
        en: "got your back",
        ja: "味方だよ"
      },
      {
        en: "count on me",
        ja: "私を頼って"
      },
      {
        en: "never a dull moment",
        ja: "退屈しない"
      },
      {
        en: "go the extra mile",
        ja: "ひと手間かける"
      },
      {
        en: "partners in crime",
        ja: "相棒"
      },
      {
        en: "wouldn't trade them for the world",
        ja: "かけがえがない"
      }
    ]
  }
];

export const englishShortPhraseCount = englishShortEpisodes.reduce((total, episode) => total + episode.phrases.length, 0);
export const publishedEnglishShorts = englishShortEpisodes.filter((episode) => episode.youtubeId !== null);

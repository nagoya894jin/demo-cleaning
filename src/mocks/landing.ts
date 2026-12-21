export const services = [
  {
    id: "standard",
    title: "スタンダード清掃",
    blurb: "毎週・隔週の日常清掃で、どの部屋もすっきり心地よく。",
    image:
      "https://readdy.ai/api/search-image?query=Bright%20minimalist%20living%20room%20interior%20with%20cream%20walls%20linen%20sofa%20and%20fresh%20greenery%2C%20soft%20natural%20daylight%20streaming%20through%20sheer%20curtains%2C%20warm%20wood%20floor%2C%20editorial%20interior%20photography%20muted%20sage%20palette%20calm%20clean%20serene%20atmosphere&width=900&height=1200&seq=service-standard-01&orientation=portrait",
    icon: "ri-home-smile-line",
  },
  {
    id: "deep",
    title: "ディープ清掃",
    blurb: "見落としがちな隅々までリセットする、とことん丁寧な仕上げ。",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20kitchen%20with%20marble%20countertop%20cream%20cabinets%20and%20brass%20fixtures%2C%20freshly%20cleaned%20surfaces%20gleaming%2C%20soft%20natural%20window%20light%2C%20small%20linen%20cloth%20and%20glass%20spray%20bottle%2C%20editorial%20home%20photography%20warm%20neutral%20tones&width=900&height=1200&seq=service-deep-02&orientation=portrait",
    icon: "ri-sparkling-2-line",
  },
  {
    id: "move",
    title: "退去清掃",
    blurb: "新しい入居者・オーナー様へ、きれいな状態で引き渡し。",
    image:
      "https://readdy.ai/api/search-image?query=Empty%20freshly%20cleaned%20apartment%20bedroom%20with%20wood%20floors%20cream%20walls%20single%20cardboard%20box%20by%20doorway%2C%20natural%20afternoon%20light%2C%20editorial%20interior%20photography%20minimalist%20warm%20neutral%20atmosphere%20calm%20peaceful&width=900&height=1200&seq=service-moveout-03&orientation=portrait",
    icon: "ri-truck-line",
  },
  {
    id: "airbnb",
    title: "民泊・Airbnb清掃",
    blurb: "高評価を大切にする民泊ホストのための、スピーディーで確実な清掃。",
    image:
      "https://readdy.ai/api/search-image?query=Cozy%20designer%20guest%20bedroom%20with%20crisp%20white%20linen%20bedding%20cream%20walls%20and%20woven%20textures%2C%20fresh%20towels%20rolled%20on%20bed%2C%20soft%20morning%20light%2C%20editorial%20hospitality%20photography%20serene%20warm%20neutral%20palette&width=900&height=1200&seq=service-airbnb-04&orientation=portrait",
    icon: "ri-key-2-line",
  },
] as const;

export const howItWorksSteps = [
  {
    number: "01",
    title: "お住まいのことを教えてください",
    blurb: "ご住所・広さ・気になるお部屋を入力するだけ。",
  },
  {
    number: "02",
    title: "ご都合の良い日を選ぶ",
    blurb: "当日でも週末でも、定期でも。好きな時間帯を選べます。",
  },
  {
    number: "03",
    title: "清掃スタッフを選ぶ",
    blurb: "本人確認済みのプロフィール・時給・レビューを見てから確定。",
  },
  {
    number: "04",
    title: "あとはお任せ",
    blurb: "スタッフが時間どおりに伺い、作業完了後にお支払いいただけます。",
  },
];

export const stats = [
  { value: "12,400+", label: "清掃実績" },
  { value: "4.9", label: "平均評価" },
  { value: "320+", label: "審査済みスタッフ" },
  { value: "98%", label: "リピート率" },
];

export const pricingPlans = [
  {
    name: "ライト",
    price: "¥8,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大2時間",
      "キッチン・お風呂・リビング",
      "環境に優しい洗剤を使用",
      "平日午前の枠が対象",
    ],
    cta: "ライトを予約",
    featured: false,
    image:
      "https://readdy.ai/api/search-image?query=Close%20up%20of%20hands%20wearing%20rubber%20gloves%20wiping%20a%20wooden%20coffee%20table%20surface%20with%20a%20white%20microfiber%20cloth%20in%20a%20bright%20tidy%20living%20room%2C%20spray%20bottle%20and%20folded%20cloth%20beside%20them%2C%20clean%20sofa%20and%20cushions%20in%20the%20background%2C%20bright%20daylight%20from%20a%20window%2C%20everyday%20cleaning%20scene%20filling%20the%20whole%20frame%2C%20warm%20neutral%20and%20sage%20tones%2C%20documentary%20interior%20photography&width=1200&height=900&seq=price-tidy-01c&orientation=landscape&nocache=true",
  },
  {
    name: "スタンダード",
    price: "¥14,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大4時間",
      "全室のほこり取り・拭き掃除・掃除機",
      "環境に優しい洗剤を使用",
      "毎日いつでも予約可能",
      "日程変更が無料",
    ],
    cta: "スタンダードを予約",
    featured: true,
    image:
      "https://readdy.ai/api/search-image?query=Hands%20in%20yellow%20rubber%20gloves%20scrubbing%20a%20stainless%20steel%20kitchen%20sink%20and%20countertop%20with%20a%20foamy%20sponge%2C%20glass%20spray%20bottle%20nearby%2C%20gleaming%20clean%20faucet%20and%20spotless%20tiles%20around%20them%2C%20bright%20natural%20window%20light%2C%20busy%20thorough%20cleaning%20scene%20filling%20the%20entire%20frame%2C%20warm%20cream%20and%20wood%20tones%2C%20realistic%20home%20photography&width=1200&height=900&seq=price-standard-02c&orientation=landscape&nocache=true",
  },
  {
    name: "ディープ",
    price: "¥24,900",
    cadence: "1回あたり",
    features: [
      "清掃時間 最大7時間",
      "オーブン・冷蔵庫・収納内部",
      "窓枠・巾木まで",
      "スタッフ2名で対応",
      "優先予約枠あり",
    ],
    cta: "ディープを予約",
    featured: false,
    image:
      "https://readdy.ai/api/search-image?query=Japanese%20female%20house%20cleaner%20in%20her%20early%2030s%20with%20straight%20black%20hair%20tied%20back%20and%20no%20makeup%2C%20wearing%20black%20rubber%20gloves%20and%20a%20simple%20charcoal%20work%20shirt%2C%20deep%20cleaning%20the%20inside%20of%20an%20open%20oven%20with%20a%20detail%20brush%20and%20spray%20bottle%20in%20a%20compact%20Japanese%20apartment%20kitchen%2C%20open%20refrigerator%20with%20removable%20shelves%20behind%20her%2C%20cleaning%20bucket%20and%20brushes%20on%20the%20floor%2C%20bright%20natural%20daylight%2C%20intensive%20cleaning%20scene%20filling%20the%20whole%20frame%2C%20warm%20neutral%20tones%2C%20realistic%20documentary%20photography&width=1200&height=900&seq=price-deep-03d&orientation=landscape&nocache=true",
  },
];

export const cleaners = [
  {
    id: "1",
    name: "佐藤 美咲",
    role: "シニアスタッフ・6年目",
    rate: "¥3,200/時",
    rating: 4.96,
    jobs: 612,
    image:
      "https://readdy.ai/api/search-image?query=Friendly%20professional%20Japanese%20female%20house%20cleaner%20in%20her%2030s%20smiling%20warmly%20wearing%20clean%20olive%20green%20apron%20over%20white%20shirt%2C%20soft%20cream%20studio%20background%2C%20editorial%20portrait%20photography%20natural%20warm%20light%20approachable%20trustworthy&width=600&height=720&seq=cleaner-01&orientation=portrait&nocache=true",
  },
  {
    id: "2",
    name: "田中 健太",
    role: "ディープ清掃専門・4年目",
    rate: "¥3,600/時",
    rating: 4.92,
    jobs: 438,
    image:
      "https://readdy.ai/api/search-image?query=Confident%20professional%20Japanese%20male%20house%20cleaner%20in%20his%20late%2020s%20smiling%20kindly%20wearing%20clean%20beige%20uniform%2C%20soft%20cream%20studio%20background%2C%20editorial%20portrait%20photography%20natural%20warm%20light%20friendly%20reliable&width=600&height=720&seq=cleaner-02&orientation=portrait&nocache=true",
  },
  {
    id: "3",
    name: "鈴木 彩花",
    role: "エコ清掃リーダー・5年目",
    rate: "¥3,400/時",
    rating: 5.0,
    jobs: 521,
    image:
      "https://readdy.ai/api/search-image?query=Friendly%20professional%20Japanese%20female%20house%20cleaner%20in%20her%20late%2020s%20warm%20smile%20wearing%20clean%20sage%20green%20apron%2C%20soft%20cream%20studio%20background%2C%20editorial%20portrait%20photography%20natural%20warm%20light%20approachable&width=600&height=720&seq=cleaner-03&orientation=portrait&nocache=true",
  },
  {
    id: "4",
    name: "高橋 龍之介",
    role: "退去清掃スペシャリスト・3年目",
    rate: "¥3,000/時",
    rating: 4.88,
    jobs: 287,
    image:
      "https://readdy.ai/api/search-image?query=Professional%20Japanese%20male%20house%20cleaner%20in%20his%20early%2030s%20gentle%20smile%20wearing%20clean%20cream%20uniform%2C%20soft%20warm%20studio%20background%2C%20editorial%20portrait%20photography%20natural%20directional%20light%20friendly%20trustworthy&width=600&height=720&seq=cleaner-04&orientation=portrait&nocache=true",
  },
];

export const testimonials = [
  {
    quote:
      "帰宅すると、陽だまりのように明るくなった部屋とカウンターの小さなオリーブの枝。まるで小さな旅から戻ってきたような気分でした。",
    name: "山本 恵理子",
    location: "渋谷区・毎週ご利用",
    avatar:
      "https://readdy.ai/api/search-image?query=Very%20casual%20candid%20snapshot%20of%20an%20ordinary%20Japanese%20woman%20around%2045%20years%20old%20with%20slightly%20messy%20shoulder%20length%20black%20hair%2C%20wearing%20a%20plain%20beige%20knit%20cardigan%2C%20smiling%20a%20little%20awkwardly%20at%20the%20camera%20in%20a%20normal%20apartment%20living%20room%2C%20flat%20indoor%20lighting%20from%20a%20ceiling%20light%2C%20unretouched%20everyday%20look%20like%20a%20phone%20photo%20sent%20to%20a%20friend%2C%20not%20a%20model&width=200&height=200&seq=test-avatar-01b&orientation=squarish&nocache=true",
    portrait:
      "https://readdy.ai/api/search-image?query=Casual%20candid%20photo%20of%20an%20ordinary%20Japanese%20woman%20around%2045%20years%20old%20with%20natural%20shoulder%20length%20black%20hair%20and%20no%20makeup%2C%20wearing%20a%20simple%20beige%20knit%20cardigan%2C%20sitting%20on%20her%20own%20sofa%20in%20a%20small%20lived%20in%20apartment%20with%20a%20mug%20on%20the%20table%20and%20laundry%20visible%20in%20the%20background%2C%20flat%20everyday%20indoor%20lighting%2C%20slight%20blur%20and%20imperfect%20framing%20like%20a%20photo%20taken%20by%20her%20family%20on%20a%20phone%2C%20warm%20homely%20ordinary%20atmosphere%2C%20absolutely%20not%20a%20fashion%20model%20or%20studio%20portrait&width=900&height=1125&seq=test-portrait-01b&orientation=portrait&nocache=true",
  },
  {
    quote:
      "予約はわずか90秒。田中さんは3時間で仕上げてくれました。送っていただいたビフォーアフターの写真は冷蔵庫に貼ってあります。",
    name: "小林 誠",
    location: "港区・毎月ご利用",
    avatar:
      "https://readdy.ai/api/search-image?query=Very%20casual%20candid%20snapshot%20of%20an%20ordinary%20Japanese%20man%20in%20his%20late%2030s%20with%20short%20slightly%20thinning%20black%20hair%20and%20light%20stubble%2C%20wearing%20a%20plain%20navy%20t-shirt%2C%20smiling%20stiffly%20at%20the%20camera%20in%20a%20normal%20apartment%20hallway%2C%20flat%20indoor%20lighting%2C%20unretouched%20everyday%20look%20like%20a%20phone%20selfie%2C%20not%20a%20model&width=200&height=200&seq=test-avatar-02b&orientation=squarish&nocache=true",
    portrait:
      "https://readdy.ai/api/search-image?query=Casual%20candid%20photo%20of%20an%20ordinary%20Japanese%20man%20in%20his%20late%2030s%20with%20short%20slightly%20thinning%20black%20hair%20and%20light%20stubble%2C%20wearing%20a%20plain%20navy%20t-shirt%2C%20standing%20in%20his%20own%20apartment%20near%20the%20entrance%20holding%20a%20phone%2C%20remote%20controls%20and%20mail%20on%20a%20small%20shelf%20behind%20him%2C%20flat%20evening%20indoor%20lighting%2C%20slightly%20imperfect%20phone%20photo%20framing%2C%20unremarkable%20friendly%20everyday%20atmosphere%2C%20absolutely%20not%20a%20fashion%20model%20or%20studio%20portrait&width=900&height=1125&seq=test-portrait-02b&orientation=portrait&nocache=true",
  },
  {
    quote:
      "民泊を3軒運営していて、清掃はすべてPureNestにお任せ。8か月間、5つ星が途切れていません。本当に助かっています。",
    name: "石井 彩",
    location: "新宿区・民泊ホスト",
    avatar:
      "https://readdy.ai/api/search-image?query=Very%20casual%20candid%20snapshot%20of%20an%20ordinary%20Japanese%20woman%20in%20her%20early%2030s%20with%20black%20hair%20tied%20back%20loosely%2C%20wearing%20a%20grey%20hoodie%2C%20laughing%20naturally%20at%20the%20camera%20in%20a%20normal%20room%2C%20flat%20indoor%20lighting%2C%20unretouched%20everyday%20look%20like%20a%20group%20chat%20photo%2C%20not%20a%20model&width=200&height=200&seq=test-avatar-03b&orientation=squarish&nocache=true",
    portrait:
      "https://readdy.ai/api/search-image?query=Casual%20candid%20photo%20of%20an%20ordinary%20Japanese%20woman%20in%20her%20early%2030s%20with%20black%20hair%20tied%20back%20loosely%2C%20wearing%20a%20grey%20hoodie%20and%20holding%20a%20tablet%2C%20standing%20in%20a%20plain%20short%20stay%20apartment%20with%20folded%20towels%20and%20cleaning%20supplies%20on%20a%20shelf%20behind%20her%2C%20flat%20indoor%20lighting%2C%20slightly%20tilted%20imperfect%20phone%20photo%20framing%2C%20unpolished%20friendly%20everyday%20atmosphere%2C%20absolutely%20not%20a%20fashion%20model%20or%20studio%20portrait&width=900&height=1125&seq=test-portrait-03b&orientation=portrait&nocache=true",
  },
];

export const faqs = [
  {
    q: "スタンダード清掃には何が含まれますか？",
    a: "キッチンの作業台、お風呂・トイレ、ほこり取り、床掃除、ゴミの回収、ベッドメイキングが含まれます。洗濯物のたたみやオーブン・冷蔵庫・窓の清掃はご予約時に追加できます。",
  },
  {
    q: "清掃スタッフは身元審査と保険に加入していますか？",
    a: "はい。PureNestの全スタッフは、身元調査・本人確認・対面での技術審査に合格しています。すべての作業に2億円の賠償責任保険を付帯しています。",
  },
  {
    q: "仕上がりに満足できなかった場合は？",
    a: "すべてのご訪問に24時間の「Pure保証」をお付けしています。万が一の際は、翌日にスタッフを再派遣して無料で対応いたします。",
  },
  {
    q: "毎回同じスタッフにお願いできますか？",
    a: "もちろんです。相性の良いスタッフが見つかったら、定期的なご予約の担当として固定できます。",
  },
  {
    q: "支払い方法は？",
    a: "ご予約時にカードを登録いただき、清掃完了後にのみ請求いたします。チップや定期割引も自動で適用されます。",
  },
  {
    q: "清掃用具は持ってきてもらえますか？",
    a: "はい。環境認証済みの洗剤、マイクロファイバークロス、モップ、HEPAフィルターの掃除機を用意しています。ご自身の用具をご希望の場合は、ご予約時の備考欄にお書きください。",
  },
];

export const navLinks = [
  { label: "サービス", href: "#services" },
  { label: "ご利用の流れ", href: "#how-it-works" },
  { label: "料金", href: "#pricing" },
  { label: "清掃員", href: "#cleaners" },
  { label: "よくある質問", href: "#faq" },
];
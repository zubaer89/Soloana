// নাম|ইংরেজি খোঁজার শব্দ|একক|দাম|আকার|রং
const D={
"চাল ও আটা":`মিনিকেট চাল|miniket rice|১ কেজি|85|sack|#c8872b
মিনিকেট চাল|miniket rice|৫ কেজি|420|sack|#c8872b
নাজিরশাইল চাল|nazirshail rice|১ কেজি|88|sack|#8a5a2b
নাজিরশাইল চাল|nazirshail rice|৫ কেজি|435|sack|#8a5a2b
বিআর-২৮ চাল|br28 rice|১ কেজি|62|sack|#5b7f3a
মোটা স্বর্ণা চাল|swarna rice|১ কেজি|52|sack|#7a6a45
পোলাওয়ের চাল (প্যাকেট)|polao chinigura|১ কেজি|230|sack|#8c2f39
বাসমতি চাল|basmati rice|১ কেজি|340|sack|#27496d
লাল চাল|red rice|১ কেজি|90|sack|#a4452f
আতপ চাল|atap rice|১ কেজি|70|sack|#b08a3e
আটা|atta flour|২ কেজি|140|sack|#d29a2e
লাল আটা|brown atta|২ কেজি|160|sack|#8b5e34
ময়দা|maida flour|২ কেজি|170|sack|#2f6f9f
সুজি|suji semolina|৫০০ গ্রাম|45|sack|#c9692c
বেসন|besan|৫০০ গ্রাম|75|sack|#d6a419
চিঁড়া|chira|১ কেজি|90|sack|#6d8f4e
মুড়ি|muri puffed rice|৫০০ গ্রাম|60|sack|#c0473b
খই|khoi|২৫০ গ্রাম|50|sack|#9a7bb0
চালের গুঁড়া|rice flour|১ কেজি|90|sack|#4a8a8c
সাগুদানা|sagu|৫০০ গ্রাম|80|sack|#5d7ea8`,
"ডাল, তেল ও চিনি":`দেশি মসুর ডাল|masur dal|১ কেজি|145|sack|#d9662b
মোটা মসুর ডাল|masur dal|১ কেজি|90|sack|#c75b24
সোনা মুগ ডাল|mug dal|১ কেজি|170|sack|#d4a017
মোটা মুগ ডাল|mug dal|১ কেজি|140|sack|#b8901a
খেসারি ডাল|khesari|১ কেজি|85|sack|#a88b3d
বুটের ডাল|boot dal|১ কেজি|120|sack|#c98a16
ছোলা|chola chickpea|১ কেজি|120|sack|#9c6b30
মাষকলাই ডাল|mashkalai|১ কেজি|200|sack|#4f5d4a
ডাবলি|dabli peas|১ কেজি|75|sack|#7c9a3c
সয়াবিন তেল|soybean oil|১ লিটার|207|bottle|#e8b319
সয়াবিন তেল|soybean oil|২ লিটার|414|bottle|#e8b319
সয়াবিন তেল|soybean oil|৫ লিটার|1015|bottle|#e8b319
সরিষার তেল|mustard oil|১ লিটার|260|bottle|#b98307
সরিষার তেল|mustard oil|৫০০ মিলি|135|bottle|#b98307
রাইস ব্র্যান অয়েল|rice bran oil|১ লিটার|220|bottle|#d89b2b
সূর্যমুখী তেল|sunflower oil|১ লিটার|390|bottle|#f1c40f
অলিভ অয়েল|olive oil|২৫০ মিলি|420|bottle|#6b7f1e
চিনি|sugar chini|১ কেজি|110|sack|#5a8fc2
আখের গুড়|gur molasses|১ কেজি|180|jar|#8a4b16
আয়োডিন লবণ|salt lobon|১ কেজি|42|sack|#2d74b5`,
"মসলা":`হলুদ গুঁড়া|holud turmeric|২০০ গ্রাম|95|sack|#e0a100
মরিচ গুঁড়া|morich chili powder|২০০ গ্রাম|120|sack|#b9261c
ধনিয়া গুঁড়া|dhonia coriander|২০০ গ্রাম|75|sack|#6f7d2c
জিরা গুঁড়া|jira cumin|১০০ গ্রাম|95|sack|#7b5a2e
আস্ত জিরা|jira cumin|১০০ গ্রাম|65|jar|#8a6a35
এলাচ|elach cardamom|৫০ গ্রাম|270|jar|#6e8b3d
দারুচিনি|darchini cinnamon|১০০ গ্রাম|50|jar|#8b4a25
লবঙ্গ|lobongo clove|৫০ গ্রাম|78|jar|#5a3423
কালো গোলমরিচ|black pepper|১০০ গ্রাম|130|jar|#33302c
তেজপাতা|tejpata bay leaf|৫০ গ্রাম|20|sack|#5c7a3a
পাঁচফোড়ন|pach foron|১০০ গ্রাম|35|sack|#7d5130
সরিষা দানা|mustard seed|২০০ গ্রাম|45|sack|#a67c00
মেথি|methi|১০০ গ্রাম|25|sack|#b58a2b
কালোজিরা|kalojira|১০০ গ্রাম|50|jar|#222222
গরম মসলা|garam masala|৫০ গ্রাম|90|box|#7a2e1d
বিরিয়ানি মসলা|biryani masala|৪০ গ্রাম|60|box|#a8321f
গরুর মাংসের মসলা|beef masala|১০০ গ্রাম|75|box|#8e2b1a
মুরগির মসলা|chicken masala|১০০ গ্রাম|70|box|#c2571a
মাছের মসলা|fish masala|১০০ গ্রাম|65|box|#1f6f78
বিট লবণ|bit salt|১০০ গ্রাম|30|jar|#b5687a`,
"সবজি":`পুরনো আলু|alu potato|১ কেজি|25|round|#c9a066
নতুন আলু|notun alu|১ কেজি|120|round|#dcbb85
দেশি পেঁয়াজ|peyaj onion|১ কেজি|55|onion|#a8446a
দেশি রসুন|rosun garlic|১ কেজি|120|onion|#e9e2d3
চায়না আদা|ada ginger|১ কেজি|130|ginger|#c8a165
কাঁচা মরিচ|kacha morich chili|২৫০ গ্রাম|25|chili|#3f8f2f
দেশি টমেটো|tomato|১ কেজি|150|round|#d6382a
লম্বা বেগুন|begun brinjal|১ কেজি|90|long|#5b2a6e
শিম|shim beans|১ কেজি|110|chili|#6aa23a
দেশি গাজর|gajor carrot|১ কেজি|100|carrot|#e8701a
শসা|shosha cucumber|১ কেজি|80|long|#4f8a35
করলা|korola|১ কেজি|100|long|#3d7a2c
ঢ্যাঁড়স|dherosh okra|১ কেজি|90|chili|#5f9438
পটল|potol|১ কেজি|90|long|#79a84a
কাঁচা পেঁপে|pepe papaya|১ কেজি|40|long|#8fae45
মিষ্টি কুমড়া|misti kumra pumpkin|১ কেজি|50|pumpkin|#d98a24
লাউ|lau gourd|১টি|80|long|#9cbc5a
ফুলকপি|fulkopi cauliflower|১টি|60|cauli|#f1ead2
বাঁধাকপি|badhakopi cabbage|১টি|60|cabbage|#a8cc7a
ধনেপাতা|dhonepata|২৫০ গ্রাম|40|leaf|#3e8b34`,
"মাছ, মাংস ও ডিম":`ইলিশ মাছ (মাঝারি)|ilish hilsa|১ কেজি|1800|fish|#b8c4cc
রুই মাছ|rui fish|১ কেজি|450|fish|#8d9aa0
কাতল মাছ|katla fish|১ কেজি|420|fish|#6f7f86
তেলাপিয়া|tilapia|১ কেজি|225|fish|#7d8a78
পাঙাশ|pangas|১ কেজি|190|fish|#9aa4ad
চাষের কই|koi fish|১ কেজি|240|fish|#7a7a45
পাবদা|pabda|১ কেজি|500|fish|#a9b0a4
শিং মাছ|shing fish|১ কেজি|600|fish|#6b5848
ছোট চিংড়ি|chingri shrimp|১ কেজি|700|shrimp|#e5896a
গলদা চিংড়ি|golda prawn|১ কেজি|900|shrimp|#6d8fa8
ব্রয়লার মুরগি|broiler chicken|১ কেজি|170|chicken|#f0c7a0
সোনালি মুরগি|sonali chicken|১ কেজি|300|chicken|#e9b57e
দেশি মুরগি|deshi chicken|১ কেজি|640|chicken|#d99a63
গরুর মাংস|beef goru|১ কেজি|800|meat|#a82f2f
খাসির মাংস|mutton khasi|১ কেজি|1250|meat|#b8454a
গরুর কলিজা|kolija liver|৫০০ গ্রাম|400|meat|#6e2226
লাল ডিম|egg dim|১ ডজন|130|egg|#c98c5a
সাদা ডিম|egg dim|১ ডজন|120|egg|#f1ede4
হাঁসের ডিম|duck egg|১ ডজন|205|egg|#d5ded4
কোয়েলের ডিম|quail egg|১ ডজন|45|egg|#c9b48f`,
"ফল":`সাগর কলা|kola banana|১ ডজন|120|banana|#e8c12e
সবরি কলা|sobri banana|১ ডজন|140|banana|#d9b52a
দেশি পেয়ারা|peyara guava|১ কেজি|100|round|#9fc04e
পাকা পেঁপে|ripe papaya|১ কেজি|130|long|#e89a2c
আপেল|apple|১ কেজি|340|apple|#c42b30
সবুজ আপেল|green apple|১ কেজি|380|apple|#8ab52f
কমলা|komola orange|১ কেজি|320|round|#ee8a14
মাল্টা|malta|১ কেজি|300|round|#d8b52a
আনার|anar pomegranate|১ কেজি|520|apple|#a81f45
কালো আঙুর|grape angur|১ কেজি|550|grape|#4b2a5e
সবুজ আঙুর|grape angur|১ কেজি|480|grape|#9dbb49
আনারস|anarosh pineapple|১টি|60|pine|#d69a1e
তরমুজ|tormuj watermelon|১ কেজি|70|pumpkin|#2f6b35
ডাব|dab coconut|১টি|120|round|#5e8f32
নারিকেল|narikel coconut|১টি|110|round|#7a5334
লেবু|lebu lemon|১ হালি|40|round|#b9cc2c
আমলকী|amloki|৫০০ গ্রাম|90|grape|#b5c95a
বরই|boroi|১ কেজি|120|grape|#a7a83a
খেজুর|khejur dates|৫০০ গ্রাম|280|box|#6b3d1f
নাশপাতি|pear|১ কেজি|360|apple|#c5b23c`,
"দুধ ও বেকারি":`তরল দুধ|milk dudh|৫০০ মিলি|55|box|#2f7fc1
তরল দুধ|milk dudh|১ লিটার|105|box|#2f7fc1
গুঁড়া দুধ|milk powder|৫০০ গ্রাম|460|box|#c23b33
কনডেন্সড মিল্ক|condensed milk|৩৯০ গ্রাম|105|can|#2a5ea8
মিষ্টি দই|doi yogurt|৫০০ গ্রাম|160|jar|#c9854a
টক দই|tok doi|৫০০ গ্রাম|130|jar|#6fa3c4
ঘি|ghee|২০০ গ্রাম|320|jar|#e2a514
মাখন|butter|১০০ গ্রাম|145|box|#e8c23a
চিজ স্লাইস|cheese|২০০ গ্রাম|350|box|#eaa21c
পাউরুটি|bread pauruti|৪০০ গ্রাম|65|bread|#c88a3d
বাদামি পাউরুটি|brown bread|৪০০ গ্রাম|90|bread|#8f5b2e
বনরুটি|bun|৪টি|40|bread|#d79a45
টোস্ট বিস্কুট|toast|৩৫০ গ্রাম|90|box|#b86a25
নোনতা বিস্কুট|salt biscuit|২৫০ গ্রাম|70|box|#d0452f
দুধ বিস্কুট|milk biscuit|২৫০ গ্রাম|75|box|#3b78b5
চকলেট কুকিজ|cookies|২০০ গ্রাম|110|box|#5c3320
কেক|cake|৩০০ গ্রাম|180|bread|#e0aa48
সেমাই|semai|২০০ গ্রাম|45|box|#8d3f8f
লাচ্ছা সেমাই|laccha semai|২০০ গ্রাম|60|box|#b0307a
মধু|honey modhu|৫০০ গ্রাম|450|jar|#c7790f`,
"পানীয় ও নাস্তা":`চা পাতা|tea cha|৪০০ গ্রাম|230|box|#9d2b22
গ্রিন টি|green tea|২৫ ব্যাগ|150|box|#3f8f55
ইনস্ট্যান্ট কফি|coffee|১০০ গ্রাম|420|jar|#4a2a1a
পানির বোতল|water pani|১.৫ লিটার|35|bottle|#6fc3e8
পানির বোতল|water pani|৫ লিটার|90|bottle|#6fc3e8
কোলা|cola|১ লিটার|80|bottle|#4a1d14
লেমন ড্রিংক|lemon drink|১ লিটার|80|bottle|#a6c935
আমের জুস|mango juice|১ লিটার|140|box|#f0a31a
লিচুর জুস|litchi juice|২৫০ মিলি|35|box|#d9577a
অরেঞ্জ ড্রিংক পাউডার|orange drink|৫০০ গ্রাম|380|jar|#ee7d12
ইনস্ট্যান্ট নুডলস|noodles|৮ প্যাক|160|box|#e0a51a
স্টিক নুডলস|noodles|১৮০ গ্রাম|40|box|#c4482a
পাস্তা|pasta|৪০০ গ্রাম|130|box|#2f6f4f
চানাচুর|chanachur|৩০০ গ্রাম|110|sack|#c4321f
আলুর চিপস|chips|১০০ গ্রাম|60|sack|#e0b017
টমেটো সস|tomato sauce|৩৪০ গ্রাম|110|bottle|#b8221c
চিলি সস|chili sauce|৩৪০ গ্রাম|115|bottle|#cf4a17
আমের আচার|achar pickle|৪০০ গ্রাম|160|jar|#b0600f
মিক্সড জ্যাম|jam|৫০০ গ্রাম|230|jar|#9e1f3c
ওটস|oats|৫০০ গ্রাম|280|box|#a8763a`,
"পরিচ্ছন্নতা":`ডিটারজেন্ট পাউডার|detergent|১ কেজি|190|sack|#1f67b1
ডিটারজেন্ট পাউডার|detergent|৫০০ গ্রাম|100|sack|#1f67b1
লিকুইড ডিটারজেন্ট|liquid detergent|১ লিটার|260|bottle|#5b3fa8
কাপড় কাচার সাবান|laundry soap|১টি|30|bar|#d8a527
বাসন ধোয়ার বার|dish bar|৩০০ গ্রাম|40|bar|#6aa82f
বাসন ধোয়ার লিকুইড|dish liquid|৫০০ মিলি|120|bottle|#8cc02e
ফ্লোর ক্লিনার|floor cleaner|১ লিটার|210|bottle|#1d9a8a
টয়লেট ক্লিনার|toilet cleaner|৫০০ মিলি|110|bottle|#1f4fa8
গ্লাস ক্লিনার|glass cleaner|৫০০ মিলি|130|bottle|#46a8d8
ব্লিচিং পাউডার|bleaching|৫০০ গ্রাম|65|jar|#4a90a4
মশার কয়েল|mosquito coil|১০টি|65|box|#2f6b3a
মশা মারার স্প্রে|insect spray|৪৭৫ মিলি|380|can|#b03028
এয়ার ফ্রেশনার|air freshener|৩০০ মিলি|290|can|#8a5ac2
টয়লেট টিস্যু|tissue|৪ রোল|100|box|#5aa0c8
ফেসিয়াল টিস্যু|facial tissue|১২০টি|75|box|#d37ca0
কিচেন টাওয়েল|kitchen towel|২ রোল|120|box|#6f9a5a
দিয়াশলাই|matches|১২ বাক্স|30|box|#c0392b
মোমবাতি|candle|৬টি|60|box|#c9962b
ময়লার ব্যাগ|garbage bag|৩০টি|90|sack|#3a3f44
স্টিল স্ক্রাবার|scrubber|৩টি|45|sack|#7b8794`,
"ব্যক্তিগত যত্ন":`বিউটি সাবান|soap shaban|১০০ গ্রাম|65|bar|#d96a8f
অ্যান্টিসেপটিক সাবান|antiseptic soap|১২৫ গ্রাম|75|bar|#3a9a6a
শ্যাম্পু|shampoo|৩৪০ মিলি|390|bottle|#2b2f77
হারবাল শ্যাম্পু|herbal shampoo|১৮০ মিলি|220|bottle|#3f7d3a
কন্ডিশনার|conditioner|১৮০ মিলি|280|bottle|#a05a9c
নারিকেল তেল|coconut oil|২০০ মিলি|190|bottle|#2f8fb0
টুথপেস্ট|toothpaste|১৪০ গ্রাম|140|tube|#d0342c
হারবাল টুথপেস্ট|herbal toothpaste|১০০ গ্রাম|110|tube|#2e8b57
টুথব্রাশ|toothbrush|১টি|55|box|#2878c8
হ্যান্ডওয়াশ|handwash|২০০ মিলি|95|bottle|#e07a9a
ফেসওয়াশ|facewash|১০০ মিলি|220|tube|#4aa3c0
বডি লোশন|lotion|২০০ মিলি|290|bottle|#c98a9b
পেট্রোলিয়াম জেলি|petroleum jelly|১০০ মিলি|120|jar|#4a78b8
ট্যালকম পাউডার|talcum powder|১০০ গ্রাম|110|can|#d58bb0
শেভিং ক্রিম|shaving cream|৭০ গ্রাম|95|tube|#27496d
রেজর|razor|৫টি|100|box|#34495e
স্যানিটারি ন্যাপকিন|napkin|১০টি|140|box|#b05090
বেবি ডায়াপার|diaper|২০টি|520|sack|#4a9fd0
হ্যান্ড স্যানিটাইজার|sanitizer|২০০ মিলি|150|bottle|#35a89a
মেহেদি|mehedi henna|১টি|40|tube|#6b7a1f`,
"কসমেটিকস":`লিপস্টিক (লাল)|lipstick|১টি|350|lip|#b3122e
লিপস্টিক (ন্যুড)|lipstick nude|১টি|350|lip|#b5705c
ম্যাট লিপস্টিক (গোলাপি)|matte lipstick|১টি|450|lip|#c8447a
লিপ গ্লস|lip gloss|১টি|280|tube|#d9607e
লিপ বাম|lip balm|১টি|150|lip|#e79aa6
নেইল পলিশ (লাল)|nail polish|১০ মিলি|120|nail|#c0182f
নেইল পলিশ (গোলাপি)|nail polish|১০ মিলি|120|nail|#e0699b
নেইল পলিশ রিমুভার|remover|১০০ মিলি|90|bottle|#d782b0
কাজল|kajol kajal|১টি|180|pencil|#222222
আইলাইনার|eyeliner|১টি|250|pencil|#1d2a55
মাসকারা|mascara|১টি|420|can|#4a2350
আইশ্যাডো প্যালেট|eyeshadow|১টি|650|palette|#7a4a5e
ফেস পাউডার|face powder compact|১২ গ্রাম|380|compact|#d9a37e
ব্লাশ অন|blush|১টি|320|compact|#d96b72
ফাউন্ডেশন|foundation|৩০ মিলি|650|bottle|#c9936c
বিবি ক্রিম|bb cream|৩০ মিলি|390|tube|#c99a7a
কমপ্যাক্ট প্রাইমার|primer|৩০ মিলি|550|tube|#8f7fb8
সানস্ক্রিন|sunscreen spf|৫০ মিলি|550|tube|#e89a1c
ফেস ক্রিম|face cream|৫০ গ্রাম|250|jar|#d78aa4
নাইট ক্রিম|night cream|৫০ গ্রাম|450|jar|#4b4a8a
কোল্ড ক্রিম|cold cream|১০০ মিলি|180|jar|#3f77b5
অ্যালোভেরা জেল|aloe vera gel|১৫০ মিলি|280|jar|#4c9a52
ফেস সিরাম|serum|৩০ মিলি|750|bottle|#c98a2e
টোনার (গোলাপ জল)|toner rose water|১২০ মিলি|140|bottle|#d86f92
ফেস মাস্ক|face mask|১টি|120|sack|#6aaeb0
স্ক্রাব|scrub|১০০ গ্রাম|260|tube|#b5764a
পারফিউম|perfume|৫০ মিলি|850|perfume|#c9a13b
বডি স্প্রে|body spray|১৫০ মিলি|320|can|#27384f
হেয়ার জেল|hair gel|১০০ মিলি|180|tube|#2584a8
হেয়ার কালার|hair color|১ প্যাক|220|box|#5a2d1e`};

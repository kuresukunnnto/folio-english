// 英作文。単元の書き方は parse.js の先頭。課題の pts は [観点, この言葉があれば書けているとみなす(どれか1つ), 配点]
export const TEXT = String.raw`
@ c-base | c | 中3 | 和文英訳の基本
P 主語と動詞を先に決める | 日本語は主語をよく省く。英語にする前に、**「だれが・何が」「どうする」**を書き出す。「雨だった」なら It rained. と、主語 it を立てる。
P 言えないときは言いかえる | 知らない単語にこだわらず、**知っている言葉で同じ中身**を言う。「途方に暮れた」→「どうすればよいかわからなかった」→ I didn't know what to do.
P 見直しは4か所 | 書き終えたら、**動詞の時制、三単現の s、名詞の単数・複数、a / the** を順番に見る。小さな減点のほとんどは、ここで防げる。
N 「私は14歳の時」のような部分だけで文を終えない。When I was 14. だけでは文にならず、主文が必要。
E 〜するのが好きだ | I like 〜ing
E 〜したことがある | I have + 過去分詞
E 〜だと思う | I think (that) 〜
E 〜するつもりだ | I'm going to 〜
E どうすればよいかわからない | I don't know what to do.
E 〜するのに30分かかる | It takes thirty minutes to 〜
@ c-mail | c | 高1 | メールの返事を書く
P 返事の型 | **お礼 → 質問への答え → 理由や詳しいこと → こちらからの質問 → 結び**。この順なら、書くことに困らない。
P 聞かれたことに全部答える | メールの中の**質問に番号をつけて**から書き始める。答えが1つ抜けると、大きく減点される。
P 相手に合わせた書き出しと結び | 友だちには Hi, 〜 と See you soon!、改まった相手には Dear 〜, と Best regards, を使う。
N I want you to 〜 は、強く聞こえることがある。頼むときは Could you 〜? を使う。
E お招きありがとう | Thank you for inviting me.
E ぜひ〜したい | I'd love to 〜
E 残念ながら〜 | I'm afraid (that) 〜
E 〜していただけますか | Could you 〜?
E 〜を楽しみにしている | I'm looking forward to 〜ing
E 〜かどうか教えてください | Please let me know if 〜
@ c-opinion | c | 高2 | 意見と理由を書く
P 4文でできる型 | **意見(I think 〜) → 理由1(First, 〜) → 理由2(Second, 〜) → まとめ(For these reasons, 〜)**。80語なら、理由1つにつき2文(理由+具体例)。
P 理由は「だれが見てもそうなる」ように | 「楽しいから」だけでは弱い。**because 〜 の後ろに、so 〜 と結果まで**書くと、説得力が出る。
P 具体例は小さく | For example の後ろは、大きな話より**自分や身近な1場面**を書くほうが、単語も文法も安全。
N 理由が2つとも同じ中身の言いかえになっていないか、確かめる。
N I agree. と書いたら、最後まで立場を変えない。
E 私は〜という意見に賛成だ | I agree with the idea that 〜
E 第一に、〜 | First, 〜
E その結果 | As a result, 〜
E 〜だけでなく…も | not only 〜 but also …
E こうした理由から | For these reasons, 〜
E 〜のほうが…より大切だ | 〜 is more important than …
@ c-graph | c | 共通テスト | グラフや表を説明する
P 3段で書く | **何のグラフか → いちばん目立つ特徴 → 考えられる理由や意見**。数字を全部書き写さない。
P 増減の言葉 | increase / rise(増える)、decrease / fall(減る)、stay the same(変わらない)。**by** は差、**to** は到達点。rise by 10% と rise to 10% は大ちがい。
P 割合と比較 | about half of 〜, one third of 〜, twice as many 〜 as …。およその数には about, almost, more than を使う。
N グラフに書いてあること(事実)と、自分の考え(推測)を分ける。推測には This may be because 〜 を使う。
E このグラフは〜を示している | This graph shows 〜
E 〜によれば | According to the graph, 〜
E 〜から…に増えた | increased from 〜 to …
E 〜と比べて | compared with 〜
E これは〜だからかもしれない | This may be because 〜
E 〜の割合 | the percentage of 〜
@ c-essay | c | 標準 | 自由英作文を組み立てる
P 反対意見にふれてから返す | **It is true that 〜, but …**(確かに〜だが、…)。反対意見を1文だけ認めてから自分の意見に戻ると、深みが出る。
P 1段落に1つの話 | 段落の最初の文で言いたいことを言い、残りはそれを支える文にする。**関係のない話は、よい内容でも書かない**。
P 書く前の5分 | 立場、理由2つ、具体例、反対意見を、日本語のメモで並べる。**英語にしやすいほうの立場**を選ぶのも、作戦のうち。
N 大きな数字や、うろ覚えの統計を作らない。身近な例のほうが安全で、伝わりやすい。
E 確かに〜だが、… | It is true that 〜, but …
E 〜する機会を与える | give 人 a chance to 〜
E 〜することによって | by 〜ing
E 〜に影響を与える | have an influence on 〜
E たとえ〜でも | even if 〜
E 〜かどうかの問題だ | It is a question of whether 〜
@ c-hard | c | 難関 | こなれた日本語を英語にする
P 日本語を日本語に訳す | 「猫の手も借りたい」→「とても忙しい」→「だれの助けでもほしいほど忙しい」。**英語にする前に、かみくだいた日本語**を作る。
P 主語をかえてみる | 「最近の若者は本を読まないと言われて久しい」→「人々は長い間〜と言ってきた」→ People have been saying for years that 〜。**人を主語**にすると書きやすい。
P 長い文は切る | 1文の日本語を、英語でも1文にする必要はない。**2文に分け**、however や this で結べばよい。
N 「〜的」「〜化」「〜性」などの漢語は、そのまま辞書で引くより、動詞や形容詞にほどく。
E 〜と言われて久しい | People have been saying for years that 〜
E 〜してみて初めて…だ | It is not until 〜 that …
E 〜するほど…ではない | not … enough to 〜
E 〜せずにはいられない | cannot help 〜ing
E 当たり前だと思う | take 〜 for granted
E 〜とは限らない | not always 〜 / not necessarily 〜
`;
export const ESSAYS = [
  { id: 'c1', unit: 'c-base', lvl: 1, lim: 40, q: '次の日本語を英語にしなさい。\n「先週の日曜日、私は祖母といっしょに川のそばの公園へ行きました。私たちは30分歩いて、とてもきれいな花を見ました。」', words: ['grandmother', 'by the river', 'for thirty minutes'], model: 'Last Sunday, I went to the park by the river with my grandmother. We walked for thirty minutes and saw some very beautiful flowers.', ja: '日本語の順番どおりに書かず、「私は行った → 公園へ → 川のそばの」と、大事なものから並べる。', pts: [['「行った」を過去形で書いた', ['went'], 25], ['「川のそばの」を park の後ろに置いた', ['park by the river', 'park near the river'], 25], ['「30分」を for で表した', ['for thirty minutes', 'for 30 minutes', 'for half an hour'], 25], ['「見た」を過去形にし、flowers を複数にした', ['saw'], 25]] },
  { id: 'c2', unit: 'c-base', lvl: 1, lim: 40, q: '次の日本語を英語にしなさい。\n「私は、将来何になりたいかまだわかりません。でも、いろいろな国の人と働いてみたいです。」', words: ['what I want to be', 'yet', 'from different countries'], model: "I don't know what I want to be in the future yet, but I would like to work with people from different countries.", ja: '「何になりたいか」は間接疑問。what do I want ではなく、what I want と主語+動詞の順になる。', pts: [['間接疑問の語順(what I want to be)', ['what i want to'], 35], ['「まだ〜ない」を yet で表した', ['yet'], 20], ['「働いてみたい」を would like to / want to で書いた', ['would like to work', 'want to work', "i'd like to work"], 25], ['「いろいろな国の」を people の後ろに置いた', ['people from'], 20]] },
  { id: 'c3', unit: 'c-mail', lvl: 1, lim: 60, q: '友人の Alex から、次のメールが届きました。2つの質問に答えて、40〜60語の英語で返事を書きなさい。\n"Hi! My family is going camping next month, and we want you to come with us. Have you ever been camping? What would you like to do there?"', words: ['Thank you for', "I'd love to", 'because'], model: "Hi Alex,\nThank you for inviting me! I'd love to come. I have been camping only once, when I was in elementary school, and it rained all day. This time I would like to look at the stars at night because we cannot see many in my town. What should I bring?\nSee you soon!", ja: '質問は「行ったことがあるか」と「何をしたいか」の2つ。どちらかを落とすと大きな減点になる。', pts: [['お礼や、参加したい気持ちを書いた', ['thank', "i'd love to", 'i would love to'], 20], ['キャンプの経験について答えた', ['have been camping', 'have never been', 'never been', 'have been to', 'went camping'], 30], ['したいことを答えた', ['would like to', 'want to', "i'd like to"], 30], ['理由や詳しいことをつけた', ['because', 'when i', 'since'], 20]] },
  { id: 'c4', unit: 'c-mail', lvl: 2, lim: 70, q: '留学先の先生 Ms. Green に、欠席を伝えるメールを50〜70語で書きなさい。次の3つを必ず入れること。\n(1) あすの授業を休むこと (2) その理由 (3) 宿題を教えてほしいというお願い', words: ['Dear', "I'm afraid", 'Could you'], model: "Dear Ms. Green,\nI'm afraid I will not be able to come to your class tomorrow. I have had a fever since this morning, and the doctor told me to stay home for two days. Could you please tell me what the homework is? I will do my best to finish it before the next class.\nBest regards,\nYuki", ja: '改まった相手なので Hi や Tell me は避ける。用件(欠席)を最初に書くと、読む人に親切。', pts: [['丁寧な書き出しと結び', ['dear'], 15], ['休むことを伝えた', ['not be able to', 'cannot', "can't", 'be absent', "won't be able"], 30], ['理由を書いた', ['because', 'fever', 'sick', 'since', 'ill', 'hospital'], 25], ['丁寧にお願いした', ['could you', 'would you', 'i would appreciate'], 30]] },
  { id: 'c5', unit: 'c-opinion', lvl: 2, lim: 80, q: 'Do you think high school students should have a part-time job? 理由を2つ挙げて、60〜80語の英語で書きなさい。', words: ['I think', 'First', 'Second'], model: 'I think high school students should have a part-time job. First, they can learn how to work with people of different ages. For example, my sister became much better at talking with adults after working at a café. Second, they can understand the value of money. When you earn it by yourself, you think carefully before you spend it. For these reasons, I believe that a part-time job is a good experience for students.', ja: '理由1「幅広い年齢の人と働ける」、理由2「お金の価値がわかる」と、中身のちがう2つを選んでいる。', pts: [['最初に立場をはっきり書いた', ['i think', 'i believe', 'i agree', "i don't think", 'i do not think', 'in my opinion'], 25], ['理由を2つ、順番の言葉をつけて書いた', ['second'], 30], ['具体例か、くわしい説明をつけた', ['for example', 'for instance', 'when ', 'because'], 25], ['まとめの文で立場をくり返した', ['for these reasons', 'therefore', 'that is why', 'in conclusion'], 20]] },
  { id: 'c6', unit: 'c-opinion', lvl: 2, lim: 80, q: 'Which is better, reading paper books or reading e-books? どちらかを選び、理由を2つ挙げて、60〜80語の英語で書きなさい。', words: ['better than', 'First', 'As a result'], model: 'I think reading paper books is better than reading e-books. First, paper books help me concentrate. When I read on my phone, I often start checking messages, but a paper book has nothing else to look at. Second, I can share paper books easily. Last year I lent my favorite novel to a friend, and we talked about it for hours. For these reasons, I prefer paper books, though e-books are lighter to carry.', ja: '最後の though 以下で、反対側のよい点を一言認めている。短い作文でも、公平な印象になる。', pts: [['どちらを選ぶかを最初に書いた', ['better', 'prefer'], 25], ['理由を2つ書いた', ['second'], 30], ['比較の形を正しく使った', ['better than', 'more ', 'prefer', 'er than'], 20], ['具体的な場面を書いた', ['when i', 'last ', 'for example', 'my '], 25]] },
  { id: 'c7', unit: 'c-graph', lvl: 2, lim: 80, q: '次の表を見て、読み取れることと、考えられる理由を60〜80語の英語で書きなさい。\nある高校の生徒が、ニュースを知る手段(%)\n2010年: テレビ 62 / 新聞 20 / スマートフォン 18\n2025年: テレビ 25 / 新聞 5 / スマートフォン 70', words: ['shows', 'increased from', 'This may be because'], model: 'This table shows how students at a high school got the news in 2010 and 2025. The percentage of students using smartphones increased from 18% to 70%. On the other hand, the percentage of those watching TV news fell to 25%, and only 5% read newspapers in 2025. This may be because smartphones allow students to read the news anywhere, even on the train. However, they should be careful, because not all online news is true.', ja: '全部の数字は使わず、いちばん大きな変化(18→70)を先に書く。理由は推測なので may を使う。', pts: [['何の表かを説明した', ['shows', 'according to'], 20], ['いちばん大きな変化を数字で書いた', ['from 18', '70'], 30], ['減ったものにもふれた', ['decreased', 'fell', 'dropped', 'fewer', 'less', 'only 5'], 25], ['理由を推測の形で書いた', ['may be because', 'might be because', 'probably', 'i think this is because'], 25]] },
  { id: 'c8', unit: 'c-graph', lvl: 2, lim: 70, q: '次の調査結果を、50〜70語の英語で説明しなさい。\n「1日の読書時間」についての高校生200人への調査\n0分: 100人 / 1〜30分: 60人 / 31分以上: 40人', words: ['half of', 'compared with', 'more than'], model: 'According to a survey of 200 high school students, half of them do not read at all in a day. Sixty students read for thirty minutes or less, and only forty read for more than thirty minutes. In other words, students who do not read are more than twice as many as those who read for over thirty minutes. This may be because many students are busy with club activities.', ja: '100人 → half of them、100人と40人 → more than twice as many と、数字を割合や比較に直している。', pts: [['調査の対象を書いた', ['200', 'two hundred'], 20], ['割合の言葉を使った', ['half', 'one third', '%', 'percent'], 30], ['比較の表現を使った', ['more than', 'twice', 'less than', 'compared with', 'fewer'], 30], ['まとめか、理由を書いた', ['in other words', 'may be', 'this means', 'therefore', 'i think'], 20]] },
  { id: 'c9', unit: 'c-essay', lvl: 3, lim: 130, q: 'Some people say that school uniforms should be abolished. Do you agree or disagree? 反対意見にもふれながら、100〜130語の英語で書きなさい。', words: ['It is true that', 'chance to', 'by'], model: 'I disagree with the idea that school uniforms should be abolished. It is true that students would have a chance to express themselves by choosing their own clothes. However, uniforms have two important advantages. First, they save time and money. Without uniforms, many families would have to buy more clothes, and students would spend part of every busy morning deciding what to wear. Second, uniforms reduce pressure. If everyone wore their own clothes, some students might be judged by how expensive their clothes were. There are many other ways to express ourselves, such as art, sports, and discussion. School should be a place where what we think matters more than what we wear. For these reasons, I believe uniforms should be kept.', ja: '反対意見(自己表現)を It is true that で1文認め、あとで「自己表現の方法はほかにもある」と返している。', pts: [['立場を最初に書いた', ['i agree', 'i disagree', 'i think', 'i believe'], 15], ['反対意見を認める文を入れた', ['it is true that', 'some people say', 'of course', 'may say', 'might say', 'admittedly'], 25], ['中身のちがう理由を2つ書いた', ['second'], 25], ['反対意見に言い返した', ['however', 'but', 'other ways', 'even so'], 20], ['まとめを書いた', ['for these reasons', 'therefore', 'in conclusion', 'that is why'], 15]] },
  { id: 'c10', unit: 'c-essay', lvl: 3, lim: 130, q: 'What is one thing that artificial intelligence should not do for students? 具体例を入れて、100〜130語の英語で書きなさい。', words: ['even if', 'give', 'by'], model: 'I think artificial intelligence should not write the first draft of our essays. It is true that AI can produce clear sentences in a few seconds, and it is useful for checking grammar. However, the first draft is the place where we find out what we really think. Last month I had to write about my hometown. For an hour I could not write anything, but then I remembered the sound of the river behind my house, and the essay began to move. If AI had written it for me, I would never have remembered that sound. Even if our first drafts are full of mistakes, they are ours. AI may help us improve our words, but it should not take away the time we spend looking for them.', ja: '「宿題」全体ではなく「作文の下書き」にしぼったことで、具体的な場面が書けている。後半に仮定法過去完了が自然に入っている。', pts: [['「1つのこと」にしぼって答えた', ['should not'], 25], ['理由を説明した', ['because', 'however', 'reason'], 25], ['具体的な場面を書いた', ['for example', 'last ', 'when i', 'once'], 25], ['AIのよい点など、反対側にもふれた', ['it is true', 'useful', 'helpful', 'may help', 'can help'], 25]] },
  { id: 'c11', unit: 'c-hard', lvl: 4, lim: 70, q: '次の日本語を英語にしなさい。\n「便利さに慣れてしまうと、それがなかったころの暮らしを思い浮かべることさえ難しくなる。失って初めて、私たちは自分が何に頼っていたのかに気づくのである。」', words: ['get used to', 'even', 'It is not until'], model: 'Once we get used to convenience, it becomes difficult even to imagine what life was like without it. It is not until we lose something that we realize how much we have depended on it.', ja: '「なかったころの暮らし」は what life was like without it。「何に頼っていたのか」は how much we have depended on it と、書きやすい形にずらしてよい。', pts: [['「慣れる」を get / become used to で書いた', ['used to', 'accustomed to'], 25], ['「〜ことさえ難しい」を even で表した', ['even'], 25], ['「どんな暮らしだったか」を間接疑問などで書いた', ['what life was like', 'how people lived', 'how we lived', 'life without'], 25], ['「失って初めて」を not until / only when で書いた', ['not until', 'only when', 'only after'], 25]] },
  { id: 'c12', unit: 'c-hard', lvl: 4, lim: 80, q: '次の日本語を英語にしなさい。\n「旅の楽しみは、計画どおりにいかないことにあると言う人がいる。道に迷ったおかげで出会えた風景ほど、いつまでも心に残るものはないのかもしれない。」', words: ['according to plan', 'got lost', 'as long as'], model: 'Some people say that the pleasure of traveling lies in the fact that things do not go according to plan. Perhaps nothing stays in our memory as long as the scenery we came across because we got lost.', ja: '「〜ほど…なものはない」は Nothing … as 〜 as。「おかげで」はよい結果だが、because で十分伝わる。', pts: [['「〜と言う人がいる」を Some people say で書いた', ['some people say', 'some say'], 20], ['「計画どおりに」を表した', ['according to plan', 'as planned', 'as we planned'], 25], ['「〜ほど…なものはない」を Nothing などで書いた', ['nothing', 'no other', 'no scenery'], 30], ['「道に迷った」を過去形で書いた', ['got lost', 'lost our way', 'lost my way', 'getting lost'], 25]] },
];

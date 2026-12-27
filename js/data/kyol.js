// 共通テスト リスニング型 2回分。A行で音声を1本ずつ区切る。{{ }} はイラスト(draw.js)
export default String.raw`
# k-l1-1 | 共通テスト | 第1問 短い発話(1) | リスニング | 日常 | Short Sentences: Set 1
S 第1問(28点)。A(問1〜4)は、英語の内容に最も近い文を選びます。B(問5〜8)は、内容に合うイラストを選びます。音声は2回流れます。
A A 問1 | 2
B I was going to call you last night, but I fell asleep on the sofa.
J 昨夜、電話するつもりだったのに、ソファで眠ってしまったんだ。
Q 内容 | 問1　Choose the sentence closest in meaning to what you hear. | The speaker did not call last night. | The speaker called from the sofa. // The speaker was woken up by a call. // The speaker will call again tonight. | I was going to call you last night, but I fell asleep on the sofa. | **was going to 〜, but …** は「するつもりだったが、しなかった」。but の後ろまで聞いて決めます。
A A 問2 | 2
B Everyone except Yuki had already seen the movie.
J ユキ以外は、みんなもうその映画を見たことがあった。
Q 内容 | 問2　Choose the sentence closest in meaning to what you hear. | Only Yuki had not seen the movie. | Only Yuki had seen the movie. // Nobody had seen the movie. // Yuki did not want to see the movie. | Everyone except Yuki had already seen the movie. | **except**(〜をのぞいて)を聞き落とすと、意味が反対になります。
A A 問3 | 2
B I'd rather walk home than wait another thirty minutes for the bus.
J バスをもう30分待つくらいなら、歩いて帰りたいな。
Q 内容 | 問3　Choose the sentence closest in meaning to what you hear. | The speaker wants to go home on foot. | The speaker lives thirty minutes from here. // The speaker has just missed the bus. // The speaker enjoys waiting for the bus. | I'd rather walk home than wait another thirty minutes for the bus. | **would rather A than B**「BするよりAしたい」。I'd は弱く短く聞こえます。
A A 問4 | 2
B If Sam hadn't told me about the test, I wouldn't have studied at all.
J サムがテストのことを教えてくれなかったら、まったく勉強しなかっただろうな。
Q 内容 | 問4　Choose the sentence closest in meaning to what you hear. | The speaker studied because of Sam. | The speaker did not study for the test. // Sam forgot to tell the speaker about the test. // Sam studied together with the speaker. | If Sam hadn't told me about the test, I wouldn't have studied at all. | **仮定法過去完了**は、事実の反対。実際には「教えてくれた」「勉強した」です。
A B 問5 | 2
B The cat isn't sleeping on the chair. It's sitting under it.
J ネコは、いすの上で眠っているのではない。いすの下にすわっている。
Q 図表 | 問5　Which picture matches what you hear? | {{room:under,sit}} | {{room:on,sit}} // {{room:under,sleep}} // {{room:on,sleep}} | It's sitting under it. | 場所(on / under)と、すること(sleep / sit)の**2つ**を聞きとります。先に絵のちがいを見ておくのがこつです。
A B 問6 | 2
B All of the students but one are wearing glasses.
J 1人をのぞいて、生徒はみんな眼鏡をかけている。
Q 図表 | 問6　Which picture matches what you hear? | {{faces:1,1,0,1}} | {{faces:0,0,1,0}} // {{faces:1,1,1,1}} // {{faces:1,0,1,0}} | All of the students but one are wearing glasses. | **all but one** は「1人をのぞいて全員」。one だけを聞いて、1人が眼鏡の絵を選ばないこと。
A B 問7 | 2
B The train should have left at half past nine, but it's already ten minutes late.
J 列車は9時半に出るはずだったが、もう10分遅れている。
Q 図表 | 問7　What time is it now? | {{clock:9,40}} | {{clock:9,20}} // {{clock:9,30}} // {{clock:10,30}} | it's already ten minutes late | half past nine = 9時30分。10分**遅れて**いるので、今は9時40分。予定の時刻を選ばないようにします。
A B 問8 | 2
B The library is next to the park, across the street from the bank.
J 図書館は公園のとなりで、通りをはさんで銀行の向かいにある。
Q 図表 | 問8　Which map shows the library? The star is the library. | {{map:Bank,Park,2}} | {{map:Bank,Park,0}} // {{map:Bank,Park,1}} // {{map:Bank,Park,3}} | The library is next to the park, across the street from the bank. | **next to**(となり)と **across the street from**(通りの向かい)。2つの条件を**両方**みたすのは1か所だけです。
W i I'd rather=would rather do | むしろ〜したい
W p except=except | 〜をのぞいて
W i across the street from=across the street from | 〜の通りをはさんだ向かいに
K All of the students but one are wearing glasses. | この but は前置詞で「〜以外の」(= except)。
K If Sam hadn't told me about the test, I wouldn't have studied at all. | hadn't told … wouldn't have studied で、過去の事実と反対のことを表す。
M 短い発話の聞き取り。否定、除外、仮定法、比較の表現が、事実とどう結びつくかをつかむ。
Z 4,4,4,4,3,3,3,3
# k-l1-2 | 共通テスト | 第2問 対話とイラスト(1) | リスニング | 日常 | Short Dialogues with Pictures: Set 1
S 第2問(12点)。対話と、そのあとの問いを聞き、答えとして最も適切なイラストを選びます。音声は2回流れます。
A 問9 | 2
B Dad: Is this your bag, Emi? The big one with a star?
J 父: エミ、これは君のかばん? 星のついた、大きいの?
B Emi: Mine has a star, too, but it's smaller. And it has a long strap, so I can carry it on my shoulder.
J エミ: 私のにも星がついているけれど、もっと小さいの。それに、長いひもがついていて、肩にかけられるよ。
B Dad: Oh, I see it! It's under the table.
J 父: ああ、あった! テーブルの下だ。
B Question: Which is Emi's bag?
J 問い: エミのかばんはどれですか。
Q 図表 | 問9　父と娘が、かばんをさがしています。(問いは音声で流れます) | {{bag:small,star,strap}} | {{bag:big,star,strap}} // {{bag:small,star,handle}} // {{bag:big,star,handle}} | Mine has a star, too, but it's smaller. | big は**ほかの人**のかばん。星は共通なので、大きさとひもで決まります。
A 問10 | 2
B Woman: Where shall we sit? The front row is too close to the screen.
J 女性: どこにすわる? いちばん前の列は、スクリーンに近すぎるよね。
B Man: How about the back row? I like to see the whole screen.
J 男性: いちばん後ろの列はどう? スクリーン全体を見るのが好きなんだ。
B Woman: OK, but I may have to leave early, so I want to be near the door.
J 女性: いいけど、早めに出なければいけないかもしれないから、ドアの近くがいいな。
B Man: Then let's take that one, at the end on the right.
J 男性: じゃあ、あそこ、右端にしよう。
B Question: Where will they sit?
J 問い: 2人はどこにすわりますか。
Q 図表 | 問10　映画館で、2人が席を決めています。(問いは音声で流れます) | {{seat:2,2}} | {{seat:0,2}} // {{seat:2,1}} // {{seat:2,0}} | Then let's take that one, at the end on the right. | 前の列は却下、後ろの列に賛成、さらに**ドアの近く=右端**。提案が1つずつしぼられていきます。
A 問11 | 2
B Ken: I've put the title at the top of our poster. Does it look all right?
J ケン: ポスターの題名をいちばん上に置いたよ。これでいいかな。
B Lisa: Hmm, the photo should be the first thing people see. Can we move the title to the bottom?
J リサ: うーん、最初に目に入るのは写真の方がいいな。題名は下に移せる?
B Ken: Sure. And the photo? In the middle?
J ケン: もちろん。写真は? 真ん中?
B Lisa: Leave it on the left. We need space on the right for the date.
J リサ: 左のままにしておいて。右側には、日付を入れる場所が要るから。
B Question: What will the poster look like?
J 問い: ポスターはどのようになりますか。
Q 図表 | 問11　2人が、ポスターの配置を話し合っています。(問いは音声で流れます) | {{poster:bottom,left}} | {{poster:top,left}} // {{poster:bottom,middle}} // {{poster:top,middle}} | Can we move the title to the bottom? | 最初の at the top は、あとで**変更**されます。写真も「真ん中?」と聞かれて**左のまま**。最後の決定だけを残します。
W n strap=strap | (肩にかける)ひも
W n row=row | 列
K Leave it on the left. | leave A 〜「Aを〜のままにしておく」。
M 対話では、最初の案が、相手のひと言で変わる。最後に決まったことだけを、イラストに当てはめる。
Z 4,4,4
# k-l1-3 | 共通テスト | 第3問 対話と質問(1) | リスニング | 日常 | Dialogues and Questions: Set 1
S 第3問(18点)。対話を聞き、問いの答えとして最も適切なものを選びます。問いの英文は書かれています。音声は1回だけ流れます。
A 問12　生徒が、図書館で話しています。 | 1
B Student: Excuse me, I'd like to borrow this magazine.
J 生徒: すみません、この雑誌を借りたいのですが。
B Librarian: I'm sorry, but you can only read the new ones here. Last month's can be taken home.
J 司書: ごめんなさい、新しい号は館内でしか読めないんです。先月の号なら、持ち帰れますよ。
B Student: But the article I need is in this one. May I make a copy?
J 生徒: でも、必要な記事はこの号にあるんです。コピーしてもいいですか。
B Librarian: Of course. The machine is by the stairs. You'll need some coins.
J 司書: もちろん。機械は階段のそばです。硬貨が要りますよ。
Q 内容 | 問12　What will the student probably do next? | Go to the copy machine | Borrow last month's magazine // Read the article at home // Buy a new magazine | The machine is by the stairs. | borrow は**断られ**、make a copy が認められました。だめになった案と、通った案を分けます。
A 問13　友人どうしが、電話で話しています。 | 1
B Man: Are you still at the station? The concert starts in twenty minutes.
J 男性: まだ駅にいるの? コンサートは20分後に始まるよ。
B Woman: I know, but I left the tickets on the kitchen table. My brother is bringing them by bike.
J 女性: わかってる。でも、チケットを台所のテーブルに置いてきちゃったの。弟が自転車で持ってきてくれているところ。
B Man: Then I'll wait for you at the entrance. If you're late, they'll let us in after the first song.
J 男性: じゃあ、入り口で待ってるよ。遅れても、1曲目のあとに入れてくれるから。
B Woman: Thanks. Oh, here he comes!
J 女性: ありがとう。あ、来た!
Q 内容 | 問13　Why is the woman still at the station? | She is waiting for her brother. | She missed her train. // She is buying tickets. // She wants to hear another song. | My brother is bringing them by bike. | チケットは**買う**のではなく、忘れたものを弟が**届ける**。tickets という単語だけで選ばないこと。
A 問14　2人が、週末の予定を話しています。 | 1
B Woman: Did you decide what to do about the camping trip?
J 女性: キャンプのこと、どうするか決めた?
B Man: Well, it's going to rain on Saturday, so I thought about putting it off until next weekend.
J 男性: うん、土曜日は雨だそうだから、次の週末に延ばそうかと思ったんだ。
B Woman: But you've already paid for the place, haven't you?
J 女性: でも、場所代はもう払ったんでしょう?
B Man: Yes, and they won't give the money back. So we'll take a bigger tent and play cards inside.
J 男性: うん、お金は返してくれないって。だから、大きいテントを持っていって、中でトランプをするよ。
Q 内容 | 問14　What did the man decide to do? | Go camping as planned | Go camping next weekend // Stay at home and play cards // Ask for his money back | So we'll take a bigger tent and play cards inside. | I thought about 〜 は「考えた」だけ。**So** の後ろが結論です。トランプは**テントの中**でします。
A 問15　生徒と先生が話しています。 | 1
B Student: Ms. Hill, may I change the topic of my speech?
J 生徒: ヒル先生、スピーチのテーマを変えてもいいですか。
B Teacher: The contest is only a week away. What's wrong with the one about your grandmother's garden?
J 先生: コンテストまで、もう1週間しかないよ。おばあさんの庭の話の、どこがいけないの?
B Student: Nothing, but every time I practice it, I start to cry. She passed away in March.
J 生徒: いけないところはありません。でも、練習するたびに泣いてしまうんです。祖母は3月に亡くなったので。
B Teacher: I see. Then why don't you say that at the beginning? People will wait for you.
J 先生: そうだったの。それなら、最初にそのことを話したらどう? みんな、待ってくれるよ。
Q 内容 | 問15　What does the teacher suggest? | The student should keep the same topic. | The student should enter another contest. // The student should ask her grandmother for advice. // The student should practice in a garden. | Then why don't you say that at the beginning? | テーマを変えるのではなく、「最初に事情を話す」=**同じテーマのまま**。直接は言っていないことを、提案の中身から考えます。
A 問16　客が、店の人と話しています。 | 1
B Man: Hi. I bought this lamp here on Monday, but it doesn't turn on.
J 男性: こんにちは。月曜日にここでこのランプを買ったのですが、明かりがつかないんです。
B Clerk: Let me see. Oh, it needs a battery inside, even when it's plugged in.
J 店員: 見せてください。ああ、これは、コンセントにつないでいても、中に電池が要るんですよ。
B Man: Really? It doesn't say so on the box.
J 男性: 本当ですか。箱には書いていませんよ。
B Clerk: You're right, and I'm sorry about that. Here, take this one. No charge.
J 店員: おっしゃるとおりです。申しわけありません。どうぞ、これをお使いください。代金は要りません。
Q 内容 | 問16　What does the clerk give the man? | A battery | A new lamp // His money back // A different box | it needs a battery inside | 最後の **this one** が何を指すかを考えます。足りないのは電池。one は前に出た battery のことです。
A 問17　2人が、仕事について話しています。 | 1
B Woman: How's your new job at the zoo?
J 女性: 動物園の新しい仕事はどう?
B Man: I love it, though it isn't what I expected. I spend more time with visitors than with animals.
J 男性: とても気に入っているよ。思っていたのとはちがうけれどね。動物より、お客さんといる時間の方が長いんだ。
B Woman: Doesn't that make you sad?
J 女性: 残念じゃないの?
B Man: At first it did. But last week a little girl asked me forty questions about penguins. I've never had so much fun.
J 男性: 初めはね。でも先週、小さな女の子が、ペンギンについて40も質問してくれたんだ。あんなに楽しかったことはないよ。
Q 内容 | 問17　How does the man feel about his job now? | He enjoys talking with visitors. | He wants to work with penguins only. // He is sad because he rarely sees animals. // He is tired of answering questions. | I've never had so much fun. | **At first 〜. But …** で気持ちが変わります。never + so は「これほど〜だったことはない」=最高、の意味。
W i putting it off=put off | 延期する
W i passed away=pass away | 亡くなる
W i plugged in=plug in | コンセントにつなぐ
K I've never had so much fun. | 否定 + so で「今までで一番」。最上級の意味になる。
M 6つの短い対話。断られた案と通った案、初めの気持ちと今の気持ちを分けて聞く。
Z 3,3,3,3,3,3
# k-l1-4 | 共通テスト | 第4問 並べかえ・表・条件(1) | リスニング | 学校・留学 | Order, Table and Conditions: Set 1
S 第4問(12点)。A は、話に出てくる順に絵を並べる問題と、表の空所をうめる問題。B は、4人の話を聞いて、条件に合う人を選ぶ問題です。音声は1回だけ流れます。
A A 問18〜21　留学生が、毎朝の散歩について話しています。 | 1
B Every morning before school, I take a walk around my host family's town. I leave the house at half past five and go straight to the bakery, because the smell of bread wakes me up.
J 毎朝、学校の前に、ホストファミリーの町を散歩します。5時半に家を出て、まっすぐパン屋へ行きます。パンのにおいで目が覚めるからです。
B From there I used to cross the bridge, but it's closed this month, so I walk through the park instead. When I come out of the park, I can hear the bell of the old church, and I stop in front of it until it rings six times.
J そこからは、以前は橋を渡っていましたが、今月は通行止めなので、代わりに公園を通りぬけます。公園を出ると、古い教会の鐘が聞こえます。私はその前に立ち止まり、鐘が6回鳴るまで待ちます。
B My last stop is the station. I don't take a train. I just like to watch people running for one. Before the church, by the way, I always say good morning to a man who feeds the ducks at the pond.
J 最後に行くのは駅です。電車には乗りません。電車に乗ろうと走っている人を見るのが好きなだけです。ちなみに、教会の前には、いつも、池でアヒルにえさをやっている男の人に、おはようを言います。
T 順序 | 問18〜21　Choose four of the five pictures and put them in the order in which the speaker visits them. | {{icon:bakery}} // {{icon:park}} // {{icon:church}} // {{icon:station}} | {{icon:bridge}} | 順 | * | 橋は **used to 〜, but it's closed** で、今は通りません。1つだけ使わない絵がある形です。最後の by the way は、順番をもどす話ですが、池は選択肢にないので、あわてないこと。
A A 問22〜25　学園祭の案内を聞いて、表をうめます。 | 1
B Welcome to the International Food Day! We have four rooms this year, and each one has a different country and a different starting time. Please listen carefully, because there have been some changes.
J 国際フードデーへようこそ! 今年は4つの部屋があり、それぞれ国と開始時刻がちがいます。変更があるので、よく聞いてください。
B In Room 1, you can try Mexican food from ten o'clock. Room 2 was going to be Indian, but the Indian team needs a larger kitchen, so they will be in Room 4. Room 2 will be Turkish instead, and it opens at eleven.
J 1号室では、10時からメキシコ料理が食べられます。2号室はインド料理の予定でしたが、インドのチームには、もっと広い台所が必要なので、4号室に移ります。代わりに、2号室はトルコ料理で、11時に開きます。
B Room 3 is Korean, and it starts at the same time as Room 1. The Indian team will be ready one hour after the Turkish team. Enjoy your meal!
J 3号室は韓国料理で、1号室と同じ時刻に始まります。インドのチームは、トルコのチームの1時間後に準備ができます。どうぞ召し上がれ!
G International Food Day | Room;Country;Starting time | Room 1;Mexico;10:00 | Room 2;[1];11:00 | Room 3;Korea;[2] | Room 4;[3];[4]
J 国際フードデーの表。1号室 メキシコ 10時、2号室 [1] 11時、3号室 韓国 [2]、4号室 [3] [4]。
Q 表うめ | 問22　[1] | Turkey | India // Korea // 10:00 // 11:00 // 12:00 | Room 2 will be Turkish instead | **was going to be 〜, but** で、インドは4号室へ移ります。変更のあとだけを書きこみます。
Q 表うめ | 問23　[2] | 10:00 | India // Korea // Turkey // 11:00 // 12:00 | it starts at the same time as Room 1 | 時刻を直接言わず、「1号室と**同じ**」と言っています。表の1行目を見れば10時。
Q 表うめ | 問24　[3] | India | Korea // Turkey // 10:00 // 11:00 // 12:00 | they will be in Room 4 | 2号室の話の途中で、4号室のことが先に出てきます。聞こえた場所に、すぐ書きこむのがこつ。
Q 表うめ | 問25　[4] | 12:00 | India // Korea // Turkey // 10:00 // 11:00 | The Indian team will be ready one hour after the Turkish team. | トルコは11時、その**1時間後**。かんたんな計算が入ります。
A B 問26　夏の語学コースを選ぶために、4人の説明を聞きます。 | 1
B Ann: I went to a school by the sea. The classes were small, only eight people, and I stayed with a wonderful family. It was four weeks long, which was perfect for me.
J アン: 私は海辺の学校へ行きました。授業は8人だけの少人数で、すばらしい家庭に滞在しました。期間は4週間で、私にはちょうどよかったです。
B Ben: My course lasted two weeks. I lived with a host family and learned to cook. My only problem was that there were thirty students in each class, so I didn't speak much.
J ベン: ぼくのコースは2週間でした。ホストファミリーと暮らして、料理を習いました。唯一の問題は、1クラスに30人もいたことで、あまり話せませんでした。
B Cathy: I shared a room with two other students in the school building. We had ten people in class, and the two weeks went by so fast!
J キャシー: 私は、学校の建物の部屋に、ほかの2人の生徒と泊まりました。授業は10人で、2週間はあっという間でした!
B David: There were never more than twelve of us in class. The family I stayed with had three dogs. I wanted to stay longer than two weeks, but the course was over.
J デイビッド: 授業は、12人をこえることがありませんでした。滞在した家庭には、犬が3匹いました。2週間よりもっと長くいたかったけれど、コースは終わりでした。
G Your Conditions | Speaker;Small class (15 or fewer);Host family;Two weeks or shorter | Ann;;; | Ben;;; | Cathy;;; | David;;;
J 条件の表。少人数(15人以下)、ホームステイ、2週間以内。
Q 条件 | 問26　Which speaker's course meets all three conditions? | David | Ann // Ben // Cathy | There were never more than twelve of us in class. | アンは期間、ベンは人数、キャシーは宿泊が×。デイビッドの **never more than twelve** は「12人以下」。○×を表に書きながら聞きます。
W i by the way=by the way | ところで
W n pond=pond | 池
W i went by=go by | (時が)過ぎる
K I just like to watch people running for one. | watch + 人 + 〜ing「人が〜しているのを見る」。one = a train。
M 順序、表、条件の3つの型。言い直しや「〜と同じ」のような間接的な言い方に気をつけて、メモをとる。
Z 4,1,1,1,1,4
# k-l1-5 | 共通テスト | 第5問 講義 カフェの音(1) | リスニング | 科学・心理 | Lecture: The Right Amount of Noise
S 第5問(16点)。心理学の講義を聞いて、ワークシートをうめ、内容についての問いに答えます。続けて、講義のあとの話し合いを聞き、図と合わせて答えます。音声は1回だけ流れます。
A 問27〜32　講義 | 1
B Have you ever gone to a café to study, even though your own room was quiet? You are not alone. Today we will look at how noise affects the way we think. Most of us believe that silence is always best. The truth is a little more complicated.
J 自分の部屋は静かなのに、わざわざカフェに勉強しに行ったことはありませんか。あなただけではありません。今日は、音が私たちの考え方にどう影響するかを見ていきます。私たちの多くは、静かなのがいつもいちばんよいと信じています。真実は、もう少し複雑です。
B In 2012, a group of researchers published a famous study. They asked people to do creative tasks, for example, to think of new uses for an everyday object such as a brick. Some people worked in a quiet place, some with a medium level of noise, about as loud as a busy café, and some with a high level, like a street with heavy traffic. Which group had the most creative ideas? It was the middle group. The researchers think that a little noise makes it slightly harder to concentrate, and this pushes the mind to think in a wider, freer way. When the noise becomes too loud, however, we cannot think well at all.
J 2012年、ある研究グループが、有名な研究を発表しました。彼らは人々に、創造的な課題、たとえば、れんがのような身近な物の新しい使い道を考える課題をしてもらいました。静かな場所で取り組んだ人、にぎやかなカフェほどの、中くらいの音の中で取り組んだ人、交通量の多い通りのような、大きな音の中で取り組んだ人がいました。最も創造的な考えを出したのは、どのグループでしょうか。真ん中のグループでした。研究者たちは、少しの音は集中をわずかに難しくし、それが心を、より広く自由な考え方へ押しやるのだと考えています。しかし、音が大きすぎると、まったくうまく考えられなくなります。
B This does not mean that you should always study in a café. For tasks that need careful attention, such as checking a long list of numbers or learning new words, quiet is still better. And the kind of sound matters, too. Human voices that we can understand are the worst, because our brain cannot stop following the meaning. This is why one person talking on the phone near you is more annoying than twenty people talking at the same time.
J これは、いつもカフェで勉強すべきだという意味ではありません。長い数字の一覧を確かめたり、新しい単語を覚えたりするような、注意深さが必要な課題では、やはり静かな方がよいのです。そして、音の種類も大切です。意味のわかる人の声は、最もよくありません。脳が、意味を追うのをやめられないからです。だから、近くで電話をしている1人の方が、同時に話している20人よりも気になるのです。
B So what should we do? Choose your place according to your task. When you need new ideas, go somewhere with a gentle noise. When you need to be exact, close the door. And if you cannot find a quiet room, choose a sound without words, such as rain. The question is not "Is noise good or bad?" but "What am I going to do now?"
J では、どうすればよいのでしょう。課題に合わせて、場所を選ぶことです。新しい考えが必要なときは、おだやかな音のある所へ行く。正確さが必要なときは、扉を閉める。静かな部屋が見つからなければ、雨の音のような、言葉のない音を選ぶ。問いは「音はよいか悪いか」ではなく、「私は今から何をするのか」なのです。
G Worksheet: Noise and Thinking | Topic;Notes | 2012 study;The most creative group worked with [1]. | Task: finding new ideas;best place: [2] | Task: learning words;best place: [3] | Most annoying sound;[4] | If no quiet room;use [5]
J ワークシート。2012年の研究(最も創造的だったのは[1]の中のグループ)、新しい考えを出す課題([2]がよい)、単語を覚える課題([3]がよい)、最も気になる音([4])、静かな部屋がないとき([5]を使う)。
Q 空所 | 問27　[1] | a medium level of noise | no noise at all // a high level of noise // different kinds of music | It was the middle group. | middle が何を指すかは、**その前の3つの説明**に戻らないとわかりません。静か・中くらい・大きい、の順をメモしておきます。
Q 空所 | 問28　[2] | a lively café | a silent library // a street with heavy traffic // a room with one person on the phone | go somewhere with a gentle noise | gentle noise → 講義の最初の例で言えば、にぎやかな**カフェ**ほどの音。具体例への言いかえです。
Q 空所 | 問29　[3] | a quiet room | a lively café // a busy station // a room with the news on TV | quiet is still better | **still** better「それでもやはり静かな方がよい」。創造的な課題とは反対の結論です。
Q 空所 | 問30　[4] | one voice that we can understand | many voices at the same time // the sound of rain // music that we have never heard before | Human voices that we can understand are the worst | 1人の電話が20人の話し声より気になる、という**意外な比較**が、選択肢に使われています。
Q 空所 | 問31　[5] | a sound without any words | a recording of a lecture // songs in your own language // a conversation between friends | choose a sound without words, such as rain | 講義・歌・会話は、どれも**言葉**をふくみます。反対のものを選べば答えになります。
Q 主旨 | 問32　Which statement agrees with the lecture? | The best level of noise depends on what we are doing. | Silence is always the best condition for our brain. // People who study in cafés get better grades than others. // Loud noise helps us to think more freely. | Choose your place according to your task. | **according to**(〜に合わせて)→ **depends on**(〜による)。成績の話は、講義に出てきません。
A 問33　講義のあとの話し合い | 1
B Rina: I was surprised by the lecture. Look at this graph. It shows where the students at our college do different kinds of work.
J リナ: 講義にはおどろいたな。このグラフを見て。私たちの大学の学生が、いろいろな課題を、どこでしているかを表しているの。
B Joe: Let's see. More than half of them write essays in the library. But writing an essay needs new ideas, doesn't it?
J ジョー: どれどれ。半分以上が、図書館で小論文を書いているね。でも、小論文を書くには、新しい考えが必要だよね。
B Rina: At the beginning, yes. So maybe we should plan it in a café, and then move to the library to check the spelling and the numbers.
J リナ: 最初はね。だから、カフェで構想を練って、それから図書館へ移って、つづりや数字を確かめるのがいいのかも。
B Joe: That makes sense. One task can have two different parts.
J ジョー: なるほど。1つの課題にも、ちがう2つの部分があるんだね。
C bar | Where Students Write Their Essays | % of students | Library:54;Own room:27;Café:12;Other:7
J 学生が小論文を書く場所(%)。図書館 54、自分の部屋 27、カフェ 12、その他 7。
Q 資料と講義 | 問33　Which is supported by both the lecture and the graph? | Many students may be missing a chance to get creative ideas when they begin an essay. | Most students choose the best place for every part of an essay. // Students who write in their own rooms are more creative than others. // The café is the most popular place for writing because it has a gentle noise and good drinks. | More than half of them write essays in the library. | 講義(新しい考えには**おだやかな音**)と、グラフ(静かな図書館が54%、カフェは12%)を**合わせる**と言えることを選びます。カフェは人気の場所ではありません。
W a complicated=complicated | 複雑な
W v published=publish | 発表する
W i such as=such as | 〜のような
W a annoying=annoying | うっとうしい
W i according to=according to | 〜に合わせて
K The question is not "Is noise good or bad?" but "What am I going to do now?" | **not A but B**「AではなくB」。講義の最後の結論によく使われる。
M 少しの音は創造的な課題を助けるが、注意深さの要る課題には静けさがよい。大切なのは、課題に合わせて場所を選ぶことだ。
Z 3,2,2,2,2,2,3
# k-l1-6 | 共通テスト | 第6問 対話と討論(1) | リスニング | 学校・社会 | Dialogue and Discussion: Set 1
S 第6問(14点)。A は2人の対話、B は4人の会話です。それぞれの意見を整理しながら聞きます。音声は1回だけ流れます。
A A 問34・35　Maya と Luke が、紙の辞書について話しています。 | 1
B Luke: Maya, is that a paper dictionary? I haven't seen one since elementary school.
J ルーク: マヤ、それ、紙の辞書? 小学校のとき以来、見ていないよ。
B Maya: It was my mother's. I know a phone is faster. But when I look up one word here, I end up reading three others.
J マヤ: 母のだったの。携帯電話の方が速いのはわかってる。でも、これで1つの単語を引くと、結局、ほかの3つも読んでしまうの。
B Luke: Isn't that a waste of time?
J ルーク: それって、時間の無駄じゃない?
B Maya: That's what I thought at first. But I remember those words better, because I found them by myself.
J マヤ: 私も初めはそう思った。でも、自分で見つけたから、そういう単語の方がよく覚えているの。
B Luke: Hmm. When I'm reading a story, though, I don't want to stop for long. I need the meaning right away.
J ルーク: うーん。でも、物語を読んでいるときは、長く止まりたくないな。すぐに意味が知りたい。
B Maya: That's fair. I use my phone on the train, too. This one weighs more than my lunch.
J マヤ: それはそうね。私も、電車の中では携帯電話を使うの。これ、お弁当より重いから。
B Luke: So you use both. Maybe I could try yours when I'm studying at my desk, not when I'm reading for fun.
J ルーク: じゃあ、両方使うんだね。ぼくも、楽しみで読むときじゃなくて、机で勉強するときに、君のを使ってみようかな。
B Maya: Sure. I'll leave it here this afternoon.
J マヤ: もちろん。午後はここに置いておくね。
Q 意見 | 問34　What is Maya's main point about her paper dictionary? | It leads her to words that she did not plan to look up. | It is faster than a phone when she looks up three words. // It is easy to carry on the train. // It has more words than a phone. | when I look up one word here, I end up reading three others | **end up 〜ing**「結局〜してしまう」。速さと重さでは、携帯電話の方がよいと**認めて**います。
Q 結論 | 問35　What does Luke decide in the end? | He will use a paper dictionary when he studies at his desk. | He will stop using his phone to look up words. // He will buy the same dictionary as Maya's. // He will use a paper dictionary when he reads stories for fun. | Maybe I could try yours when I'm studying at my desk | **when 〜, not when …** で場面を分けています。物語を読むときは、今までどおり携帯電話です。
A B 問36・37　4人の学生が、学校の自動販売機について話しています。 | 1
B Nina: Did you hear? The school may take away all the drink machines next year.
J ニーナ: 聞いた? 学校が、来年、飲み物の自動販売機を全部なくすかもしれないんだって。
B Omar: Why? I buy something almost every day.
J オマル: どうして? ぼくは、ほとんど毎日買っているよ。
B Nina: Because of plastic bottles. I think it's a good idea. I've carried my own bottle for two years, and I'll go on doing that whatever happens.
J ニーナ: ペットボトルのせい。私は、いい考えだと思う。もう2年、自分の水筒を持ち歩いていて、何があってもそれは続けるつもり。
B Paul: I'm not so sure. Look at this. Most of our bottles are already recycled. Taking the machines away won't change much.
J ポール: ぼくはどうかな。これを見て。うちの学校のペットボトルは、ほとんどがもうリサイクルされている。機械をなくしても、あまり変わらないよ。
B Sara: But recycling uses energy, too, Paul. It's better not to make the bottle in the first place.
J サラ: でも、リサイクルにもエネルギーが要るよ、ポール。そもそも、ボトルを作らない方がいいの。
B Omar: What about hot days? Someone could get sick without water.
J オマル: 暑い日はどうするの? 水がなくて、具合が悪くなる人がいるかもしれない。
B Sara: The school is planning to put in three water stations. They're free. I've decided to buy a bottle this weekend and use them.
J サラ: 学校は、給水機を3台置く計画なの。無料だよ。私は、今週末に水筒を買って、それを使うことに決めた。
B Omar: Free? That changes everything! I spend a lot of money on tea every month. I'll bring a bottle, too.
J オマル: 無料? それなら話は別だ! ぼくは毎月、お茶にたくさんお金を使っているんだ。ぼくも水筒を持ってくるよ。
B Paul: Well, I'll keep buying mine at the shop across the street. I like cold coffee, and I always put the can in the right box.
J ポール: まあ、ぼくは、通りの向かいの店で買い続けるよ。冷たいコーヒーが好きだし、缶はいつも、正しい箱に入れているからね。
Q 人数 | 問36　How many of the four students are going to bring their own bottles next year? | 3 | 1 // 2 // 4 | I'll bring a bottle, too. | ニーナ(続ける)、サラ(買うと決めた)、オマル(無料と聞いて変えた)の3人。ポールは店で買い続けます。**最後の考え**で数えます。
Q 図表の根拠 | 問37　Which chart best supports Paul's opinion? | {{chart:Bottles at Our School (%)~Recycled=86~Not recycled=14}} | {{chart:Reasons for Buying Drinks (%)~Forgot a bottle=61~Like the taste=39}} // {{chart:Energy Used per Bottle~New=100~Recycled=40}} // {{chart:Students Who Carry a Bottle (%)~Last year=35~This year=48}} | Most of our bottles are already recycled. | ポールの意見は「**ほとんどがもうリサイクルされている**」。エネルギーの図は、反論した**サラ**の話です。だれの意見かを取りちがえないように。
W i end up=end up 〜ing | 結局〜することになる
W i in the first place=in the first place | そもそも
W i take away=take away | 取り去る
K I'll go on doing that whatever happens. | **whatever happens**「何が起ころうとも」。譲歩を表す。
M 紙の辞書と自動販売機について、意見を聞き分ける。相手の話を聞いて考えを変えた人に注意し、最後の立場で判断する。
Z 3,3,4,4
# k-l2-1 | 共通テスト | 第1問 短い発話(2) | リスニング | 日常 | Short Sentences: Set 2
S 第1問(28点)。A(問1〜4)は、英語の内容に最も近い文を選びます。B(問5〜8)は、内容に合うイラストを選びます。音声は2回流れます。
A A 問1 | 2
B You don't have to bring any food tomorrow. I've made enough for both of us.
J 明日は、食べ物を持ってこなくていいよ。2人分、作ってあるから。
Q 内容 | 問1　Choose the sentence closest in meaning to what you hear. | The speaker will bring food for two people. | The speaker does not want to eat tomorrow. // The listener must not eat any food. // The listener has made too much food. | I've made enough for both of us. | **don't have to** は「しなくてよい」。must not(してはいけない)と取りちがえないこと。
A A 問2 | 2
B It took me twice as long to write this report as I had planned.
J このレポートを書くのに、予定の2倍の時間がかかったよ。
Q 内容 | 問2　Choose the sentence closest in meaning to what you hear. | Writing the report needed more time than expected. | The report was twice as long as the other one. // The speaker wrote the report two times. // The speaker finished the report earlier than planned. | It took me twice as long to write this report as I had planned. | long は、レポートの**長さ**ではなく**時間**。It took me 〜 to … の形で判断します。
A A 問3 | 2
B I wish I had listened to you and taken an earlier train.
J 君の言うことを聞いて、もっと早い電車に乗ればよかった。
Q 内容 | 問3　Choose the sentence closest in meaning to what you hear. | The speaker did not take an earlier train. | The speaker took the train that you suggested. // The speaker is happy to be on an early train. // The speaker could not hear what you said. | I wish I had listened to you and taken an earlier train. | **I wish + had + 過去分詞**は、しなかったことへの後悔。実際には「聞かなかった」「乗らなかった」。
A A 問4 | 2
B Kate used to be afraid of dogs, but now she has two of them.
J ケイトは以前は犬がこわかったが、今では2匹飼っている。
Q 内容 | 問4　Choose the sentence closest in meaning to what you hear. | Kate is not afraid of dogs any more. | Kate has never liked dogs. // Kate is used to losing her dogs. // Kate had two dogs when she was a child. | Kate used to be afraid of dogs, but now she has two of them. | **used to + 動詞の原形**は「以前は〜だった(今はちがう)」。
A B 問5 | 2
B There are only three pieces of pizza left.
J ピザは、あと3切れしか残っていない。
Q 図表 | 問5　Which picture matches what you hear? | {{pizza:3}} | {{pizza:5}} // {{pizza:8}} // {{pizza:1}} | There are only three pieces of pizza left. | **left** は「残っている」。食べた数(5切れ)ではなく、残りの数です。
A B 問6 | 2
B It'll stop raining before noon, but it won't be sunny until the evening.
J 雨は昼前にやむが、夕方までは晴れないだろう。
Q 図表 | 問6　Which forecast matches what you hear? | {{wx:rain,cloud,sun}} | {{wx:rain,sun,sun}} // {{wx:rain,sun,cloud}} // {{wx:cloud,rain,sun}} | it won't be sunny until the evening | **not 〜 until …** は「…になって初めて〜」。昼はくもり、夕方に晴れます。
A B 問7 | 2
B Leo is taller than his mother now, but he still isn't as tall as his father.
J レオは、今では母より背が高いが、まだ父ほど高くはない。
Q 図表 | 問7　Which picture shows the family? | {{tall:1,2,3}} | {{tall:2,1,3}} // {{tall:1,3,2}} // {{tall:2,3,2}} | he still isn't as tall as his father | 母 < レオ < 父。**not as tall as** は「〜ほど高くない」=父の方が高い、です。
A B 問8 | 2
B Could you put the books on the top shelf and the plant right below them?
J 本をいちばん上の棚に、植木をそのすぐ下に置いてくれる?
Q 図表 | 問8　What will the shelf look like? | {{shelf:books,plant,none}} | {{shelf:plant,books,none}} // {{shelf:books,none,plant}} // {{shelf:none,books,plant}} | the plant right below them | **right below** は「すぐ下」。1段空けてはいけません。them は books です。
W i don't have to=don't have to do | 〜しなくてよい
W i used to=used to do | 以前は〜だった
W a left=left | 残っている
K it won't be sunny until the evening | **not A until B**「BまでAない」→「Bになって初めてAする」。
K I wish I had listened to you | I wish + 過去完了。過去にしなかったことを悔やむ。
M 短い発話の聞き取り。「残り」「〜になって初めて」「〜ほどではない」を、絵や事実に正しく置きかえる。
Z 4,4,4,4,3,3,3,3
# k-l2-2 | 共通テスト | 第2問 対話とイラスト(2) | リスニング | 日常 | Short Dialogues with Pictures: Set 2
S 第2問(12点)。対話と、そのあとの問いを聞き、答えとして最も適切なイラストを選びます。音声は2回流れます。
A 問9 | 2
B Clerk: Which cake would you like for the party? We have one, two, or three layers.
J 店員: パーティーのケーキは、どれになさいますか。1段、2段、3段があります。
B Woman: There'll be ten of us, so one isn't enough, and three would be too much.
J 女性: 10人なので、1段では足りないし、3段では多すぎますね。
B Clerk: And would you like candles or berries on top?
J 店員: 上には、ろうそくといちごの、どちらをのせましょうか。
B Woman: It isn't a birthday, so no candles, please.
J 女性: 誕生日ではないので、ろうそくはなしで。
B Question: Which cake will the woman buy?
J 問い: 女性は、どのケーキを買いますか。
Q 図表 | 問9　女性が、ケーキを注文しています。(問いは音声で流れます) | {{cake:2,berry}} | {{cake:2,candle}} // {{cake:3,berry}} // {{cake:1,berry}} | so one isn't enough, and three would be too much | 数を直接は言わず、1と3を**消して**2を残します。ろうそくも no で消えるので、いちご。
A 問10 | 2
B Man: How many people came to our art show this week?
J 男性: 今週、ぼくたちの美術展に、何人来たの?
B Woman: Monday was slow, but the number grew every day until Wednesday.
J 女性: 月曜日は少なかったけれど、水曜日までは毎日増えたの。
B Man: And Thursday? It rained all day.
J 男性: 木曜日は? 1日じゅう雨だったよね。
B Woman: Right. It was even worse than Monday.
J 女性: そう。月曜日よりも、もっと少なかった。
B Question: Which graph shows the number of visitors?
J 問い: 来場者数を示しているのは、どのグラフですか。
Q 図表 | 問10　2人が、美術展の来場者数について話しています。(問いは音声で流れます) | {{bars:2,3,4,1}} | {{bars:1,2,3,4}} // {{bars:2,3,4,3}} // {{bars:1,3,4,2}} | It was even worse than Monday. | 水曜日まで増えて、木曜日に下がる。さらに木曜日は**月曜日より**少ない、という2つの条件で決まります。
A 問11 | 2
B Boy: The movie starts at seven fifteen. Shall we meet at seven?
J 男の子: 映画は7時15分に始まるよ。7時に会おうか。
B Girl: I'd like to eat something first. Can we make it an hour earlier?
J 女の子: 先に何か食べたいな。1時間早くできる?
B Boy: I have practice until six. I can be there half an hour after that.
J 男の子: 6時まで練習があるんだ。その30分後なら行けるよ。
B Girl: That'll be fine. We can have a quick sandwich.
J 女の子: それで大丈夫。サンドイッチを急いで食べよう。
B Question: What time will they meet?
J 問い: 2人は何時に会いますか。
Q 図表 | 問11　2人が、待ち合わせの時刻を決めています。(問いは音声で流れます) | {{clock:6,30}} | {{clock:6,0}} // {{clock:7,0}} // {{clock:7,15}} | I can be there half an hour after that. | 7時 → 1時間早く(6時)→ 練習が**6時まで**なので、その30分後。**that** が何時を指すかがかぎです。
W n layers=layer | 層、段
W i make it=make it 〜 | 時刻を〜にする
K three would be too much | would は「もし3段にしたら」という仮定の気持ちをふくむ。
M 数や時刻を直接言わず、「足りない」「その30分後」のように言う。候補を消したり、足し引きしたりして答えを出す。
Z 4,4,4
# k-l2-3 | 共通テスト | 第3問 対話と質問(2) | リスニング | 日常 | Dialogues and Questions: Set 2
S 第3問(18点)。対話を聞き、問いの答えとして最も適切なものを選びます。問いの英文は書かれています。音声は1回だけ流れます。
A 問12　旅行者が、駅で話しています。 | 1
B Traveler: Does this train go to the airport?
J 旅行者: この電車は、空港へ行きますか。
B Officer: It does, but it stops everywhere. The express leaves ten minutes later and gets there first.
J 駅員: 行きますが、各駅に止まります。急行は10分あとに出て、先に着きますよ。
B Traveler: Do I need a different ticket?
J 旅行者: 別の切符が要りますか。
B Officer: Yes, it's five dollars more. You can pay on the train.
J 駅員: ええ、5ドル高くなります。車内で払えますよ。
B Traveler: My flight isn't until three. I'll save the money.
J 旅行者: 飛行機は3時なんです。お金を節約することにします。
Q 内容 | 問12　What will the traveler do? | Take the train that stops at every station | Wait for the express train that leaves later // Buy a ticket for a later flight // Pay five dollars on the train | I'll save the money. | 「お金を節約する」=**高い急行には乗らない**。決めたことを、理由の形で間接的に言っています。
A 問13　姉と弟が、家で話しています。 | 1
B Brother: Something smells strange. Are you cooking?
J 弟: 何か、変なにおいがする。料理してるの?
B Sister: I was making soup, but then Grandma called, and we talked for half an hour.
J 姉: スープを作っていたんだけど、おばあちゃんから電話が来て、30分話しちゃったの。
B Brother: Oh, no. Is the pot all right?
J 弟: うわあ。お鍋は大丈夫?
B Sister: The pot is black, but I turned off the gas in time. Can you open the windows while I go and buy some noodles?
J 姉: お鍋は真っ黒だけど、火は間に合って消した。めんを買ってくるから、その間に窓を開けてくれる?
Q 内容 | 問13　What happened? | The sister burned the soup during a phone call. | The brother forgot to turn off the gas in the kitchen. // Their grandmother came to cook for them. // The noodles were too old to eat. | I was making soup, but then Grandma called, and we talked for half an hour. | burn という語は出てきません。変なにおい・30分の電話・黒い鍋を**つなげて**推測します。
A 問14　2人が、大学のクラブについて話しています。 | 1
B Man: Are you going to join the tennis club again this year?
J 男性: 今年もテニス部に入るの?
B Woman: I'd love to, but my doctor told me not to run until summer.
J 女性: 入りたいんだけど、夏までは走らないようにって、お医者さんに言われたの。
B Man: That's too bad. The photography club is looking for members. You just walk around the town.
J 男性: 残念だね。写真部が部員をさがしているよ。町を歩きまわるだけだし。
B Woman: Walking is fine. But I don't have a good camera.
J 女性: 歩くのは大丈夫。でも、いいカメラを持っていないの。
B Man: They lend you one.
J 男性: 貸してくれるよ。
B Woman: Really? Then there's no reason not to try!
J 女性: 本当? それなら、やってみない理由はないね!
Q 内容 | 問14　What will the woman probably do? | Join the photography club | Buy a good camera // Play tennis with the man // Stop walking until summer | Then there's no reason not to try! | **no reason not to 〜** は二重の否定で「やる」。心配(カメラ)が They lend you one. で消えました。
A 問15　客が、ホテルの受付で話しています。 | 1
B Guest: Excuse me, my room is next to the elevator, and I couldn't sleep last night.
J 客: すみません、部屋がエレベーターのとなりで、昨夜は眠れませんでした。
B Clerk: I'm very sorry. We have a quiet room on the second floor, but it has no view of the lake.
J 受付: たいへん申しわけありません。2階に静かな部屋がありますが、湖は見えません。
B Guest: I'm out all day, so I don't mind. Is it the same price?
J 客: 1日じゅう外に出ているので、かまいません。料金は同じですか。
B Clerk: It's cheaper, in fact. I'll have someone carry your bags.
J 受付: 実は、お安くなります。お荷物は、係の者に運ばせます。
Q 内容 | 問15　What is true about the guest? | He will move to a room without a lake view. | He will pay more for a quiet room on a higher floor. // He will carry his bags by himself. // He will stay near the elevator. | I'm out all day, so I don't mind. | I don't mind で、**湖が見えないことを受け入れた**とわかります。have someone carry は「だれかに運ばせる」。
A 問16　2人の生徒が、発表の準備をしています。 | 1
B Girl: We have five minutes for our presentation, and we've got twelve slides.
J 女子: 発表の時間は5分なのに、スライドが12枚もあるよ。
B Boy: Should we speak faster?
J 男子: もっと速く話そうか。
B Girl: Then nobody will understand us. Which ones can we lose?
J 女子: それじゃ、だれにもわかってもらえないよ。どれをなくせる?
B Boy: The history part is long. But the graphs are important.
J 男子: 歴史の部分が長いね。でも、グラフは大事だよ。
B Girl: I agree. Let's put the history on a sheet of paper and hand it out.
J 女子: 賛成。歴史は紙にのせて、配ろう。
Q 内容 | 問16　How will they solve their problem? | By taking some slides out of the presentation | By practicing until they can speak much faster // By asking for more time // By drawing better graphs | Let's put the history on a sheet of paper and hand it out. | lose(なくす)→ take out。「速く話す」はすぐに**否定**されています。
A 問17　夫婦が、引っ越しについて話しています。 | 1
B Wife: I liked the apartment near the river. It was so bright.
J 妻: 川の近くの部屋、気に入ったな。とても明るかった。
B Husband: Me, too. But remember what the neighbor said? The street was under water two years ago.
J 夫: ぼくもだよ。でも、近所の人が言ったことを覚えてる? 2年前、あの通りは水につかったんだよ。
B Wife: The one on the hill is darker, and it's farther from my office.
J 妻: 丘の上のは、もっと暗いし、私の会社から遠いの。
B Husband: I know. But I would worry every time it rained.
J 夫: わかってる。でも、雨が降るたびに心配することになるよ。
B Wife: You're right. We can buy more lamps, but we can't move a river.
J 妻: そうね。明かりは買い足せるけれど、川は動かせないものね。
Q 内容 | 問17　Why will they choose the apartment on the hill? | Because it is safer | Because it is brighter // Because it is closer to the office // Because it is cheaper | we can't move a river | 明るさも距離も、丘の上の方が**不利**。それでも選ぶ理由は、水害の心配がないことです。安いとは言っていません。
W n express=express | 急行
W i in time=in time | 間に合って
W i hand it out=hand out | 配る
K Then there's no reason not to try! | **no reason not to 〜**「〜しない理由がない」。not が2つで、強い肯定になる。
K I'll have someone carry your bags. | **have + 人 + 動詞の原形**「(人)に〜してもらう、させる」。
M 6つの短い対話。決めたことや出来事を、直接言わずに、理由やたとえで伝える言い方を読みとる。
Z 3,3,3,3,3,3
# k-l2-4 | 共通テスト | 第4問 並べかえ・表・条件(2) | リスニング | 日常・学校 | Order, Table and Conditions: Set 2
S 第4問(12点)。A は、出来事の順に絵を並べる問題と、表の空所をうめる問題。B は、4人の話を聞いて、条件に合う人を選ぶ問題です。音声は1回だけ流れます。
A A 問18〜21　友人が、きのうの出来事を話しています。 | 1
B Yesterday was my sister's birthday, and everything went wrong. I planned to take her present to her by train. But when I got to the station, all the trains had stopped because of the wind.
J きのうは姉の誕生日だったのに、何もかもうまくいかなかったんだ。電車でプレゼントを届けるつもりだった。ところが、駅に着いたら、風のせいで、電車が全部止まっていたんだ。
B So I went back home and got on my bicycle. Halfway there, it started to rain, and I had to stop and open my umbrella. Before that, I had been so careful to keep the box dry!
J それで家に戻って、自転車に乗った。途中で雨が降りだして、止まって傘を開かなければならなかった。それまでは、箱をぬらさないように、あんなに気をつけていたのに!
B When I finally arrived, my sister laughed and made me a cup of hot tea. Only after I had drunk it did I remember the present. She opened it, and it was, of course, a raincoat.
J やっと着いたら、姉は笑って、温かいお茶をいれてくれた。飲み終わって初めて、プレゼントのことを思い出した。姉が開けると、それは、なんと、レインコートだったんだ。
T 順序 | 問18〜21　Choose four of the five pictures and put them in the order in which the speaker used or gave them. | {{icon:bike}} // {{icon:umbrella}} // {{icon:cup}} // {{icon:gift}} | {{icon:train}} | 順 | * | 電車は**止まっていて乗れなかった**ので使いません。最初に出てきた present を渡すのは、最後です。**Only after 〜 did I …**「〜して初めて」が、順番を決める手がかり。
A A 問22〜25　図書館の利用案内を聞いて、表をうめます。 | 1
B Thank you for joining our library tour. Let me explain how long you can keep each kind of item. Books can be borrowed for three weeks. If nobody else is waiting for them, you may keep them for one more week.
J 図書館見学にご参加いただき、ありがとうございます。それぞれの資料を、どのくらい借りられるかを説明します。本は3週間借りられます。ほかに待っている人がいなければ、もう1週間、借りていてかまいません。
B Magazines are different. You can have them for only one week, because many people want to read them. DVDs used to be the same as magazines, but from this month you can keep them for twice as long.
J 雑誌はちがいます。読みたい人が多いので、1週間だけです。DVDは、以前は雑誌と同じでしたが、今月から、その2倍の期間、借りられるようになりました。
B Finally, computers cannot leave the building, but you may use one for three hours a day. The late fee is ten cents a day for books and magazines, and one dollar for DVDs.
J 最後に、コンピューターは館外に持ち出せませんが、1日に3時間まで使えます。返すのが遅れたときの料金は、本と雑誌が1日10セント、DVDは1ドルです。
G Library Guide | Item;How long;Late fee per day | Books;3 weeks (+[1]);10 cents | Magazines;1 week;[2] | DVDs;[3];1 dollar | Computers;[4] a day, in the library;none
J 図書館の案内。本 3週間(+[1])・10セント、雑誌 1週間・[2]、DVD [3]・1ドル、コンピューター 館内で1日[4]・なし。
Q 表うめ | 問22　[1] | 1 week | 2 weeks // 3 weeks // 3 hours // 10 cents // 1 dollar | you may keep them for one more week | 3週間のあとに**延長できる**期間。合計の4週間ではありません。
Q 表うめ | 問23　[2] | 10 cents | 1 week // 2 weeks // 3 weeks // 3 hours // 1 dollar | The late fee is ten cents a day for books and magazines | 雑誌の料金は、雑誌の説明のところではなく、**最後にまとめて**言われます。空欄のまま待つのがこつ。
Q 表うめ | 問24　[3] | 2 weeks | 1 week // 3 weeks // 3 hours // 10 cents // 1 dollar | from this month you can keep them for twice as long | 雑誌(1週間)の**2倍**なので2週間。used to は、以前の話です。
Q 表うめ | 問25　[4] | 3 hours | 1 week // 2 weeks // 3 weeks // 10 cents // 1 dollar | you may use one for three hours a day | three という数だけで3 weeks を選ばないこと。**単位**まで聞きます。
A B 問26　部活動の合宿の場所を選ぶために、4人の話を聞きます。 | 1
B Eri: I recommend the Green Hotel. It costs only forty dollars a night, and it has a big gym. You need to take a bus for an hour from the station, but the view is great.
J エリ: グリーンホテルを勧めます。1泊たったの40ドルで、大きな体育館があります。駅からバスで1時間かかりますが、ながめはすばらしいです。
B Finn: My choice is the Lake House. It's a five-minute walk from the station. There's no gym, but you can run around the lake. It's thirty-five dollars.
J フィン: ぼくのお勧めは、レイクハウスです。駅から歩いて5分です。体育館はありませんが、湖のまわりを走れます。35ドルです。
B Gina: How about the Youth Center? You can walk there from the station in ten minutes. It's an old building, but you can use the gym all day, and it's forty-five dollars with breakfast.
J ジーナ: ユースセンターはどうでしょう。駅から歩いて10分です。古い建物ですが、体育館は1日じゅう使えて、朝食つきで45ドルです。
B Hiro: The Star Hotel is right in front of the station, and its gym is new. It's usually fifty dollars, but in August it goes up to seventy.
J ヒロ: スターホテルは駅の目の前で、体育館は新しいです。ふだんは50ドルですが、8月には70ドルに上がります。
G Your Conditions (August) | Speaker;50 dollars or less;Has a gym;Within 15 minutes of the station | Eri;;; | Finn;;; | Gina;;; | Hiro;;;
J 条件の表(8月)。50ドル以下、体育館がある、駅から15分以内。
Q 条件 | 問26　You will stay in August. Which speaker's place meets all three conditions? | Gina | Eri // Finn // Hiro | You can walk there from the station in ten minutes. | ヒロの宿は、ふだんは50ドルでも**8月は70ドル**。エリは駅から遠く、フィンは体育館がありません。「古い」は条件に関係ないので、気にしないこと。
W i went wrong=go wrong | うまくいかない
W d halfway=halfway | 途中で
W n fee=fee | 料金
W v recommend=recommend | 勧める
K Only after I had drunk it did I remember the present. | **Only + 時の表現**が文頭に来て、did I remember と倒置。「〜して初めて」。
M 順序、表、条件の3つの型。「〜の2倍」「8月には」のような、あとから加わる条件を聞きもらさない。
Z 4,1,1,1,1,4
# k-l2-5 | 共通テスト | 第5問 講義 種の倉庫(2) | リスニング | 科学・環境 | Lecture: A Bank for Seeds
S 第5問(16点)。環境学の講義を聞いて、ワークシートをうめ、内容についての問いに答えます。続けて、講義のあとの話し合いを聞き、図と合わせて答えます。音声は1回だけ流れます。
A 問27〜32　講義 | 1
B What would you put in a bank if you wanted to protect the future of the world? Money? Gold? On an island in the far north of Norway, there is a bank that keeps something quite different: seeds. It was opened in 2008, deep inside a mountain, and it holds more than one million seed samples from almost every country.
J 世界の未来を守りたいとしたら、銀行に何を預けますか。お金ですか。金ですか。ノルウェーのはるか北の島に、まったくちがうものを保管する銀行があります。種です。2008年に、山の奥深くに開かれ、ほとんどすべての国から集まった、100万点をこえる種の見本を保管しています。
B Why do we need it? Today, most of the food in the world comes from a small number of plants, and farmers often choose the same few varieties because they grow fast and sell well. This is efficient, but it is also dangerous. If a new disease attacks one variety, a whole harvest may be lost. Old varieties may taste strange or grow slowly, but some of them can survive in dry soil or resist a disease. If they disappear, those abilities disappear with them.
J なぜ必要なのでしょうか。今日、世界の食べ物のほとんどは、少ない種類の植物から作られています。そして農家は、早く育ってよく売れるので、同じ少数の品種を選びがちです。これは効率的ですが、危険でもあります。新しい病気が1つの品種をおそえば、収穫がすべて失われるかもしれません。古い品種は、味が変わっていたり、育つのが遅かったりしますが、中には、乾いた土でも生きられたり、病気に強かったりするものがあります。それらが消えれば、そうした力も、いっしょに消えてしまいます。
B The seeds are kept at minus eighteen degrees. The place was chosen carefully. Even if the electricity stops, the frozen ground around the rooms will keep the seeds cold for a long time. And here is an important rule. The bank does not own the seeds. Each country or research center that sends a box still owns it, and nobody else can open it.
J 種は、マイナス18度で保管されています。場所は慎重に選ばれました。電気が止まっても、部屋のまわりの凍った地面が、長い間、種を冷たく保ってくれます。そして、大切な決まりがあります。銀行は、種を所有していません。箱を送った国や研究所が、そのまま持ち主であり、ほかのだれも、箱を開けることはできません。
B Has anyone ever taken seeds out? Yes. In 2015, scientists who had lost their center in Syria because of the war asked for some of their boxes. They planted the seeds in two other countries, and two years later they sent new seeds back to the mountain. So the bank is not a museum where old things sleep. It is more like a copy of an important file: we hope that we will never need it, but we are glad that it is there.
J これまでに、種を引き出した人はいるのでしょうか。います。2015年、戦争のためにシリアの研究所を失った科学者たちが、自分たちの箱の一部を返してほしいと頼みました。彼らは、ほかの2つの国でその種をまき、2年後に、新しい種を山へ送り返しました。ですから、この銀行は、古いものが眠る博物館ではありません。むしろ、大切なファイルの写しのようなものです。必要にならないことを願いながらも、そこにあることをうれしく思うのです。
G Worksheet: The Seed Bank | Topic;Notes | What it holds;over one million seed samples, [1] | Danger of using few varieties;[2] | Value of old varieties;[3] | Why the place is good;[4] | Who owns the seeds;[5]
J ワークシート。保管しているもの(100万点をこえる種の見本、[1])、少ない品種にたよる危険([2])、古い品種の価値([3])、場所がよい理由([4])、種の持ち主([5])。
Q 空所 | 問27　[1] | from nearly all the countries in the world | from the cold countries in the north of Europe // from the richest countries // from Norway and Syria | from almost every country | almost every → nearly all。固有名詞(Norway、Syria)が聞こえても、それが答えとはかぎりません。
Q 空所 | 問28　[2] | one disease can destroy a whole harvest | food becomes too expensive to buy // plants grow too fast for farmers // farmers have to change plants every year | If a new disease attacks one variety, a whole harvest may be lost. | be lost → destroy の言いかえ。早く育つことは、危険ではなく**選ばれる理由**です。
Q 空所 | 問29　[3] | some are strong against dry soil or disease | they are sweeter than new ones // they grow faster than new ones in any kind of soil // they are easier to sell | some of them can survive in dry soil or resist a disease | **may 〜, but …** は「たしかに〜だが」。大事なのは but の後ろです。育つのは**遅い**ので、2つ目は逆。
Q 空所 | 問30　[4] | the ground stays frozen without electricity | many farmers live near the mountain // it is close to the center of Europe by plane // the electricity never stops there | the frozen ground around the rooms will keep the seeds cold for a long time | **Even if** the electricity stops =止まることも**考えてある**。「決して止まらない」とは言っていません。
Q 空所 | 問31　[5] | those who sent them | the government of Norway // all the countries together // the scientists who work in the mountain | Each country or research center that sends a box still owns it | does **not** own と先に打ち消してから、本当の持ち主を言う型。ノルウェーは場所を貸しているだけです。
Q 主旨 | 問32　Which statement agrees with the lecture? | The seed bank has already helped people who lost their collection. | The seed bank will be opened for the first time in an emergency. // The seed bank mainly shows old seeds to visitors. // The seed bank was built in the mountain because of the war in Syria. | They planted the seeds in two other countries | 2015年に**すでに使われた**、がかぎ。開設は2008年で、シリアの話はそのあとです。
A 問33　講義のあとの話し合い | 1
B Kana: I didn't know that a tomato could disappear. This chart shows how many kinds of vegetables were grown in our area.
J カナ: トマトがなくなることがあるなんて、知らなかったな。この図は、私たちの地域で、何種類の野菜が作られていたかを表しているの。
B Mark: Wow. In 1960 there were eighty, and now there are only eighteen. But is that a problem? The shops are full of vegetables.
J マーク: わあ。1960年には80種類あったのに、今は18種類しかない。でも、それって問題かな。店は野菜でいっぱいだよ。
B Kana: They're full, but they're all the same kinds. If something happened to one of them, there would be nothing to take its place.
J カナ: いっぱいだけど、どれも同じ種類でしょう。そのうちの1つに何かあったら、代わりになるものがないの。
B Mark: I see. My grandfather still keeps the seeds of an old kind of bean. I used to laugh at him.
J マーク: なるほど。ぼくのおじいさんは、今でも古い種類の豆の種を取っているんだ。前は、笑っていたんだけど。
C bar | Kinds of Vegetables Grown in Our Area | kinds | 1960:80;1980:47;2000:26;2025:18
J 地域で作られている野菜の種類。1960年 80、1980年 47、2000年 26、2025年 18。
Q 資料と講義 | 問33　Which is supported by both the lecture and the chart? | The local farms may now be less able to deal with a new disease than in 1960. | The local farms produce fewer vegetables than they did in 1960. // The number of kinds has begun to rise again since 2000. // The local shops have fewer vegetables to sell because a new disease attacked the farms. | In 1960 there were eighty, and now there are only eighteen. | 図は**種類**の数で、とれた**量**ではありません。種類が減る → 病気に弱くなる、という講義の考えと合わせます。
W n varieties=variety | 品種、種類
W n samples=sample | 見本
W a efficient=efficient | 効率のよい
W n harvest=harvest | 収穫
W v resist=resist | 抵抗する
W v owns=own | 所有する
K we hope that we will never need it, but we are glad that it is there | hope と be glad のあとに that 節が続く。保険のようなものだ、という講義の結論。
M ノルウェーの島にある種の銀行は、少数の品種にたよる危険に備え、世界中の種を守る。戦争で失われた種を取り戻すのにも、すでに役立った。
Z 3,2,2,2,2,2,3
# k-l2-6 | 共通テスト | 第6問 対話と討論(2) | リスニング | 学校・社会 | Dialogue and Discussion: Set 2
S 第6問(14点)。A は2人の対話、B は4人の会話です。それぞれの意見を整理しながら聞きます。音声は1回だけ流れます。
A A 問34・35　Alex と Hina が、旅行の写真について話しています。 | 1
B Alex: Welcome back, Hina! Show me your pictures of Kyoto.
J アレックス: おかえり、ヒナ! 京都の写真を見せてよ。
B Hina: I have only five.
J ヒナ: 5枚しかないの。
B Alex: Five? I took three hundred when I went there.
J アレックス: 5枚? ぼくが行ったときは、300枚撮ったよ。
B Hina: And how many of them have you looked at since then?
J ヒナ: それで、そのあと、何枚見返した?
B Alex: Well, almost none. There are too many.
J アレックス: ええと、ほとんど見てない。多すぎるんだ。
B Hina: That's my point. When I'm busy taking pictures, I don't really see the place. So I look for a long time first, and take one picture just before I leave.
J ヒナ: そこなの。写真を撮るのに忙しいと、その場所をちゃんと見ていないの。だから、まず長い時間ながめて、立ち去る直前に、1枚だけ撮るの。
B Alex: But pictures help me to remember the small things, like a menu or a sign.
J アレックス: でも、写真があると、小さなことを思い出せるよ。メニューとか、看板とか。
B Hina: Then why don't you choose the best twenty on the way home and delete the rest?
J ヒナ: それなら、帰り道で、いちばんいい20枚を選んで、残りを消したら?
B Alex: That's not a bad idea. I won't take fewer, but I could throw most of them away. I'm going to Nara next week, so I'll try it.
J アレックス: 悪くないね。撮る枚数は減らさないけど、ほとんどを捨てることはできる。来週、奈良へ行くから、やってみるよ。
Q 意見 | 問34　What is Hina's main point? | Taking many pictures keeps us from really looking at a place. | Pictures are the best way to remember small things. // Everyone should take exactly five pictures in each city on a trip. // It is rude to take pictures at old temples. | When I'm busy taking pictures, I don't really see the place. | **That's my point.** のあとに、いちばん言いたいことが来ます。5枚という数は、例にすぎません。
Q 結論 | 問35　What will Alex do in Nara? | Take many pictures and keep only the best ones | Take only twenty pictures during the whole trip // Look at his old pictures of Kyoto // Travel without a camera | I won't take fewer, but I could throw most of them away. | **I won't 〜, but I could …** で、受け入れた部分と、受け入れない部分を分けて言っています。「20枚」は**残す**数です。
A B 問36・37　4人の学生が、読書について話しています。 | 1
B Ryan: Our teacher wants us to read one book a week this term. That's impossible!
J ライアン: 先生が、今学期は、週に1冊本を読むようにって。無理だよ!
B Mei: I don't think so. I read on the train every day, about twenty minutes each way. I finish a book every week, and I'm going to keep doing it.
J メイ: そうは思わないな。私は毎日、電車で、片道20分くらい読んでいるの。毎週1冊読み終わるし、これからも続けるつもり。
B Ryan: You're a fast reader. I'm slow. I'd rather read one good book carefully in a month.
J ライアン: 君は読むのが速いんだよ。ぼくは遅い。1か月に、いい本を1冊、じっくり読む方がいいな。
B Tara: I agree with Ryan about that. Speed isn't everything. But listen, have you seen this? Students who read a little every day do much better than students who read for hours on Sunday.
J タラ: それについては、ライアンに賛成。速さがすべてじゃない。でも、聞いて。これ、見た? 毎日少しずつ読む生徒の方が、日曜日に何時間も読む生徒より、ずっと成績がいいの。
B Leo: So it's not how much we read, but how often.
J レオ: つまり、どれだけ読むかじゃなくて、どれだけの回数読むか、なんだね。
B Tara: Exactly. I'm going to read for ten minutes before I go to bed, starting tonight.
J タラ: そのとおり。私は今夜から、寝る前に10分読むつもり。
B Leo: Ten minutes? Even I can do that. I'll put my phone in the kitchen and read in bed.
J レオ: 10分? それなら、ぼくにもできる。携帯電話は台所に置いて、ベッドで読むよ。
B Mei: What about you, Ryan?
J メイ: ライアン、あなたは?
B Ryan: I'm too tired at night. I'll read on Sundays, as I always do.
J ライアン: 夜は疲れすぎているんだ。いつもどおり、日曜日に読むよ。
Q 人数 | 問36　How many of the four students will read on most days of the week? | 3 | 1 // 2 // 4 | I'll read on Sundays, as I always do. | メイ(電車で毎日)、タラ(寝る前に10分)、レオ(ベッドで)の3人。ライアンは日曜日だけです。
Q 図表の根拠 | 問37　Which chart best supports Tara's opinion? | {{chart:Average Test Score~Read every day=78~Read only on Sunday=61}} | {{chart:Average Test Score~Fast readers=70~Slow readers=69}} // {{chart:Books Read in a Month~Last year=2~This year=3}} // {{chart:Where Students Read (%)~On the train=42~In bed=58}} | Students who read a little every day do much better than students who read for hours on Sunday. | タラの根拠は「**毎日**」と「**日曜日だけ**」の比較。速さの図は、「速さがすべてではない」という別の話です。題が同じでも、比べているものを見ます。
W n term=term | 学期
W v delete=delete | 消す
W i each way=each way | 片道
K So it's not how much we read, but how often. | **not A but B** に疑問詞の節が入った形。how often のあとに we read が省かれている。
M 旅行の写真と読書について、意見を聞き分ける。部分的に賛成する言い方と、最後に決めた行動に注意する。
Z 3,3,4,4
`;

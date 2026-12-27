// 共通テスト リーディング型 第2回。書き方は parse.js の先頭
export default String.raw`
# k-r2-1 | 共通テスト | クラスの旗を決める | メッセージ | 学校生活 | Our Class Flag
S 第1問(6点・目安4分)。体育祭のクラスの旗について、クラスメートの Mika と Jonas がメッセージをやり取りしています。
B Mika: Hi, Jonas. The votes for the class flag are in! Everybody wanted a star in the middle. Eleven people voted for stripes behind it, and nineteen wanted a plain background.
J ミカ: こんにちは、ジョナス。クラスの旗の投票結果が出たよ! 真ん中に星がほしいのは、全員一致。後ろをしま模様にするのに11人、無地にするのに19人が票を入れたの。
B Jonas: So no stripes. That's easier to paint, too. What about the moon that Kei drew?
J ジョナス: じゃあ、しま模様はなしだね。その方が塗るのも楽だ。ケイが描いた月は?
B Mika: People loved it, but Class 2 is already using a moon. We'll keep ours simple.
J ミカ: みんな気に入っていたけれど、2組がもう月を使っているの。うちのは簡単にしておこう。
B Jonas: Fine. I can get the cloth. My aunt has a shop, and she'll give us a meter for free if I help her on Friday.
J ジョナス: わかった。布はぼくが手に入れるよ。おばが店をやっていて、金曜日に手伝えば、1メートルただでくれるんだ。
B Mika: Wow, thank you! Then we only need paint. I'll ask Mr. Hall tonight if we can use the art room on Saturday.
J ミカ: わあ、ありがとう! それなら、あとは絵の具だけだね。土曜日に美術室を使えるか、今夜、ホール先生に聞いてみる。
B Jonas: He told me it's being cleaned that day. Shall we do it in my garage? There's an old table there, but it's covered with boxes.
J ジョナス: その日は掃除中だって、先生が言ってたよ。うちの車庫でやらない? 古いテーブルがあるんだ。箱だらけだけど。
B Mika: Perfect. Then I don't have to write to him. I'll bring the paint and two friends at ten, so please make some space before we come!
J ミカ: いいね。それなら、先生に連絡しなくていいね。10時に、絵の具と友だち2人を連れていくから、その前に場所を空けておいてね!
W n background=background | 背景
W a plain=plain | 無地の
W n cloth=cloth | 布
W n garage=garage | 車庫
Q 図表 | Which flag will the class make? | {{flag:star,plain}} | {{flag:star,stripe}} // {{flag:moon,plain}} // {{flag:moon,stripe}} | nineteen wanted a plain background | 「真ん中に星」は全員、しま模様は11人で**負け**、月は2組が使っているので**なし**。消えた案を先に消すと早く選べます。
Q 内容 | What will Jonas do in order to get the cloth? | Help at a relative's shop | Pay for one meter of it // Ask his classmates for money // Borrow it from another class | she'll give us a meter for free if I help her on Friday | my aunt → a relative の言いかえ。for free なので、お金は要りません。
Q 内容 | What will Jonas probably do before ten o'clock on Saturday? | Move some boxes from a table | Clean the art room with two friends // Send a message to Mr. Hall // Go to a store to buy paint | please make some space before we come | テーブルは**箱だらけ** → 場所を空ける → 箱をどける。2つの発言をつなげます。先生への連絡は、要らなくなりました。
K it's being cleaned that day | **進行形の受け身**(be being + 過去分詞)。「掃除されているところだ」。ここでは近い予定を表している。
M 体育祭のクラスの旗は無地に星と決まり、ジョナスが布を、ミカが絵の具を用意して、土曜日にジョナスの家の車庫で作る。
Z 2,2,2
# k-r2-2 | 共通テスト | 宿題のない水曜日 | 調査報告 | 学校生活 | No-Homework Wednesdays
S 第2問(12点・目安7分)。姉妹校のウェブサイトで、新しい取り組みについての報告を読んでいます。
B From April to June, Lakeside High School tried something new: teachers gave no homework on Wednesdays. In July, we asked all 360 second-year students how they had spent their free Wednesday evenings. They could choose only one answer.
J 4月から6月まで、レイクサイド高校は新しいことを試しました。先生が、水曜日には宿題を出さなかったのです。7月に、2年生の360人全員に、空いた水曜日の夜をどう過ごしたかをたずねました。答えは1つだけ選べます。
G How Did You Spend Wednesday Evenings? | Activity;Girls (180);Boys (180) | Sleeping longer;58;41 | Club or sports;33;52 | Being with family;37;24 | Studying anyway;34;22 | Games and videos;18;41
J 水曜日の夜の過ごし方(女子180人・男子180人)。長く寝る 58・41、部活やスポーツ 33・52、家族と過ごす 37・24、それでも勉強する 34・22、ゲームや動画 18・41。
B We also looked at test results. The average score in June was almost the same as last year's. However, the number of students who came to school late on Thursdays fell from about twenty to eight. The teachers will vote in September on whether to continue.
J テストの結果も調べました。6月の平均点は、昨年とほぼ同じでした。しかし、木曜日に遅刻する生徒の数は、約20人から8人に減りました。続けるかどうかは、9月に先生方が投票で決めます。
B Comments
J コメント
B Aisha (student): On Wednesdays I cooked dinner with my father. We hadn't done that since I was in elementary school. I hope the teachers will say yes.
J アイシャ(生徒): 水曜日には、父といっしょに夕食を作りました。小学校のとき以来のことです。先生方が賛成してくれるといいです。
B Leo (student): My teachers gave us twice as much on Tuesdays, so nothing really changed for me. I just worked harder the day before.
J レオ(生徒): 先生たちは、火曜日に2倍出しました。だから、ぼくには実際は何も変わりませんでした。前の日に、もっとがんばっただけです。
B Ms. Ortiz (teacher): I used the time that I usually spend checking homework to plan better lessons. My Thursday classes have never been so lively.
J オルティス先生(教師): ふだん宿題の点検に使っている時間を、よりよい授業の準備に使いました。木曜日の授業が、これほど活気にあふれたことはありません。
B Mr. Finch (parent): My son played games until midnight. Free time is a gift only for students who know how to use it.
J フィンチさん(保護者): 息子は、真夜中までゲームをしていました。自由な時間は、使い方を知っている生徒にだけ、贈り物になるのです。
B Yuna (student): I'm slow at math, and I used Wednesdays to go back over things that I hadn't understood. Nobody made me do it. That felt good.
J ユナ(生徒): 私は数学が苦手なので、水曜日を、わからなかったところの復習に使いました。だれかにやらされたのではありません。それがうれしかったです。
W i whether to=whether to do | 〜するかどうか
W n average=average | 平均
W a lively=lively | 活気のある
W i go back over=go back over | 〜を復習する
Q 図表 | According to the table, which is true? | More boys chose club or sports than any other activity. | Games and videos were the least popular activity among all students. // More than half of the girls slept longer. // Boys were more likely than girls to spend time with their family. | * | 男子の列だけを見ると、部活52が**最多**。ゲームは全体で59人、勉強は56人なので、いちばん少ないのは勉強です。女子の58人は、180人の3分の1ほど。
Q 内容 | Which is reported as a change after the trial began? | Fewer students were late for school on Thursdays. | The average score became much higher than last year's. // Teachers stopped giving homework on Tuesdays. // More students joined a club. | the number of students who came to school late on Thursdays fell from about twenty to eight | fell from 20 to 8 → fewer。平均点は **almost the same**(ほぼ同じ)です。
Q 事実と意見 | Which is an opinion rather than a fact? | Free time is valuable only to people who can use it well. | The teachers will vote on whether to continue in September. // Aisha cooked with her father on Wednesdays. // Leo's teachers gave more homework on Tuesdays. | Free time is a gift only for students who know how to use it. | フィンチさんの**考え方**です。ほかの3つは、起きたことや予定で、確かめることができます。
Q 推論 | Whose comment suggests that the total amount of homework may not have become smaller? | Leo | Yuna // Mr. Finch // Aisha | My teachers gave us twice as much on Tuesdays | 「水曜日の分が火曜日に移っただけ」なら、**合計は減っていません**。数字にない問題点を教えるコメントを読みとる設問です。
K My Thursday classes have never been so lively. | **have never been so 〜** は「これほど〜だったことはない」=今がいちばん。否定の形で最上級の意味になる。
M ある高校が水曜日の宿題をなくすと、睡眠や家族との時間が増え、木曜日の遅刻が減ったが、成績は変わらず、前日の宿題が増えたという声もある。
Z 3,3,3,3
# k-r2-3 | 共通テスト | 反対向きのバス | 物語 | 体験・成長 | The Wrong Bus
S 第3問(9点・目安7分)。留学生のブログの記事を読んでいます。
B It was my second week in Porto Lindo, and I was sure that I knew the way home. I got on the Number 14, put on my headphones, and closed my eyes. When I opened them, there was no sea on my left. There were hills, and goats. I had taken the right bus in the wrong direction.
J ポルト・リンドに来て2週目で、私は帰り道を知っているつもりだった。14番に乗り、ヘッドホンをつけて、目を閉じた。目を開けると、左側に海がなかった。あったのは丘と、ヤギ。正しいバスに、反対向きに乗ってしまったのだ。
B At the last stop the driver turned off the engine and said something that I didn't understand. I was the only passenger. I showed him my address on my phone, and then the phone died in my hand. He laughed, but not at me. He held up seven fingers and pointed at his watch. The next bus back was at seven. It was twenty to six.
J 終点で、運転手はエンジンを切り、私にはわからないことを言った。乗客は私だけだった。携帯電話で住所を見せたが、そのとき、手の中で電池が切れた。運転手は笑ったが、私をばかにしたのではなかった。彼は指を7本立てて、腕時計を指さした。次の戻りのバスは7時。今は5時40分だった。
B He could have left me there. Instead, he knocked on the door of a small white house, and a woman came out wiping her hands. She was his sister. In five minutes I was sitting at her kitchen table, peeling potatoes. She had no English, and I had about thirty words of Portuguese, half of them kinds of fruit. So she pointed at things and said their names, and I repeated them. Knife. Salt. Window. Rain. When I said "rain" badly, her grandson fell off his chair laughing, and then made me say it again until it was right.
J 彼は、私をそこに置いていくこともできた。そうせずに、小さな白い家の戸をたたくと、女の人が手をふきながら出てきた。彼の姉だった。5分後、私はその台所のテーブルにすわって、じゃがいもの皮をむいていた。彼女は英語が話せず、私が知っているポルトガル語は30語ほどで、半分は果物の名前だった。だから、彼女は物を指さしてその名前を言い、私がくり返した。ナイフ。塩。窓。雨。私が「雨」を下手に言うと、孫の男の子は、いすから落ちるほど笑い、それから、正しく言えるまで、何度も言わせた。
B At seven the driver knocked again. The woman gave me a bag of potatoes, still warm, and a piece of paper with twelve words on it. "Tomorrow, thirteen," she said, in her language, and I understood every sound.
J 7時に、運転手がまた戸をたたいた。女の人は、まだ温かいじゃがいもの袋と、12の単語を書いた紙をくれた。「明日は、13個ね」と、彼女は自分の言葉で言い、私には、そのすべての音がわかった。
B I got home at eight and told my host family that I had been lost. That is not quite true. Since then I have taken the wrong bus every Thursday.
J 私は8時に家に着き、道に迷っていたと、ホストファミリーに話した。それは、必ずしも本当ではない。あれから、私は毎週木曜日に、反対向きのバスに乗っている。
W n direction=direction | 方向
W n passenger=passenger | 乗客
W v peeling=peel | 皮をむく
W n Portuguese=Portuguese | ポルトガル語
Q 内容 | Why was the writer surprised on the bus? | The view outside was not the usual one. | The driver suddenly stopped talking. // There were many people on the bus. // Someone had taken the writer's phone. | When I opened them, there was no sea on my left. | いつもは左に**海**が見えるはず、という前提を読みます。海がない=ふだんとちがう景色。
T 順序 | Choose four of the five events and put them in the order in which they happened. | The writer rode the bus with closed eyes. // The writer's phone stopped working. // The writer helped to prepare food. // The writer received a list of words. | The writer taught English to the woman's grandson. | 順 | * | 目を閉じる → 終点で電池が切れる → じゃがいもの皮むき → 7時に紙をもらう。発音を教えたのは**孫の方**で、英語は教えていません。
Q 主旨 | What does the last sentence suggest? | The writer now visits the woman's house on purpose. | The writer still cannot remember the way home. // The writer wants to complain to the driver's bus company. // The writer has moved to a house in the hills. | Since then I have taken the wrong bus every Thursday. | 毎週同じ曜日にまちがえるはずがないので、**わざと**です。「明日は13個」の約束と、「必ずしも本当ではない」がヒント。
K He could have left me there. Instead, he knocked on the door | **could have + 過去分詞**「〜することもできた(がしなかった)」。Instead が「そうせずに」と受ける。
M 反対向きのバスに乗った留学生は、終点で運転手の姉の家に助けられ、言葉を教わる。以来、毎週わざと同じバスに乗っている。
Z 3,3,3
# k-r2-4 | 共通テスト | 昼寝の記事を直す | 文章の推敲 | 健康・科学 | Sleep on It
S 第4問(12点・目安8分)。学校新聞の英語のページにのせる記事の下書きを、先生のコメントを見ながら直しています。
B After lunch, the hardest part of the school day begins. The room is warm, the teacher's voice is soft, and thirty heads slowly go down. _(1) Sleeping in class is a bad habit._ But what if the school itself gave us time to sleep?
J 昼食のあと、学校の1日でいちばんつらい時間が始まります。教室は暖かく、先生の声はやわらかく、30の頭がゆっくりと下がっていきます。授業中に眠るのは、悪い習慣です。ですが、もし学校そのものが、眠る時間をくれたらどうでしょう。
B Some high schools in Japan already do. For ten or fifteen minutes after lunch, the lights are turned off, quiet music is played, and students put their heads on their desks. [A] At first many of them thought that it was a waste of time. [B] After a few months, however, students at one of these schools said that they felt less sleepy in the afternoon and could study better. [C] Teachers noticed the difference, too. [D]
J 日本には、すでにそうしている高校があります。昼食後の10分か15分、明かりが消され、静かな音楽が流れ、生徒は机に頭をのせます。初めは、多くの生徒が時間の無駄だと思いました。しかし、数か月後、そうした学校の1つの生徒たちは、午後の眠気が減り、よく勉強できるようになったと言いました。先生たちも、ちがいに気づきました。
B Why does such a short sleep work? When we sleep for more than about thirty minutes, the brain goes into deep sleep, and it is hard to wake up from there. _(2) For example, we feel worse than before._ A short nap ends before that point. It is like putting your phone on the charger for a few minutes: the battery does not become full, but you can make your call.
J なぜ、こんなに短い睡眠が効くのでしょうか。30分ほどより長く眠ると、脳は深い眠りに入り、そこから目を覚ますのは大変です。たとえば、前よりも気分が悪くなります。短い昼寝は、その前に終わります。それは、携帯電話を数分だけ充電器にのせるようなものです。電池はいっぱいにはなりませんが、電話をかけることはできます。
B There are some rules. Do not nap after three o'clock, or you may not be able to sleep at night. Do not lie down. And do not use a nap as a reason to stay up late. A nap can help a tired student, but it can never take the place of a good night's sleep. _(3) Naps are good, so let's take naps._
J いくつか、守ることがあります。3時を過ぎたら昼寝をしないこと。夜、眠れなくなるかもしれません。横にならないこと。そして、昼寝を、夜ふかしの言いわけにしないこと。昼寝は、疲れた生徒を助けることはできますが、夜の十分な睡眠の代わりには、決してなりません。昼寝はよいものなので、昼寝をしましょう。
G Comments from Your Teacher | No.;Comment | (1);This sounds as if you were blaming the students. Show that it is natural. | [A]-[D];Add this detail: "Some used the time to finish their homework under the desk." | (2);The connecting words are wrong. What is the relation between these two sentences? | (3);Weak ending! Ask our school to do something specific.
J 先生のコメント。(1)生徒を責めているように聞こえます。自然なことだと示しましょう。[A]〜[D]「中には、机の下で宿題を終わらせるのに、その時間を使う人もいました」という具体例を加えましょう。(2)つなぎの言葉がまちがっています。2つの文の関係は何ですか。(3)終わり方が弱いです。私たちの学校に、何か具体的なことを求めましょう。
W n habit=habit | 習慣
W n nap=nap | 昼寝
W n charger=charger | 充電器
W i take the place of=take the place of | 〜の代わりをする
W i stay up late=stay up late | 夜ふかしをする
Q 推敲 | Based on comment (1), which should replace the underlined sentence? | Our bodies naturally become sleepy in the early afternoon. | Students should be ashamed of sleeping in class. // Lunch at our school is served at half past twelve every day. // Good students never close their eyes in class. | the hardest part of the school day begins | 「責めずに、**自然なこと**だと示す」が注文です。natural → naturally。昼食の時刻は、関係がありません。
Q 推敲 | Where is the best place for the sentence in the second comment? | [B] | [A] // [C] // [D] | At first many of them thought that it was a waste of time. | Some は**前の many of them(生徒)** を受けます。「時間の無駄だと思った」→「宿題をする人もいた」→ **however** で変化、の流れ。
Q 推敲 | Based on comment (2), which is the best replacement for "For example"? | As a result | In contrast // In addition // Nevertheless | it is hard to wake up from there | 深い眠りから起こされる(原因)→ 気分が悪い(**結果**)の関係です。
Q 推敲 | Based on comment (3), which should replace the underlined sentence? | Why don't we try a ten-minute nap every day for one month and compare the results? | I would like to say that sleep is very important for everyone in the world, young or old. // Naps have been popular in many countries for a long time. // In conclusion, a nap is short, and it is good for you. | * | 「**私たちの学校**に、**具体的な**こと」を求めているのは、期間(1か月)と長さ(10分)がある文だけです。
K It is like putting your phone on the charger for a few minutes | like は前置詞なので、後ろは**動名詞**。身近なものにたとえて、理由をわかりやすくしている。
M 昼食後の短い昼寝は、深い眠りに入る前に終わるため、午後の眠気を減らす。夜の睡眠の代わりにはならないが、学校で試す価値がある。
Z 3,3,3,3
# k-r2-5 | 共通テスト | 短編映画コンテスト | 複数資料 | 文化・部活動 | Five Minutes to Tell a Story
S 第5問(16点・目安13分)。映画部の Rin が、コンテストの案内を見て申しこみ、主催者から返事を受けとりました。
B NOTICE: The Harbor City Library invites young people to enter its 8th Short Film Contest. Since 2017, more than 300 films have been sent to us from all over the country, and some of the people who made them now work in the movie business. This year's theme is "A Door." It can be a real door or a door in the mind; we would like you to surprise us. Your film must be shorter than five minutes, and the title is counted in the time. You may use any language, but films that are not in English need English words on the screen.
J 案内: ハーバー市立図書館は、若い人たちに、第8回短編映画コンテストへの参加を呼びかけます。2017年から、全国から300本をこえる作品が寄せられ、作った人の中には、今、映画の仕事をしている人もいます。今年のテーマは「扉」です。本物の扉でも、心の中の扉でもかまいません。私たちをおどろかせてください。作品は5分未満で、題名の時間もふくみます。どの言語を使ってもかまいませんが、英語以外の作品には、画面に英語の字幕が必要です。
G Groups and Prizes | Group;Age;Members;Prize | Junior;12–14;up to 6;$100 and books | Senior;15–18;up to 5;$200 and a visit to a film studio | Family;any age;at least one adult;$100 and a dinner for four
J 部門と賞。ジュニア(12〜14歳、6人まで、100ドルと本)、シニア(15〜18歳、5人まで、200ドルと映画スタジオの見学)、家族(年齢を問わず、大人を1人以上ふくむ、100ドルと4人分の夕食)。
B Send your film with the form by November 10. Music: use only music that you have made yourselves or that is free for anyone to use. The ten best films will be shown at the library on December 6, and the audience will choose the winners. If your film is chosen, at least one member must come and speak about it for two minutes. We will pay for the train tickets of up to three members of each team. You can enter only one film, but you do not need special cameras. Last year's winner was made with an old phone.
J 作品は、用紙といっしょに11月10日までに送ってください。音楽は、自分たちで作ったもの、またはだれでも無料で使えるものだけを使ってください。上位10作品を、12月6日に図書館で上映し、観客が受賞者を選びます。作品が選ばれたら、少なくとも1人が来て、2分間、作品について話さなければなりません。電車の切符代は、1組につき3人分まで、こちらで払います。応募できるのは1作品だけですが、特別なカメラは要りません。昨年の優勝作品は、古い携帯電話で撮ったものでした。
B FORM: Title: The Last Key. Group: Senior. Length: 4 minutes 50 seconds. Language: Japanese. Members: Rin Abe (17), Sora Kato (16), Mei Oda (16), Tom Berg (15), Yui Abe (14).
J 用紙: 題名『最後の鍵』。部門 シニア。長さ 4分50秒。言語 日本語。メンバー アベ・リン(17)、カトウ・ソラ(16)、オダ・メイ(16)、トム・バーグ(15)、アベ・ユイ(14)。
B About our film: A girl finds a key in her grandmother's coat and tries it on every door in the town. Sora wrote the piano music. We filmed it in one weekend, and my sister Yui held the lights. We have put English words on the screen, but we are not sure that they are natural. If our film is chosen, we will need a piano for our talk.
J 作品について: 少女が、祖母のコートから鍵を見つけ、町のすべての扉で試します。ピアノの曲はソラが書きました。撮影は1つの週末で終え、妹のユイが照明を持ちました。画面に英語の字幕をつけましたが、自然かどうか自信がありません。もし選ばれたら、発表のためにピアノが必要です。
B REPLY: Dear Rin, Congratulations! "The Last Key" is one of our ten best films this year. All of us wanted to know what was behind the last door.
J 返事: リンさんへ。おめでとうございます!『最後の鍵』は、今年の上位10作品の1つです。私たちはみな、最後の扉の向こうに何があるのかを知りたくなりました。
B There is one problem. One of your members is too young for the group that you chose. We do not want to lose your film, so we have two ideas. You can take her name off the list of members and thank her at the end of the film, or you can move to the Family group if an adult joins your team. Please talk with your friends and let us know which you prefer by November 22.
J 1つ問題があります。メンバーの1人が、選んだ部門には若すぎるのです。みなさんの作品を失いたくないので、2つの案があります。彼女の名前をメンバーの一覧から外し、映画の最後で感謝の言葉を入れるか、大人が1人加わって、家族部門に移るかです。友だちと話し合って、どちらがよいか、11月22日までに知らせてください。
B Don't worry about your English. We changed only two words, and the new version is attached. Please watch it and tell us if we have changed your meaning. On December 6, your film will be shown third, at about 2:20. Come to the desk on the first floor by 1:30. You wrote that you need a piano for your talk, but the library doesn't have one. We can play a recording instead. We look forward to meeting you! Paul Chen, Harbor City Library
J 英語のことは心配いりません。直したのは2語だけで、新しい版を添付します。見て、意味が変わっていないか教えてください。12月6日は、3番目、2時20分ごろに上映します。1時30分までに1階の受付に来てください。発表のためにピアノが必要だと書いていましたが、図書館にはありません。代わりに、録音を流すことができます。お会いするのを楽しみにしています。ハーバー市立図書館 ポール・チェン
W n theme=theme | テーマ
W n audience=audience | 観客
W a attached=attached | 添付された
W n recording=recording | 録音
W i let us know=let 〜 know | 〜に知らせる
Q 内容 | According to the notice, which film can enter the contest? | A film of four minutes in French with English on the screen | A film of exactly five minutes made in English by two students // A film with a popular song from the radio // A film by six members aged sixteen | films that are not in English need English words on the screen | 条件を1つずつ当てます。「5分**未満**」なので、ちょうど5分は不可。シニアは5人まで。ラジオの人気曲は、無料で使えるとは言えません。
Q 内容 | Who decides the winners? | The people who watch the films on December 6 | The library staff who chose the ten best films // The members of last year's winning team // A famous director from a film studio | the audience will choose the winners | 上位10本を選ぶ人と、**受賞者を選ぶ人(観客)** はちがいます。the audience → the people who watch。
Q 正誤の組 | Look at the notice and the form. Which is correct about statements A and B?\nA: The music in the film follows the rules.\nB: The film is short enough to enter. | A and B are both true. | A is true, but B is false. // A is false, but B is true. // A and B are both false. | Sora wrote the piano music. | 曲はメンバーの**自作**なのでよい。4分50秒は5分未満。どちらも正しい組み合わせです。
Q 資料の照合 | Who is the member with the problem mentioned in the reply? | Rin's sister | Sora // Tom // Rin | One of your members is too young for the group that you chose. | 返事には名前がありません。シニアは**15〜18歳**(表)→ 14歳のユイ(用紙)→ my sister Yui(用紙)と、**3つの資料**をたどります。
T 2つ選ぶ | Which two things does Paul ask Rin to do? (Choose two. The order does not matter.) | Choose one of two ways to solve a problem // Check a new version of the film | Bring a piano to the library // Make the film shorter // Arrive at the library at 2:20 | 組 | * | let us know which you prefer と、Please watch it and tell us 〜 の2つ。受付は**1時30分**まで、2時20分は上映の時刻です。
K You can take her name off the list | take A off B「AをBから外す」。目的語が短いので、間に入る。
M 映画部のリンたちの作品はコンテストの上位10本に選ばれたが、年齢の足りない妹がいるため、名前を外すか、家族部門に移るかを選ぶことになった。
Z 3,3,3,3,4
# k-r2-6 | 共通テスト | 調律師の耳 | 物語 | 仕事・老い | The Tuner
S 第6問(12点・目安13分)。授業で物語を紹介するために、短編を読んで、内容を整理しています。
B For forty years, Mr. Halloran had tuned the piano in the Grand Hotel on the first Monday of every month. He came at nine, before the guests were up, with a brown leather bag. He never played a tune. He played one note, listened, turned something inside, and played it again. To Nadia, who was the new girl at the front desk, it sounded like a man asking the same question over and over.
J 40年間、ハロラン氏は、毎月第1月曜日に、グランドホテルのピアノを調律してきた。客が起き出す前の9時に、茶色い革のかばんを持ってやって来る。曲をひくことは、決してなかった。1つの音をひき、耳をすまし、中の何かを回して、またひく。フロントに入ったばかりのナディアには、それは、同じ質問を何度もくり返している人のように聞こえた。
B In October the manager called her into his office. "We're getting an electric piano," he said. "It never needs tuning. Would you tell the old man? You're good with people." He was already looking at the screen again. "Tell him after he's finished next month. There's no hurry, but there's no December, either." Nadia did not feel that she was good with people. She had taken the job because she had failed to enter music school, and because the hotel was the farthest place from her home that would have her.
J 10月、支配人がナディアを事務室に呼んだ。「電子ピアノを入れることにした」と彼は言った。「調律が要らない。あの老人に伝えてくれないか。君は人あたりがいいから」。彼はもう、画面に目を戻していた。「来月の分が終わったら伝えてくれ。急ぎはしないが、12月はない」。ナディアは、自分が人あたりがいいとは思わなかった。この仕事についたのは、音楽学校に入れなかったからで、また、このホテルが、雇ってくれる中で、家からいちばん遠い場所だったからだ。
B On the first Monday of November she waited beside the piano with the sentence ready in her mouth. Mr. Halloran opened his bag. Then he pressed a key, and pressed it again, and she saw that his head was turned oddly, with the left ear almost touching the wood. "Is this one high or low?" he asked, without looking up. She thought that it was a kind of test. "Low," she said. "Just a little." "Ah," said Mr. Halloran, and he turned the pin. "And now?"
J 11月の第1月曜日、ナディアは、言うべき言葉を口の中に用意して、ピアノの横で待っていた。ハロラン氏はかばんを開けた。それから鍵盤を押し、もう一度押した。彼の頭が、左の耳が木にふれそうなほど、奇妙に傾いているのが見えた。「この音は、高いか、低いか」と、彼は顔を上げずにたずねた。何かの試験だと、ナディアは思った。「低いです」と彼女は言った。「ほんの少しだけ」。「ああ」とハロラン氏は言って、ピンを回した。「で、今は?」
B They went through all eighty-eight keys like that. Guests came down, looked at the old man and the girl, and carried their coffee quietly to the other end of the hall. Nadia forgot the desk. She had not listened so hard to anything since the day of the examination, when her hands had been cold and every note had seemed to belong to somebody else. It took until noon. Only when he was closing the bag did he say it, in the same voice in which he had asked about the notes. "The right ear went when I was sixty. The left one started to go in spring. Since then I've been tuning this piano from memory; my hands remember how far to turn. I thought nobody would notice." He looked at her. "You noticed, or you wouldn't have been standing there."
J 2人はそうやって、88の鍵盤をすべて確かめた。客たちが降りてきて、老人と少女を見ると、コーヒーを持って、静かにホールの反対の端へ行った。ナディアは、フロントのことを忘れていた。これほど懸命に何かに耳をすましたのは、あの試験の日以来だった。あの日は手が冷たく、どの音も、だれかほかの人のもののように思えた。昼までかかった。かばんを閉めるときになって、ようやく彼は、音のことをたずねたのと同じ声で言った。「右の耳は、60のときにだめになった。左も、春からだめになりはじめた。それからは、記憶でこのピアノを調律してきた。どこまで回せばいいか、手が覚えているんだ。だれも気づかないだろうと思っていた」。彼はナディアを見た。「気づいたんだろう。でなければ、そこに立っていたはずがない」。
B Nadia opened her mouth. The sentence was still there. "I just like the sound," she said.
J ナディアは口を開いた。言葉は、まだそこにあった。「音が好きなだけです」と彼女は言った。
B That afternoon she told the manager that the old man would finish in December, and that the tuning would cost nothing until then. The second part was not true. She paid for it herself. On the first Monday of December, Mr. Halloran came at nine, and this time he put the bag on her desk instead of beside the piano. "You turn," he said. "I'll ask the questions." Her hands shook. By eleven they had stopped. When the last note was right, he sat down on the bench, and for the first time in forty years he played a tune in the hall of the Grand Hotel. It was slow, and one of the notes was wrong, but it was not the piano's fault.
J その午後、ナディアは支配人に、老人は12月で終わりにすると言っている、それまで調律の代金は要らないそうだ、と伝えた。後半は本当ではなかった。代金は自分で払ったのだ。12月の第1月曜日、ハロラン氏は9時に来た。今度は、かばんをピアノの横ではなく、彼女の机の上に置いた。「あんたが回せ」と彼は言った。「質問は、わしがする」。ナディアの手は震えた。11時には、震えは止まっていた。最後の音が合うと、彼はいすにすわり、40年間で初めて、グランドホテルのホールで1曲ひいた。ゆっくりした曲で、音が1つまちがっていたが、それはピアノのせいではなかった。
B The electric piano came in January. It was perfect, and nobody listened to it. By then the brown bag was on a train, on the seat beside a girl who was going to ask a man in the next city if he needed an assistant.
J 1月に、電子ピアノが届いた。完ぺきで、だれも耳をかたむけなかった。そのころ、あの茶色いかばんは、列車の中にあった。となりの町のある人に、助手は要らないかとたずねに行く少女の、となりの席に。
W v tuned=tune | 調律する
W n tune=tune | 曲
W i over and over=over and over | 何度もくり返して
W d oddly=oddly | 奇妙に
W n fault=fault | 責任、せい
W n assistant=assistant | 助手
T 2つ選ぶ | Which two are true about Nadia? (Choose two. The order does not matter.) | She was not able to study music at a school. // She paid Mr. Halloran with her own money. | She had worked at the hotel for many years. // She told Mr. Halloran about the electric piano in November. // She lived close to the hotel with her family. | 組 | * | failed to enter music school と She paid for it herself が根拠。11月には「言葉は、まだそこにあった」=**言えなかった**のです。
T 順序 | Put four of the five events in the order in which they happened in time. | Mr. Halloran lost the hearing in his right ear. // Mr. Halloran began to tune the piano from memory. // Nadia judged whether the notes were high or low. // Nadia turned the pins of the piano herself. | Mr. Halloran bought the electric piano for the hotel. | 順 | * | 右耳は**60歳のとき**、記憶での調律は**この春から**、11月に音の高低を答え、12月に自分で回す。告白の中で語られる過去が先に来ます。
Q 内容 | Why did Mr. Halloran ask Nadia, "Is this one high or low?" | He could no longer hear the difference well enough himself. | He wanted to know if she should work at the hotel. // He was angry that she was standing near him while he was working. // He had forgotten which key he had pressed. | The left one started to go in spring. | ナディアは「試験だと思った」だけ。**登場人物の思いこみ**と**本当の理由**を分けます。答えは少しあとの告白にあります。
Q 主旨 | What does the end of the story show? | Nadia has decided to follow a new path in the world of music. | Nadia has been asked to return the bag to its owner. // Nadia has lost her job because the hotel bought an electric piano. // Nadia is going back to her family to rest. | a girl who was going to ask a man in the next city if he needed an assistant | 茶色い**かばん**は調律師の仕事の象徴。それが彼女のとなりにある=仕事を受けついだ、と読みます。人を a girl とぼかして書くのも、物語の技です。
K Only when he was closing the bag did he say it | **Only + 時の表現**が文頭に出て**倒置**(did he say)。「閉めるときになってようやく」。
M 耳が聞こえなくなった調律師と、音楽の道をあきらめたナディアが、ともにピアノを調律する。彼女は彼のかばんを受けつぎ、新しい道へ出発する。
Z 3,3,3,3
# k-r2-7 | 共通テスト | 帰り道はなぜ短いか | 説明文 | 心理・時間 | The Way Back Feels Shorter
S 第7問(16点・目安13分)。心理学の発表のために記事を読み、スライドを作っています。
B You visit a friend in a town where you have never been. The trip there seems to take forever. The trip home, along the same road and at the same speed, seems much shorter. Almost everyone knows this feeling, and psychologists have a name for it: the return trip effect. But why does it happen?
J 行ったことのない町に住む友人を訪ねます。行きは、永遠にかかるように思えます。帰りは、同じ道を同じ速さで行くのに、ずっと短く思えます。ほとんどの人がこの感覚を知っていて、心理学者はそれを「帰り道効果」と呼びます。ですが、なぜ起こるのでしょうか。
B The first answer that comes to mind is that we know the road on the way back. We recognize the church and the bridge, so the trip feels shorter. It is a reasonable idea, and it was tested in 2011 by a team led by Niels van de Ven in the Netherlands. In one of their studies, people went to a fair by bicycle. Half of them came back by the same road, and the other half came back by a different road of the same length. If knowing the road were the reason, only the first half should have felt the effect. In fact, both halves felt it, and the size of the effect was the same.
J まず思いつく答えは、帰りは道を知っているから、というものです。教会や橋に見覚えがあるから、短く感じる。もっともな考えで、2011年に、オランダのニールス・ファン・デ・フェンの率いる研究チームが、これを確かめました。研究の1つでは、人々が自転車で市に行きました。半分は同じ道で帰り、残りの半分は、同じ長さの別の道で帰りました。道を知っていることが理由なら、前の半分だけが、この効果を感じるはずです。実際には、どちらの半分も効果を感じ、その大きさも同じでした。
B The researchers believe that the secret is in what we expect. Before we set out, we are usually too hopeful. We think that the trip will be quick, and it takes longer than we expected, so it feels long. On the way back we have learned our lesson. Now we expect a long trip, and when it is not as bad as we feared, it feels short. The same thing happens at a restaurant. If we are told to wait for thirty minutes and get a table after twenty, we are pleased; if we are told ten, the same twenty minutes make us angry. The time has not changed. The thing that we compare it with has. The team found support for this: when people were told before they left that the trip would be long, the effect disappeared.
J 研究者たちは、秘密は私たちの予想にあると考えています。出発する前、私たちはたいてい、楽観的すぎます。すぐ着くと思うのに、予想より時間がかかるので、長く感じます。帰りには、もう学んでいます。今度は長い道のりを予想するので、心配したほどひどくなければ、短く感じるのです。レストランでも、同じことが起こります。30分待つと言われて、20分で席に着ければ喜びますが、10分と言われていれば、同じ20分に腹が立ちます。時間は変わっていません。比べる相手が変わったのです。研究チームは、これを支える証拠を見つけました。出発の前に「長くかかる」と言われた人には、この効果が消えたのです。
B Other things may also play a part. On the way out, we have somewhere to be at a certain time, and we look at the clock again and again. The more attention we pay to time, the slower it seems to go. On the way back nobody is waiting, and our minds are free to go elsewhere. And the effect seems to become weak on roads that we take every day. People who travel to the same office each morning have no false hope to be corrected.
J ほかのことも、関係しているかもしれません。行きには、決まった時刻にいるべき場所があり、私たちは何度も時計を見ます。時間に注意を向ければ向けるほど、時間はゆっくり進むように思えます。帰りはだれも待っていないので、心は自由によそへ行けます。そして、毎日通る道では、この効果は弱くなるようです。毎朝同じ会社に通う人には、正されるべき、まちがった期待がないからです。
B What can we do with this knowledge? If you are guiding people somewhere new, do not say, "It's just around the corner." Tell them that it is a little farther than it really is, and they will arrive in a better mood. If you are waiting for something, put your clock where you cannot see it. And if a new task seems to be taking forever, remember that you are probably on the way out. Nobody can tell you exactly how long it is, and that is the very reason why it feels so long. The second time, the same road will be shorter.
J この知識を、どう使えるでしょうか。だれかを初めての場所に案内するときは、「すぐそこですよ」と言わないこと。実際より少し遠いと伝えておけば、相手は、よりよい気分で到着します。何かを待っているなら、時計を見えない場所に置きましょう。そして、新しい課題に永遠に時間がかかるように思えたら、自分はおそらく「行きの道」にいるのだと思い出してください。どれほど長いかを、だれも正確には教えてくれません。そして、だからこそ、とても長く感じるのです。2度目には、同じ道が、もっと短くなります。
G Slides for Your Presentation | Slide;Notes | 1 The effect;the way back feels shorter, although [1] | 2 A wrong answer;"we know the road" ... but [2] | 3 A better answer;on the way out, we expect the trip to be [3] | 4 When it is weak;[4]
J 発表用スライド。1 効果([1]にもかかわらず、帰り道は短く感じる)。2 まちがった答え(「道を知っているから」……しかし[2])。3 よりよい答え(行きは、道のりが[3]と予想する)。4 弱くなるとき([4])。
W n effect=effect | 効果
W a reasonable=reasonable | もっともな
W v recognize=recognize | 見て(それと)わかる
W i set out=set out | 出発する
W d elsewhere=elsewhere | どこかよそへ
Q スライド | Which best fits [1] on Slide 1? | both trips take the same amount of time | the return trip is made at night // people travel faster on the way home // the two roads are of different lengths | along the same road and at the same speed | 同じ道・同じ速さ → かかる時間も**同じ**。本文の The time has not changed. も根拠になります。
Q スライド | Which best fits [2] on Slide 2? | people who took a new road home felt the effect just as much | people who took the same road felt no effect at all // bicycles were much slower than the researchers had expected them to be // most people forgot the church and the bridge | both halves felt it, and the size of the effect was the same | **If + 過去形 〜 should have …. In fact, …** は、「この説が正しければこうなるはずだが、実際はちがった」という**反証**の型です。
Q スライド | Which best fits [3] on Slide 3? | shorter than it turns out to be | longer than it turns out to be // more expensive than usual // more interesting than the way back | We think that the trip will be quick, and it takes longer than we expected | 行きは too hopeful=「早く着く」と**甘く**予想します。長く予想するのは**帰り**の方。
Q スライド | Which best fits [4] on Slide 4? | on roads that people use every day | on trips to a foreign country // when people travel with friends // when nobody is waiting at the end | the effect seems to become weak on roads that we take every day | 理由は「正されるべき**まちがった期待がない**」から。毎日通えば、予想が正確になります。
T 2つ選ぶ | Which two pieces of advice agree with the article? (Choose two. The order does not matter.) | Tell visitors that the walk will be longer than it is. // Do not look at your watch often while you are waiting. | Always use a different road when you go home. // Tell children that the station is very near to keep them happy. // Give up a new task if the first try takes too long. | 組 | * | Tell them that it is a little **farther** than it really is と、put your clock where you **cannot see** it の言いかえです。「すぐそこ」は、してはいけない例。
K The time has not changed. The thing that we compare it with has. | 文末の has の後ろに **changed が省略**されている。主語は The thing (that we compare it with)。
M 帰り道が短く感じるのは、道を知っているからではなく、行きは早く着くと期待しすぎ、帰りは長く予想するためだと考えられる。
Z 3,3,3,3,4
# k-r2-8 | 共通テスト | 現金をやめてよいか | 意見と資料 | 社会・経済 | Should Shops Stop Taking Cash?
S 第8問(17点・目安15分)。「店は現金の受けとりをやめるべきか」というエッセイを書くために、6人の意見と2つの資料を読んでいます。
B Step 1: Opinions. Farid (café owner): Every night I used to spend forty minutes counting coins, and twice a year somebody made a mistake that took hours to find. Since I stopped taking cash, I have been able to go home earlier, and there is nothing in the shop to steal. A few customers were angry, but most of them now thank me for the shorter lines.
J ステップ1: 意見。ファリド(カフェの店主): 以前は毎晩、硬貨を数えるのに40分かかり、年に2回は、だれかのまちがいを見つけるのに何時間もかかりました。現金をやめてからは、早く帰れるようになり、店には盗まれるものがありません。怒った客も少しいましたが、今ではほとんどの人が、列が短くなったと感謝してくれます。
B Greta (retired nurse): I am eighty-one. I can use a card, but my hands shake, and the machine gives me only a few seconds. With coins, I can take my time, and I know exactly what I have left on the last day of the month. A town where I cannot buy bread is not my town any more.
J グレタ(退職した看護師): 私は81歳です。カードは使えますが、手が震えますし、機械は数秒しか待ってくれません。硬貨なら、ゆっくりできますし、月末に、いくら残っているかが正確にわかります。パンを買えない町は、もう私の町ではありません。
B Hugo (high school student): I pay for everything with my phone, and I like it. But last month I found that I had spent twice as much as I thought. When the money is only a number on a screen, it does not hurt to say goodbye to it.
J ヒューゴ(高校生): ぼくは何でも携帯電話で払いますし、気に入っています。でも先月、思っていた2倍も使っていたことに気づきました。お金が画面の上の数字でしかないと、別れを告げても痛くないのです。
B Ines (engineer): When the big storm cut the power for two days, only one shop on our street could sell water. It was the one with an old cash box. I use cards every day, but a system with only one leg will fall some day.
J イネス(技術者): 大嵐で2日間停電したとき、私たちの通りで水を売ることができたのは、1軒だけでした。古い現金箱のある店です。私は毎日カードを使いますが、1本足のしくみは、いつか倒れます。
B Kofi (bus company manager): Our drivers used to carry change, and every winter one or two of them were attacked for it. Two years ago we removed the cash boxes. Since then there has not been a single attack, and the buses are on time because nobody is looking for a coin at the door. I cannot think of any reason to go back.
J コフィ(バス会社の部長): うちの運転手は、以前はつり銭を持ち歩いていて、毎年冬になると、1人か2人が、それを目当てにおそわれました。2年前、現金箱を取り外しました。それ以来、そうした事件は1件もなく、乗り口で硬貨をさがす人がいないので、バスは時間どおりです。元に戻す理由は、1つも思いつきません。
B Lena (mother of two): I give my children ten coins every Sunday. They put them in a jar, take them out, and count them again, and that is how they learn what "enough" means. But this is something that parents do at home. Shops are free to choose what they like, and I do not mind if they take only cards.
J レナ(2人の子の母): 毎週日曜日、子どもたちに硬貨を10枚あげます。子どもたちは、それをびんに入れ、取り出して、また数えます。そうやって「足りる」とはどういうことかを学ぶのです。でも、これは親が家ですることです。店は好きなように選んでよいし、カードだけになっても、私はかまいません。
B Step 2: Your position. You have decided to write that shops should be free to encourage cards, but must continue to accept cash.
J ステップ2: あなたの立場。「店がカードを勧めるのは自由だが、現金も受けとり続けなければならない」と書くことに決めました。
B Step 3: Source A. In Sweden, one of the countries that use the least cash, many shops, buses, and even churches stopped taking it years ago. Paying became fast and cheap, and crimes such as bank robbery became rare. For most people the change was welcome. Yet it was not equally easy for everyone. Older people, people with some disabilities, and people who had just arrived in the country reported trouble with everyday payments. Some asked a neighbor or a grandchild to pay for them, and so lost a part of their independence. Another kind of crime grew, too: people were cheated by phone or on the Internet. In recent years the country's own leaders have changed their tone. They now advise every home to keep some cash for a week or so, in case the power or the network fails, and they have discussed rules to make sure that food and medicine can be bought with it. The lesson is not that Sweden was wrong to use cards. It is that cash is like a stairway in a building with elevators. Few people use it on an ordinary day, but nobody would agree to build without one.
J ステップ3: 資料A。現金の使用が最も少ない国の1つであるスウェーデンでは、何年も前に、多くの店、バス、教会までもが、現金の受けとりをやめました。支払いは速く、安くなり、銀行強盗のような犯罪は、まれになりました。ほとんどの人には、歓迎すべき変化でした。しかし、だれにとっても同じように楽だったわけではありません。高齢の人、障害のある人の一部、入国したばかりの人は、日々の支払いに困っていると報告しました。近所の人や孫に代わりに払ってもらい、自分のことを自分でする力を、一部失った人もいます。別の種類の犯罪も増えました。電話やインターネットでだまされるのです。近年、国の指導者たち自身が、調子を変えました。今では、停電や通信の故障に備えて、1週間分ほどの現金をどの家庭にも置くように勧め、食料や薬を現金で買えるようにする規則を話し合っています。教訓は、スウェーデンがカードを使ったのがまちがいだった、ということではありません。現金は、エレベーターのある建物の階段のようなものだ、ということです。ふだんの日に使う人は少なくても、階段なしで建てることには、だれも賛成しないでしょう。
C bar | Source B: People Who Say They Would Have Trouble Without Cash | % of each age group | 18–29:12;30–49:16;50–69:29;70 and over:47
J 資料B: 現金がないと困ると答えた人(各年齢層での%)。18〜29歳 12、30〜49歳 16、50〜69歳 29、70歳以上 47。
G Your Essay Outline | Part;Content | Title;Keep the Stairs | Introduction;cards are useful, and more shops refuse cash | Reason 1;[1] (based on Step 1) | Reason 2;[2] (based on Source A) | Reason 3;[3] (based on Source B) | Conclusion;encourage cards, but accept cash
J エッセイの構成。題「階段を残そう」。導入: カードは便利で、現金を断る店が増えている。理由1: [1](ステップ1から)。理由2: [2](資料Aから)。理由3: [3](資料Bから)。結論: カードを勧めても、現金は受けとる。
W n robbery=robbery | 強盗
W n disabilities=disability | 障害
W i in case=in case | 〜に備えて
W v encourage=encourage | 勧める
W n elevators=elevator | エレベーター
Q 意見 | What does Hugo mean by "it does not hurt to say goodbye to it"? | It is easy to spend too much when we cannot see real money. | He does not mind lending money to his friends. // He is glad that he no longer uses his phone to pay for things. // It is painless to work for only a little money. | I had spent twice as much as I thought | 「痛くない」=お金が減る**実感がない**。直前の「思った2倍も使っていた」が、その具体例です。
Q 共通点 | On which point do Farid and Ines agree? | Paying by card is useful in daily life. | Shops should keep some cash for a storm. // Customers who use cash should pay more. // Counting coins takes too much time. | I use cards every day | イネスは現金も必要だと言いますが、カードは**毎日使っています**。立場がちがう2人にも、共通点はあります。
T 立場と理由 | Which two people's opinions support your position in Step 2? (Choose two. The order does not matter.) | Greta // Ines | Farid // Kofi // Lena | 組 | * | 「現金も受けとり続ける」を支えるのは、カードだけでは困る人(グレタ)と、停電の話(イネス)。レナは硬貨のよさを語りますが、**店がカードだけでもかまわない**と言っているので、立場がちがいます。
Q アウトライン | Based on Source A, which is the most appropriate for [2]? | Even a country that uses little cash now sees a need to keep it for some people and for emergencies. | Sweden has decided to stop using cards and go back to cash because every kind of crime increased. // A country becomes completely safe when it gives up cash. // Most people in Sweden were against the change from the beginning. | They now advise every home to keep some cash | 「ほとんどの人には歓迎」「カードがまちがいだったのではない」という**断り書き**に反する選択肢を消します。犯罪は、種類が変わっただけです。
Q 資料の読み取り | Based on Source B, which is the most appropriate for [3]? | The share of people who need cash rises with age, to nearly half of those aged 70 or over. | People under thirty would have no trouble without cash. // More than half of all people cannot live without cash. // The share of people who need cash is highest among people in their fifties and falls after that. | * | 12 → 16 → 29 → 47 と年齢とともに上がり、47% は nearly half。18〜29歳も12%は困るので、**no trouble は言いすぎ**です。
K nobody would agree to build without one | one = a stairway。**would** は「(もし聞かれても)賛成しないだろう」という仮定の気持ち。
M 現金をやめると速く安全になる一方、高齢者や停電時には困る。現金はエレベーターのある建物の階段のようなもので、残しておくべきだ。
Z 3,3,4,3,4
`;

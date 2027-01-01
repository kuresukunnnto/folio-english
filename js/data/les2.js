// 基礎講座の中ほど(高校: 文の骨組み、動詞の形、準動詞)。書き方は lesson.js の先頭
export default String.raw`
@ d-parts | 2 | 品詞と、文の部品 | g-5
L 高校の英語は、単語の意味を並べるのではなく「どの部品か」を見て読む。その部品の名前をそろえる。
H なぜ部品を見るのか
T 短い文なら、単語の意味をつなげば読める。長い文ではそれが通じない。**どれが主語で、どれが動詞か**を決めないと、意味が何通りにも見えてしまうから。部品は4つだけなので、ここで名前を覚えてしまおう。
G 文の部品 | 記号;名前;役目 | S;主語;〜は、〜が | V;動詞;〜する、〜である | O;目的語;動作を受けるもの。〜を、〜に | C;補語;SやOが「何であるか、どんな様子か」
E S:The boy / V:opened / O:the window. | 少年は窓を開けた。 | 窓は「開ける」動作を受けるので O
E S:The boy / V:is / C:kind. | 少年は親切だ。 | kind は少年の様子なので C
Q She is a doctor. の a doctor は? | C(補語) | O(目的語) // S(主語) | she = a doctor。主語が「何であるか」を言っているので C。
H O と C の見分け方
T 迷ったら**イコールで結べるか**を試す。S と結べれば C、結べなければ O。
E S:He / V:became / C:a teacher. | 彼は先生になった。 | He = a teacher なので C
E S:He / V:met / O:a teacher. | 彼は先生に会った。 | He と a teacher は別の人なので O
Q The soup tastes good. の good は? | C | O // M | The soup = good(スープがおいしい)なので C。
H 残りは全部 M(修飾語)
T S, V, O, C のどれでもなく、場所・時・様子などの説明を足しているものを **M** と呼ぶ。**前置詞 + 名詞**のまとまりは、ほぼ M と考えてよい。M を外しても、文の骨組みは残る。
E M:In the morning, / S:my father / V:drinks / O:coffee / M:in the kitchen. | 朝、父は台所でコーヒーを飲む。 | 骨組みは my father drinks coffee
Q The cat on the chair sleeps all day. の S と V は? | The cat と sleeps | the chair と sleeps // The cat と day | on the chair は前置詞のまとまりなので、骨組みから外す。S になれるのは The cat。
N 前置詞のついた名詞は、S にも O にも C にもならないのが原則。
H 品詞と部品の対応
T 品詞は単語の種類、部品は文の中での役目。どの品詞がどの部品になれるかは決まっている。
G 品詞と部品 | 品詞;なれる部品 | 名詞;S, O, C | 形容詞;C になるか、名詞を説明する | 副詞;M だけ。動詞・形容詞・文全体などを説明する | 動詞;V
W She looks happily. | She looks happy. | C になれるのは形容詞。副詞の happily は C になれない。
Q He speaks English ( ). | fluently | fluent // fluency | 「流ちょうに話す」と動詞を説明するので副詞。fluent は形容詞、fluency は名詞。
Z 部品は S, V, O, C の4つ。残りは M
Z S とイコールなら C、イコールでなければ O
Z 前置詞 + 名詞は、まず M として外す

@ d-form3 | 2 | 文型 その1 SV・SVC・SVO | g-5
L 動詞の後ろに何が来るかで、文の形は5つに分かれる。まず3つ。
H 動詞が、後ろの形を決める
T 英語の文は、並び方で意味が決まる。その並び方を決めているのが**動詞**。動詞を見たら「この後ろに、何が必要か」を考える。
H SV 後ろに何もいらない
T 主語と動詞だけで文が成り立つ。後ろに続くのは M ばかりで、何語あっても文型は SV のまま。
E S:The train / V:arrived / M:at the station / M:ten minutes late. | 電車は10分おくれて駅に着いた。 | 骨組みは The train arrived だけ
Q Birds sing in the trees every morning. の文型は? | SV | SVO // SVC | in the trees も every morning も M。sing の後ろに O も C もない。
H SVC 主語とイコール
T 後ろの言葉が主語の説明になる。この形をとる動詞は、be動詞と、次のなかま。
G SVC をとる動詞 | なかま;動詞 | 〜になる;become, get, turn, grow | 〜のままでいる;keep, stay, remain | 〜に見える・感じられる;look, seem, sound, feel, taste, smell
E S:The leaves / V:turned / C:red. | 葉が赤くなった。 | The leaves = red
E S:Your idea / V:sounds / C:great. | あなたの考えはすばらしく聞こえます。
T 知らない動詞でも、後ろが**形容詞**で終わっていたら、「S が C である」という関係と、「なる、のまま、見える」のどれかで読める。
E S:The shop / V:remained / C:open / M:until midnight. | その店は真夜中まで開いたままだった。
Q The weather turned cold. の turned の意味は? | 〜になった | 〜を回した // 〜へ曲がった | 後ろが形容詞 cold で、The weather = cold。SVC の turn は「〜になる」。
H SVO 動作を受けるもの
T 後ろに「〜を、〜に」にあたる名詞を必要とする。S と O は別のもの。O を必要とする動詞を**他動詞**、いらない動詞を**自動詞**と呼ぶ。
E S:The company / V:runs / O:three hotels / M:in Kyoto. | その会社は京都で3つのホテルを経営している。
T 同じ run でも、後ろに O がなければ「走る」、あれば「〜を経営する」。**文型が変わると、意味も変わる**。
Q He grows vegetables. と He grew tired. の grow の意味の組み合わせは? | 〜を育てる / 〜になる | 育つ / 〜を育てる // どちらも「育つ」 | 前は vegetables が O なので「育てる」。後ろは He = tired の SVC なので「〜になる」。
H 日本語につられやすい他動詞
T 日本語で「〜に」「〜について」と言っても、英語では前置詞なしで O を直接置く動詞がある。
G 前置詞をつけない動詞 | 動詞;意味 | discuss;〜について話し合う | enter;〜に入る | marry;〜と結婚する | reach;〜に着く | mention;〜について述べる
W We discussed about the plan. | We discussed the plan. | discuss は「〜を論じる」と覚えると、about を入れなくなる。
Q She ( ) her best friend last month. | married | married with // married to | marry は他動詞。「〜と」につられて with を入れない。
Z 後ろに必要なものがなければ SV
Z 後ろが S とイコールなら SVC、別のものなら SVO
Z 同じ動詞でも、文型が変われば意味が変わる

@ d-form5 | 2 | 文型 その2 SVOO・SVOC | g-5
L 動詞の後ろに2つ並ぶ形。2つがイコールかどうかで読み分ける。
H SVOO 人に物を
T 「だれかに何かを渡す」気持ちの動詞は、**人、物の順**に O を2つ並べる。この形で出てきたら、知らない動詞でも「人に物を与える」方向で読める。
E S:The teacher / V:gave / O1:us / O2:a lot of advice. | 先生は私たちにたくさんの助言をくれた。
E S:This app / V:saves / O1:me / O2:time. | このアプリは私の時間を省いてくれる。 | 「時間を与える」のなかま
T 物を先に言うときは前置詞を足して SVO にする。相手に届く動作(give, show, teach, send)は **to**、相手のためにする動作(buy, make, cook)は **for**。
Q My aunt bought a dress ( ) me. | for | to // of | buy は「〜のために」する動作なので for。
H SVOC O と C がイコール
T 後ろに2つ並んでいて、**O = C** の関係になるのが SVOC。「O を C にする」「O を C と呼ぶ、思う」など。
E S:The news / V:made / O:her / C:sad. | その知らせは彼女を悲しませた。 | her = sad
E S:I / V:found / O:the book / C:difficult. | その本は(読んでみると)難しいとわかった。 | the book = difficult
E S:Please keep / O:the door / C:open. | ドアを開けたままにしておいてください。
Q I found the box empty. の意味は? | 箱が空だとわかった | 空の箱を見つけた // 箱を空にした | the box = empty の SVOC。「空の箱を見つけた」なら I found the empty box. となる。
H 2つ並んだら、イコールを試す
G SVOO と SVOC | 文;後ろの2つの関係;文型 | He made me lunch.;me と lunch は別のもの;SVOO 私に昼食を作ってくれた | He made me happy.;me = happy;SVOC 私を幸せにした
Q They named the baby Haru. の文型は? | SVOC | SVOO // SVO | the baby = Haru なので SVOC。「赤ちゃんをハルと名づけた」。
H C に動詞が入るとき
T SVOC の C には、動詞の形を変えたものも入る。このとき O と C は「**O が C する**」という、主語と動詞の関係になる。ここが長い文を読む鍵になる。
E S:I / V:saw / O:a man / C:cross the street. | 男の人が通りを渡るのを見た。 | a man が cross する
E S:We / V:want / O:the rain / C:to stop. | 雨がやんでほしい。 | the rain が stop する
Q I heard someone call my name. で、call したのは? | someone | I // my name | O の someone と C の call が、主語と動詞の関係。
Q Her smile made us ( ). | comfortable | comfortably // comfort to | us = comfortable。C には形容詞が入り、副詞は入らない。
Z 後ろの2つがイコールでなければ SVOO、イコールなら SVOC
Z SVOO は「人に物を与える」気持ち
Z C が動詞の仲間なら「O が C する」と読む

@ d-chunk | 2 | 句と節 かたまりで見る | g-long
L 長い文は、大きなかたまりを1つの部品として見ると、短い文と同じ形になる。
H かたまりは、1つの単語の代わり
T I know **him**. の him の場所に、**that he is honest** を入れてもよい。6語が増えたのではなく、**him の場所に大きな部品が1つ入った**だけ。かたまりの種類は、名詞・形容詞・副詞の3つしかない。
E S:I / V:know / O:him. | 彼を知っている。
E S:I / V:know / O:that he is honest. | 彼が正直だと知っている。
G 句と節 | 名前;中身;例 | 句;中に「主語 + 動詞」がない;in the park、to read books | 節;中に「主語 + 動詞」がある;that he is honest、when I was young
Q because it was raining は、句と節のどちら? | 節 | 句 // どちらでもない | it was という「主語 + 動詞」が中にあるので節。because of the rain なら句。
H 名詞のかたまり
T S, O, C になる。「〜すること」「〜ということ」「何を〜か」などと訳す。外すと文がこわれる。
E S:To see / V:is / C:to believe. | 見ることは信じることだ(百聞は一見にしかず)。
E S:What he said / V:surprised / O:me. | 彼が言ったことは私を驚かせた。
H 形容詞のかたまり
T 名詞のすぐ後ろについて、その名詞を説明する。かっこに入れて外しても、骨組みは残る。
E S:The woman / 説明:who lives next door / V:is / C:a pilot. | となりに住んでいる女性はパイロットです。
E S:The key / 説明:on the table / V:is / C:mine. | テーブルの上のかぎは私のです。
H 副詞のかたまり
T 時・理由・条件・目的などを足す M。文の前か後ろにつき、外しても文が成り立つ。
E M:When I opened the box, / S:I / V:found / O:an old letter. | 箱を開けると、古い手紙が見つかった。
E S:She / V:got up / M:early / M:to catch the first train. | 彼女は始発に乗るために早起きした。
H 働きの見分け方
T 同じ形でも、**置かれた場所**で働きが変わる。「文の S や O の場所にあるか」「名詞のすぐ後ろか」「外しても文が残るか」を順に確かめる。
Q The book I bought yesterday is interesting. の I bought yesterday の働きは? | The book を説明する形容詞のかたまり | 文の O になる名詞のかたまり // 時を表す副詞のかたまり | 名詞のすぐ後ろで、どの本かを説明している。外すと The book is interesting. が残る。
Q I don't know when he will come. の when he will come の働きは? | know の O になる名詞のかたまり | 時を表す副詞のかたまり // he を説明する形容詞のかたまり | 外すと「私は知らない、何を?」となる。O の場所なので「彼がいつ来るか」という名詞のかたまり。
Q To master a language, you need time. の To master a language の働きは? | 目的を表す副詞のかたまり | 文の S になる名詞のかたまり // you を説明する形容詞のかたまり | S はコンマの後ろの you。外しても you need time. が残るので M、「言語を身につけるためには」。
Z かたまりは、名詞・形容詞・副詞のどれか
Z 外すとこわれるなら名詞、名詞の直後なら形容詞、外せるなら副詞
Z 先頭のかたまりの後に「コンマ + S V」が来たら、そのかたまりは M

@ e-tense | 3 | 時制の考え方 | g-verb
L 現在形・過去形・進行形・未来の言い方を、「話す人の見方」として整理し直す。
H 現在形は「いつもそうだ」
T 現在形は「今この瞬間」ではなく、**昨日も今日も明日も変わらない**ことを言う形。習慣、性質、事実、決まった予定がこれにあたる。
E S:Water / V:boils / M:at 100 degrees. | 水は100度で沸騰する。
E S:The last bus / V:leaves / M:at eleven. | 最終バスは11時に出る。 | 時刻表で決まっているので、未来でも現在形
Q What do you do? と聞かれた。ふつうの意味は? | お仕事は何ですか | 今何をしているところですか // これから何をしますか | 現在形は「いつもしていること」。今の動作なら What are you doing?
H 進行形は「途中」
T 進行形は、動作の途中を切りとる形。始まっているが、まだ終わっていない。そこから「一時的に」という気持ちも出る。
G 現在形と進行形 | 文;意味 | I live in Osaka.;大阪に住んでいる(ふだんから) | I am living in Osaka.;今は(一時的に)大阪に住んでいる
E S:The bus / V:is stopping. | バスが止まりかけている。 | 止まる動作の途中。まだ止まっていない
T know, belong, want, resemble などの**状態**は途中を切りとれないので、進行形にしない。ただし have は「食べる」など動作の意味なら進行形になる。
Q This bag ( ) to my sister. | belongs | is belonging // is belonged | belong は「属している」という状態。進行形にも受け身にもしない。
H 未来の言い方は4つ
G 未来を表す形 | 形;気持ち;例 | will;その場の決定、予想;I'll get it. | be going to;前からの予定、きざし;It's going to rain. | 現在進行形;手はずの整った予定;I'm leaving tomorrow. | 現在形;時刻表などで決まっている;The train leaves at six.
E S:I / V:am meeting / O:Ken / M:at six. | 6時にケンと会うことになっている。 | 約束ができている予定
T will be 〜ing は「そのころ、ちょうど〜しているだろう」。
E M:This time tomorrow, / S:we / V:will be flying / M:over the Pacific. | 明日の今ごろは、太平洋の上を飛んでいるだろう。
H 時と条件の副詞のかたまりでは、未来でも現在形
T when, if, until, before などが「〜のとき、もし〜なら」と **M を作る**とき、中の動詞は未来のことでも現在形にする。「そうなったら」と、もう決まったこととして前提に置く感覚。
E S:I / V:will call / O:you / M:when I get to the station. | 駅に着いたら電話します。
W If it will rain, the game will be canceled. | If it rains, the game will be canceled. | if の中は現在形。中心の文には will がつく。
T ただし、when や if のかたまりが**名詞**(いつ〜か、〜かどうか)なら、未来は will のまま。
E S:I / V:don't know / O:when he will come. | 彼がいつ来るかわからない。 | know の O。名詞のかたまりなので will
Q Let's start when everyone ( ). | arrives | will arrive // arrived | 「全員が着いたら」という時の M なので現在形。
Q I wonder if she ( ) to the party next week. | will come | comes // came | wonder の O で「来るかどうか」。名詞のかたまりなので、未来は will。
Z 現在形は「いつも」、進行形は「途中」
Z 未来の形は、決まり具合で選ぶ
Z 時・条件の M の中は現在形。名詞のかたまりなら will のまま

@ e-perf | 3 | 完了形のしくみ 過去完了と未来完了 | g-verb
L 中3で習った「今とのつながり」を、過去と未来へずらす。基準の時点をさがす読み方を身につける。
H 完了形は「基準の時点」から振り返る
T 現在完了は、**今**を基準にして、それまでのことを見る形だった。基準を過去の一点へ移せば過去完了、未来の一点へ移せば未来完了。考え方は1つだけ。
G 基準の場所 | 形;基準;例 | have + 過去分詞;今;I have finished it. | had + 過去分詞;過去の一点;I had finished it when he came. | will have + 過去分詞;未来の一点;I will have finished it by noon.
E M:When we got to the station, / S:the train / V:had already left. | 駅に着いたとき、電車はもう出てしまっていた。 | 基準は「駅に着いたとき」
T left なら「着いたとき、電車が出た」。**had** left なら「着いたときには、もう出た後」。had は「**基準より前**」の印。
Q When I arrived, they had eaten dinner. の意味は? | 着いたときには、もう夕食を終えていた | 着いてから、いっしょに夕食を食べた // 着いたとき、ちょうど食べていた | had + 過去分詞は、着いた時点より前に終わっていたことを示す。食べている途中なら were eating。
H 過去完了にも、継続・経験・完了がある
E S:She / V:had lived / M:in Kobe / M:for ten years / M:before she moved to Tokyo. | 彼女は東京へ引っ越す前、神戸に10年住んでいた。 | 基準までの継続
E S:I / V:had never seen / O:the sea / M:until I was ten. | 10歳になるまで、海を見たことがなかった。 | 基準までの経験
H 大過去 前後をはっきりさせる
T 2つの過去の出来事を、起きた順と逆に言うとき、**先に起きたほうを had + 過去分詞**にする。起きた順に言うなら、過去形を並べるだけでよい。
E S:I / V:lost / O:the watch / 説明:that my father had given me. | 父がくれた腕時計をなくした。 | くれたのは、なくすより前
Q I realized that I ( ) my umbrella on the train. | had left | have left // leave | 気づいた時点より前に置き忘れたので、過去完了。
H 未来完了
T 「(未来の)そのときまでには、終わっているだろう」。**by 〜**(〜までには)、**by the time S V** とよくいっしょに使う。
E M:By next March, / S:I / V:will have read / O:fifty books. | 来年の3月までには、本を50冊読み終えているだろう。
Q By the time you come back, I ( ) dinner. | will have cooked | cooked // have cooked | 「あなたがもどるまでには」という未来の一点が基準。by the time の中は時の M なので現在形。
H 長文での読み方
T 物語の途中に had + 過去分詞が出てきたら、**話が少し前にさかのぼった**合図。「実は、その前に…」と心の中で足して読むと、時間の順番をまちがえない。
E S:Mia / V:opened / O:the door. / S:Someone / V:had cleaned / O:the room. | ミアはドアを開けた。だれかが部屋をそうじしてあった。 | そうじは、ドアを開けるより前
Q Tom smiled. He had found the answer. で、先に起きたのは? | 答えを見つけた | 笑った // 同時に起きた | 文の順番と、起きた順番は逆。had found が前の出来事。
Z 完了形は、基準の時点から振り返る形
Z had + 過去分詞は「基準の過去より前」
Z by + 未来の時 なら will have + 過去分詞

@ e-seq | 3 | 時制の一致と話法 | g-verb
L だれかの言葉や考えを伝えるとき、動詞や代名詞をどうずらすか。
H 中心の動詞が過去なら、中の動詞もずれる
T 「彼は忙しいと言った」。日本語は「忙しい」のままだが、英語は said に合わせて **was** にする。これが**時制の一致**。
E S:He / V:said / O:that he was busy. | 彼は忙しいと言った。 | 「忙しかった」と訳さない
G ずらし方 | もとの言葉;伝える文の中 | 現在形;過去形 | 過去形・現在完了;had + 過去分詞 | will;would | can, may;could, might
E S:She / V:told / O1:me / O2:that she had lost her phone. | 彼女はスマホをなくしたと私に言った。 | なくしたのは、言うより前
Q I thought you ( ) angry. (「あなたは怒っている」と思った) | were | are // had | thought に合わせて過去形。日本語の「怒っている」につられない。
H ずらさないとき
T 中身が、今も変わらない真理や習慣なら、現在形のままでよい。歴史上の事実は過去形のまま。
E S:We / V:learned / O:that light travels faster than sound. | 光は音より速く進むと習った。
Q We learned that the war ( ) in 1945. | ended | would end // has ended | 歴史上の事実は過去形のままにするのがふつう。1945年という過去の一点もある。
H 直接話法を間接話法にする
T 引用符を使ってそのまま伝えるのが直接話法、自分の言葉に直すのが間接話法。**話す人の立場**に合わせて、代名詞・時・場所の言葉も変える。
E S:He / V:said, / O:"I will call you tomorrow." | 彼は「明日、電話するよ」と言った。
E S:He / V:said / O:that he would call me the next day. | 彼は次の日に電話すると言った。 | I → he、you → me、tomorrow → the next day
G 伝える文の型 | もとの言葉;伝える動詞の形 | ふつうの文;say that 〜、tell 人 that 〜 | はい・いいえの疑問文;ask 人 if / whether S V | 疑問詞の疑問文;ask 人 疑問詞 S V | 命令文;tell 人 to 〜 | お願い;ask 人 to 〜
E S:She / V:asked / O1:me / O2:if I was hungry. | 彼女は私に、おなかがすいているかとたずねた。 | 語順は「主語 + 動詞」
Q He said to me, "Where do you live?" を伝える文は? | He asked me where I lived. | He asked me where did I live. // He said me where I lived. | 疑問詞 + 主語 + 動詞の順。asked に合わせて lived。
Q The doctor said to him, "Don't smoke." を伝える文は? | The doctor told him not to smoke. | The doctor told him to not smoking. // The doctor said him don't smoke. | 命令は tell + 人 + (not) to 〜。
Z 中心の動詞が過去なら、中の動詞を1つ前へずらす
Z 変わらない真理は現在形のまま
Z 伝えるときは、代名詞・時・場所も話す人に合わせる

@ e-aux1 | 3 | 助動詞 その1 義務・許可・推量 | g-aux
L 1つの助動詞に意味がいくつもあるのではなく、2つの顔がある。その見方で整理する。
H 2つの顔
T どの助動詞にも、**行動についての意味**(〜してよい、〜しなければならない)と、**話す人の推量**(〜かもしれない、〜にちがいない)の2つの顔がある。力の強さはどちらの顔でも同じ。
G 助動詞の2つの顔 | 助動詞;行動;推量 | must;しなければならない;〜にちがいない | should;すべきだ;〜のはずだ | may;してもよい;〜かもしれない | can;できる;〜ことがありうる
E S:You / V:must finish / O:it / M:today. | 今日終えなければならない。 | 行動
E S:He / V:must be / C:tired. | 彼は疲れているにちがいない。 | 推量
T 見分ける手がかりは、後ろの動詞。**be や know のような状態の動詞なら推量**になりやすい。
Q There's no light in the window. They must be asleep. の must は? | 〜にちがいない | 〜しなければならない // 〜してはいけない | 明かりがないという証拠からの推量。
H 推量の強さ
T must(ほぼ確実) > should(たぶん) > may, might, could(かもしれない)の順に弱くなる。might や could は may の過去形の意味ではなく、**さらにひかえめな推量**として、今のことに使う。
E S:It / V:might snow / M:tonight. | 今夜は雪が降るかもしれない。
T must(ちがいない)の反対は must not ではなく **cannot**(〜のはずがない)。
E S:That / V:cannot be / C:true. | それは本当のはずがない。
Q He has just eaten three hamburgers. He ( ) be hungry. | can't | must // mustn't | たくさん食べた直後だから「空腹のはずがない」。mustn't は禁止の意味。
H must と have to
T must は**話す人が**「しなさい」と思う気持ち、have to は**まわりの事情**でそうする必要があること。過去の「しなければならなかった」は must に過去形がないので **had to** を使う。
E S:I / V:had to walk / M:home / M:because the trains had stopped. | 電車が止まっていたので、歩いて帰らなければならなかった。
Q Yesterday I ( ) get up at five. | had to | must // have to | 過去の必要は had to。
H can と be able to
T 「(一度)できた」と、過去に実際にやりとげたことを言うときは **was able to** や managed to を使う。could は「する力があった」を表し、実際にしたかどうかまでは言わない。
E S:The door / V:was / C:locked, / 接:but / S:we / V:were able to get / M:out. | ドアにはかぎがかかっていたが、私たちは外に出ることができた。
Q The fire spread quickly, but everyone ( ) escape. | was able to | can // could to | その場で実際に逃げられた、一度きりの成功なので was able to。
Z 助動詞は、行動の意味と推量の意味の2つの顔をもつ
Z 推量は must > should > may, might
Z 「〜のはずがない」は cannot

@ e-aux2 | 3 | 助動詞 その2 過去への推量と慣用 | g-aux
L must have 〜 や should have 〜 を、「助動詞は今の気持ち、have + 過去分詞は過去」と分けて読む。
H 助動詞 + have + 過去分詞
T 助動詞そのものは**今の気持ち**を表すので、形を変えても過去の話にはならない。そこで、**過去のことには have + 過去分詞**を後ろに置く。「過去のことを、今こう思う」という形。
G 過去のことを今どう思うか | 形;意味 | must have + 過去分詞;〜したにちがいない | may / might have + 過去分詞;〜したかもしれない | cannot / could not have + 過去分詞;〜したはずがない | should have + 過去分詞;〜すべきだったのに
E S:The road / V:is / C:wet. / S:It / V:must have rained / M:last night. | 道がぬれている。昨夜、雨が降ったにちがいない。 | 今の推量 + 昨夜の出来事
E S:She / V:cannot have said / O:such a thing. | 彼女がそんなことを言ったはずがない。
Q My wallet isn't in my bag. I ( ) it at the shop. | may have left | may leave // must leave | 店に置き忘れたのは過去なので、have + 過去分詞にする。
H しなかった後悔
T **should have + 過去分詞**は「〜すべきだったのに(**しなかった**)」。実際には起きなかったことがかくれている。否定の should not have 〜 は「〜すべきでなかったのに(してしまった)」。
E S:I / V:should have left / M:earlier. | もっと早く出るべきだった。 | 実際には早く出なかった
Q You should have seen the movie. の意味は? | 見ればよかったのに(見なかった) | 見たはずだ // 見なければならない | しなかったことを残念に思う言い方。
Q I shouldn't have eaten so much. と言った人は? | たくさん食べた | あまり食べなかった // これから食べるところだ | 「食べすぎなければよかった」。実際には食べてしまった。
H used to と would
T 「昔は〜だった(今はちがう)」は **used to + 元の形**。昔の習慣にも状態にも使える。would は「(昔)よく〜したものだ」という習慣だけで、状態には使わない。
E There / V:used to be / S:a school / M:here. | 昔、ここには学校があった。 | 今はない
W There would be a school here when I was a child. | There used to be a school here when I was a child. | 「あった」は状態なので would は使えない。
N be used to 〜ing は「〜に慣れている」。to の後ろが 〜ing で、意味もまったくちがう。
Q I'm used to ( ) early. (早起きには慣れている) | getting up | get up // got up | be used to の to は前置詞なので、後ろは 〜ing。
H 決まった言い方
G 助動詞の慣用表現 | 形;意味 | had better + 元の形;〜したほうがよい(しないと困る) | would rather A than B;B よりむしろ A したい | may well + 元の形;〜するのももっともだ、たぶん〜だろう | cannot help 〜ing;〜せずにはいられない | cannot … too 〜;いくら〜しても…しすぎることはない
E S:You / V:cannot be / C:too careful. | いくら注意しても、しすぎることはない。
Q You ( ) go alone at night. (行かないほうがいい) | had better not | had not better // hadn't better to | had better をひとまとまりと見て、not はその後ろ。to はつかない。
Z 助動詞は今の気持ち、have + 過去分詞が過去のこと
Z should have + 過去分詞は、しなかった後悔や非難
Z used to は「今はちがう」。be used to 〜ing は「慣れている」

@ e-pass | 3 | 受動態を広げる | g-pass
L 受け身の基本を、文型・助動詞・群動詞と組み合わせる。なぜ受け身にするのかも考える。
H なぜ受け身を使うのか
T 英語の受け身は「被害」を表す形ではない。**話の中心にしたいものを主語に置く**ための形。だれがしたかが、わからない・言う必要がないときに自然に出てくる。
E S:The bridge / V:was built / M:in 1932. | その橋は1932年に建てられた。 | 大工の名前より、橋の話をしたい
T 説明文や科学の文章に受け身が多いのは、「だれが実験したか」より「何がどうなったか」が大事だから。
H 時制・助動詞との組み合わせ
T be の部分を変えるだけ。過去分詞はいつも動かない。
G 受け身のいろいろな形 | 形;例 | 進行形 be being + 過去分詞;The room is being cleaned. | 完了形 have been + 過去分詞;The room has been cleaned. | 助動詞 + be + 過去分詞;The room must be cleaned.
E S:A new station / V:is being built / M:near my house. | 家の近くで、新しい駅が建てられているところだ。 | 進行形(途中)+ 受け身
E S:The report / V:has already been sent. | 報告書はもう送られた。
Q The problem ( ) yet. | has not been solved | has not solved // is not being solved | 問題は「解かれる」側で、yet があるので現在完了の受け身。
H SVOO と SVOC の受け身
T O が主語に動くだけなので、**残った部品は動詞の後ろにそのまま残る**。過去分詞の後ろに名詞や形容詞が続いていても、あわてない。
E S:I / V:was given / O:a second chance. | 私はもう一度機会を与えられた。 | They gave me a second chance. の me が主語になった
E S:He / V:is called / C:"the King of Pop." | 彼は「ポップの王様」と呼ばれている。 | 残った C
Q She was asked ( ) a speech. | to make | make // made | They asked her to make a speech. の to make がそのまま残る。
T make + O + 元の形、see + O + 元の形を受け身にすると、元の形に **to** が現れる。
E S:We / V:were made / 動作:to wait / M:for two hours. | 私たちは2時間待たされた。
H 群動詞は、ひとかたまりのまま
T laugh at, take care of, speak to のように、いくつかの語で1つの動詞になるものは、前置詞まで残す。
E S:The boy / V:was laughed at / M:by his classmates. | その少年は同級生に笑われた。 | at を落とさない
Q The children were ( ) by their aunt. | taken care of | taken care // taking care of | take care of までが1つの動詞。of を残す。
H It is said that 〜
T 「〜と言われている」は **It is said that S V**。that の中の主語を前に出して **S is said to 〜** とも言える。say のほか、think, believe, expect も同じ形になる。
E S:It / V:is said / 本当の主語:that the tree is 3,000 years old. | その木は樹齢3,000年だと言われている。
E S:The tree / V:is said / 動作:to be 3,000 years old. | (同じ意味)
Q He is ( ) to be the best player in the team. | said | saying // told that | It is said that he is the best 〜 を、he を主語にして言いかえた形。
Z 受け身は、話の中心を主語に置くための形
Z be の部分だけが、進行形・完了形・助動詞に合わせて変わる
Z O が1つ前に動くだけ。残りの部品はそのまま後ろに残る

@ f-inf1 | 4 | 不定詞 その1 3つの働きを見分ける | g-to
L to 〜 を見たとき、場所から働きを決める手順を身につける。
H to 〜 は「これから向かう」
T to はもともと「〜へ」と方向を示す言葉。だから to 〜 には「**これから〜する**」という、まだしていない感じがある。want, hope, decide, plan の後ろが to 〜 になるのはこのため。
H 場所で働きを決める
G to 〜 の場所と働き | 場所;働き;訳し方 | S, O, C の場所;名詞;〜すること | 名詞のすぐ後ろ;形容詞;〜するための、〜すべき、〜する | それ以外(外しても文が残る);副詞;〜するために、〜して、〜するには
E S:My dream / V:is / C:to become a nurse. | 私の夢は看護師になることだ。 | C の場所なので名詞
E S:She / V:has / O:the ability / 説明:to make people smile. | 彼女には人を笑顔にする力がある。 | 名詞の直後なので形容詞
E S:He / V:saved / O:money / M:to buy a bike. | 彼は自転車を買うためにお金をためた。 | money の説明ではなく、saved の目的
Q I have something to tell you. の to tell you の働きは? | something を説明する | 目的を表す // have の O になる | 名詞 something の直後で「あなたに伝えるべきこと」。
H 形容詞の働きで、前置詞が残るとき
T 「住むための家」は a house to live **in**。live in the house と言うので、in が必要になる。名詞を動詞の後ろにもどしてみると確かめられる。
E S:I / V:need / O:a friend / 説明:to talk with. | 話し相手になる友だちがほしい。 | talk with a friend なので with が残る
Q Please give me a chair ( ). | to sit on | to sit // sitting | sit on a chair と言うので、on を残す。
H 副詞の働きのいろいろ
G 副詞の働き | 意味;例 | 目的 〜するために;I got up early to study. | 感情の原因 〜して;I'm glad to see you. | 判断の根拠 〜するなんて;You are kind to help me. | 結果 (その結果)〜する;She grew up to be a doctor.
E S:He / V:tried / M:hard, / M:only to fail. | 彼はがんばったが、結局失敗した。 | only to 〜 は「結局〜しただけだった」
T 目的をはっきり言うときは **in order to 〜**、**so as to 〜** を使う。否定は to の前に not を置き、in order not to 〜 となる。
Q She lived to be ninety. の意味は? | 90歳まで生きた | 90歳になるために生きた // 90歳の人と暮らした | 結果の用法。「生きて、その結果90歳になった」。
Q We hurried ( ) miss the train. (乗りおくれないように) | so as not to | not so as to // so as to not be | 否定の not は to の直前に置く。
Z to 〜 は「これから向かう」気持ち
Z S, O, C の場所なら名詞、名詞の直後なら形容詞、残りは副詞
Z 名詞を動詞の後ろにもどして、前置詞が必要か確かめる

@ f-inf2 | 4 | 不定詞 その2 だれが、いつ、どんな形で | g-to,g-5
L to 〜 の動作を「だれが、いつ」するのかを読みとる。原形不定詞もここで整理する。
H だれがするのか
T to 〜 の動作をする人は、ふつう文の主語。ちがう人がするときは、to の前に **for 人**を置く。人の性質をほめたりけなしたりする形容詞(kind, wise, foolish, careless など)のときは **of 人**になる。
E S:It / V:is / C:natural / 人:for parents / 本当の主語:to worry. | 親が心配するのは当然だ。
E S:It / V:was / C:careless / 人:of you / 本当の主語:to leave the door open. | ドアを開けたままにするとは、君は不注意だった。 | You were careless. と言える
Q It was kind ( ) her to show me the way. | of | for // to | She was kind. と言えるので of。
H SVO to 〜 の動詞
T **V + 人 + to 〜** の形では、人が to 〜 をする。「人が〜するように、働きかける、認める」動詞がこの形をとる。
G 人 + to 〜 をとる動詞 | 動詞;意味 | allow, permit;〜するのを許す | enable;〜できるようにする | encourage;〜するよう励ます | advise;〜するよう助言する | force;むりに〜させる | expect;〜すると予想する | cause;〜する原因になる
E S:The Internet / V:enables / O:us / C:to work from home. | インターネットのおかげで、私たちは家で働ける。
Q My parents allowed me ( ) abroad. | to study | study // studying | allow + 人 + to 〜。let なら let me study と to がつかない。
H to のない形をとる動詞
T **使役動詞** make, have, let と、**知覚動詞** see, hear, feel などは、O の後ろに to のない元の形を置く。
G 使役動詞のちがい | 形;気持ち | make + O + 元の形;(いやでも)〜させる | have + O + 元の形;(仕事や役目として)〜してもらう | let + O + 元の形;(したいように)〜させてやる | get + O + to 〜;(説得して)〜してもらう
E S:I / V:had / O:the doctor / C:look at my knee. | 医者にひざを診てもらった。
E S:I / V:felt / O:the ground / C:shake. | 地面がゆれるのを感じた。
Q I got my brother ( ) me with my homework. | to help | help // helped | get だけは to が必要。
H いつのことか
T to + 元の形は、中心の動詞と**同じ時**か、それより後。**to have + 過去分詞**は、中心の動詞より**前**のこと。
E S:He / V:seems / 動作:to be rich. | 彼は金持ちのようだ。 | 今、金持ち
E S:He / V:seems / 動作:to have been rich. | 彼は(昔)金持ちだったようだ。 | 前のこと
Q She seems ( ) the news already. (もう聞いたようだ) | to have heard | to hear // hearing | 聞いたのは、今(seems)より前なので to have + 過去分詞。
H 決まった言い方
G 不定詞の慣用表現 | 形;意味 | too … to 〜;…すぎて〜できない | … enough to 〜;〜するほど十分… | be about to 〜;まさに〜しようとしている | to tell the truth;実を言うと | to begin with;まず初めに | needless to say;言うまでもなく
Q The movie is ( ) to start. | about | going on // almost | be about to 〜「まさに〜しようとしている」。
Z to 〜 をする人は、主語か、for / of 人か、動詞の後ろの人
Z make, have, let と知覚動詞は to なし。get は to あり
Z to have + 過去分詞は、中心の動詞より前のこと

@ f-ger | 4 | 動名詞と、to 〜 との使い分け | g-to
L 〜ing と to 〜 のどちらを使うか、丸暗記ではなく気持ちのちがいから覚える。
H 〜ing は「している、した」
T to 〜 が「これから」なら、〜ing は「**実際にしている、くり返している、もうした**」感じ。だから enjoy(楽しむ)、finish(終える)、practice(練習する)のように、実際の動作を相手にする動詞は 〜ing をとる。
E S:She / V:practices / O:speaking English / M:every day. | 彼女は毎日、英語を話す練習をしている。
G どちらを続けるか | 続く形;動詞;共通する気持ち | to 〜;want, hope, decide, plan, promise, refuse, manage;これからのこと | 〜ing;enjoy, finish, practice, stop, give up;実際の動作 | 〜ing;avoid, mind, put off, deny, escape;さける、いやがる、打ち消す
Q He avoided ( ) my question. | answering | to answer // answer | avoid は「さける」なかまなので 〜ing。
Q They refused ( ) the plan. | to accept | accepting // accept | refuse は「これから〜することを断る」ので to 〜。
H どちらもとれて、意味がちがう動詞
T 「これから」と「もうした」のちがいが、そのまま意味のちがいになる。
G 意味が変わる動詞 | 動詞;to 〜(これから);〜ing(もうした) | remember;忘れずに〜する;〜したのを覚えている | forget;〜し忘れる;〜したのを忘れる | try;〜しようとする;ためしに〜してみる | regret;残念ながら〜する;〜したのを後悔する
E S:Don't forget / O:to lock the door. | 忘れずにドアのかぎをかけて。 | これからすること
E S:I / V:will never forget / O:meeting you. | あなたに会ったことを決して忘れない。 | もうしたこと
Q I remember ( ) this song when I was little. | hearing | to hear // heard | 小さいころに、もう聞いたことなので 〜ing。
T stop 〜ing は「〜するのをやめる」。stop to 〜 は「立ち止まって〜する」で、この to 〜 は目的を表す M。
Q He stopped to smoke. の意味は? | 立ち止まってたばこを吸った | たばこを吸うのをやめた // たばこをやめるために止まった | to smoke は「吸うために」。禁煙なら stopped smoking。
H 〜ing をする人
T 〜ing の動作をする人が主語とちがうときは、〜ing の前に**所有格か目的格**を置く。
E 助:Do / S:you / V:mind / 人:my / O:opening the window? | 私が窓を開けてもいいですか。 | 開けるのは私
T mind は「いやがる」。「いいですよ」と答えるときは Not at all. や No, go ahead. と**否定**で答える。
Q Do you mind opening the window? で、窓を開けるのは? | あなた | 私 // どちらとも言えない | 〜ing の前に人がないので、主語の you がする。
H to の後ろが 〜ing
T look forward to, be used to, object to, when it comes to の **to は前置詞**。後ろには名詞か 〜ing を置く。
E S:I / V:am looking forward to / O:hearing from you. | お便りを楽しみにしています。
G 動名詞の慣用表現 | 形;意味 | It is no use 〜ing;〜してもむだだ | feel like 〜ing;〜したい気がする | be worth 〜ing;〜する価値がある | on 〜ing;〜するとすぐに | There is no 〜ing;〜することはできない
Q This book is worth ( ). | reading | to read // being read | be worth 〜ing。本は読まれる側だが、受け身の形にはしない。
Z to 〜 はこれから、〜ing は実際の動作・もうしたこと
Z remember, forget, try は、2つの形で意味が変わる
Z 前置詞の to の後ろは 〜ing

@ f-part | 4 | 分詞 名詞を説明する、C になる | g-part,g-rel
L 「する側か、される側か」。この1つの問いで、分詞の問題はほとんど解ける。
H 現在分詞と過去分詞
T 〜ing(現在分詞)は「**している、する**」、過去分詞は「**された、される**」。自動詞の過去分詞は「〜してしまった」という完了の意味になる。
E S:We / V:walked / M:on the fallen leaves. | 私たちは落ち葉の上を歩いた。 | fall は自動詞。「落ちてしまった葉」
Q a ( ) window (割れた窓) | broken | breaking // broke | 窓は「割られた」側なので過去分詞。
H 感情の分詞 exciting と excited
T surprise は「驚く」ではなく「**驚かせる**」。excite, interest, bore, tire, disappoint も「〜させる」という意味の他動詞。だから、感情を**与える側**は 〜ing、感情を**受けとる側**は過去分詞になる。
E S:The game / V:was / C:exciting. | 試合はわくわくするものだった。 | 試合が人を興奮させる
E S:We / V:were / C:excited. | 私たちはわくわくした。 | 私たちは興奮させられた
W I was very boring in class. | I was very bored in class. | I was boring だと「私はつまらない人間だった」という意味になる。
Q The result was ( ). | disappointing | disappointed // disappoint | 結果は、人をがっかりさせる側なので 〜ing。
Q She looked ( ) at the news. | surprised | surprising // surprise | 彼女は驚かされた側なので過去分詞。
H C になる分詞
T SVOC の C に分詞が入るときも、**O がするのか、されるのか**で決める。
E S:I / V:saw / O:Ken / C:talking with Emi. | ケンがエミと話しているのを見た。 | Ken が話している
E S:I / V:heard / O:my name / C:called. | 自分の名前が呼ばれるのを聞いた。 | 名前は呼ばれる
E S:Don't keep / O:her / C:waiting. | 彼女を待たせておいてはいけない。
H have + O + 過去分詞
T 「O を〜してもらう」「O を〜される」。自分で切ったのでなければ、I cut my hair. とは言わず、次のように言う。
E S:I / V:had / O:my hair / C:cut. | 髪を切ってもらった。 | 髪は切られる側。この cut は過去分詞
E S:He / V:had / O:his bike / C:stolen. | 彼は自転車を盗まれた。
W He was stolen his bike. | He had his bike stolen. | 盗まれたのは自転車で、彼ではない。
Q I must have my watch ( ). | repaired | repair // to repair | 時計は「直される」側なので過去分詞。
Q I couldn't make myself ( ) in English. | understood | understand // understanding | 自分の言うことが「理解される」ので過去分詞。「英語で話を通じさせる」という決まった言い方。
Z する側なら 〜ing、される側なら過去分詞
Z 感情を与える側は 〜ing、受けとる側は過去分詞
Z 「髪を切ってもらう、物を盗まれる」は have + O + 過去分詞

@ f-pcon | 4 | 分詞構文 | g-part
L 接続詞のない 〜ing のかたまりを、あわてずに読む。作り方と読み方を別々に身につける。
H 接続詞を使わずに、軽くつなぐ
T When I walked down the street, I met Ken. を、もっと短く言うための形。**接続詞と主語を省いて、動詞を 〜ing に変える**と、Walking down the street, I met Ken. となる。文章でよく使われる。
E M:Walking down the street, / S:I / V:met / O:Ken. | 通りを歩いていると、ケンに会った。
G 作り方 | 手順;例 | もとの文;Because she felt tired, she went to bed. | 接続詞を消す;she felt tired, she went to bed. | 同じ主語を消す;felt tired, she went to bed. | 動詞を 〜ing に;Feeling tired, she went to bed.
Q When he saw the police officer, he ran away. を分詞構文にすると? | Seeing the police officer, he ran away. | Seen the police officer, he ran away. // Saw the police officer, he ran away. | 接続詞と he を消し、saw を 〜ing にする。彼は見た側なので Seeing。
H 読むときは、訳を1つに決めなくてよい
T 分詞構文には接続詞がない。つまり、書いた人が「**流れでわかる**」と考えている。「〜して」「〜しながら」と軽くつないでおき、中心の文まで読んでから、理由や時のどれかを決める。
G 置く場所と意味 | 場所;よくある意味 | 文の前;〜すると、〜ので(時・理由) | 文の後ろ;〜しながら、そして〜する(同時・結果)
E S:He / V:sat / M:on the sofa, / M:reading a newspaper. | 彼は新聞を読みながらソファーに座っていた。
E S:The storm / V:hit / O:the town, / M:destroying many houses. | あらしが町をおそい、多くの家をこわした。 | 後ろなので「そして〜した」
Q The river rose quickly, flooding the fields. の flooding は? | そして畑を水びたしにした | 畑が水びたしなので // 水びたしの畑の | 川が増水した結果を、後ろに足している。
H する側か、される側か
T 分詞の動作をするのは、**中心の文の主語**。主語が「される側」なら過去分詞で始める(前に being が省かれている)。
E M:Written in simple English, / S:this book / V:is / C:easy to read. | やさしい英語で書かれているので、この本は読みやすい。 | 本は書かれる側
Q ( ) from a distance, the rock looks like a lion. | Seen | Seeing // To see | 主語は the rock。岩は「見られる」側なので過去分詞。
W Walking in the park, a dog ran up to me. | When I was walking in the park, a dog ran up to me. | 左の文だと、歩いていたのが犬になってしまう。
H 否定と、時のずれ
T 否定は分詞の前に **not**。中心の文より前のことは **having + 過去分詞**。
E M:Not knowing what to do, / S:I / V:called / O:my mother. | どうすればよいかわからなかったので、母に電話した。
E M:Having finished my homework, / S:I / V:watched / O:TV. | 宿題を終えてから、テレビを見た。
Q ( ) the book before, I knew the ending. | Having read | Reading // Not reading | 読んだのは、結末を知っていた時より前なので having + 過去分詞。
H with + O + 〜
T 「O が〜の状態で」と、様子を足す形。O がする側なら 〜ing、される側なら過去分詞。形容詞や前置詞のかたまりも入る。
E S:She / V:listened / M:with her eyes closed. | 彼女は目を閉じて聞いていた。 | 目は閉じられる側
E S:Don't speak / M:with your mouth full. | 口に物を入れたまま話してはいけない。
Q He sat with his arms ( ). (腕を組んで) | folded | folding // fold | 腕は「組まれる」側なので過去分詞。
Z 接続詞と主語を消して 〜ing にした形
Z 前なら時・理由、後ろなら同時・結果が多い
Z 主語がされる側なら過去分詞で始まる
`;

// テーマ別の解説。[[語]] は赤シートで隠れる語。ix=動かせる図 f=固定の図
const THEMES = [
{id:1,n:'風化',e:'weathering',one:'岩石がその場で砕け、変質する。ものが動くための準備過程。',ix:'crack',s:[
 ['地学2の全体像',`<p>地形の起伏を大きくするのが[[内的営力]](地学1)、ならして小さくするのが[[外的営力]](地学2)。流れは <b>風化 → 重力移動 → 侵食・運搬・堆積</b>で、最後の3つを河川・地下水・氷河・風・波が担う。</p><p>岩石は循環する。火成岩や変成岩が風化・侵食されて堆積物になり、[[堆積岩]]になる。堆積岩は変成岩に、変成岩はマグマを経て火成岩になる。</p>`],
 ['2種類の風化',`<dl><dt>[[物理的風化]](機械的風化)</dt><dd>大きな岩が小さく砕ける(disintegrate)。できるのは[[砕屑物]]。</dd><dt>[[化学的風化]]</dt><dd>鉱物が化学変化する(decompose)。できるのは砕屑物と[[溶解物]]。</dd></dl><p>2つは互いを促進する。砕けると水に触れる[[表面積]]が増えて化学的風化が進み、変質すると結びつきが弱まってさらに砕けやすくなる。</p>`],
 ['凍結破砕作用',`<p>岩の割れ目([[節理]])に入った水が[[凍結]]と[[融解]]を繰り返し、岩を砕く。水は凍ると体積が約[[9%]]増える。</p><p>[[周氷河地域]]でさかん。中部日本なら標高[[2500m]]以上で、砕屑物が大量に生産される。</p>`],
 ['化学的風化の条件',`<p>必要なのは[[液体の水]]と、そこに溶けた[[CO₂]]。雨水は土壌を通るとき、CO₂濃度の高い[[土壌空気]]からCO₂を取り込む。</p><p class="eq">H₂O + CO₂ → [[H⁺]] + HCO₃⁻</p><p>このH⁺が化学的風化を強く引き起こす。</p>`],
 ['花崗岩の風化',`<p>花崗岩は石英・有色鉱物・長石からなり、風化されやすいのは[[長石]]。</p><p class="eq">2KAlSi₃O₈ + 2(H⁺ + HCO₃⁻) + H₂O → Al₂Si₂O₅(OH)₄ + 2K⁺ + 2HCO₃⁻ + 4SiO₂</p><p>カリ長石は粘土鉱物の[[カオリナイト]]に変わり、残りは溶解物質になる。つなぎ役の長石が失われると、石英や有色鉱物もバラバラになる。</p>`],
 ['CO₂を減らすはたらき',`<p class="eq">Ca²⁺ + 2HCO₃⁻ → CaCO₃ + CO₂ + H₂O</p><p>風化で使ったCO₂2つのうち、1つは[[CaCO₃]]として取り除かれ、1つは大気に戻る。だから化学的風化は大気中の[[CO₂除去]]プロセスとしても重要。</p>`],
 ['タマネギ状風化',`<p>節理で区切られた岩は、面からは1方向、辺は2方向、角は[[3方向]]から風化される。角が先に失われ、中が丸く残る。</p>`,'onion']]},
{id:2,n:'重力移動',e:'mass wasting',one:'斜面の物質が、重力だけで下へ動く。',ix:'slope',s:[
 ['定義',`<p>[[重力]]の作用で斜面物質が下方に移動する現象の総称。[[マスウェイスティング]](mass wasting)、[[マスムーブメント]](mass movement)も同義。水・風・氷河といった[[運搬媒体]]を必要としない点が、ほかの侵食過程と違う。</p>`],
 ['3つの種類',`<dl><dt>落下([[落石]] rockfall)</dt><dd>斜面物質がはがれて[[自由落下]]する。</dd><dt>すべり(slide)</dt><dd>[[すべり面]]を境に塊として移動する。途中で断片化するものが[[斜面崩壊]]、ある程度塊のまま動くものが[[地すべり]]。</dd><dt>流下([[土石流]] debris flow)</dt><dd>水を大量に含んだ崩壊土砂が流動化し、谷を流れ下る。山津波ともいう。</dd></dl>`],
 ['素因と誘因',`<p>もともとの弱さが[[素因]](background factor。風化など)、引き金が[[誘因]](trigger)。板書で扱った誘因は次の4つ。</p><ol><li>斜面下部の侵食。下が削られて[[安息角]](25〜40°)を超えると崩れる。</li><li>植生の除去。根が土をつなぎ留める[[アンカー効果]]が失われる。</li><li>大雨。[[間隙水圧]]が上がる。</li><li>地震。摩擦係数が[[静止摩擦係数]]μsから[[動摩擦係数]]μkへ下がり、斜面を押さえる力も小さくなる。</li></ol>`],
 ['すべり出す条件',`<p class="eq">mg sinθ > F<sub>R</sub> = μ(mg cosθ − [[pA]])</p><p>pは間隙水圧、Aは底面積。雨で[[p]]が大きくなると、摩擦抵抗F<sub>R</sub>が[[小さく]]なり、斜面下向きの力が上回る。</p>`],
 ['土壌雨量指数',`<p>土の中にたまっている水の量を[[タンクモデル]]で推定した指標。雨(入力)がたまり、横と下の穴から抜けていく。降りやんでも水はすぐには減らない。</p>`]]},
{id:3,n:'河川',e:'stream',one:'流量と勾配がエネルギーを決め、削り、運び、ためる。',ix:'fan',s:[
 ['地球の水循環',`<p>地球表層の水は、約[[97%]]が海洋、約[[2%]]が氷河、残り約1%が湖・河川・地下水など。</p><p>海では[[蒸発]]が降水を上回り、陸ではその逆。差を[[流水]]が海へ戻す。蒸発と蒸散を合わせて[[蒸発散]]という。</p><p>水循環(hydrologic cycle)を扱う学問は[[水文学]](すいもんがく)。水圏は岩石圏・大気圏・生物圏と関わり合う。</p>`],
 ['河川の発生',`<p>雨は地面に[[浸透]]して[[地下水]]になり、斜面の途中で[[湧水]]として出て川の[[源流]]になる。大雨で地面が[[飽和]]すると、あふれた水が[[布状流]](sheet flow)となって流れ、[[ガリー]]という溝を刻む。</p>`],
 ['分水界と流域',`<p>尾根は[[分水界]]、それに囲まれた範囲が[[流域]](集水域)。川のつながり全体が[[水系]]。集水面積が流量を決める。</p><p>等高線では、低い方へ張り出すのが[[尾根]]、高い方へ食い込むのが[[谷]]。</p>`,'basinA'],
 ['河川のエネルギー',`<p class="eq">Ω = k・Q・S</p><p>Ωは[[河川力]](stream power)、Qは[[流量]](断面積 × 流速、m³/s)、Sは[[河床勾配]](tanθ)、kは定数。</p>`],
 ['河川の仕事',`<dl><dt>侵食</dt><dd>多くは水が運ぶ砕屑物による。下向きが[[下刻]]、横向きが[[側刻]]。</dd><dt>運搬</dt><dd>[[浮流運搬]]は主に泥(シルト+粘土)、[[掃流運搬]]は主に礫・砂。</dd><dt>堆積</dt><dd>仕事ができなくなった結果。大きな粒子から先に堆積するので、粒がそろう。これが[[分級]]。</dd></dl>`],
 ['上流と中流の地形',`<p>上流は侵食、とくに下刻が強い。下刻と両岸の[[重力移動]]で[[V字谷]]になる。</p><p>中流は侵食と堆積を繰り返す。谷を埋めた堆積物が下刻され、もとの川原が残ったのが[[河成段丘]]。</p>`,'terrace'],
 ['扇状地',`<p>川が山地から平野に出た所にできる堆積地形。「勾配が小さくなるから」は<b>×</b>。側方の拘束がなくなって[[川幅]]が大きくなり、[[水深]]が小さくなり、[[掃流力]]が小さくなって[[礫]]がたまる。</p><p>流路が移る([[転流]])ので扇形になる。堤防で固定すると河床が上がり続け、[[天井川]]になる。</p>`,'tenjo'],
 ['自然堤防帯',`<p>[[蛇行]]する川が氾濫すると、流速が落ちて砂と泥が川沿いにたまり[[自然堤防]]に、その外側は泥がたまる[[後背低地]](湿地)になる。</p>`,'levee'],
 ['三角州',`<p>川が[[静水域]](海・湖)に入る場所の堆積地形。流速が落ちて砂がたまる。川の力と[[沿岸流]]の力関係で、[[鳥趾状]]・[[円弧状]]・[[直線状]]に分かれる。</p>`,'delta']]},
{id:4,n:'地下水',e:'groundwater',one:'すき間にたまり、ゆっくり動く。汲みすぎれば地面が沈む。',ix:'well',s:[
 ['地下水とは',`<p>海洋と氷河を除いた約1%のうち、約[[94%]]が地下水。土や岩の[[間隙]]にあり、淡水資源として重要。「地下の川」として流れているという理解は誤り。</p>`],
 ['地下水面',`<p>すき間に空気が残るのが[[不飽和帯]]、水で満たされているのが[[飽和帯]]。その境界が[[地下水面]](water table)で、井戸の水位になる。地下水面は[[地形]]と同じように傾き、地下水は海へ向かって流れる。</p>`],
 ['ためやすさ=間隙率',`<p class="eq">n = 間隙の体積 ÷ 堆積物全体の体積</p><p>分母を固体部分の体積にしたものは[[間隙比]] e。同じ球をきっちり詰めるとn≒0.26、[[砂礫層]]は0.3〜0.5、[[泥層]]は0.6〜0.8。泥は[[蜂の巣構造]]をつくるのですき間が多い。</p>`],
 ['動きやすさ=透水性',`<p>[[ダルシーの法則]]</p><p class="eq">v = K・i</p><p>vは浸透流速、Kは[[透水係数]]、iは[[動水勾配]]。</p><table><tr><th>地層</th><th>K (cm/s)</th><th>1km進む時間(i=1/100)</th></tr><tr><td>砂礫層(透水層)</td><td>10⁻¹〜10⁻³</td><td>3〜300年</td></tr><tr><td>粘土層([[不透水層]])</td><td>10⁻⁷〜10⁻⁹</td><td>300万〜3億年</td></tr></table><p>粘土層は間隙率が大きいのに透水性は小さい。ここが狙われやすい。</p>`],
 ['井戸と2つの問題',`<p>工業用水などで大量に汲み上げると、①[[地下水面]]が下がって周辺の井戸が[[枯渇]]し、②[[地盤沈下]]が起こる。蜂の巣構造の粘土がつぶれるためで、水位が戻っても元に戻らない([[不可逆的]])。</p>`],
 ['石灰岩を溶かす',`<p>[[石灰岩]]は方解石CaCO₃を主成分とする堆積岩。CO₂を含む水に完全に溶ける([[溶食]])。</p><p class="eq">CaCO₃ + H⁺ + HCO₃⁻ → Ca²⁺ + 2HCO₃⁻</p><p>[[カルスト地形]]では、節理に沿って溶けて出口のないくぼ地[[ドリーネ]]ができ、進むと塔のように残る[[塔カルスト]]になる。</p>`],
 ['鍾乳洞',`<p>空洞は[[飽和帯]]で広がる。水が流れ続けるので溶かし続けられるからだ。その後[[地下水面]]が下がると空気が入り、滴る水からCO₂が抜けてCaCO₃が析出する。</p>`,'karst']]},
{id:5,n:'氷河と気候変動',e:'glacier',one:'氷の量が、海面と酸素同位体比を動かす。',ix:'ice',s:[
 ['氷河のでき方',`<p>数百年から数千年以上かけてできた、陸上の氷体。年間降雪量が年間融雪量を上回る[[涵養域]]が必要。雪は荷重で押し固められ、新雪(約0.1g/cm³)→[[フィルン]](約0.5)→氷(約0.8)となる。海に浮かぶのは[[氷山]](iceberg)。</p>`],
 ['山岳氷河と氷床',`<dl><dt>[[山岳氷河]](谷氷河)</dt><dd>重力で下方に流動。総数は約20万だが、体積は1%以下。</dd><dt>[[氷床]](大陸氷河)</dt><dd>圧力で側方に流動。[[南極]]氷床(約90%)と[[グリーンランド]]氷床(約9%)の2つで体積の99%以上。</dd></dl><p>降雪量と融雪量がつり合う線が[[平衡線]](雪線)。その下が[[消耗域]]。</p>`,'glacier'],
 ['氷食と氷食地形',`<p>氷河の侵食力はきわめて強い。[[研磨作用]]は泥を生み(氷河ミルク)、[[引き抜き作用]]は岩塊をはぎ取る。岩盤に残る傷が[[氷河擦痕]]。</p><dl><dt>[[U字谷]]</dt><dd>谷壁の中ほどで侵食力が最大になり、断面は放物線 z=ax² に近づく。aは岩盤の堅さを表す。</dd><dt>[[フィヨルド]]</dt><dd>海水準上昇で沈水したU字谷。</dd><dt>[[カール]](圏谷)</dt><dd>氷河の最上流部にできる、スプーンでえぐったようなくぼ地。</dd></dl>`,'vu'],
 ['氷河がためるもの',`<dl><dt>[[モレーン]](堆石堤)</dt><dd>氷河の末端などに岩屑が堤防状にたまった地形。後ろに融け水がたまると[[氷河湖]]。</dd><dt>[[迷子石]] erratic</dt><dd>よそから運ばれた巨大な礫。</dd><dt>[[氷成堆積物]] till</dt><dd>角礫を主体とする、分級の悪い堆積物。</dd></dl>`,'lake'],
 ['最終氷期',`<p>約7〜1万年前が[[最終氷期]]。約[[2万年前]]が[[最終氷期最盛期]](LGM)。</p><ol><li>平均気温が[[7〜8℃]]低下</li><li>氷河の体積が現在の約[[2.5倍]]に(とくに北半球)</li><li>海水準が[[120〜140m]]低下</li></ol><p>概算: 海洋水97%→94%なので、3800m × (97−94)/97 ≒ 118m。</p>`],
 ['酸素同位体比',`<p>¹⁶Oが99.8%、¹⁸Oが0.2%。軽い[[¹⁶O]]を含む水は蒸発しやすく、雪となって氷床に閉じ込められる。だから氷期の海水は[[¹⁸O]]に富み、有孔虫の殻(CaCO₃)に記録される。</p><p>[[海洋酸素同位体ステージ]](MIS)は[[奇数]]が間氷期、[[偶数]]が氷期。約12万年前(MIS5)が[[最終間氷期]]。</p>`],
 ['ミランコビッチサイクル',`<p>地球の軌道要素の周期的変化。①公転軌道の[[離心率]]、②自転軸の[[傾き]]、③自転軸の方向([[歳差運動]])。北半球高緯度(65°)の[[夏]]の日射が効き、約10万年周期のシグナルになる。</p>`],
 ['現代の温暖化',`<table><tr><th></th><th>気温</th><th>海水準</th></tr><tr><td>氷期−間氷期</td><td>7〜8℃</td><td>120〜140m</td></tr><tr><td>最近100年</td><td>1℃上昇</td><td>0.2m上昇</td></tr></table><p>0.2mの内訳は[[海水熱膨張]]が約5割、山岳氷河と氷床の融解が約2割ずつ。産業革命以降の[[化石燃料]]の燃焼でCO₂が増え、地球放射([[赤外線]])を吸収して[[温室効果]]が強まる。</p>`],
 ['CO₂の記録と生物ポンプ',`<p>[[アイスコア]]の気泡を分析すると、CO₂は200〜300ppmの間で氷期−間氷期サイクルに同期して動いていた。氷期には陸から[[鉄]](Fe)が供給され、植物プランクトンが増え、炭素が深海へ運ばれる([[生物ポンプ]])ので、CO₂が下がる。</p>`],
 ['氷期と氷河時代、これから',`<p>氷床がある長い時代が[[氷河時代]](ice age)、その中の寒い時期が[[氷期]](glacial)。氷河時代の原因は[[大陸移動]]とも考えられている。</p><p>授業では、少なくとも今後12万年は氷期−間氷期サイクルが停止し、安定とされた南極氷床が融ける可能性([[tipping point]])も扱った。</p>`]]},
{id:6,n:'砂漠と風',e:'desert & wind',one:'乾く理由は下降気流。風は砂を跳ばし、シルトを飛ばす。',ix:'foehn',s:[
 ['砂漠の定義',`<p>[[降水量]] < [[蒸発散量]] の地域。降水量の少なさだけでは決まらない。砂砂漠より[[岩石砂漠]]の方が多い。周辺の半乾燥地域は[[ステップ]]。</p>`],
 ['低緯度帯の砂漠',`<p>赤道で上昇した空気が亜熱帯で下降する[[ハドレー循環]]による。下降域は[[亜熱帯高圧帯]]、上昇域は[[赤道低圧帯]]、地表を赤道へ吹くのが[[貿易風]]。</p>`,'hadley'],
 ['中緯度帯の砂漠',`<p class="eq">相対湿度 φ = 実際の水蒸気圧 P ÷ 飽和水蒸気圧 P<sub>F</sub>(T)</p><p>飽和水蒸気圧は[[低温]]ほど小さい。上昇して冷えた空気はφ=100%([[露点]])に達して雨を降らせ、山を越えて高温・乾燥の風になる([[フェーン現象]])。風下にできるのが[[雨陰砂漠]](ういんさばく)。</p><p>[[乾燥断熱減率]]は1.0℃/100m、[[湿潤断熱減率]]は0.5℃/100m。</p>`],
 ['砂漠ではたらく力',`<p>風化は[[物理的風化]](日射風化)が卓越。植生のアンカー効果がないので重力移動も活発。まれな雨で一時的な川[[ワジ]]が流れて侵食する。地下水と氷のはたらきは弱く、[[乾燥]]と[[無植生]]のおかげで風が効果的に働く。</p>`],
 ['風の侵食と運搬',`<p>[[風食]]は、風が運ぶ岩屑粒子の衝突による。砂が跳ねる高さ(約1m)に集中するので、根元が細い[[ヤルダン]]のような形ができる。</p><p>流水との違いは、[[大きな粒子]]は運べないが[[広い範囲]]に運べること。</p><dl><dt>[[掃流運搬]]</dt><dd>主に砂。[[躍動]](跳動 saltation)は高さ約1m、距離約10m。</dd><dt>[[浮流運搬]]</dt><dd>主に[[シルト]]。高く舞い上がり長距離を運ばれる(黄砂)。</dd></dl>`],
 ['風の堆積物',`<p>掃流の砂は[[砂丘]]という新しい地形をつくる。浮流のシルトは[[レス]]となり、既存の地形を覆うだけで新しい地形はつくらない。レスに[[テフラ]](火山灰)が混ざったものが風成[[ローム層]]。</p>`]]},
{id:7,n:'海岸と波',e:'coast & waves',one:'波は曲がって岬に集まる。岬は削られ、入江は埋まる。',ix:'refract',s:[
 ['波と水の動き',`<p>波の原因は[[風]](風波)。非常に長い距離を伝わる。水そのものは円運動をしていて、深いほど小さくなり、波長Lの[[半分]](L/2)の深さでほぼ止まる。</p>`],
 ['砕波',`<p>水深がL/2より浅くなると、エネルギーが浅い部分に集中して波が[[高く]]なり、海底との抵抗で[[伝播速度]]が落ちる。波は前へ崩れて[[砕波]](さいは)となり、流れ(流体力)をもつ。その範囲が[[砕波帯]](surf zone)。</p>`],
 ['屈折',`<p>浅い所ほど遅いので、波は海岸線に平行になるように曲がる([[屈折]])。</p><dl><dt>[[岬]]</dt><dd>エネルギー[[集中]]→侵食卓越→[[岩石海岸]](磯)</dd><dt>[[入江]]</dt><dd>エネルギー[[分散]]→堆積卓越→[[砂浜海岸]](浜)</dd></dl><p class="fix">板書の写真では「岬(みさき)」が「峠(とうげ)」と読める所がある。答案では必ず「岬」と書く。</p>`],
 ['波の侵食',`<p>往復運動なので侵食力が非常に強く、円磨度の高い[[海浜礫]]ができる。海面付近にエネルギーが集中し、[[波食ノッチ]]がえぐれて崖が後退し、[[波食棚]]が広がる。離水すると[[海成段丘]]になる。</p>`,'marine'],
 ['運搬と堆積',`<p>波が斜めに寄せ、まっすぐ引くので、砂はジグザグに動く([[海浜漂砂]])。海岸に沿う流れが[[沿岸流]]、沖へ戻る流れが[[離岸流]](rip current)。</p><p>沿岸流が運んだ砂が湾口に伸びると[[砂嘴]](さし)、その内側に残る水域が[[潟湖]](せきこ)。</p>`,'spit']]},
{id:8,n:'地質年代',e:'geologic time',one:'順番を決める相対年代と、数字を決める数値年代。両方いる。',ix:'half',s:[
 ['2種類の年代決定',`<dl><dt>[[相対年代決定]] relative dating</dt><dd>順番だけを決める。地質時代区分は19世紀までに西ヨーロッパで確立。</dd><dt>[[数値年代決定]] numerical dating</dt><dd>何年前かを数値で決める。20世紀以降。「絶対年代」という呼び方は△。</dd></dl>`],
 ['地層の基本原理',`<ol><li>[[地層累重の原理]]: 上の地層は下の地層より新しい。</li><li>[[水平・連続堆積]]の原理: 地層は水平に、連続して堆積する(整合)。</li><li>[[切断・変形]]の原理: 切断や変形は、その地層の堆積後に起こる。</li></ol>`,'dike'],
 ['不整合',`<p>堆積が途切れ、侵食を挟む関係が[[不整合]]。下の地層が傾いていれば[[傾斜不整合]]、上下が平行なら[[平行不整合]](非整合)。</p>`,'unconf'],
 ['地層の対比',`<p>離れた[[露頭]]の地層が同じ時代だと決めること。</p><dl><dt>地層そのもので</dt><dd>テフラ(火山灰)のように広域に分布する特徴的な地層=[[鍵層]](かぎそう)。</dd><dt>化石で(主力)</dt><dd>生物は一方向・不可逆的に進化する([[化石遷移の原理]])。進化速度の速い生物の化石が[[示準化石]]。</dd></dl>`],
 ['¹⁴C年代測定',`<p>炭素は¹²C 99%、¹³C 1%、¹⁴Cはわずか10⁻¹²。¹⁴Cは[[β崩壊]]して¹⁴Nになる。</p><p class="eq">dN/dt = −λN (λは[[崩壊定数]])</p><p>半分になる時間が[[半減期]]。¹⁴Cでは約[[5,730年]]。生きている間は大気と同じ比を保ち、死ぬと交換が止まって減り始める。</p>`],
 ['長い年代を測る',`<p>半減期の長い元素を使う[[U-Pb法]]、[[K-Ar法]]。鉱物が[[閉鎖温度]]より冷えると娘元素が逃げなくなり、時計が動き始める。測れるのは基本的に[[火成岩]]。</p>`],
 ['時代区分',`<p>基準は[[生物界]]の大きな変化(大量絶滅など)。全体は[[先カンブリア時代]]と[[顕生累代]](約5.4億年前〜)。顕生累代は大きい順に[[代]]・[[紀]]・[[世]]に分かれ、現在は新生代・第四紀・[[完新世]]。「人新世」は正式な区分ではない。</p><table><tr><th>境界</th><th>出来事</th><th>絶滅</th></tr><tr><td>古生代/中生代(約2.52億年前)</td><td>シベリアの[[火山活動]]</td><td>三葉虫、フズリナ</td></tr><tr><td>中生代/新生代(約6,600万年前)</td><td>[[小惑星]]の衝突</td><td>恐竜(鳥類以外)、アンモナイト</td></tr></table>`]]},
{id:9,n:'地球の歴史',e:'history of Earth',one:'46億年を、酸素と生物の変化でたどる。',ix:'time',s:[
 ['資料について',`<p class="fix">このテーマは板書の写真がないため、過去問と予想問題のまとめをもとに書いた。</p>`],
 ['地球の誕生',`<p>約46億年前、[[微惑星]]の衝突・合体でできた。熱で岩石が融けて[[マグマオーシャン]]ができ、密度の大きい[[鉄]]が沈んで核に、軽い[[ケイ酸塩]]がマントルになった([[分化]])。</p>`],
 ['大気と海洋',`<p>マグマから抜けた[[水蒸気]]とCO₂が原始大気になった。冷えると水蒸気が凝結して雨になり、海ができた。CO₂の一部は[[海水]]に溶けた。</p>`],
 ['酸素が増える',`<p>[[シアノバクテリア]]が光合成で酸素を出した。その活動でできた層状の構造が[[ストロマトライト]]。</p><p>酸素はまず海水中の[[Fe²⁺]]の酸化に使われ、沈殿して[[縞状鉄鉱層]]になった(約[[25億年前]]に多い)。鉄などを酸化しきってから、大気にもたまった。</p>`],
 ['全球凍結',`<p>約6〜7億年前、地球全体が凍った。氷に覆われると[[化学的風化]]が止まり、CO₂が除去されない。火山からの供給は続くのでCO₂がたまり、[[温室効果]]で脱出した。</p>`],
 ['顕生累代の生物',`<dl><dt>[[カンブリア爆発]]</dt><dd>約5.4億年前。多様な動物が短期間に現れ、硬い[[殻や骨格]]で化石が増えた。直前には[[エディアカラ生物群]]。</dd><dt>石炭紀</dt><dd>湿地の巨大な[[シダ植物]]が、酸素の乏しい土で分解されずに石炭になった。</dd><dt>中生代</dt><dd>[[爬虫類]]の時代。水を失いにくい皮膚と、[[羊膜]]・殻のある卵で乾燥に適応した。</dd><dt>新生代</dt><dd>恐竜が消えた後、[[哺乳類]]が多様化した。</dd></dl>`]]}
];
// 用語: [テーマ, 日本語, 英語, 説明]
const TERMS = `1|風化|weathering|岩石がその場で砕けたり変質したりする作用。ものが動くための準備過程
1|物理的風化|physical weathering|鉱物の組成は変わらず、岩石が細かく砕ける風化
1|化学的風化|chemical weathering|鉱物が化学変化し、砕屑物と溶解物ができる風化
1|凍結破砕作用|frost wedging|割れ目の水が凍結と融解を繰り返して岩を砕く作用
1|節理|joint|岩石の割れ目のうち、変位(ずれ)のないもの
1|カオリナイト|kaolinite|カリ長石の化学的風化でできる粘土鉱物
1|土壌|soil|CO₂濃度の高い空気を含み、雨水にCO₂を与える地表の層
1|タマネギ状風化|spheroidal weathering|岩塊の角から風化が進み、同心円状にはがれて丸くなる風化
2|重力移動|mass wasting|重力の作用で斜面物質が下方に移動する現象の総称
2|落石|rockfall|斜面物質がはがれて自由落下する現象
2|すべり|slide|斜面物質がすべり面を境に塊として移動する現象
2|土石流|debris flow|水を大量に含んだ崩壊土砂が流動化し、谷を流れ下る現象
2|素因|background factor|風化など、斜面がもともともっている崩れやすさの原因
2|誘因|trigger|大雨や地震など、崩壊の直接の引き金
2|安息角|angle of repose|砂や礫が崩れずに安定する最大の角度。25〜40°
2|間隙水圧|pore pressure|すき間の水の圧力。大雨で上がり、斜面の摩擦抵抗を小さくする
2|表土|regolith|基盤岩を覆う、固まっていない岩屑や土の層
3|水循環|hydrologic cycle|水が蒸発・降水・流水として地球表層をめぐること
3|水文学|hydrology|水循環を扱う学問
3|水圏|hydrosphere|海洋・氷河・河川・地下水など、地球の水がある領域
3|蒸発散|evapotranspiration|地面などからの蒸発と植物からの蒸散を合わせたもの
3|降水|precipitation|大気中の水が雨や雪として地表に落ちること
3|流水|running water|陸から海へ水を戻す、地表を流れる水
3|浸透|infiltration|雨水が地面にしみ込むこと
3|布状流|sheet flow|大雨で飽和した斜面を、薄く広がって流れる水
3|ガリー|gully|布状流などの侵食で斜面に刻まれた溝
3|源流|headwater|地下水が湧き出し、川が始まる所
3|水系|drainage net|本流と支流のつながりの全体
3|分水界|drainage divide|降った雨が別々の川へ流れる境界。尾根にあたる
3|流域|drainage basin|ある地点に雨水が集まってくる範囲。集水域ともいう
3|流量|discharge|断面積 × 流速で表される、単位時間に流れる水の量
3|河川力|stream power|流量と河床勾配の積に比例する、川のもつエネルギー
3|侵食|erosion|流水などが地表を削り取ること
3|下刻|downcutting|川底を下向きに削る侵食
3|浮流運搬|suspension|主に泥が、水中に浮いたまま運ばれること
3|掃流運搬|traction|主に礫や砂が、川底を転がったり跳ねたりして運ばれること
3|堆積|deposition|運びきれなくなった粒子がたまること
3|分級|sorting|粒子の大きさごとに分かれて堆積すること
3|V字谷|V-shaped valley|下刻と重力移動で上流にできる、断面がV形の谷
3|河成段丘|fluvial terrace|昔の川原が下刻されて、川沿いに階段状に残った平坦面
3|扇状地|alluvial fan|川が山地から平野に出た所にできる扇形の堆積地形
3|自然堤防|natural levee|氾濫のとき、川沿いに砂や泥がたまってできた微高地
3|氾濫原|floodplain|洪水のときに川の水があふれて広がる平地
3|蛇行河川|meandering river|曲がりくねって流れる川
3|三角州|delta|川が海や湖に入る所にできる堆積地形
4|地下水|groundwater|土や岩石のすき間にある水
4|地下水面|water table|不飽和帯と飽和帯の境界
4|飽和帯|saturated zone|地下水面より下の、すき間が水で満たされた部分
4|不飽和帯|unsaturated zone|地下水面より上の、すき間に空気が残る部分
4|間隙率|porosity|全体の体積に占めるすき間の割合。地下水をためる能力を決める
4|透水性|permeability|地下水の動きやすさ
4|透水係数|hydraulic conductivity|ダルシーの法則 v=Ki の K。砂礫層で大きく、泥層で小さい
4|井戸|well|地下水面より深く掘って水を汲み上げる穴
4|溶食|corrosion|CO₂を含む水が石灰岩を溶かす作用
4|カルスト地形|karst topography|石灰岩が溶食されてできる地形
4|ドリーネ|doline|石灰岩地域にできる、出口のないすり鉢状のくぼ地
4|塔カルスト|tower karst|溶食が進み、石灰岩が塔のように残った地形
4|鍾乳洞|limestone cavern|石灰岩が飽和帯で溶かされてできた洞窟
4|基盤岩|bedrock|土壌や堆積物の下にある固い岩盤
5|氷河|glacier|長期間かけて雪が圧密・再結晶してできた、陸上の流動する氷体
5|山岳氷河|alpine glacier|山地の谷に沿って重力で流れる氷河
5|氷床|ice sheet|大陸を覆う巨大な氷体。現在は南極とグリーンランドの2つ
5|氷山|iceberg|氷河の末端が割れ、海に浮かんだもの
5|U字谷|U-shaped valley|氷河の侵食でできた、底が広く側壁が急な谷
5|フィヨルド|fjord|海水準上昇で沈水したU字谷
5|カール|cirque|氷河の最上流部にできる、スプーンでえぐったようなくぼ地
5|モレーン|moraine|氷河が運んだ岩屑が末端などに堤防状にたまった地形
5|迷子石|erratic|氷河がよそから運んで残した巨大な礫
5|氷成堆積物|till|氷河が直接残した、分級の悪い堆積物
5|最終氷期最盛期|last glacial maximum (LGM)|約2万年前。海水準が120〜140m低下した時期
5|間氷期|interglacial|氷河時代の中で、氷床が縮小する温暖な時期
5|海洋酸素同位体ステージ|marine isotope stage (MIS)|有孔虫の殻の同位体比に基づく区分。奇数が間氷期、偶数が氷期
5|温室効果|greenhouse effect|CO₂などが地球放射の赤外線を吸収し、地表付近を暖めること
5|氷河時代|ice age|大陸に氷床が存在する長い時代。現在も含まれる
6|砂漠|desert|降水量が蒸発散量を下回る乾燥地域
6|ステップ|steppe|砂漠の周辺に広がる半乾燥地域
6|雨陰砂漠|rainshadow desert|山を越えて乾いた風が吹き下りる風下側にできる砂漠
6|風食|wind erosion|風に運ばれる岩屑粒子の衝突による侵食
6|躍動(跳動)|saltation|砂粒が地表を跳ねながら運ばれる動き
6|風成堆積物|eolian deposits|風に運ばれてたまった堆積物の総称
6|砂丘|dune|掃流運搬された砂がつくる丘
6|レス|loess|浮流運搬されたシルトが既存の地形を覆った堆積物
7|砕波|breaking wave|浅い所で波が高くなり、前へ崩れること
7|砕波帯|surf zone|波が砕け、流れが生じている範囲
7|屈折|wave refraction|水深の違いで波の速さが変わり、進む向きが曲がること
7|砂浜海岸|beach|入江で波のエネルギーが分散し、堆積が進んだ海岸
7|岩石海岸|rocky coast|岬で波のエネルギーが集中し、侵食が進んだ海岸
7|波食ノッチ|wave-cut notch|海面付近で崖の根元がえぐられたくぼみ
7|波食棚|wave-cut platform|崖の後退によって海面付近に広がった平坦な岩棚
7|海浜漂砂|beach drift|波の寄せ引きで砂が海岸沿いにジグザグに動くこと
7|沿岸流|longshore current|海岸に沿って流れる流れ
7|離岸流|rip current|岸から沖へ向かう強い流れ
7|砂嘴|spit|沿岸流が運んだ砂が、海へ細長く突き出した地形
7|潟湖|lagoon|砂嘴などで外海から隔てられた浅い水域
8|地質年代|geologic time|地球の歴史を、地層や化石、年代測定で区分したもの
8|相対年代決定|relative dating|地層や出来事の新旧の順番だけを決めること
8|数値年代決定|numerical dating|何年前かを数値で決めること
8|整合|conformity|地層が途切れず連続して堆積した関係
8|不整合|unconformity|堆積の中断や侵食を挟む地層の関係
8|傾斜不整合|angular unconformity|傾いた地層を侵食面が切り、その上に新しい地層が重なる関係
8|平行不整合|disconformity|侵食面を挟むが、上下の地層が平行な関係
8|鍵層|key bed|火山灰など、広域に分布し対比の目印になる特徴的な地層
8|示準化石|index fossil|進化速度が速く、地層の時代を決めるのに役立つ化石
8|放射年代決定|radiometric dating|放射性崩壊を利用して数値年代を求める方法
8|半減期|half life|親元素の数が半分になるまでの時間`.split('\n').map(l=>{const[t,j,e,d]=l.split('|');return{t:+t,j,e,d}});
// 英文: レポート課題。1文ずつ [英語, 日本語]
const ENG = [
{no:1,t:1,h:'凍結破砕作用',v:[['insulate','断熱する'],['rupture','破断する'],['frigid','極寒の'],['angular','角張った'],['fragment','断片']],s:[
['If you leave a glass bottle of water in the freezer a bit too long, you will find the bottle fractured.','水を入れたガラスボトルを冷凍庫の中に少し長く放置したら、そのボトルが割れていることに気づくだろう。'],
['The bottle breaks because water has the unique property of expanding about 9 percent upon freezing.','ボトルが壊れたのは、凍結時に約9%膨張するという固有の性質を水が持っているからである。'],
['This is also the reason that poorly insulated or exposed water pipes rupture during frigid weather.','このことは、十分に断熱されていない、あるいは露出している水道管が極寒の天候時に破断してしまう理由でもある。'],
['You might expect this same process to fracture rocks in nature.','自然界においては、これと同じ過程が岩石を破砕することが期待されるかもしれない。'],
['This is, in fact, the basis for the traditional explanation of <b>frost wedging</b>.','実際、このことは、<b>凍結破砕作用</b>についての伝統的な説明の基礎である。'],
['After water works its way into the cracks in rock, the freezing water enlarges the cracks and angular fragments are eventually produced.','岩の割れ目の中に水が入り込んだあと、凍った水がそれらの割れ目を広げ、最終的に角張った断片が生産される。']]},
{no:2,t:2,h:'重力移動',v:[['spectacular','壮観な'],['refer to','〜を指す'],['regolith','表土'],['distinct from','〜とは異なる'],['subsequent','後の'],['medium','媒体']],s:[
['Landslides are spectacular examples of a common geologic process called mass wasting.','地すべりは、マスウェイスティング(重力移動)と呼ばれるしばしば見られる地質過程の壮観な事例である。'],
['<b>Mass wasting</b> refers to the downslope movement of rock, regolith, and soil under the direct influence of gravity.','<b>マスウェイスティング</b>とは、重力の直接的影響下における岩石や表土、土壌の斜面下方への移動を指す。'],
['It is distinct from the erosional processes that are examined in subsequent chapters because mass wasting does not require a transporting medium such as water, wind, or glacial ice.','この過程は、水や風、氷河氷といった運搬媒体を必要としないので、後の章で詳しく見るさまざまな侵食過程とは全く異なる。']]},
{no:4,t:3,h:'自然堤防',v:[['meandering','蛇行する'],['floodplain','氾濫原'],['parallel','〜と平行である'],['successive','連続する'],['suspended load','浮流運搬物'],['adjacent to','〜に隣接して'],['imperceptible','認識できないほどの']],s:[
['Meandering rivers that occupy valleys with broad floodplains tend to build <b>natural levees</b> that parallel their channels on both banks.','広い氾濫原をもつ谷を流れる蛇行河川は、その流路と平行な<b>自然堤防</b>を両岸に形成する傾向がある。'],
['Natural levees are built by years of successive floods.','自然堤防は長年にわたる洪水の連続によって形成される。'],
['When a stream overflows onto the floodplain, the water flows over the surface as a broad sheet.','河川が氾濫原にあふれると、その水は地表面の上を幅広いシートとして流れる。'],
['Because the flow velocity drops significantly, the coarser portion of the suspended load is immediately deposited adjacent to the channel.','流速が著しく低下するため、浮流運搬物の中の粗いものは流路の近傍に直ちに堆積する。'],
['As the water spreads across the floodplain, a thin layer of fine sediment is laid down over the valley floor.','その水が氾濫原全体に広がるにしたがい、細粒堆積物の薄い層が谷底上に堆積する。'],
['This uneven distribution of material produces the gentle, almost imperceptible, slope of the natural levee.','この不均質な物質の分布が、緩くほとんど認識できないような自然堤防の斜面を形成する。']]},
{no:5,t:4,h:'地下水',v:[['perception','認識'],['subsurface','地下の'],['mine','鉱山'],['opening','空洞'],['misleading','誤解を招く'],['sediment','堆積物'],['joint','節理(変位のない割れ目)'],['fracture','破砕面(変位のある割れ目)'],['bedrock','基盤岩'],['immense','膨大な']],s:[
['Groundwater is one of our most important and widely available resources, yet people’s perceptions of the subsurface environment from which it comes are often unclear and incorrect.','地下水は、最も重要で広く利用できる資源のひとつであるが、それがやってくる地下環境についての人々の認識は、たいてい曖昧で誤っている。'],
['The reason is that the groundwater environment is largely hidden from view except in caves and mines, and the impressions people gain from these subsurface openings are misleading.','その理由は、地下水環境の大部分は、洞窟や鉱山の中を除いて視界から隠されていて、そうした地下空洞から人々が得る印象は誤解を招きやすいことにある。'],
['Observations on the land surface give an impression that Earth is solid.','地表の観察からは、地球の中には隙間がないという印象をもつ。'],
['This view remains when we enter a cave and see water flowing in a channel that appears to have been cut into solid rock.','私たちが洞窟に入り、隙間がない岩を削ってきたように見える水路を流れる水を見ても、この見方は変わることはない。'],
['Because of such observations, many people believe that groundwater occurs only in underground rivers.','このような観察から、多くの人は、地下水は地下河川にのみ存在すると信じている。'],
['In reality, most of the subsurface environment is not solid at all.','実際には、地下環境の大部分は隙間がないということは全くない。'],
['It includes countless tiny <b>pore spaces</b> between grains of soil and sediment, plus narrow joints and fractures in bedrock.','そこには、土壌や堆積物の粒子間の無数の<b>間隙</b>のほか、基盤岩中にも幅の狭い節理や破砕面が存在する。'],
['Together, these spaces add up to an immense volume.','これらの空間を合わせると膨大な体積となる。'],
['It is in these small openings that groundwater collects and moves.','地下水が集まり動くのは、こうした小さな空洞においてである。']]},
{no:6,t:5,h:'氷河',v:[['accumulation','蓄積'],['compaction','圧密'],['recrystallization','再結晶'],['motionless','動かない'],['running water','流水'],['agent','営力'],['remote','人里離れた']],s:[
['A <b>glacier</b> is a thick ice mass that forms over hundreds or thousands of years.','<b>氷河</b>とは、数百年ないし数千年かけて形成される厚い氷の塊である。'],
['It originates on land from the accumulation, compaction, and recrystallization of snow.','それは、陸上における雪の蓄積、圧密および再結晶により生じる。'],
['A glacier appears to be motionless, but it is not—glaciers move very slowly.','氷河は動いていないように見えるが、そうではない。氷河は非常にゆっくりと動いている。'],
['Like running water, groundwater, wind, and waves, glaciers are dynamic erosional agents that accumulate, transport, and deposit sediment.','流水や地下水、風、波と同じように、氷河は堆積物を集め、運搬し、堆積させるダイナミックな侵食営力である。'],
['As such, glaciers are among the processes that perform a very basic function in the rock cycle.','したがって、氷河は、岩石循環において最も基本的な役割を担う過程のひとつである。'],
['Although glaciers are found in many parts of the world today, most are located in remote areas, either near Earth’s poles or in high mountains.','現在、氷河は世界の多くの場所に見られるが、その大部分は地球の両極付近ないし高山域の人里離れた場所に位置している。']]},
{no:8,t:5,h:'大気中CO₂の変化',v:[['graphic record','変化記録のグラフ'],['extend back','〜まで遡る'],['fluctuation','変動'],['onset','開始'],['industrialization','産業化'],['annual rate','年率'],['decade','10年間']],s:[
['FIGURE 20.23 is a graphic record of changes in atmospheric CO₂ extending back 400,000 years.','図20.23は、大気中のCO₂の変化記録を40万年前まで遡って描いたグラフである。'],
['Over this long span, natural fluctuations varied from about 180 to 300 parts per million (ppm).','この長い期間を通じて、自然変動はおよそ180ppmから300ppmの間で推移していた。'],
['As a result of human activities, the present CO₂ level is about 30 percent higher than its highest level over at least the last 650,000 years.','人類活動の結果、現在のCO₂レベルは、少なくとも過去65万年間の最高レベルよりもおよそ30%高い。'],
['The rapid increase in CO₂ concentrations since the onset of industrialization is obvious.','産業化開始以降のCO₂濃度の急上昇は明らかである。'],
['The annual rate at which atmospheric CO₂ concentrations are growing has been increasing over the last several decades.','大気のCO₂濃度が増加する年率は、過去数十年間にわたって上昇している。']]},
{no:9,t:6,h:'乾燥度と砂漠',v:[['function','関数'],['in turn','さらに'],['potential evaporation','潜在的蒸発量'],['sparse','まばらな'],['vegetative cover','植生被覆'],['water-deficient','水分の欠乏した'],['arid','乾燥した'],['semiarid','半乾燥の'],['matter of degree','程度の問題']],s:[
['Dryness is related not only to annual rainfall totals but is also a function of evaporation, which in turn closely depends upon temperature.','乾燥度は年間総降雨量に関係するだけでなく、蒸発量の関数でもあり、さらにその蒸発量は温度に強く依存する。'],
['As temperatures climb, potential evaporation also increases.','温度が上がるにしたがって、潜在的蒸発量も上昇する。'],
['Twenty-five centimeters of rain may support only a sparse vegetative cover in Nevada, whereas the same amount of precipitation falling in northern Scandinavia is sufficient to support forests.','(年間)25センチメートル(=250mm)の雨は、ネバダではまばらな植生被覆を維持できるに過ぎないが、スカンジナビア北部における同量の降水は森林を維持するのに十分である。'],
['Within these water-deficient regions, two climatic types are commonly recognized: <b>desert</b>, which is arid, and <b>steppe</b>, which is semiarid.','こうした水分の欠乏した地域内では、一般に2つの気候種が認められている。すなわち、乾燥した<b>砂漠</b>(気候)と半乾燥の<b>ステップ</b>(気候)である。'],
['The two share many features; their differences are primarily matters of degree.','この2つは多くの共通した特徴をもち、その違いは主として(乾燥の)程度の問題である。']]}
];

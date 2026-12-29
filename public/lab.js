// 動画と資料・3D分子・終わらない類題。採点済み問題や順位表の記録には影響しません。
// 反応機構の動画データ: [見出し, 字幕, 原子, 結合, 巻矢印]
//  原子 id:表示@x,y(表示 _ は炭素の折れ点) / 結合 a-b a=b a#b a~b(切れかけ) a<b(手前) a!b(奥) / 矢印 a>b(原子または結合どうし。先頭の ! で反対側に曲げる)
const HEX='c1:_@480,215 c2:_@567,265 c3:_@567,365 c4:_@480,415 c5:_@393,365 c6:_@393,265'
const FILM={
1:['酸の強さは共役塩基で決まる',[
['H⁺ を渡す','酸 R–OH が塩基に H⁺ を渡すと、酸素に負電荷が残ります。残った共役塩基が安定なほど、強い酸です。','B:B^−^@190,270 H:H@360,270 O:O@510,270 R:R@660,270','H-O O-R','!B>H !H-O>O'],
['共役塩基','同じ RO^−^ でも、R によって安定さが変わります。電子を引く基や、共鳴できる環があると安定になります。','B:B@190,270 H:H@300,270 O:O^−^@530,270 R:R@680,270','B-H O-R',''],
['フェノキシドの共鳴','フェノールから H⁺ が取れたフェノキシドでは、酸素の負電荷がベンゼン環に流れ込めます。',HEX+' O:O^−^@480,95','c1-O c1=c2 c2-c3 c3=c4 c4-c5 c5=c6 c6-c1','O>c1-O !c1=c2>c2'],
['オルト位へ','負電荷がオルト位の炭素に移りました。さらに隣の二重結合を動かせます。',HEX.replace('c2:_','c2:C^−^')+' O:O@480,95','c1=O c1-c2 c2-c3 c3=c4 c4-c5 c5=c6 c6-c1','!c2>c2-c3 !c3=c4>c4'],
['パラ位へ','パラ位にも負電荷が来ます。ここにニトロ基があると、負電荷をニトロ基の酸素まで広げられるので、酸性がさらに強くなります。',HEX.replace('c4:_','c4:C^−^')+' O:O@480,95','c1=O c1-c2 c2=c3 c3-c4 c4-c5 c5=c6 c6-c1','']]],
2:['Grignard 試薬の付加',[
['C=O は炭素がねらわれる','カルボニル基では酸素が電子を引くので、炭素が電子不足です。Grignard 試薬の炭素が、この炭素を攻撃します。','M:CH~3~@170,330 Mg:MgBr@170,440 C:C@500,300 O:O@500,170 R:R@390,390 S:R′@610,390','M-Mg C=O C-R C-S','M-Mg>C !C=O>O'],
['アルコキシドができる','新しい C–C 結合ができ、二重結合の電子は酸素に移りました。平面だった炭素が四面体になります。','M:CH~3~@350,250 Mg:^+^MgBr@700,110 C:C@500,300 O:O^−^@500,160 R:R@430,410 S:R′@620,370','C-O C-R C-S C-M',''],
['最後に酸を加える','反応が終わってから酸水溶液を加えると、酸素が H⁺ を受け取ります。最初から水があると、試薬が水と反応して壊れます。','M:CH~3~@350,250 C:C@500,300 O:O^−^@500,160 R:R@430,410 S:R′@620,370 H:H@660,110 W:^+^OH~2~@790,110','C-O C-R C-S C-M H-W','O>H H-W>W'],
['アルコールの完成','ホルムアルデヒドなら第一級、ほかのアルデヒドなら第二級、ケトンなら第三級アルコールになります。','M:CH~3~@350,250 C:C@500,300 O:OH@500,160 R:R@430,410 S:R′@620,370','C-O C-R C-S C-M','']]],
3:['SN2 と E2 は向きが命',[
['SN2:背面から攻撃','求核剤は、脱離基のちょうど反対側から炭素に近づきます。','N:Nu^−^@170,270 C:C@470,270 X:X@640,270 a:a@420,150 b:b@400,340 d:d@450,410','C-X C-a C<b C!d','!N>C !C-X>X'],
['遷移状態','結合ができるのと切れるのが同時に進みます。3つの基は、いったん平面に並びます。','N:Nu@300,270 C:C@480,270 X:X@660,270 a:a@480,130 b:b@450,380 d:d@520,400','N~C C~X C-a C<b C!d',''],
['立体が反転する','傘が裏返るように、立体配置が反転します。第三級炭素では混み合って近づけず、SN2 は起こりにくくなります。','N:Nu@330,270 C:C@490,270 X:X^−^@800,270 a:a@540,150 b:b@560,340 d:d@510,410','N-C C-a C<b C!d',''],
['E2:H と X は逆向き','E2 では、抜ける H と X が同じ平面で反対を向く、アンチペリプラナーの配置が必要です。','B:B^−^@180,120 H:H@330,150 p:C@400,270 q:C@560,270 X:X@630,390','H-p p-q q-X','B>H !H-p>p-q !q-X>X'],
['アルケンができる','3つの動きが一度に進み、二重結合ができます。シクロヘキサンでは、両方がアキシアルのときだけこの配置になります。','B:B@200,120 H:H@300,120 p:C@400,270 q:C@560,270 X:X^−^@740,420','B-H p=q','']]],
4:['保護基はなぜ必要?',[
['そのままでは失敗する','Grignard 試薬は強い塩基です。OH があると、炭素を攻撃する前に H⁺ を奪って壊れてしまいます。','R:R@200,270 M:MgBr@200,390 H:H@430,270 O:O@560,270 A:Ar@700,270','R-M H-O O-A','R-M>H !H-O>O'],
['OH にふたをする','先に OH をシリルエーテルに変えます。H⁺ を出さないので、Grignard 試薬をつくっても安全です。','S:R~3~Si@410,270 O:O@560,270 A:Ar@700,270','S-O O-A',''],
['ほかの場所で反応させる','保護したまま、環の反対側で Grignard 反応や酸化を進めます。','S:R~3~Si@200,270 O:O@350,270 A:Ar@480,270 Y:反応させる側@760,270','S-O O-A A-Y',''],
['F⁻ でふたを外す','フッ化物イオンはケイ素と強く結合するので、シリル基だけをねらって外せます。','F:F^−^@180,270 S:R~3~Si@410,270 O:O@560,270 A:Ar@700,270','S-O O-A','!F>S !S-O>O'],
['OH が戻る','酸素が H⁺ を受け取り、フェノール性の OH が戻ります。','F:F@240,270 S:SiR~3~@350,270 O:HO@580,270 A:Ar@700,270','F-S O-A','']]],
5:['エポキシドはどちら側が開く?',[
['塩基性:空いている側','強い求核剤は SN2 で攻撃します。混み合っていない、置換基の少ない炭素がねらわれます。','N:RO^−^@170,430 p:CH~2~@380,320 q:C@570,320 O:O@475,180 a:CH~3~@690,250 b:CH~3~@680,410','p-O q-O p-q q-a q-b','!N>p p-O>O'],
['背面から入って開環','三員環のひずみが解けます。酸素は、置換基の多い炭素に残ります。','N:RO@260,400 p:CH~2~@390,320 q:C@570,320 O:O^−^@570,170 a:CH~3~@700,270 b:CH~3~@680,420','N-p q-O p-q q-a q-b',''],
['酸性:まず酸素が H⁺ を受け取る','酸性では酸素がプロトン化され、環が開きやすくなります。正電荷は、置換基の多い炭素のほうが受け止めやすくなります。','N:ROH@810,390 p:CH~2~@380,320 q:C@570,320 O:^+^OH@475,180 a:CH~3~@690,230 b:CH~3~@540,450','p-O q~O p-q q-a q-b','N>q !q~O>O'],
['混んだ側に付く','第三級炭素があると、酸性では求核剤がそちらに、環の反対側から付きます。どちらの条件でも、攻撃された炭素は反転します。','N:RO@690,420 p:CH~2~@380,320 q:C@570,320 O:OH@380,180 a:CH~3~@690,250 b:CH~3~@540,450','p-O q-N p-q q-a q-b','']]],
6:['はさまれた H は酸性が高い',[
['中央の H を引き抜く','2つの C=O にはさまれた CH₂ の H は、塩基で簡単に取れます。','B:B^−^@480,60 H:H@480,170 m:CH@480,290 p:C@350,360 q:C@610,360 O:O@350,480 P:O@610,480 a:CH~3~@210,300 b:CH~3~@750,300','H-m m-p m-q p=O q=P p-a q-b','B>H !H-m>m'],
['炭素の負電荷','残った負電荷は、隣の C=O に流れ込みます。','m:CH^−^@480,250 p:C@350,330 q:C@610,330 O:O@350,460 P:O@610,460 a:CH~3~@210,270 b:CH~3~@750,270','m-p m-q p=O q=P p-a q-b','m>m-p !p=O>O'],
['左の酸素へ','負電荷が左の酸素に移りました。電気陰性度の高い酸素に置けるので、とても安定です。','m:CH@480,250 p:C@350,330 q:C@610,330 O:O^−^@350,460 P:O@610,460 a:CH~3~@210,270 b:CH~3~@750,270','m=p m-q p-O q=P p-a q-b','!O>p-O !m=p>m-q q=P>P'],
['右の酸素へ','右の酸素にも同じように移れます。2つの等価な構造があることが、酸性度の高さの理由です。','m:CH@480,250 p:C@350,330 q:C@610,330 O:O@350,460 P:O^−^@610,460 a:CH~3~@210,270 b:CH~3~@750,270','m-p m=q p=O q-P p-a q-b','']]],
7:['アルコールの酸化には H がいる',[
['酸素にクロムが付く','アルコールの酸素に、酸化剤のクロムが結合します。これで酸素が、電子を受け取って離れる準備ができました。','C:C@470,290 H:H@470,420 O:O@600,220 X:Cr@740,290 R:R@340,220 S:R′@350,360','C-H C-O O-X C-R C-S',''],
['H が抜けて C=O に','塩基が、OH の付け根の炭素から H を引き抜きます。その電子で C=O ができ、クロムが電子を受け取ります。','B:B@250,460 C:C@470,290 H:H@470,420 O:O@600,220 X:Cr@740,290 R:R@340,220 S:R′@350,350','C-H C-O O-X C-R C-S','!B>H C-H>C-O !O-X>X'],
['ケトンやアルデヒドに','第二級アルコールはケトンに、第一級はアルデヒドになります。水のない PCC なら、アルデヒドで止まります。','C:C@470,290 O:O@600,220 R:R@340,220 S:R′@350,360','C=O C-R C-S',''],
['第三級は酸化されない','第三級アルコールは、付け根の炭素に抜ける H がありません。だから PCC でも変化しません。','C:C@470,290 H:R″@470,420 O:OH@600,220 R:R@340,220 S:R′@350,360','C-H C-O C-R C-S','']]],
8:['イミンとエナミンの分かれ道',[
['アミンが付加','アミンの窒素が C=O の炭素を攻撃します。','N:RNH~2~@210,230 C:C@480,290 O:O@480,160 a:CH~3~@370,390 b:CH~2~R′@600,390','C=O C-a C-b','N>C !C=O>O'],
['カルビノールアミンから水が抜ける','H⁺ が移ってカルビノールアミンになり、その OH が水になって、窒素の電子に押し出されて抜けます。酸が強すぎるとアミンが H⁺ を受け取ってしまい、かえって遅くなります。','N:RNH@340,210 C:C@480,290 O:^+^OH~2~@560,160 a:CH~3~@370,390 b:CH~2~R′@600,390','C-N C-O C-a C-b','!N>C-N C-O>O'],
['第一級アミン → イミン','できたイミニウムイオンの窒素に H が残っていれば、それが抜けてイミンになります。','B:B@180,130 H:H@290,130 N:RN^+^@350,220 C:C@490,290 a:CH~3~@400,400 b:CH~2~R′@610,390','C=N N-H C-a C-b','B>H !H-N>N'],
['第二級アミン → エナミン','第二級アミンからできたイミニウムイオンには、窒素に H がありません。かわりに隣の炭素の H が抜けて、C=C をもつエナミンになります。','N:R~2~N^+^@340,220 C:C@490,290 a:CH~3~@400,400 b:CHR′@630,370 H:H@730,300 B:B@860,300','C=N C-a C-b b-H','!B>H b-H>C-b C=N>N'],
['できあがり','C=N がイミン、N–C=C がエナミンです。窒素の H の数で決まる、と覚えましょう。','N:R~2~N@340,220 C:C@490,290 a:CH~3~@400,400 b:CHR′@630,370','C-N C-a C=b','']]],
9:['Beckmann 転位は反対側が動く',[
['OH を抜けやすくする','オキシムの OH に酸が H⁺ を渡し、水として抜けやすくします。','C:C@430,290 N:N@570,290 O:OH@650,180 a:R@350,400 b:R′@350,180 H:H^+^@800,120','C=N N-O C-a C-b','O>H'],
['反対側の基が移る','水が抜けるのと同時に、OH と反対側にある R が窒素へ移ります。','C:C@430,290 N:N@570,290 O:^+^OH~2~@650,180 a:R@350,400 b:R′@350,180','C=N N-O C-a C-b','C-a>N N-O>O'],
['水が付加する','できた陽イオンの炭素に、水が付加します。','b:R′@260,270 C:C^+^@420,270 N:N@570,270 a:R@710,270 W:H~2~O@420,440','b-C C=N N-a','W>C'],
['アミドの完成','H⁺ が移動して C=O になり、アミドができます。どちらの基が窒素に付くかは、オキシムの向きで決まります。','b:R′@270,320 C:C@420,270 N:NH@570,320 a:R@700,270 W:O@420,140','b-C C-N N-a C=W','']]],
10:['Wittig 反応で C=C をつくる',[
['リンイリドを用意する','ホスホニウム塩から強塩基で H⁺ を取ると、リンの隣の炭素に負電荷をもつリンイリドができます。','P:Ph~3~P^+^@330,360 m:^−^CH~2~@330,200','P-m',''],
['炭素どうしがつながる','イリドの炭素が、C=O の炭素を攻撃します。','P:Ph~3~P^+^@330,360 m:^−^CH~2~@330,200 C:C@590,200 O:O@590,360 a:R@700,120 b:R′@720,240','P-m C=O C-a C-b','m>C C=O>P'],
['4員環','P、C、C、O の4つが環をつくります。','P:Ph~3~P@400,350 m:CH~2~@400,210 C:C@550,210 O:O@550,350 a:R@670,140 b:R′@690,260','P-m m-C C-O O-P C-a C-b','!P-m>m-C !C-O>O-P'],
['C=C と P=O に分かれる','とても強い P=O 結合ができることが原動力です。C=O の場所が、そのまま C=C に置き換わります。','P:Ph~3~P@330,430 O:O@480,430 m:CH~2~@400,190 C:C@550,190 a:R@660,120 b:R′@670,260','P=O m=C C-a C-b','']]],
11:['カルボン酸をつくる・比べる',[
['CO₂ に付加させる','Grignard 試薬の炭素が、CO₂ の炭素を攻撃します。芳香環のハロゲンも、この方法ならカルボン酸に変えられます。','R:R@200,300 M:MgBr@200,420 C:C@520,270 O:O@520,140 P:O@520,400','R-M C=O C=P','R-M>C !C=O>O'],
['カルボキシラート','炭素が1つ増えました。負電荷は2つの酸素に広がっています。','R:R@370,270 C:C@520,270 O:O^−^@600,150 P:O@600,390','R-C C-O C=P','O>C-O !C=P>P'],
['酸で仕上げる','酸を加えると、カルボン酸になります。','R:R@370,270 C:C@520,270 O:O@600,150 P:OH@600,390','R-C C=O C-P',''],
['電子を引く基で強くなる','R の先に F や Cl、NO₂ のように電子を引く基があると、負電荷が安定になり、酸性が強くなります。離れるほど効果は弱まります。','F:F@220,270 R:CH~2~@370,270 C:C@520,270 O:O@600,150 P:O^−^@600,390','F-R R-C C=O C-P','']]],
12:['エステルの還元は2段階',[
['1回目のヒドリド','LiAlH₄ のヒドリドが、エステルのカルボニル炭素を攻撃します。','H:H^−^@200,260 C:C@480,290 O:O@480,160 R:R@370,390 L:OR′@610,390','C=O C-R C-L','H>C !C=O>O'],
['OR′ が抜ける','できた中間体から OR′ が抜け、C=O が戻ります。','H:H@350,220 C:C@480,290 O:O^−^@480,150 R:R@390,400 L:OR′@620,370','C-O C-R C-L C-H','!O>C-O !C-L>L'],
['アルデヒドはもっと反応しやすい','生じたアルデヒドは、もとのエステルより反応しやすいので、すぐに2回目の攻撃を受けます。','H:H@370,390 C:C@480,290 O:O@480,160 R:R@600,390 K:H^−^@200,240','C=O C-R C-H','K>C !C=O>O'],
['第一級アルコール','酸を加えると、第一級アルコールになります。低温で DIBAL-H を1当量だけ使えば、アルデヒドで止められます。','H:H@410,410 C:C@480,290 O:OH@480,150 R:R@610,370 K:H@350,240','C-O C-R C-H C-K','']]],
13:['求核アシル置換の基本形',[
['求核剤が付加','アミンの窒素が、酸塩化物のカルボニル炭素を攻撃します。Cl が電子を引くので、とても反応しやすい相手です。','N:RNH~2~@200,240 C:C@480,290 O:O@480,160 R:R′@370,390 L:Cl@610,390','C=O C-R C-L','N>C !C=O>O'],
['四面体中間体','いったん炭素に4つの基が付いた、四面体中間体になります。','N:RNH~2~^+^@320,220 C:C@480,290 O:O^−^@480,150 R:R′@390,410 L:Cl@620,370','C-O C-R C-L C-N','!O>C-O !C-L>L'],
['脱離基が抜ける','C=O が戻り、いちばん抜けやすい Cl^−^ が出ていきます。付加だけで終わらないのが、アルデヒドやケトンとの違いです。','N:RNH@330,370 H:H^+^@200,440 C:C@480,290 O:O@480,160 R:R′@610,370 L:Cl^−^@800,420','C=O C-R C-N',''],
['反応しやすさの順番','脱離基が抜けやすいほど速く反応します。反応しやすい側から、しにくい側へ変えられます。','a:酸塩化物@170,270 b:酸無水物@390,270 c:エステル@600,270 d:アミド@790,270','','!a>b !b>c !c>d']]],
14:['¹⁸O はどちらに残る?',[
['塩基性加水分解','OH^−^ がエステルのカルボニル炭素を攻撃します。目印の ^18^O は、アルコール側の酸素です。','N:HO^−^@200,240 C:C@450,290 O:O@450,160 R:R@340,390 L:^18^O@580,370 S:R′@710,310','C=O C-R C-L L-S','N>C !C=O>O'],
['アシル炭素との結合が切れる','四面体中間体から、アルコキシドが抜けます。','N:HO@310,220 C:C@450,290 O:O^−^@450,150 R:R@360,410 L:^18^O@590,360 S:R′@720,300','C-O C-R C-L C-N L-S','!O>C-O C-L>L'],
['¹⁸O はアルコール側','切れたのはアシル炭素と酸素の間なので、^18^O はアルコールに残ります。','N:^−^O@320,370 C:C@450,290 O:O@450,160 R:R@570,370 L:H^18^O@720,250 S:R′@850,250','C=O C-R C-N L-S',''],
['酸性の tert-ブチルは例外','tert-ブチルエステルは、酸性では切れる場所が変わります。安定な第三級カルボカチオンができるからです。','C:C@330,290 O:OH@330,160 R:R@220,390 L:^18^O^+^@470,370 S:C(CH~3~)~3~@680,290','C-O C-R C=L L-S','!L-S>L'],
['¹⁸O は酸側','酸素とアルキル基の間が切れるので、^18^O はカルボン酸に残ります。','C:C@330,290 O:OH@330,160 R:R@220,390 L:^18^O@460,370 S:^+^C(CH~3~)~3~@720,290','C-O C-R C=L','']]]}
// 資料: 要点 / 反応の早見表 [原料, 試薬, 生成物]
const NOTE={
1:[['酸性度は、H⁺ が取れたあとの陰イオンの安定さで比べる。','電子を引く基は近いほど効く(誘起効果)。負電荷が環や C=O に広がれば、さらに効く(共鳴)。','沸点は水素結合で比べる。OH の数が多いほど高い。'],[['ROH','pKa 約14〜18','アルコール'],['フェノール','pKa 約10','共鳴で安定'],['p-ニトロフェノール','pKa 約7','NO₂ まで共鳴']]],
2:[['LiAlH₄ はほぼ何でも還元する。NaBH₄ はアルデヒド、ケトン、酸塩化物、酸無水物を還元し、カルボン酸、エステル、アミドは残す。','Grignard 試薬は、強い求核剤であると同時に強い塩基。OH や末端アルキンの H とは酸塩基反応をする。','アルケンの C=C は、どちらのヒドリド還元剤でも残る。'],[['HCHO','① RMgBr ② 酸','第一級アルコール'],['R′CHO','① RMgBr ② 酸','第二級アルコール'],['R′COR″','① RMgBr ② 酸','第三級アルコール'],['エステル','① RMgBr 過剰 ② 酸','第三級アルコール']]],
3:[['SN2 は1回ごとに反転。2回なら元の立体に戻る。','トシル化では C–O が切れないので、立体は変わらない。','E2 は H と脱離基がアンチペリプラナー。シクロヘキサンならトランスジアキシアル。'],[['R–OH','TsCl / ピリジン','R–OTs(保持)'],['R–OH(第一級)','HBr','R–Br'],['R–OH(第一級・第二級)','PBr₃','R–Br(反転)'],['R–OH(第二級・第三級)','POCl₃ / ピリジン','アルケン(転位なし)'],['RCH₂OH','Dess–Martin 酸化','RCHO']]],
4:[['Grignard 試薬を使う前に、OH や C=O が残っていないか確かめる。','Williamson 合成は、第一級(またはメチル、ベンジル)ハロゲン化物を使い、混んだ側をアルコキシドにする。逆にすると E2 が起こる。ただし tert-ブトキシドは、第一級ハロゲン化物でも E2 を起こしやすい。'],[['ArOH','R₃SiCl / 塩基','ArOSiR₃(保護)'],['ArOSiR₃','F⁻','ArOH(脱保護)'],['RO⁻','R′CH₂Br','R–O–CH₂R′']]],
5:[['塩基性なら空いている炭素を攻撃する。酸性で第三級炭素があれば、そちらを攻撃する。','どちらも背面攻撃で反転する。環に付いたエポキシドなら、OH と求核剤はトランスになる。','エーテルの酸開裂は、第三級やベンジルなら SN1、メチル、第一級、第二級なら SN2。Ph–O の結合は切れない。'],[['アルケン','mCPBA','エポキシド'],['エポキシド','① RMgBr ② 酸','R が空いた側に付いたアルコール'],['Ph–O–CH₃','HI','PhOH + CH₃I']]],
6:[['2つの C=O にはさまれた H は pKa 約9。片側だけなら約20。','第三級炭素の SN2 はできない。CN⁻ ではなく、Grignard 試薬と CO₂ を使う。','(CH₃)₂CuLi は、酸塩化物をケトンで止める。'],[['エステル','過剰 RMgBr','第三級アルコール'],['RCOCl','R′₂CuLi','RCOR′'],['RCN','① R′MgBr ② 酸','RCOR′']]],
7:[['酸化できるのは、OH の付け根に H がある炭素だけ。','求核付加のしやすさは、アルデヒド > ケトン。電子を引く基があると速い。','シクロプロパノンは、水和で角ひずみが和らぐ。'],[['RCH₂OH','PCC','RCHO'],['RCH₂OH','K₂Cr₂O₇ / 硫酸','RCOOH'],['R₂CHOH','PCC','R₂C=O'],['ケトン','過酸(Baeyer–Villiger)','エステル']]],
8:[['第一級アミンはイミン、第二級アミンはエナミン。','シアノヒドリンの CN は、還元すると CH₂NH₂ になる。','カルビノールアミンとイミニウムイオンは、反応機構で必ず書く中間体。'],[['R₂C=O','NaCN / 酸','R₂C(OH)CN'],['R₂C=O','R′NH₂ / 酸','R₂C=NR′'],['R₂C=O','R′₂NH / 酸','エナミン']]],
9:[['Beckmann 転位では、OH の反対側の基が窒素へ移る。','Wolff–Kishner 還元は、C=O を CH₂ に変える。','アセタールは塩基に強く、酸で外れるので、C=O の保護に使える。'],[['R₂C=O','NH₂OH','オキシム'],['R₂C=O','H₂NNH₂','ヒドラゾン'],['R₂C=O','① H₂NNH₂ ② KOH、加熱','R₂CH₂'],['RCHO','HOCH₂CH₂OH / 酸','環状アセタール']]],
10:[['Wittig 反応は、C=O を C=C に変える。二重結合の場所が決まるのが強み。','Me₂CuLi はエノンに 1,4-付加、MeLi は 1,2-付加。','Grignard 試薬 + CO₂ で、炭素が1つ増えたカルボン酸になる。'],[['R₂C=O','Ph₃P=CH₂','R₂C=CH₂'],['エノン','① Me₂CuLi ② 酸','β 位に Me が入ったケトン'],['RMgBr','① CO₂ ② 酸','RCOOH']]],
11:[['カルボン酸の pKa は約4〜5。電子を引く基で下がる。','炭素の s 性が高いほど酸性が強い(sp > sp² > sp³)。','第一段階はマレイン酸、第二段階はフマル酸のほうが強い。'],[['ArBr','① Mg ② CO₂ ③ 酸','ArCOOH'],['RCH₂Br','① NaCN ② 酸、加熱','RCH₂COOH(1炭素増)'],['RCH₂OH','K₂Cr₂O₇ / 硫酸','RCOOH']]],
12:[['アミドを LiAlH₄ で還元すると、アルコールではなくアミンになる。','DIBAL-H は低温で量を守れば、エステルをアルデヒドで止める。','酸加水分解では、水の酸素がカルボン酸に入る。'],[['RCOOR′','LiAlH₄','RCH₂OH + R′OH'],['エステル','DIBAL-H、低温','アルデヒド'],['アミド','LiAlH₄','アミン'],['RCHO','NaBH₄','RCH₂OH']]],
13:[['付加してから脱離する、2段階で考える。','反応しやすさは、酸塩化物 > 酸無水物 > エステル > アミド。','アルデヒドやケトンには抜ける基がないので、付加で止まる。'],[['RCOOH','SOCl₂','RCOCl'],['RCOCl','R′OH / ピリジン','エステル'],['RCOCl','R′NH₂(2当量)','アミド']]],
14:[['ふつうのエステル加水分解では、アシル炭素と酸素の間が切れる。','tert-ブチルエステルの酸分解だけは、酸素とアルキル基の間が切れる(SN1 型)。','DMF に Grignard 試薬を加えると、アルデヒドになる。'],[['エステル','NaOH 水溶液','カルボキシラート + アルコール'],['HCON(CH₃)₂','① RMgBr ② 酸','RCHO'],['RCONHR′','LiAlH₄','RCH₂NHR′']]]}
// 終わらない類題: [問題, 正解, 誤答1, 誤答2, 解説]
const pk=a=>a[Math.random()*a.length|0],two=a=>shuffle(a).slice(0,2)
const AL=['CH₃','CH₃CH₂','CH₃CH₂CH₂'],AR=[...AL,'Ph'],GEN={
1(){const [a,b,c,w]=pk([['CF₃CH₂OH','CH₃CH₂OH','CH₃CH₂CH₂OH','F が電子を引いて RO⁻ を安定にする。'],['フェノール','シクロヘキサノール','メタノール','フェノキシドは環との共鳴で安定になる。'],['p-ニトロフェノール','m-ニトロフェノール','フェノール','パラ位なら負電荷を NO₂ まで共鳴で広げられる。'],['ClCH₂CH₂OH','CH₃CH₂OH','(CH₃)₂CHOH','Cl の電子求引性で共役塩基が安定になる。'],['p-ニトロフェノール','p-クレゾール','p-メトキシフェノール','CH₃ や OCH₃ は電子を出すので、酸性を弱める。']]);return ['最も強い酸(pKa が最も小さい)はどれ?',a,b,c,w]},
2(){const r=pk(AR),m=pk(AL),t=Math.random()*4|0;if(t==0)return [`${r}CHO に ${m}MgBr、次に酸処理。生成物は?`,`${r}CH(OH)${m}`,`${r}CO${m}`,`${r}CH₂O${m}`,'アルデヒドへの付加で、第二級アルコールになる。'];if(t==1)return [`HCHO に ${r}MgBr、次に酸処理。生成物は?`,`${r}CH₂OH`,`${r}CHO`,`${r}OH`,'ホルムアルデヒドなら、炭素が1つ増えた第一級アルコールになる。'];if(t==2)return [`${r}COOCH₃ に過剰の ${m}MgBr、次に酸処理。生成物は?`,`${r}C(OH)(${m})₂`,`${r}CO${m}`,`${r}CH(OH)${m}`,'付加、脱離でケトンになり、もう一度付加して第三級アルコールになる。'];return [`${r}CO–C₆H₄–COOCH₃(パラ体)を NaBH₄ / エタノールで還元。主生成物は?`,`${r}CH(OH)–C₆H₄–COOCH₃`,`${r}CH(OH)–C₆H₄–CH₂OH`,`${r}CO–C₆H₄–CH₂OH`,'NaBH₄ はケトンを還元し、エステルは残す。']},
3(){if(Math.random()<.5){const n=pk([1,2,3,4]);return [`同じ不斉炭素で SN2 反応が ${n} 回起きた。最初と比べた立体配置は?`,n%2?'反転':'保持',n%2?'保持':'反転','ラセミ化',`1回ごとに反転する。${n} 回なら${n%2?'反転したまま':'元に戻る'}。`]}const o=pk([['CH₃Br','CH₃CH₂Br','(CH₃)₂CHBr'],['CH₃CH₂CH₂Br','(CH₃)₂CHBr','(CH₃)₃CBr'],['PhCH₂Br','(CH₃)₂CHBr','(CH₃)₃CBr'],['CH₃I','CH₃Cl','(CH₃)₃CI']]);return ['SN2 反応が最も速いのは?',...o,'炭素のまわりが空いていて、脱離基が抜けやすいほど速い。']},
4(){const [a,h,x]=pk([['シクロヘキシル','C₆H₁₁O⁻','CH₃CH₂Br'],['tert-ブチル','(CH₃)₃CO⁻','CH₃I'],['イソプロピル','(CH₃)₂CHO⁻','CH₃I'],['フェニル','PhO⁻','CH₃CH₂CH₂Br']]);return [`${a}基をもつエーテルを Williamson 法でつくる。適した組合せは?`,`${h} と ${x}`,`${a}のハロゲン化物と、${x} に対応するアルコキシド`,`${a}のアルコールと ${x} を混ぜるだけ`,'ハロゲン化物は第一級、メチル、ベンジルにする。第二級、第三級では E2 が起こり、ハロゲン化アリールでは SN2 が起こらない。']},
5(){const r=pk(['CH₃','CH₃CH₂']),b=Math.random()<.5;return [`2,2-ジメチルオキシランを${b?`${r}O⁻ / ${r}OH(塩基性)`:`${r}OH / 硫酸(酸性)`}で開環。主生成物は?`,b?`${r}OCH₂C(OH)(CH₃)₂`:`HOCH₂C(O${r})(CH₃)₂`,b?`HOCH₂C(O${r})(CH₃)₂`:`${r}OCH₂C(OH)(CH₃)₂`,'CH₂=C(CH₃)₂',b?'塩基性では SN2。置換基の少ない CH₂ が攻撃される。':'酸性では、正電荷を受け止めやすい第三級炭素が攻撃される。']},
6(){const r=pk(AR),m=pk(AL),t=Math.random()*3|0;return t==0?[`${r}COCl と (${m})₂CuLi の反応。生成物は?`,`${r}CO${m}`,`${r}C(OH)(${m})₂`,`${r}CHO`,'有機銅試薬はケトンとは反応しにくいので、ケトンで止まる。']:t==1?[`${r}CN に ${m}MgBr、次に酸加水分解。生成物は?`,`${r}CO${m}`,`${r}C(OH)(${m})₂`,`${r}CH(NH₂)${m}`,'ニトリルには1回だけ付加し、加水分解でケトンになる。']:['最も酸性の高い水素をもつのは?','CH₃COCH₂COCH₃','CH₃COCH₃','CH₃CH₂OCH₂CH₃','2つの C=O にはさまれた CH₂ は、共役塩基が最も安定。']},
7(){const r=pk(AR),m=pk(AL),t=Math.random()*3|0;return t==0?[`${r}CH₂OH を PCC で酸化。生成物は?`,`${r}CHO`,`${r}COOH`,'反応しない','水を含まない PCC なら、アルデヒドで止まる。']:t==1?[`${r}CH₂OH を K₂Cr₂O₇ / 硫酸水溶液で酸化。生成物は?`,`${r}COOH`,`${r}CHO`,'反応しない','水があるとアルデヒドが水和し、カルボン酸まで進む。']:Math.random()<.5?[`${r}CH(OH)${m} を PCC で酸化。生成物は?`,`${r}CO${m}`,`${r}COO${m}`,'反応しない','第二級アルコールはケトンになる。']:[`${r}C(OH)(${m})₂ に PCC を作用させると?`,'反応しない',`${r}CO${m}`,`${r}COOH`,'第三級アルコールは、OH の付け根の炭素に H がない。']},
8(){const [a,k]=pk([['CH₃NH₂','イミン'],['PhNH₂','イミン'],['CH₃CH₂NH₂','イミン'],['ピロリジン','エナミン'],['(CH₃)₂NH','エナミン'],['モルホリン','エナミン']]),c=pk(['シクロヘキサノン','アセトン','ペンタン-3-オン']);return [`${c}と ${a} を、酸触媒で脱水縮合。生成物の種類は?`,k,k=='イミン'?'エナミン':'イミン','アミド',k=='イミン'?'第一級アミンは窒素に H が残るので、C=N になる。':'第二級アミンは窒素の H が足りないので、α 炭素の H が抜けて C=C になる。']},
9(){const c=pk(['アセトン','シクロヘキサノン','ベンズアルデヒド','ブタノン']),L=[['ヒドロキシルアミン NH₂OH','オキシム'],['ヒドラジン H₂NNH₂','ヒドラゾン'],['エチレングリコール / 酸触媒','環状アセタール'],['過剰のメタノール / 酸触媒','ジメチルアセタール'],['フェニルヒドラジン','フェニルヒドラゾン']],q=pk(L),w=two(L.filter(x=>x!=q));return [`${c}と ${q[0]} の反応。生成物は?`,q[1],w[0][1],w[1][1],'NH₂ をもつ試薬は C=N に、アルコールは酸触媒でアセタールになる。']},
10(){const r=pk(AR),m=pk(AL),h=Math.random()<.5;return h?[`${r}CO${m} と Ph₃P=CH₂ の反応。生成物は?`,`${r}C(${m})=CH₂`,`${r}CH(${m})CH₃`,`${r}C(OH)(${m})CH₃`,'C=O の O が、イリドの CH₂ に入れ替わる。']:[`${r}CHO と Ph₃P=C(CH₃)₂ の反応。生成物は?`,`${r}CH=C(CH₃)₂`,`${r}CH₂CH(CH₃)₂`,`${r}CH(OH)CH(CH₃)₂`,'C=O の炭素と、イリドの炭素の間に C=C ができる。']},
11(){const L=[['NO₂',0],['CN',1],['Cl',2],['H',3],['CH₃',4],['OCH₃',5]],s=shuffle(L).slice(0,3).sort((a,b)=>a[1]-b[1]).map(x=>x[0]=='H'?'安息香酸(置換基なし)':`p-${x[0]} 置換安息香酸`);return ['最も強い酸はどれ?',...s,'電子を引く基(NO₂、CN、Cl)は酸性を強め、電子を出す基(CH₃、OCH₃)は弱める。']},
12(){const r=pk(AR),q=pk([[`${r}COOCH₃ を LiAlH₄ で還元、後処理`,`${r}CH₂OH`,`${r}CHO`,`${r}CH₂OCH₃`,'エステルはアルコールまで還元される。'],[`${r}CONH₂ を LiAlH₄ で還元、後処理`,`${r}CH₂NH₂`,`${r}CH₂OH`,`${r}CHO`,'アミドは C–N が残り、C=O が CH₂ になる。'],[`${r}COOCH₃ を低温で DIBAL-H 1当量、後処理`,`${r}CHO`,`${r}CH₂OH`,`${r}COOH`,'低温で中間体が安定なので、アルデヒドで止まる。'],[`${r}COOH を LiAlH₄ で還元、後処理`,`${r}CH₂OH`,`${r}CHO`,'反応しない','カルボン酸は第一級アルコールまで還元される。'],[`${r}CN を LiAlH₄ で還元、後処理`,`${r}CH₂NH₂`,`${r}CH₂OH`,`${r}CONH₂`,'ニトリルは第一級アミンになる。']]);q[0]+='。生成物は?';return q},
13(){const r=pk(AR),m=pk(AL),L=[[`${m}OH / ピリジン`,`${r}COO${m}`],['NH₃(過剰)',`${r}CONH₂`],[`${m}NH₂(2当量)`,`${r}CONH${m}`],['H₂O',`${r}COOH`]],q=pk(L),w=two(L.filter(x=>x!=q));return [`${r}COCl と ${q[0]} の反応。生成物は?`,q[1],w[0][1],w[1][1],'求核剤が付加して四面体中間体になり、Cl⁻ が抜ける。']},
14(){const r=pk(AR),m=pk(AL),q=pk([[`HCON(CH₃)₂ に ${r}MgBr、次に酸処理。生成物は?`,`${r}CHO`,`${r}COOH`,`${r}CON(CH₃)₂`,'DMF に付加した中間体が、酸処理でアルデヒドになる。'],[`${r}CO–¹⁸O–${m} を NaOH 水溶液で加水分解。¹⁸O はどこに残る?`,'アルコール','カルボキシラート','水','アシル炭素と ¹⁸O の間が切れるので、アルコール側に残る。'],[`${r}CO–¹⁸O–C(CH₃)₃ を酸で分解。¹⁸O はどこに残る?`,'カルボン酸','tert-ブタノール','水','酸素と第三級炭素の間が SN1 型で切れるので、酸側に残る。'],[`${r}CONH${m} を LiAlH₄ で還元、後処理。生成物は?`,`${r}CH₂NH${m}`,`${r}CH₂OH`,`${r}CHO`,'アミドの C=O が CH₂ に変わる。']]);return q}}
const chapterList=()=>units.map(u=>u[0])

// ---- 描画の部品 ----
const TAU=Math.PI*2,lim=(p,a=0,b=1)=>Math.max(0,Math.min(1,(p-a)/(b-a))),sm=(p,a,b)=>{const x=lim(p,a,b);return x*x*(3-2*x)},mix2=(a,b,t)=>a+(b-a)*t
const markup=t=>t.replace(/~([^~]+)~/g,'<sub>$1</sub>').replace(/\^([^^]+)\^/g,'<sup>$1</sup>')
function richText(g,t,x,y,z,col){const F='"RocknRoll One","Hiragino Sans","Noto Sans JP",system-ui,sans-serif',seg=t.split(/(~[^~]+~|\^[^^]+\^)/).filter(Boolean).map(k=>k[0]=='~'?[k.slice(1,-1),.66,.22]:k[0]=='^'?[k.slice(1,-1),.7,-.38]:[k,1,0]);let w=0;for(const s of seg){g.font=`700 ${z*s[1]}px ${F}`;w+=s[3]=g.measureText(s[0]).width}
 if(col){let X=x-w/2;g.fillStyle=col;g.textAlign='left';for(const s of seg){g.font=`700 ${z*s[1]}px ${F}`;g.fillText(s[0],X,y+z*(.35+s[2]));X+=s[3]}}return w}
const EL={O:'#ff9d8f',N:'#9fc0ff',P:'#ffb866',S:'#ffe071',C:'#fff',X:'#8ff0b8',H:'#dff4f0'}
const inkOf=l=>/Cl|Br|F|X|I/.test(l)?EL.X:/Si|Mg|Cr/.test(l)?'#e3c9ff':/P/.test(l)&&!/^Ph$/.test(l)?EL.P:/^C|CH/.test(l)?EL.C:/O/.test(l)?EL.O:/N/.test(l)?EL.N:/^H/.test(l)?EL.H:'#ffe9a8'
const atomsOf={};function parseFrame(f){const k=f[0]+f[2];return atomsOf[k]??={a:Object.fromEntries(f[2].split(' ').map(t=>{const [,id,l,x,y]=t.match(/^(\w+):(.*)@(-?\d+),(-?\d+)$/);return [id,{l:l=='_'?'':l,x:+x,y:+y}]})),b:f[3].split(' ').filter(Boolean).map(t=>{const [,a,k,b]=t.match(/^(\w+)([-=#~<!])(\w+)$/);return [a,k,b]}),r:f[4].split(' ').filter(Boolean).map(t=>{const m=t.match(/^(!?)([^>]+)>(.+)$/);return [m[1]?-1:1,m[2],m[3]]})}}
function drawMech(g,F,i,p){
 g.fillStyle='#0b3b47';g.fillRect(0,0,960,540);const gr=g.createRadialGradient(480,250,40,480,270,560);gr.addColorStop(0,'#13606a');gr.addColorStop(1,'#0b3b4700');g.fillStyle=gr;g.fillRect(0,0,960,540)
 const cur=parseFrame(F[i]),old=i?parseFrame(F[i-1]):null,t=old?sm(p,0,.24):1,pos={},W={}
 const share=old&&Object.keys(cur.a).filter(k=>old.a[k]).length>1,use=share?old:null,base=g.globalAlpha
 for(const id of new Set([...Object.keys(cur.a),...(use?Object.keys(use.a):[])])){const c=cur.a[id],o=use&&use.a[id],q=c&&o?{x:mix2(o.x,c.x,t),y:mix2(o.y,c.y,t),l:t<.5?o.l:c.l,v:1}:c?{...c,v:t}:{...o,v:1-t};pos[id]=q;W[id]=q.l?Math.max(24,richText(g,q.l,0,0,44)/2+9):0}
 const ends=(a,b)=>{const A=pos[a],B=pos[b],d=Math.hypot(B.x-A.x,B.y-A.y)||1,ux=(B.x-A.x)/d,uy=(B.y-A.y)/d,cut=id=>W[id]?Math.min(W[id]/Math.max(.001,Math.abs(ux)),30/Math.max(.001,Math.abs(uy)),d*.42):0;return [A.x+ux*cut(a),A.y+uy*cut(a),B.x-ux*cut(b),B.y-uy*cut(b),ux,uy]}
 const bond=([a,k,b],v)=>{if(v<=0||!pos[a]||!pos[b])return;const [x,y,X,Y,ux,uy]=ends(a,b);g.globalAlpha=base*v;g.strokeStyle=g.fillStyle='#e9fbf6';g.lineWidth=6;g.lineCap='round';const L=(o,s=0)=>{g.beginPath();g.moveTo(x-uy*o+ux*s,y+ux*o+uy*s);g.lineTo(X-uy*o-ux*s,Y+ux*o-uy*s);g.stroke()}
  if(k=='~'){g.setLineDash([5,13]);L(0);g.setLineDash([])}else if(k=='<'){g.beginPath();g.moveTo(x,y);g.lineTo(X-uy*11,Y+ux*11);g.lineTo(X+uy*11,Y-ux*11);g.fill()}else if(k=='!'){for(let j=0;j<=6;j++){const s=j/6,o=2+9*s;g.lineWidth=4;g.beginPath();g.moveTo(mix2(x,X,s)-uy*o,mix2(y,Y,s)+ux*o);g.lineTo(mix2(x,X,s)+uy*o,mix2(y,Y,s)-ux*o);g.stroke()}}else if(k=='='){const ring=!W[a]&&!W[b];if(ring){L(0);const cx=480,cy=315,mx=(x+X)/2,my=(y+Y)/2,s=(-uy*(cx-mx)+ux*(cy-my))>0?1:-1;L(13*s,12)}else{L(6);L(-6)}}else if(k=='#'){L(0);L(11);L(-11)}else L(0);g.globalAlpha=base}
 const key=x=>x.join(''),now=new Set(cur.b.map(key)),was=new Set((use?use.b:[]).map(key))
 if(use)use.b.filter(x=>!now.has(key(x))).forEach(x=>bond(x,1-sm(p,0,.12)));cur.b.forEach(x=>bond(x,was.has(key(x))?1:old?sm(p,.12,.24):1))
 for(const id in pos){const q=pos[id];if(q.v>0&&q.l){g.globalAlpha=base*q.v;richText(g,q.l,q.x,q.y,44,inkOf(q.l.replace(/[~^]/g,'')))}}g.globalAlpha=base
 const at=s=>{const m=s.match(/^(\w+)[-=#~<!](\w+)$/);if(!m)return {x:pos[s].x,y:pos[s].y,r:Math.max(30,Math.min(W[s],46))};const A=ends(m[1],m[2]);return {x:(A[0]+A[2])/2,y:(A[1]+A[3])/2,r:13}}
 cur.r.forEach(([s,f,to],j)=>{const n=cur.r.length,st=.32+j*.4/n,k=sm(p,st,st+.3);if(k<=0)return;const A=at(f),B=at(to),d=Math.hypot(B.x-A.x,B.y-A.y)||1,nx=-(B.y-A.y)/d*s,ny=(B.x-A.x)/d*s,h=Math.max(46,d*.42),mx=(A.x+B.x)/2-nx*h,my=(A.y+B.y)/2-ny*h,a1=Math.hypot(mx-A.x,my-A.y),a2=Math.hypot(mx-B.x,my-B.y),P=[A.x+(mx-A.x)/a1*A.r,A.y+(my-A.y)/a1*A.r],Q=[B.x+(mx-B.x)/a2*B.r,B.y+(my-B.y)/a2*B.r],pt=u=>[(1-u)**2*P[0]+2*u*(1-u)*mx+u*u*Q[0],(1-u)**2*P[1]+2*u*(1-u)*my+u*u*Q[1]]
  g.strokeStyle=g.fillStyle='#ffce68';g.lineWidth=6;g.lineCap='round';g.beginPath();for(let u=0;u<=30;u++){const w=pt(u/30*k);g[u?'lineTo':'moveTo'](...w)}g.stroke();const e=pt(k),b=pt(Math.max(0,k-.07)),an=Math.atan2(e[1]-b[1],e[0]-b[0]);g.beginPath();g.moveTo(e[0]+Math.cos(an)*9,e[1]+Math.sin(an)*9);for(const o of [2.55,-2.55])g.lineTo(e[0]+Math.cos(an+o)*21,e[1]+Math.sin(an+o)*21);g.fill()
  const u=((p*7+j*.3)%1),w=pt(u*k);if(k==1)for(const o of [-7,7]){g.fillStyle='#fff';g.beginPath();g.arc(w[0]-Math.sin(an)*o,w[1]+Math.cos(an)*o,5.5,0,TAU);g.fill()}})}

// ---- 動画プレイヤー ----
let stopFilm=()=>{}
function mountFilm(box,n){stopFilm();const [title,F]=FILM[n],len=F.map(f=>Math.max(7,f[1].replace(/[~^]/g,'').length/6.2)),D=len.reduce((a,b)=>a+b,0);let t=0,on=false,last=0,raf=0,sp=1,seen=-1
 box.innerHTML=`<h3>▶ 動画 ${title}</h3><div class=film><canvas role=img aria-label="反応機構のアニメーション"></canvas><button class=filmPlay aria-label="再生"></button></div><div class=filmCap></div><div class=filmCtl><button data-f=pl>再生</button><input type=range min=0 max=1000 value=0 aria-label="再生位置"><button data-f=sp>1倍</button></div><div class=filmChap>${F.map((f,i)=>`<button data-c="${i}">${f[0]}</button>`).join('')}</div>`
 const C=box.querySelector('canvas'),g=C.getContext('2d'),R=box.querySelector('input'),B=box.querySelector('.filmPlay'),cap=box.querySelector('.filmCap'),pl=box.querySelector('[data-f=pl]')
 const where=()=>{let i=0,a=0;while(i<F.length-1&&t>=a+len[i])a+=len[i++];return [i,(t-a)/len[i]]}
 const draw=()=>{const [i,p]=where(),k=C.clientWidth*Math.min(2,devicePixelRatio||1)/960;if(!k)return;const w=Math.round(960*k);if(C.width!=w){C.width=w;C.height=Math.round(540*k)}g.setTransform(k,0,0,k,0,0);drawMech(g,F,i,p);R.value=t/D*1000;if(seen!=i){seen=i;cap.innerHTML=`<b>${F[i][0]}</b>${markup(F[i][1])}`;box.querySelectorAll('[data-c]').forEach((b,j)=>b.classList.toggle('on',j==i))}}
 const tick=ms=>{raf=0;if(!on)return;t+=Math.min(.1,(ms-last)/1000)*sp;last=ms;if(t>=D){t=D-.001;return set(false)}draw();raf=requestAnimationFrame(tick)}
 const set=v=>{if(v&&t>=D-.05)t=0;on=v;B.hidden=v;pl.textContent=v?'一時停止':'再生';if(v){last=performance.now();if(!raf)raf=requestAnimationFrame(tick)}else draw()}
 box.onclick=e=>{const b=e.target.closest('button');if(e.target==C)return set(!on);if(!b)return;if(b.dataset.c){t=len.slice(0,+b.dataset.c).reduce((x,y)=>x+y,0)+.01;set(true)}else if(b.dataset.f=='sp'){sp=sp==1?1.5:sp==1.5?.75:1;b.textContent=sp+'倍'}else set(!on)}
 R.oninput=()=>{t=Math.min(D-.01,R.value/1000*D);draw()}
 const ro=new ResizeObserver(draw);ro.observe(C);stopFilm=()=>{on=false;ro.disconnect();stopFilm=()=>{}};t=len[0]*.75;draw();t=0;R.value=0}

// ---- 回せる3D分子(WebGL 不要) ----
const ATOM={H:['#ffffff',.3,'#23424c'],C:['#8b9bab',.44,'#0b2530'],O:['#ff6a5c',.44,'#3b0500'],N:['#7ea2ff',.44,'#06154a'],Cl:['#4fe08a',.55,'#033818'],Si:['#f0c98f',.58,'#3d2500']}
let stopMol=()=>{}
function mountMol(box,n){stopMol();const m=MOL3[n];box.innerHTML=`<h3>3Dで見る ${m.n}</h3><canvas class=mol3 aria-label="${m.n} の立体模型。ドラッグで回転"></canvas><p>${m.t}</p><small>指やマウスで回せます。奥にある原子ほど暗く見えます。</small>`
 const C=box.querySelector('canvas'),g=C.getContext('2d'),big=Math.max(...m.a.map(a=>Math.hypot(a[1],a[2],a[3])))+.5;let ry=-.22,rx=.24,vx=0,vy=0,drag=null,raf=0,vis=true,ph=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 const draw=()=>{raf=0;const w=C.clientWidth,h=C.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;if(C.width!=Math.round(w*d)){C.width=Math.round(w*d);C.height=Math.round(h*d)}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
  if(!drag){ry+=vx;rx+=vy;vy*=.93;ph+=.012;vx=still?vx*.93:vx+(.0052*Math.cos(ph)-vx)*.05}const z=Math.min(w/2/big,h/2/(big*.84))*.96,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx)
  const P=m.a.map(([e,x,y,q])=>{const X=x*cy+q*sy,Z=-x*sy+q*cy,Y=y*cx-Z*sx,W=y*sx+Z*cx,k=11/(11-W);return [w/2+X*z*k,h/2-Y*z*k,W,k,e]}),D=[]
  const far=big||1,dim=W=>.5-.5*Math.max(-1,Math.min(1,W/far)),shade=(c,W)=>`color-mix(in srgb,${c} ${Math.round(100-38*dim(W))}%,#0b3b47)`
  // 結合は原子の表面から表面まで。原子の中心には重ねない
  for(const [a,b,o] of m.b){const A=P[a],B=P[b],dx=(B[0]-A[0]),dy=(B[1]-A[1]),L=Math.hypot(...[1,2,3].map(i=>m.a[a][i]-m.a[b][i])),f0=ATOM[A[4]][1]*.93/L,f1=1-ATOM[B[4]][1]*.93/L;if(f1<=f0)continue;const l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,W=(A[2]+B[2])/2
   D.push([W,()=>{g.lineCap='butt';for(const t of o==1?[0]:[-1,1]){const f=t*z*.13,q=[A[0]+dx*f0+nx*f,A[1]+dy*f0+ny*f,A[0]+dx*f1+nx*f,A[1]+dy*f1+ny*f];g.setLineDash(o==3&&t>0?[z*.16,z*.11]:[]);for(const [w,c] of [[o==1?.24:.16,'#062a34'],[o==1?.17:.1,shade('#f3e2b3',W)]]){g.strokeStyle=c;g.lineWidth=z*w*(A[3]+B[3])/2;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}}g.setLineDash([])}])}
  for(const p of P)D.push([p[2],()=>{const [col,r,ink]=ATOM[p[4]],R=r*z*p[3],q=g.createRadialGradient(p[0]-R*.35,p[1]-R*.4,R*.15,p[0],p[1],R),c=shade(col,p[2]);q.addColorStop(0,`color-mix(in srgb,${c} 45%,#fff)`);q.addColorStop(.45,c);q.addColorStop(1,`color-mix(in srgb,${c} 72%,#001a20)`);g.fillStyle=q;g.beginPath();g.arc(p[0],p[1],R,0,TAU);g.fill();g.strokeStyle='#062a34';g.lineWidth=Math.max(1.5,z*.035);g.stroke();g.fillStyle=ink;g.font=`800 ${R*(p[4].length>1?.95:1.15)}px "Hiragino Sans","Noto Sans JP",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(p[4],p[0],p[1]+R*.06)}])
  D.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());if(vis&&(!still||drag||Math.abs(vx)+Math.abs(vy)>.0005))go()}
 const go=()=>{if(!raf)raf=requestAnimationFrame(draw)}
 C.onpointerdown=e=>{drag=[e.clientX,e.clientY];C.setPointerCapture(e.pointerId);go()};C.onpointermove=e=>{if(!drag)return;vx=(e.clientX-drag[0])*.01;vy=(e.clientY-drag[1])*.01;ry+=vx;rx+=vy;drag=[e.clientX,e.clientY];go()};C.onpointerup=C.onpointercancel=()=>{drag=null;go()}
 const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)go()});io.observe(C);const ro=new ResizeObserver(go);ro.observe(C);stopMol=()=>{vis=false;io.disconnect();ro.disconnect();stopMol=()=>{}};go()}

// ---- 類題 ----
function mountGen(box,n){let ok=0,all=0;const ask2=()=>{const q=GEN[n](),o=shuffle([q[1],q[2],q[3]]);box.innerHTML=`<div class=row><h3>終わらない類題</h3><small>${all?all+'問中 '+ok+'問正解':'記録やXPには入りません'}</small></div><p class=genQ>${q[0]}</p>${o.map((x,i)=>`<button class=opt data-i="${i}"><b>${'ABC'[i]}</b><span>${x}</span></button>`).join('')}<div class=genFb></div>`
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g)return ask2();if(b.dataset.i==null||b.disabled)return;const right=o[b.dataset.i]===q[1];all++;if(right){ok++;splash(b)}box.querySelectorAll('.opt').forEach((y,i)=>{y.disabled=true;if(o[i]===q[1])y.classList.add('right');else if(y===b)y.classList.add('wrong')});box.querySelector('.genFb').innerHTML=`<div class="feedback pop"><b>${right?'正解':'もう一歩'}</b><p>${q[4]}</p><button class=primary data-g=1>別の類題 ▶</button></div>`}};ask2()}
function splash(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),K=['#1ab392','#ffce68','#ff8f70','#58eee4'];for(let i=0;i<20;i++){const d=document.createElement('i');d.className='drop';d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${K[i%4]}`;(el.closest('dialog')||document.body).append(d);const x=(Math.random()-.5)*320,y=-70-Math.random()*170;d.animate([{transform:'rotate(-45deg)'},{transform:`translate(${x*.7}px,${y}px) rotate(-45deg) scale(1.2)`,offset:.4,easing:'ease-in'},{transform:`translate(${x}px,${y+320}px) rotate(-45deg) scale(.2)`,opacity:0}],{duration:950+Math.random()*400,easing:'ease-out'}).onfinish=()=>d.remove()}}

// ---- 学ぶページ ----
function learnBody(box,n){const [pts,tb]=NOTE[n];box.innerHTML=`<section class="learnBox filmBox"></section><div class=learnTwo><section class=learnBox><h3>おさえるポイント</h3><ul>${pts.map(x=>`<li>${x}</li>`).join('')}</ul></section><section class="learnBox molBox"></section></div><section class=learnBox><h3>${tb.every(x=>/^pKa/.test(x[1]))?'酸性度の早見表':'反応の早見表'}</h3><div class=rxWrap>${tb.map(([a,b,c])=>`<div class="rx${/^pKa/.test(b)?' cmp':''}"><b>${a}</b><span>${b}</span><b>${c}</b></div>`).join('')}</div></section><section class="learnBox genBox"></section>`
 mountFilm(box.querySelector('.filmBox'),n);mountMol(box.querySelector('.molBox'),n);mountGen(box.querySelector('.genBox'),n)}
function learn(n){const L=chapterList(),i=L.indexOf(n);show(`<div class=learnHead><button class=mini onclick="start(${n})">‹ 第${n}回へ</button><h1>${unit(n)[1]}</h1><button class=primary onclick="startMode(${n},'basic','all')">問題を解く ▶</button></div><div id=learnBody></div><div class=tools>${i?`<button class=mini onclick="learn(${L[i-1]})">‹ 第${L[i-1]}回</button>`:'<span></span>'}${i<L.length-1?`<button class=mini onclick="learn(${L[i+1]})">第${L[i+1]}回 ›</button>`:''}</div>`);learnBody($('learnBody'),n)}
function learnPeek(n){$('title').textContent='第'+n+'回　動画と資料';$('pages').innerHTML='<div id=peek></div>';if(!viewer.open)viewer.showModal();$('pages').scrollTop=0;learnBody($('peek'),n)}
viewer.addEventListener('close',()=>{if($('peek')){stopFilm();stopMol();$('peek').remove()}})

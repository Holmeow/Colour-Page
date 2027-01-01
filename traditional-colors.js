/*!
 * traditional-colors.js — 中国传统色 x 日本传统色 全色库 + 18 套精选配色（自动生成，勿手改）
 * 用法: <script src="traditional-colors.js"></script>
 *       TraditionalColors.cn / .jp / .find('月白') / .byHex('#F9F4DC') / .random('jp')
 *       TraditionalColors.palettes.categories[cn|jp|all].palettes['6'|'9'|'12'|'24'|'36'|'48']
 */
(function (root) {
  var CN = [{"name":"乳白","pinyin":"rubai","hex":"#F9F4DC","rgb":[249,244,220],"cmyk":[4,5,18,0],"tier":"core","py":"rǔ bái"},{"name":"杏仁黄","pinyin":"xingrenhuang","hex":"#F7E8AA","rgb":[247,232,170],"cmyk":[3,8,30,0],"tier":"core","py":"xìng rén huáng"},{"name":"茉莉黄","pinyin":"molihuang","hex":"#F8DF72","rgb":[248,223,114],"cmyk":[4,13,67,0],"tier":"core","py":"mò lì huáng"},{"name":"麦秆黄","pinyin":"maiganhuang","hex":"#F8DF70","rgb":[248,223,112],"cmyk":[5,14,68,1],"tier":"core","py":"mài gǎn huáng"},{"name":"油菜花黄","pinyin":"youcaihuahuang","hex":"#FBDA41","rgb":[251,218,65],"cmyk":[2,16,84,0],"tier":"core","py":"yóu cài huā huáng"},{"name":"佛手黄","pinyin":"foshouhuang","hex":"#FED71A","rgb":[254,215,26],"cmyk":[1,18,94,0],"tier":"core","py":"fó shǒu huáng"},{"name":"篾黄","pinyin":"miehuang","hex":"#F7DE98","rgb":[247,222,152],"cmyk":[3,16,50,0],"tier":"core","py":"miè huáng"},{"name":"葵扇黄","pinyin":"kuishanhuang","hex":"#F8D86A","rgb":[248,216,106],"cmyk":[3,17,69,0],"tier":"core","py":"kuí shàn huáng"},{"name":"柠檬黄","pinyin":"ningmenghuang","hex":"#FCD337","rgb":[252,211,55],"cmyk":[0,20,87,0],"tier":"core","py":"níng méng huáng"},{"name":"金瓜黄","pinyin":"jinguahuang","hex":"#FCD217","rgb":[252,210,23],"cmyk":[0,20,95,0],"tier":"core","py":"jīn guā huáng"},{"name":"藤黄","pinyin":"tenghuang","hex":"#FFD111","rgb":[255,209,17],"cmyk":[0,21,94,0],"tier":"core","py":"téng huáng"},{"name":"酪黄","pinyin":"laohuang","hex":"#F6DEAD","rgb":[246,222,173],"cmyk":[2,16,39,0],"tier":"core","py":"lào huáng"},{"name":"香水玫瑰黄","pinyin":"xiangshuimeiguihuang","hex":"#F7DA94","rgb":[247,218,148],"cmyk":[1,17,50,0],"tier":"core","py":"xiāng shuǐ méi guī huáng"},{"name":"淡密黄","pinyin":"danmihuang","hex":"#F9D367","rgb":[249,211,103],"cmyk":[1,21,70,0],"tier":"core","py":"dàn mì huáng"},{"name":"大豆黄","pinyin":"dadouhuang","hex":"#FBCD31","rgb":[251,205,49],"cmyk":[0,23,88,0],"tier":"core","py":"dà dòu huáng"},{"name":"素馨黄","pinyin":"suxinhuang","hex":"#FCCB16","rgb":[252,203,22],"cmyk":[0,24,94,0],"tier":"core","py":"sù xīn huáng"},{"name":"向日葵黄","pinyin":"xiangrikuihuang","hex":"#FECC11","rgb":[254,204,17],"cmyk":[0,24,94,0],"tier":"core","py":"xiàng rì kuí huáng"},{"name":"雅梨黄","pinyin":"yalihuang","hex":"#FBC82F","rgb":[251,200,47],"cmyk":[0,27,88,0],"tier":"core","py":"yǎ lí huáng"},{"name":"黄连黄","pinyin":"huanglianhuang","hex":"#FCC515","rgb":[252,197,21],"cmyk":[0,28,94,0],"tier":"core","py":"huáng lián huáng"},{"name":"金盏黄","pinyin":"jinzhanhuang","hex":"#FCC307","rgb":[252,195,7],"cmyk":[0,29,95,0],"tier":"core","py":"jīn zhǎn huáng"},{"name":"蛋壳黄","pinyin":"dankehuang","hex":"#F8C387","rgb":[248,195,135],"cmyk":[0,32,52,0],"tier":"core","py":"dàn ké huáng"},{"name":"肉色","pinyin":"rouse","hex":"#F7C173","rgb":[247,193,115],"cmyk":[0,32,52,0],"tier":"core","py":"ròu sè"},{"name":"鹅掌黄","pinyin":"ezhanghuang","hex":"#FBB929","rgb":[251,185,41],"cmyk":[0,35,89,0],"tier":"core","py":"é zhǎng huáng"},{"name":"鸡蛋黄","pinyin":"jidanhuang","hex":"#FBB612","rgb":[251,182,18],"cmyk":[0,36,93,0],"tier":"core","py":"jī dàn huáng"},{"name":"鼬黄","pinyin":"youhuang","hex":"#FCB70A","rgb":[252,183,10],"cmyk":[0,35,94,0],"tier":"core","py":"yòu huáng"},{"name":"榴萼黄","pinyin":"liuehuang","hex":"#F9A633","rgb":[249,166,51],"cmyk":[0,44,84,0],"tier":"core","py":"liú è huáng"},{"name":"淡橘橙","pinyin":"danjucheng","hex":"#FBA414","rgb":[251,164,20],"cmyk":[0,45,92,0],"tier":"core","py":"dàn jú chéng"},{"name":"枇杷黄","pinyin":"pipahuang","hex":"#FCA106","rgb":[252,161,6],"cmyk":[0,47,92,0],"tier":"core","py":"pí pá huáng"},{"name":"橙皮黄","pinyin":"chengpihuang","hex":"#FCA104","rgb":[252,161,4],"cmyk":[0,47,92,0],"tier":"core","py":"chéng pí huáng"},{"name":"北瓜黄","pinyin":"beiguahuang","hex":"#FC8C23","rgb":[252,140,35],"cmyk":[0,56,87,0],"tier":"core","py":"běi guā huáng"},{"name":"杏黄","pinyin":"xinghuang","hex":"#F28E16","rgb":[242,142,22],"cmyk":[0,54,92,0],"tier":"core","py":"xìng huáng"},{"name":"雄黄","pinyin":"xionghuang","hex":"#FF9900","rgb":[255,153,0],"cmyk":[0,51,91,0],"tier":"core","py":"xióng huáng"},{"name":"万寿菊黄","pinyin":"wanshoujuhuang","hex":"#FB8B05","rgb":[251,139,5],"cmyk":[0,56,91,0],"tier":"core","py":"wàn shòu jú huáng"},{"name":"菊蕾白","pinyin":"juleibai","hex":"#E9DDB6","rgb":[233,221,182],"cmyk":[10,13,35,1],"tier":"core","py":"jú lěi bái"},{"name":"秋葵黄","pinyin":"qiukuihuang","hex":"#EED045","rgb":[238,208,69],"cmyk":[8,19,84,1],"tier":"core","py":"qiū kuí huáng"},{"name":"硫华黄","pinyin":"liuhuahuang","hex":"#F2CE2B","rgb":[242,206,43],"cmyk":[6,20,92,1],"tier":"core","py":"liú huá huáng"},{"name":"柚黄","pinyin":"youhuang","hex":"#F1CA17","rgb":[241,202,23],"cmyk":[6,22,92,0],"tier":"core","py":"yòu huáng"},{"name":"芒果黄","pinyin":"mangguohuang","hex":"#DDC871","rgb":[221,200,113],"cmyk":[15,20,66,2],"tier":"core","py":"máng guǒ huáng"},{"name":"蒿黄","pinyin":"haohuang","hex":"#DFC243","rgb":[223,194,67],"cmyk":[14,22,85,2],"tier":"core","py":"hāo huáng"},{"name":"姜黄","pinyin":"jianghuang","hex":"#E2C027","rgb":[226,192,39],"cmyk":[12,24,95,2],"tier":"core","py":"jiāng huáng"},{"name":"香蕉黄","pinyin":"xiangjiaohuang","hex":"#E4BF11","rgb":[228,191,17],"cmyk":[11,25,99,1],"tier":"core","py":"xiāng jiāo huáng"},{"name":"草黄","pinyin":"caohuang","hex":"#D2B42C","rgb":[210,180,44],"cmyk":[17,27,94,4],"tier":"core","py":"cǎo huáng"},{"name":"新禾绿","pinyin":"xinhelv","hex":"#D2B116","rgb":[210,177,22],"cmyk":[17,29,100,4],"tier":"core","py":"xīn hé lǜ"},{"name":"月灰","pinyin":"yuehui","hex":"#B7AE8F","rgb":[183,174,143],"cmyk":[28,26,45,7],"tier":"core","py":"yuè huī"},{"name":"淡灰绿","pinyin":"danhuilv","hex":"#AD9E5F","rgb":[173,158,95],"cmyk":[30,30,70,12],"tier":"core","py":"dàn huī lǜ"},{"name":"草灰绿","pinyin":"caohuilv","hex":"#8E804B","rgb":[142,128,75],"cmyk":[38,38,76,24],"tier":"core","py":"cǎo huī lǜ"},{"name":"苔绿","pinyin":"tailv","hex":"#887322","rgb":[136,115,34],"cmyk":[36,42,100,29],"tier":"core","py":"tái lǜ"},{"name":"碧螺春绿","pinyin":"biluochunlv","hex":"#867018","rgb":[134,112,24],"cmyk":[36,42,100,30],"tier":"core","py":"bì luó chūn lǜ"},{"name":"燕羽灰","pinyin":"yanyuhui","hex":"#685E48","rgb":[104,94,72],"cmyk":[47,47,65,42],"tier":"core","py":"yàn yǔ huī"},{"name":"蟹壳灰","pinyin":"xiekehui","hex":"#695E45","rgb":[105,94,69],"cmyk":[46,47,69,42],"tier":"core","py":"xiè ké huī"},{"name":"潭水绿","pinyin":"tanshuilv","hex":"#645822","rgb":[100,88,34],"cmyk":[48,48,100,45],"tier":"core","py":"tán shuǐ lǜ"},{"name":"橄榄绿","pinyin":"ganlanlv","hex":"#5E5314","rgb":[94,83,20],"cmyk":[50,50,10,48],"tier":"core","py":"gǎn lǎn lǜ"},{"name":"蚌肉白","pinyin":"bangroubai","hex":"#F9F1DB","rgb":[249,241,219],"cmyk":[2,6,18,0],"tier":"core","py":"bàng ròu bái"},{"name":"豆汁黄","pinyin":"douzhihuang","hex":"#F8E8C1","rgb":[248,232,193],"cmyk":[3,10,31,0],"tier":"core","py":"dòu zhī huáng"},{"name":"淡茧黄","pinyin":"danjianhuang","hex":"#F9D770","rgb":[249,215,112],"cmyk":[1,19,66,0],"tier":"core","py":"dàn jiǎn huáng"},{"name":"乳鸭黄","pinyin":"ruyahuang","hex":"#FFC90C","rgb":[255,201,12],"cmyk":[0,26,94,0],"tier":"core","py":"rǔ yā huáng"},{"name":"荔肉白","pinyin":"liroubai","hex":"#F2E6CE","rgb":[242,230,206],"cmyk":[5,11,22,0],"tier":"core","py":"lì ròu bái"},{"name":"象牙黄","pinyin":"xiangyahuang","hex":"#F0D695","rgb":[240,214,149],"cmyk":[5,19,50,0],"tier":"core","py":"xiàng yá huáng"},{"name":"炒米黄","pinyin":"chaomihuang","hex":"#F4CE69","rgb":[244,206,105],"cmyk":[3,23,69,0],"tier":"core","py":"chǎo mǐ huáng"},{"name":"鹦鹉冠黄","pinyin":"yingwuguanhuang","hex":"#F6C430","rgb":[246,196,48],"cmyk":[1,28,89,0],"tier":"core","py":"yīng wǔ guān huáng"},{"name":"木瓜黄","pinyin":"muguahuang","hex":"#F9C116","rgb":[249,193,22],"cmyk":[0,30,95,0],"tier":"core","py":"mù guā huáng"},{"name":"浅烙黄","pinyin":"qianlaohuang","hex":"#F9BD10","rgb":[249,189,16],"cmyk":[0,32,95,0],"tier":"core","py":"qiǎn lào huáng"},{"name":"莲子白","pinyin":"lianzibai","hex":"#E5D3AA","rgb":[229,211,170],"cmyk":[11,18,39,1],"tier":"core","py":"lián zi bái"},{"name":"谷黄","pinyin":"guhuang","hex":"#E8B004","rgb":[232,176,4],"cmyk":[5,35,99,0],"tier":"core","py":"gǔ huáng"},{"name":"栀子黄","pinyin":"zhizihuang","hex":"#EBB10D","rgb":[235,177,13],"cmyk":[3,36,99,0],"tier":"core","py":"zhī zi huáng"},{"name":"芥黄","pinyin":"jiehuang","hex":"#D9A40E","rgb":[217,164,14],"cmyk":[11,39,100,2],"tier":"core","py":"jiè huáng"},{"name":"银鼠灰","pinyin":"yinshuhui","hex":"#B5AA90","rgb":[181,170,144],"cmyk":[28,27,43,8],"tier":"core","py":"yín shǔ huī"},{"name":"尘灰","pinyin":"chenhui","hex":"#B6A476","rgb":[182,164,118],"cmyk":[26,31,57,10],"tier":"core","py":"chén huī"},{"name":"枯绿","pinyin":"kulv","hex":"#B78D12","rgb":[183,141,18],"cmyk":[21,43,100,11],"tier":"core","py":"kū lǜ"},{"name":"鲛青","pinyin":"jiaoqing","hex":"#87723E","rgb":[135,114,62],"cmyk":[35,44,80,30],"tier":"core","py":"jiāo qīng"},{"name":"粽叶绿","pinyin":"zongyelv","hex":"#876818","rgb":[135,104,24],"cmyk":[32,50,100,31],"tier":"core","py":"zòng yè lǜ"},{"name":"灰绿","pinyin":"huilv","hex":"#8A6913","rgb":[138,105,19],"cmyk":[31,51,100,30],"tier":"core","py":"huī lǜ"},{"name":"鹤灰","pinyin":"hehui","hex":"#4A4035","rgb":[74,64,53],"cmyk":[52,56,64,62],"tier":"core","py":"hè huī"},{"name":"淡松烟","pinyin":"dansongyan","hex":"#4D4030","rgb":[77,64,48],"cmyk":[48,58,70,62],"tier":"core","py":"dàn sōng yān"},{"name":"暗海水绿","pinyin":"anhaishuilv","hex":"#584717","rgb":[88,71,23],"cmyk":[45,56,100,56],"tier":"core","py":"àn hǎi shuǐ lǜ"},{"name":"棕榈绿","pinyin":"zonglvlv","hex":"#5B4913","rgb":[91,73,19],"cmyk":[45,55,100,54],"tier":"core","py":"zōng lǘ lǜ"},{"name":"米色","pinyin":"mise","hex":"#F9E9CD","rgb":[249,233,205],"cmyk":[1,11,24,0],"tier":"core","py":"mǐ sè"},{"name":"淡肉色","pinyin":"danrouse","hex":"#F8E0B0","rgb":[248,224,176],"cmyk":[1,15,38,0],"tier":"core","py":"dàn ròu sè"},{"name":"麦芽糖黄","pinyin":"maiyatanghuang","hex":"#F9D27D","rgb":[249,210,125],"cmyk":[0,23,59,0],"tier":"core","py":"mài yá táng huáng"},{"name":"琥珀黄","pinyin":"hupohuang","hex":"#FEBA07","rgb":[254,186,7],"cmyk":[0,34,93,0],"tier":"core","py":"hǔ pò huáng"},{"name":"甘草黄","pinyin":"gancaohuang","hex":"#F3BF4C","rgb":[243,191,76],"cmyk":[1,31,79,0],"tier":"core","py":"gān cǎo huáng"},{"name":"初熟杏黄","pinyin":"chushuxinghuang","hex":"#F8BC31","rgb":[248,188,49],"cmyk":[0,33,83,0],"tier":"core","py":"chū shú xìng huáng"},{"name":"浅驼色","pinyin":"qiantuose","hex":"#E2C17C","rgb":[226,193,124],"cmyk":[10,27,59,1],"tier":"core","py":"qiǎn tuó sè"},{"name":"沙石黄","pinyin":"shashihuang","hex":"#E5B751","rgb":[229,183,81],"cmyk":[7,32,78,1],"tier":"core","py":"shā shí huáng"},{"name":"虎皮黄","pinyin":"hupihuang","hex":"#EAAD1A","rgb":[234,173,26],"cmyk":[3,38,97,0],"tier":"core","py":"hǔ pí huáng"},{"name":"土黄","pinyin":"tuhuang","hex":"#D6A01D","rgb":[214,160,29],"cmyk":[12,41,98,2],"tier":"core","py":"tǔ huáng"},{"name":"百灵鸟灰","pinyin":"bailingniaohui","hex":"#B4A992","rgb":[180,169,146],"cmyk":[28,28,41,9],"tier":"core","py":"bǎi líng niǎo huī"},{"name":"山鸡黄","pinyin":"shanjihuang","hex":"#B78B26","rgb":[183,139,38],"cmyk":[21,44,97,11],"tier":"core","py":"shān jī huáng"},{"name":"龟背黄","pinyin":"guibeihuang","hex":"#826B48","rgb":[130,107,72],"cmyk":[35,47,71,33],"tier":"core","py":"guī bèi huáng"},{"name":"苍黄","pinyin":"canghuang","hex":"#806332","rgb":[128,99,50],"cmyk":[34,52,85,35],"tier":"core","py":"cāng huáng"},{"name":"莱阳梨黄","pinyin":"laiyanglihuang","hex":"#815F25","rgb":[129,95,37],"cmyk":[32,56,96,34],"tier":"core","py":"lái yáng lí huáng"},{"name":"蜴蜊绿","pinyin":"yililv","hex":"#835E1D","rgb":[131,94,29],"cmyk":[31,57,100,33],"tier":"core","py":"yì lí lǜ"},{"name":"松鼠灰","pinyin":"songshuhui","hex":"#4F4032","rgb":[79,64,50],"cmyk":[46,59,68,61],"tier":"core","py":"sōng shǔ huī"},{"name":"橄榄灰","pinyin":"ganlanhui","hex":"#503E2A","rgb":[80,62,42],"cmyk":[44,61,76,62],"tier":"core","py":"gǎn lǎn huī"},{"name":"蟹壳绿","pinyin":"xiekelv","hex":"#513C20","rgb":[81,60,32],"cmyk":[43,63,88,61],"tier":"core","py":"xiè ké lǜ"},{"name":"古铜绿","pinyin":"gutonglv","hex":"#533C1B","rgb":[83,60,27],"cmyk":[42,64,94,60],"tier":"core","py":"gǔ tóng lǜ"},{"name":"焦茶绿","pinyin":"jiaochalv","hex":"#553B18","rgb":[85,59,24],"cmyk":[41,66,94,60],"tier":"core","py":"jiāo chá lǜ"},{"name":"粉白","pinyin":"fenbai","hex":"#FBF2E3","rgb":[251,242,227],"cmyk":[1,7,13,0],"tier":"core","py":"fěn bái"},{"name":"落英淡粉","pinyin":"luoyingdanfen","hex":"#F9E8D0","rgb":[249,232,208],"cmyk":[1,12,22,0],"tier":"core","py":"luò yīng dàn fěn"},{"name":"瓜瓤粉","pinyin":"guarangfen","hex":"#F9CB8B","rgb":[249,203,139],"cmyk":[0,27,51,0],"tier":"core","py":"guā ráng fěn"},{"name":"蜜黄","pinyin":"mihuang","hex":"#FBB957","rgb":[251,185,87],"cmyk":[0,36,72,0],"tier":"core","py":"mì huáng"},{"name":"金叶黄","pinyin":"jinyehuang","hex":"#FFA60F","rgb":[255,166,15],"cmyk":[0,44,91,0],"tier":"core","py":"jīn yè huáng"},{"name":"金莺黄","pinyin":"jinyinghuang","hex":"#F4A83A","rgb":[244,168,58],"cmyk":[0,43,82,0],"tier":"core","py":"jīn yīng huáng"},{"name":"鹿角棕","pinyin":"lujiaozong","hex":"#E3BD8D","rgb":[227,189,141],"cmyk":[8,31,50,1],"tier":"core","py":"lù jiǎo zōng"},{"name":"凋叶棕","pinyin":"diaoyezong","hex":"#E7A23F","rgb":[231,162,63],"cmyk":[2,44,83,0],"tier":"core","py":"diāo yè zōng"},{"name":"玳瑁黄","pinyin":"daimaohuang","hex":"#DAA45A","rgb":[218,164,90],"cmyk":[10,41,72,1],"tier":"core","py":"dài mào huáng"},{"name":"软木黄","pinyin":"ruanmuhuang","hex":"#DE9E44","rgb":[222,158,68],"cmyk":[7,45,82,1],"tier":"core","py":"ruǎn mù huáng"},{"name":"风帆黄","pinyin":"fengfanhuang","hex":"#DC9123","rgb":[220,145,35],"cmyk":[6,51,95,1],"tier":"core","py":"fēng fān huáng"},{"name":"桂皮淡棕","pinyin":"guipidanzong","hex":"#C09351","rgb":[192,147,81],"cmyk":[19,44,75,7],"tier":"core","py":"guì pí dàn zōng"},{"name":"猴毛灰","pinyin":"houmaohui","hex":"#97846C","rgb":[151,132,108],"cmyk":[32,40,53,22],"tier":"core","py":"hóu máo huī"},{"name":"山鸡褐","pinyin":"shanjihe","hex":"#986524","rgb":[152,101,36],"cmyk":[27,60,97,21],"tier":"core","py":"shān jī hè"},{"name":"驼色","pinyin":"tuose","hex":"#66462A","rgb":[102,70,42],"cmyk":[37,65,84,49],"tier":"core","py":"tuó sè"},{"name":"茶褐","pinyin":"chahe","hex":"#5D3D21","rgb":[93,61,33],"cmyk":[38,69,90,54],"tier":"core","py":"chá hè"},{"name":"古铜褐","pinyin":"gutonghe","hex":"#5C3719","rgb":[92,55,25],"cmyk":[37,74,96,55],"tier":"core","py":"gǔ tóng hè"},{"name":"荷花白","pinyin":"hehuabai","hex":"#FBECDE","rgb":[251,236,222],"cmyk":[0,10,14,0],"tier":"core","py":"hé huā bái"},{"name":"玫瑰粉","pinyin":"meiguifen","hex":"#F8B37F","rgb":[248,179,127],"cmyk":[0,40,52,0],"tier":"core","py":"méi guī fěn"},{"name":"橘橙","pinyin":"jucheng","hex":"#F97D1C","rgb":[249,125,28],"cmyk":[0,62,88,0],"tier":"core","py":"jú chéng"},{"name":"美人焦橙","pinyin":"meirenjiaocheng","hex":"#FA7E23","rgb":[250,126,35],"cmyk":[0,62,85,0],"tier":"core","py":"měi rén jiāo chéng"},{"name":"润红","pinyin":"runhong","hex":"#F7CDBC","rgb":[247,205,188],"cmyk":[0,28,25,0],"tier":"core","py":"rùn hóng"},{"name":"淡桃红","pinyin":"dantaohong","hex":"#F6CEC1","rgb":[246,206,193],"cmyk":[0,28,22,0],"tier":"core","py":"dàn táo hóng"},{"name":"海螺橙","pinyin":"hailuocheng","hex":"#F0945D","rgb":[240,148,93],"cmyk":[0,53,65,0],"tier":"core","py":"hǎi luó chéng"},{"name":"桃红","pinyin":"taohong","hex":"#F0ADA0","rgb":[240,173,160],"cmyk":[0,44,32,0],"tier":"core","py":"táo hóng"},{"name":"颊红","pinyin":"jiahong","hex":"#EEAA9C","rgb":[238,170,156],"cmyk":[0,45,34,0],"tier":"core","py":"jiá hóng"},{"name":"淡罂粟红","pinyin":"danyingsuhong","hex":"#EEA08C","rgb":[238,160,140],"cmyk":[0,49,41,0],"tier":"core","py":"dàn yīng sù hóng"},{"name":"晨曦红","pinyin":"chenxihong","hex":"#EA8958","rgb":[234,137,88],"cmyk":[0,58,67,0],"tier":"core","py":"chén xī hóng"},{"name":"蟹壳红","pinyin":"xiekehong","hex":"#F27635","rgb":[242,118,53],"cmyk":[0,65,80,0],"tier":"core","py":"xiè ké hóng"},{"name":"金莲花橙","pinyin":"jinlianhuacheng","hex":"#F86B1D","rgb":[248,107,29],"cmyk":[0,69,86,0],"tier":"core","py":"jīn lián huā chéng"},{"name":"草莓红","pinyin":"caomeihong","hex":"#EF6F48","rgb":[239,111,72],"cmyk":[0,69,70,0],"tier":"core","py":"cǎo méi hóng"},{"name":"龙睛鱼红","pinyin":"longjingyuhong","hex":"#EF632B","rgb":[239,99,43],"cmyk":[0,72,82,0],"tier":"core","py":"lóng jīng yú hóng"},{"name":"蜻蜓红","pinyin":"qingtinghong","hex":"#F1441D","rgb":[241,68,29],"cmyk":[0,81,84,0],"tier":"core","py":"qīng tíng hóng"},{"name":"大红","pinyin":"dahong","hex":"#F04B22","rgb":[240,75,34],"cmyk":[0,80,83,0],"tier":"core","py":"dà hóng"},{"name":"柿红","pinyin":"shihong","hex":"#F2481B","rgb":[242,72,27],"cmyk":[0,80,85,0],"tier":"core","py":"shì hóng"},{"name":"榴花红","pinyin":"liuhuahong","hex":"#F34718","rgb":[243,71,24],"cmyk":[0,80,85,0],"tier":"core","py":"liú huā hóng"},{"name":"银朱","pinyin":"yinzhu","hex":"#F43E06","rgb":[244,62,6],"cmyk":[0,83,87,0],"tier":"core","py":"yín zhū"},{"name":"朱红","pinyin":"zhuhong","hex":"#ED5126","rgb":[237,81,38],"cmyk":[0,78,83,0],"tier":"core","py":"zhū hóng"},{"name":"鲑鱼红","pinyin":"guiyuhong","hex":"#F09C5A","rgb":[240,156,90],"cmyk":[0,50,68,0],"tier":"core","py":"guī yú hóng"},{"name":"金黄","pinyin":"jinhuang","hex":"#F26B1F","rgb":[242,107,31],"cmyk":[5,69,87,0],"tier":"core","py":"jīn huáng"},{"name":"鹿皮褐","pinyin":"lupihe","hex":"#D99156","rgb":[217,145,86],"cmyk":[7,52,71,1],"tier":"core","py":"lù pí hè"},{"name":"醉瓜肉","pinyin":"zuiguarou","hex":"#DB8540","rgb":[219,133,64],"cmyk":[4,57,82,1],"tier":"core","py":"zuì guā ròu"},{"name":"麂棕","pinyin":"jizong","hex":"#DE7622","rgb":[222,118,34],"cmyk":[0,64,93,0],"tier":"core","py":"jǐ zōng"},{"name":"淡银灰","pinyin":"danyinhui","hex":"#C1B2A3","rgb":[193,178,163],"cmyk":[22,28,34,6],"tier":"core","py":"dàn yín huī"},{"name":"淡赭","pinyin":"danzhe","hex":"#BE7E4A","rgb":[190,126,74],"cmyk":[18,57,76,6],"tier":"core","py":"dàn zhě"},{"name":"槟榔综","pinyin":"binglangzong","hex":"#C1651A","rgb":[193,101,26],"cmyk":[14,69,100,4],"tier":"core","py":"bīng láng zōng"},{"name":"银灰","pinyin":"yinhui","hex":"#918072","rgb":[145,128,114],"cmyk":[34,42,46,23],"tier":"core","py":"yín huī"},{"name":"海鸥灰","pinyin":"haiouhui","hex":"#9A8878","rgb":[154,136,120],"cmyk":[42,40,46,20],"tier":"core","py":"hǎi ōu huī"},{"name":"淡咖啡","pinyin":"dankafei","hex":"#945833","rgb":[148,88,51],"cmyk":[27,69,85,22],"tier":"core","py":"dàn kā fēi"},{"name":"岩石棕","pinyin":"yanshizong","hex":"#964D22","rgb":[150,77,34],"cmyk":[26,76,97,20],"tier":"core","py":"yán shí zōng"},{"name":"芒果棕","pinyin":"mangguozong","hex":"#954416","rgb":[149,68,22],"cmyk":[25,80,100,20],"tier":"core","py":"máng guǒ zōng"},{"name":"石板灰","pinyin":"shibanhui","hex":"#624941","rgb":[98,73,65],"cmyk":[39,60,58,51],"tier":"core","py":"shí bǎn huī"},{"name":"珠母灰","pinyin":"zhumuhui","hex":"#64483D","rgb":[100,72,61],"cmyk":[38,63,63,50],"tier":"core","py":"zhū mǔ huī"},{"name":"丁香棕","pinyin":"dingxiangzong","hex":"#71361D","rgb":[113,54,29],"cmyk":[32,83,96,41],"tier":"core","py":"dīng xiāng zōng"},{"name":"咖啡","pinyin":"kafei","hex":"#753117","rgb":[117,49,23],"cmyk":[30,87,100,38],"tier":"core","py":"kā fēi"},{"name":"筍皮棕","pinyin":"sunpizong","hex":"#732E12","rgb":[115,46,18],"cmyk":[30,89,100,39],"tier":"core","py":"sǔn pí zōng"},{"name":"燕颔红","pinyin":"yanhanhong","hex":"#FC6315","rgb":[252,99,21],"cmyk":[0,72,86,0],"tier":"core","py":"yàn hàn hóng"},{"name":"玉粉红","pinyin":"yufenhong","hex":"#E8B49A","rgb":[232,180,154],"cmyk":[3,38,39,0],"tier":"core","py":"yù fěn hóng"},{"name":"金驼","pinyin":"jintuo","hex":"#E46828","rgb":[228,104,40],"cmyk":[0,70,87,0],"tier":"core","py":"jīn tuó"},{"name":"铁棕","pinyin":"tiezong","hex":"#D85916","rgb":[216,89,22],"cmyk":[0,76,97,0],"tier":"core","py":"tiě zōng"},{"name":"蛛网灰","pinyin":"zhuwanghui","hex":"#B7A091","rgb":[183,160,145],"cmyk":[23,35,38,10],"tier":"core","py":"zhū wǎng huī"},{"name":"淡可可棕","pinyin":"dankekezong","hex":"#B7511D","rgb":[183,81,29],"cmyk":[16,77,100,6],"tier":"core","py":"dàn kě kě zōng"},{"name":"中红灰","pinyin":"zhonghonghui","hex":"#8B614D","rgb":[139,97,77],"cmyk":[31,63,66,31],"tier":"core","py":"zhōng hóng huī"},{"name":"淡土黄","pinyin":"dantuhuang","hex":"#8C4B31","rgb":[140,75,49],"cmyk":[28,76,82,26],"tier":"core","py":"dàn tǔ huáng"},{"name":"淡豆沙","pinyin":"dandousha","hex":"#873D24","rgb":[135,61,36],"cmyk":[28,83,92,28],"tier":"core","py":"dàn dòu shā"},{"name":"椰壳棕","pinyin":"yekezong","hex":"#883A1E","rgb":[136,58,30],"cmyk":[27,85,98,27],"tier":"core","py":"yē ké zōng"},{"name":"淡铁灰","pinyin":"dantiehui","hex":"#5B423A","rgb":[91,66,58],"cmyk":[40,64,61,56],"tier":"core","py":"dàn tiě huī"},{"name":"中灰驼","pinyin":"zhonghuituo","hex":"#603D30","rgb":[96,61,48],"cmyk":[37,72,72,52],"tier":"core","py":"zhōng huī tuó"},{"name":"淡栗棕","pinyin":"danlizong","hex":"#673424","rgb":[103,52,36],"cmyk":[34,82,85,47],"tier":"core","py":"dàn lì zōng"},{"name":"可可棕","pinyin":"kekezong","hex":"#652B1C","rgb":[101,43,28],"cmyk":[33,89,92,48],"tier":"core","py":"kě kě zōng"},{"name":"柞叶棕","pinyin":"zhayezong","hex":"#692A1B","rgb":[105,42,27],"cmyk":[32,90,95,45],"tier":"core","py":"zhà yè zōng"},{"name":"野蔷薇红","pinyin":"yeqiangweihong","hex":"#FB9968","rgb":[251,153,104],"cmyk":[0,53,59,0],"tier":"core","py":"yě qiáng wēi hóng"},{"name":"菠萝红","pinyin":"boluohong","hex":"#FC7930","rgb":[252,121,48],"cmyk":[0,65,79,0],"tier":"core","py":"bō luó hóng"},{"name":"藕荷","pinyin":"ouhe","hex":"#EDC3AE","rgb":[237,195,174],"cmyk":[2,31,31,0],"tier":"core","py":"ǒu hé"},{"name":"陶瓷红","pinyin":"taocihong","hex":"#E16723","rgb":[225,103,35],"cmyk":[0,70,91,0],"tier":"core","py":"táo cí hóng"},{"name":"晓灰","pinyin":"xiaohui","hex":"#D4C4B7","rgb":[212,196,183],"cmyk":[16,23,27,2],"tier":"core","py":"xiǎo huī"},{"name":"余烬红","pinyin":"yujinhong","hex":"#CF7543","rgb":[207,117,67],"cmyk":[9,64,78,1],"tier":"core","py":"yú jìn hóng"},{"name":"火砖红","pinyin":"huozhuanhong","hex":"#CD6227","rgb":[205,98,39],"cmyk":[8,72,93,1],"tier":"core","py":"huǒ zhuān hóng"},{"name":"火泥棕","pinyin":"huonizong","hex":"#AA6A4C","rgb":[170,106,76],"cmyk":[22,64,71,12],"tier":"core","py":"huǒ ní zōng"},{"name":"绀红","pinyin":"ganhong","hex":"#A6522C","rgb":[166,82,44],"cmyk":[20,76,92,9],"tier":"core","py":"gàn hóng"},{"name":"橡树棕","pinyin":"xiangshuzong","hex":"#773D31","rgb":[119,61,49],"cmyk":[31,79,77,37],"tier":"core","py":"xiàng shù zōng"},{"name":"海报灰","pinyin":"haibaohui","hex":"#483332","rgb":[72,51,50],"cmyk":[45,68,57,66],"tier":"core","py":"hǎi bào huī"},{"name":"玫瑰灰","pinyin":"meiguihui","hex":"#4B2E2B","rgb":[75,46,43],"cmyk":[41,76,64,65],"tier":"core","py":"méi guī huī"},{"name":"火山棕","pinyin":"huoshanzong","hex":"#482522","rgb":[72,37,34],"cmyk":[41,84,71,67],"tier":"core","py":"huǒ shān zōng"},{"name":"豆沙","pinyin":"dousha","hex":"#481E1C","rgb":[72,30,28],"cmyk":[40,92,78,66],"tier":"core","py":"dòu shā"},{"name":"淡米粉","pinyin":"danmifen","hex":"#FBEEE2","rgb":[251,238,226],"cmyk":[0,9,12,0],"tier":"core","py":"dàn mǐ fěn"},{"name":"初桃粉红","pinyin":"chutaofenhong","hex":"#F6DCCE","rgb":[246,220,206],"cmyk":[0,19,19,0],"tier":"core","py":"chū táo fěn hóng"},{"name":"介壳淡粉红","pinyin":"jieqiaodanfenhong","hex":"#F7CFBA","rgb":[247,207,186],"cmyk":[0,27,27,0],"tier":"core","py":"jiè ké dàn fěn hóng"},{"name":"淡藏花红","pinyin":"dancanghuahong","hex":"#F6AD8F","rgb":[246,173,143],"cmyk":[0,43,43,0],"tier":"core","py":"dàn cáng huā hóng"},{"name":"瓜瓤红","pinyin":"guaranghong","hex":"#F68C60","rgb":[246,140,96],"cmyk":[0,58,61,0],"tier":"core","py":"guā ráng hóng"},{"name":"芙蓉红","pinyin":"furonghong","hex":"#F9723D","rgb":[249,114,61],"cmyk":[0,67,74,0],"tier":"core","py":"fú róng hóng"},{"name":"莓酱红","pinyin":"meijianghong","hex":"#FA5D19","rgb":[250,93,25],"cmyk":[0,74,85,0],"tier":"core","py":"méi jiàng hóng"},{"name":"法螺红","pinyin":"faluohong","hex":"#EE8055","rgb":[238,128,85],"cmyk":[0,62,66,0],"tier":"core","py":"fǎ luó hóng"},{"name":"落霞红","pinyin":"luoxiahong","hex":"#CF4813","rgb":[207,72,19],"cmyk":[4,82,99,0],"tier":"core","py":"luò xiá hóng"},{"name":"淡玫瑰灰","pinyin":"danmeiguihui","hex":"#B89485","rgb":[184,148,133],"cmyk":[21,43,43,9],"tier":"core","py":"dàn méi guī huī"},{"name":"蟹蝥红","pinyin":"xiemaohong","hex":"#B14B28","rgb":[177,75,40],"cmyk":[18,80,92,7],"tier":"core","py":"xiè máo hóng"},{"name":"火岩棕","pinyin":"huoyanzong","hex":"#863020","rgb":[134,48,32],"cmyk":[27,91,95,28],"tier":"core","py":"huǒ yán zōng"},{"name":"赭石","pinyin":"zheshi","hex":"#862617","rgb":[134,38,23],"cmyk":[27,96,100,27],"tier":"core","py":"zhě shí"},{"name":"暗驼棕","pinyin":"antuozong","hex":"#592620","rgb":[89,38,32],"cmyk":[36,90,82,56],"tier":"core","py":"àn tuó zōng"},{"name":"酱棕","pinyin":"jiangzong","hex":"#5A1F1B","rgb":[90,31,27],"cmyk":[35,96,88,55],"tier":"core","py":"jiàng zōng"},{"name":"栗棕","pinyin":"lizong","hex":"#5C1E19","rgb":[92,30,25],"cmyk":[34,98,91,53],"tier":"core","py":"lì zōng"},{"name":"洋水仙红","pinyin":"yangshuixianhong","hex":"#F4C7BA","rgb":[244,199,186],"cmyk":[0,31,24,0],"tier":"core","py":"yáng shuǐ xiān hóng"},{"name":"谷鞘红","pinyin":"guqiaohong","hex":"#F17666","rgb":[241,118,102],"cmyk":[0,67,55,0],"tier":"core","py":"gǔ qiào hóng"},{"name":"苹果红","pinyin":"pingguohong","hex":"#F15642","rgb":[241,86,66],"cmyk":[0,77,69,0],"tier":"core","py":"píng guǒ hóng"},{"name":"铁水红","pinyin":"tieshuihong","hex":"#F5391C","rgb":[245,57,28],"cmyk":[0,84,82,0],"tier":"core","py":"tiě shuǐ hóng"},{"name":"桂红","pinyin":"guihong","hex":"#F25A47","rgb":[242,90,71],"cmyk":[0,76,67,0],"tier":"core","py":"guì hóng"},{"name":"极光红","pinyin":"jiguanghong","hex":"#F33B1F","rgb":[243,59,31],"cmyk":[0,84,82,0],"tier":"core","py":"jí guāng hóng"},{"name":"粉红","pinyin":"fenhong","hex":"#F2B9B2","rgb":[242,185,178],"cmyk":[0,38,25,0],"tier":"core","py":"fěn hóng"},{"name":"舌红","pinyin":"shehong","hex":"#F19790","rgb":[241,151,144],"cmyk":[0,53,36,0],"tier":"core","py":"shé hóng"},{"name":"曲红","pinyin":"quhong","hex":"#F05A46","rgb":[240,90,70],"cmyk":[0,76,68,0],"tier":"core","py":"qū hóng"},{"name":"红汞红","pinyin":"honggonghong","hex":"#F23E23","rgb":[242,62,35],"cmyk":[0,83,81,0],"tier":"core","py":"hóng gǒng hóng"},{"name":"淡绯","pinyin":"danfei","hex":"#F2CAC9","rgb":[242,202,201],"cmyk":[0,29,16,0],"tier":"core","py":"dàn fēi"},{"name":"无花果红","pinyin":"wuhuaguohong","hex":"#EFAFAD","rgb":[239,175,173],"cmyk":[0,43,24,0],"tier":"core","py":"wú huā guǒ hóng"},{"name":"榴子红","pinyin":"liuzihong","hex":"#F1908C","rgb":[241,144,140],"cmyk":[0,57,36,0],"tier":"core","py":"liú zi hóng"},{"name":"胭脂红","pinyin":"yanzhihong","hex":"#F03F24","rgb":[240,63,36],"cmyk":[0,83,81,0],"tier":"core","py":"yān zhī hóng"},{"name":"合欢红","pinyin":"hehuanhong","hex":"#F0A1A8","rgb":[240,161,168],"cmyk":[0,50,23,0],"tier":"core","py":"hé huān hóng"},{"name":"春梅红","pinyin":"chunmeihong","hex":"#F1939C","rgb":[241,147,156],"cmyk":[0,56,27,0],"tier":"core","py":"chūn méi hóng"},{"name":"香叶红","pinyin":"xiangyehong","hex":"#F07C82","rgb":[240,124,130],"cmyk":[0,65,38,0],"tier":"core","py":"xiāng yè hóng"},{"name":"珊瑚红","pinyin":"shanhuhong","hex":"#F04A3A","rgb":[240,74,58],"cmyk":[0,80,72,0],"tier":"core","py":"shān hú hóng"},{"name":"萝卜红","pinyin":"luobohong","hex":"#F13C22","rgb":[241,60,34],"cmyk":[0,84,82,0],"tier":"core","py":"luó bo hóng"},{"name":"淡茜红","pinyin":"danqianhong","hex":"#E77C8E","rgb":[231,124,142],"cmyk":[0,65,29,0],"tier":"core","py":"dàn qiàn hóng"},{"name":"艳红","pinyin":"yanhong","hex":"#ED5A65","rgb":[237,90,101],"cmyk":[0,77,49,0],"tier":"core","py":"yàn hóng"},{"name":"淡菽红","pinyin":"danshuhong","hex":"#ED4845","rgb":[237,72,69],"cmyk":[0,81,66,0],"tier":"core","py":"dàn shū hóng"},{"name":"鱼鳃红","pinyin":"yusaihong","hex":"#ED3B2F","rgb":[237,59,47],"cmyk":[0,84,76,0],"tier":"core","py":"yú sāi hóng"},{"name":"樱桃红","pinyin":"yingtaohong","hex":"#ED3321","rgb":[237,51,33],"cmyk":[0,86,82,0],"tier":"core","py":"yīng táo hóng"},{"name":"淡蕊香红","pinyin":"danruixianghong","hex":"#EE4866","rgb":[238,72,102],"cmyk":[0,82,44,0],"tier":"core","py":"dàn ruǐ xiāng hóng"},{"name":"石竹红","pinyin":"shizhuhong","hex":"#EE4863","rgb":[238,72,99],"cmyk":[0,82,46,0],"tier":"core","py":"shí zhú hóng"},{"name":"草茉莉红","pinyin":"caomolihong","hex":"#EF475D","rgb":[239,71,93],"cmyk":[0,82,50,0],"tier":"core","py":"cǎo mò lì hóng"},{"name":"茶花红","pinyin":"chahuahong","hex":"#EE3F4D","rgb":[238,63,77],"cmyk":[0,84,60,0],"tier":"core","py":"chá huā hóng"},{"name":"枸枢红","pinyin":"goushuhong","hex":"#ED3333","rgb":[237,51,51],"cmyk":[0,86,74,0],"tier":"core","py":"gǒu shū hóng"},{"name":"秋海棠红","pinyin":"qiuhaitanghong","hex":"#EC2B24","rgb":[236,43,36],"cmyk":[0,88,81,0],"tier":"core","py":"qiū hǎi táng hóng"},{"name":"丽春红","pinyin":"lichunhong","hex":"#EB261A","rgb":[235,38,26],"cmyk":[0,89,84,0],"tier":"core","py":"lì chūn hóng"},{"name":"夕阳红","pinyin":"xiyanghong","hex":"#DE2A18","rgb":[222,42,24],"cmyk":[0,90,90,0],"tier":"core","py":"xī yáng hóng"},{"name":"鹤顶红","pinyin":"hedinghong","hex":"#D42517","rgb":[212,37,23],"cmyk":[0,92,95,0],"tier":"core","py":"hè dǐng hóng"},{"name":"鹅血石红","pinyin":"exueshihong","hex":"#AB372F","rgb":[171,55,47],"cmyk":[19,89,85,9],"tier":"core","py":"é xuè shí hóng"},{"name":"覆盆子红","pinyin":"fupenzihong","hex":"#AC1F18","rgb":[172,31,24],"cmyk":[17,98,100,8],"tier":"core","py":"fù pén zǐ hóng"},{"name":"貂紫","pinyin":"diaozi","hex":"#5D3131","rgb":[93,49,49],"cmyk":[36,81,64,54],"tier":"core","py":"diāo zǐ"},{"name":"暗玉紫","pinyin":"anyuzi","hex":"#5C2223","rgb":[92,34,35],"cmyk":[35,94,77,53],"tier":"core","py":"àn yù zǐ"},{"name":"栗紫","pinyin":"lizi","hex":"#5A191B","rgb":[90,25,27],"cmyk":[35,100,85,54],"tier":"core","py":"lì zǐ"},{"name":"葡萄酱紫","pinyin":"putaojiangzi","hex":"#5A1216","rgb":[90,18,22],"cmyk":[35,100,80,54],"tier":"core","py":"pú táo jiàng zǐ"},{"name":"牡丹粉红","pinyin":"mudanfenhong","hex":"#EEA2A4","rgb":[238,162,164],"cmyk":[0,49,27,0],"tier":"core","py":"mǔ dān fěn hóng"},{"name":"山茶红","pinyin":"shanchahong","hex":"#ED556A","rgb":[237,85,106],"cmyk":[0,78,44,0],"tier":"core","py":"shān chá hóng"},{"name":"海棠红","pinyin":"haitanghong","hex":"#F03752","rgb":[240,55,82],"cmyk":[0,86,55,0],"tier":"core","py":"hǎi táng hóng"},{"name":"玉红","pinyin":"yuhong","hex":"#C04851","rgb":[192,72,81],"cmyk":[13,83,62,3],"tier":"core","py":"yù hóng"},{"name":"高粱红","pinyin":"gaolianghong","hex":"#C02C38","rgb":[192,44,56],"cmyk":[11,93,77,2],"tier":"core","py":"gāo liáng hóng"},{"name":"满江红","pinyin":"manjianghong","hex":"#A7535A","rgb":[167,83,90],"cmyk":[22,76,54,12],"tier":"core","py":"mǎn jiāng hóng"},{"name":"枣红","pinyin":"zaohong","hex":"#7C1823","rgb":[124,24,35],"cmyk":[28,100,86,33],"tier":"core","py":"zǎo hóng"},{"name":"葡萄紫","pinyin":"putaozi","hex":"#4C1F24","rgb":[76,31,36],"cmyk":[39,92,67,64],"tier":"core","py":"pú táo zǐ"},{"name":"酱紫","pinyin":"jiangzi","hex":"#4D1018","rgb":[77,16,24],"cmyk":[39,100,79,63],"tier":"core","py":"jiàng zǐ"},{"name":"淡曙红","pinyin":"danshuhong","hex":"#EE2746","rgb":[238,39,70],"cmyk":[0,89,62,0],"tier":"core","py":"dàn shǔ hóng"},{"name":"唐菖蒲红","pinyin":"tangchangpuhong","hex":"#DE1C31","rgb":[222,28,49],"cmyk":[0,93,76,0],"tier":"core","py":"táng chāng pú hóng"},{"name":"鹅冠红","pinyin":"eguanhong","hex":"#D11A2D","rgb":[209,26,45],"cmyk":[1,95,82,0],"tier":"core","py":"é guān hóng"},{"name":"莓红","pinyin":"meihong","hex":"#C45A65","rgb":[196,90,101],"cmyk":[13,76,50,2],"tier":"core","py":"méi hóng"},{"name":"枫叶红","pinyin":"fengyehong","hex":"#C21F30","rgb":[194,31,48],"cmyk":[10,96,82,2],"tier":"core","py":"fēng yè hóng"},{"name":"苋菜红","pinyin":"xiancaihong","hex":"#A61B29","rgb":[166,27,41],"cmyk":[19,99,86,11],"tier":"core","py":"xiàn cài hóng"},{"name":"烟红","pinyin":"yanhong","hex":"#894E54","rgb":[137,78,84],"cmyk":[29,73,51,28],"tier":"core","py":"yān hóng"},{"name":"暗紫苑红","pinyin":"anziyuanhong","hex":"#82202B","rgb":[130,32,43],"cmyk":[27,98,79,30],"tier":"core","py":"àn zǐ yuàn hóng"},{"name":"殷红","pinyin":"yanhong","hex":"#82111F","rgb":[130,17,31],"cmyk":[27,100,90,29],"tier":"core","py":"yān hóng"},{"name":"猪肝紫","pinyin":"zhuganzi","hex":"#541E24","rgb":[84,30,36],"cmyk":[36,95,71,59],"tier":"core","py":"zhū gān zǐ"},{"name":"金鱼紫","pinyin":"jinyuzi","hex":"#500A16","rgb":[80,10,22],"cmyk":[38,100,81,61],"tier":"core","py":"jīn yú zǐ"},{"name":"草珠红","pinyin":"caozhuhong","hex":"#F8EBE6","rgb":[248,235,230],"cmyk":[1,11,9,0],"tier":"core","py":"cǎo zhū hóng"},{"name":"淡绛红","pinyin":"danjianghong","hex":"#EC7696","rgb":[236,118,150],"cmyk":[0,68,21,0],"tier":"core","py":"dàn jiàng hóng"},{"name":"品红","pinyin":"pinhong","hex":"#EF3473","rgb":[239,52,115],"cmyk":[0,86,30,0],"tier":"core","py":"pǐn hóng"},{"name":"凤仙花红","pinyin":"fengxianhuahong","hex":"#EA7293","rgb":[234,114,147],"cmyk":[0,69,22,0],"tier":"core","py":"fèng xiān huā hóng"},{"name":"粉团花红","pinyin":"fentuanhuahong","hex":"#EC9BAD","rgb":[236,155,173],"cmyk":[0,52,18,0],"tier":"core","py":"fěn tuán huā hóng"},{"name":"夹竹桃红","pinyin":"jiazhutaohong","hex":"#EB507E","rgb":[235,80,126],"cmyk":[0,80,28,0],"tier":"core","py":"jiā zhú táo hóng"},{"name":"榲桲红","pinyin":"wenpohong","hex":"#ED2F6A","rgb":[237,47,106],"cmyk":[0,88,36,0],"tier":"core","py":"wēn po hóng"},{"name":"姜红","pinyin":"jianghong","hex":"#EEB8C3","rgb":[238,184,195],"cmyk":[0,39,14,0],"tier":"core","py":"jiāng hóng"},{"name":"莲瓣红","pinyin":"lianbanhong","hex":"#EA517F","rgb":[234,81,127],"cmyk":[0,80,27,0],"tier":"core","py":"lián bàn hóng"},{"name":"水红","pinyin":"shuihong","hex":"#F1C4CD","rgb":[241,196,205],"cmyk":[0,33,11,0],"tier":"core","py":"shuǐ hóng"},{"name":"报春红","pinyin":"baochunhong","hex":"#EC8AA4","rgb":[236,138,164],"cmyk":[0,60,18,0],"tier":"core","py":"bào chūn hóng"},{"name":"月季红","pinyin":"yuejihong","hex":"#CE5777","rgb":[206,87,119],"cmyk":[8,78,35,1],"tier":"core","py":"yuè jì hóng"},{"name":"豇豆红","pinyin":"jiangdouhong","hex":"#ED9DB2","rgb":[237,157,178],"cmyk":[0,52,15,0],"tier":"core","py":"jiāng dòu hóng"},{"name":"霞光红","pinyin":"xiaguanghong","hex":"#EF82A0","rgb":[239,130,160],"cmyk":[0,63,18,0],"tier":"core","py":"xiá guāng hóng"},{"name":"松叶牡丹红","pinyin":"songyemudanhong","hex":"#EB3C70","rgb":[235,60,112],"cmyk":[0,85,33,0],"tier":"core","py":"sōng yè mǔ dān hóng"},{"name":"喜蛋红","pinyin":"xidanhong","hex":"#EC2C64","rgb":[236,44,100],"cmyk":[0,88,40,0],"tier":"core","py":"xǐ dàn hóng"},{"name":"鼠鼻红","pinyin":"shubihong","hex":"#E3B4B8","rgb":[227,180,184],"cmyk":[5,38,20,0],"tier":"core","py":"shǔ bí hóng"},{"name":"尖晶玉红","pinyin":"jianjingyuhong","hex":"#CC163A","rgb":[204,22,58],"cmyk":[5,96,73,1],"tier":"core","py":"jiān jīng yù hóng"},{"name":"山黎豆红","pinyin":"shanlidouhong","hex":"#C27C88","rgb":[194,124,136],"cmyk":[16,61,34,4],"tier":"core","py":"shān lí dòu hóng"},{"name":"锦葵红","pinyin":"jinkuihong","hex":"#BF3553","rgb":[191,53,83],"cmyk":[13,90,56,3],"tier":"core","py":"jǐn kuí hóng"},{"name":"鼠背灰","pinyin":"shubeihui","hex":"#73575C","rgb":[115,87,92],"cmyk":[41,64,44,36],"tier":"core","py":"shǔ bèi huī"},{"name":"甘蔗紫","pinyin":"ganzhezi","hex":"#621624","rgb":[98,22,36],"cmyk":[33,100,75,49],"tier":"core","py":"gān zhè zǐ"},{"name":"石竹紫","pinyin":"shizhuzi","hex":"#63071C","rgb":[99,7,28],"cmyk":[32,100,84,49],"tier":"core","py":"shí zhú zǐ"},{"name":"苍蝇灰","pinyin":"cangyinghui","hex":"#36282B","rgb":[54,40,43],"cmyk":[57,72,54,74],"tier":"core","py":"cāng yíng huī"},{"name":"卵石紫","pinyin":"luanshizi","hex":"#30161C","rgb":[48,22,28],"cmyk":[52,88,58,81],"tier":"core","py":"luǎn shí zǐ"},{"name":"李紫","pinyin":"lizi","hex":"#2B1216","rgb":[43,18,22],"cmyk":[56,88,62,84],"tier":"core","py":"lǐ zǐ"},{"name":"茄皮紫","pinyin":"qiepizi","hex":"#2D0C13","rgb":[45,12,19],"cmyk":[58,90,63,83],"tier":"core","py":"jiā pí zǐ"},{"name":"吊钟花红","pinyin":"diaozhonghuahong","hex":"#CE5E8A","rgb":[206,94,138],"cmyk":[0,76,16,0],"tier":"core","py":"diào zhōng huā hóng"},{"name":"兔眼红","pinyin":"tuyanhong","hex":"#EC4E8A","rgb":[236,78,138],"cmyk":[0,81,18,0],"tier":"core","py":"tù yǎn hóng"},{"name":"紫荆红","pinyin":"zijinghong","hex":"#EE2C79","rgb":[238,44,121],"cmyk":[0,87,24,0],"tier":"core","py":"zǐ jīng hóng"},{"name":"菜头紫","pinyin":"caitouzi","hex":"#951C48","rgb":[149,28,72],"cmyk":[24,99,52,19],"tier":"core","py":"cài tóu zǐ"},{"name":"鹞冠紫","pinyin":"yaoguanzi","hex":"#621D34","rgb":[98,29,52],"cmyk":[34,97,54,50],"tier":"core","py":"yào guān zǐ"},{"name":"葡萄酒红","pinyin":"putaojiuhong","hex":"#62102E","rgb":[98,16,46],"cmyk":[33,100,58,60],"tier":"core","py":"pú táo jiǔ hóng"},{"name":"磨石紫","pinyin":"moshizi","hex":"#382129","rgb":[56,33,41],"cmyk":[53,81,50,74],"tier":"core","py":"mó shí zǐ"},{"name":"檀紫","pinyin":"tanzi","hex":"#381924","rgb":[56,25,36],"cmyk":[48,90,50,76],"tier":"core","py":"tán zǐ"},{"name":"火鹅紫","pinyin":"huoezi","hex":"#33141E","rgb":[51,20,30],"cmyk":[50,91,54,79],"tier":"core","py":"huǒ é zǐ"},{"name":"墨紫","pinyin":"mozi","hex":"#310F1B","rgb":[49,15,27],"cmyk":[53,92,55,81],"tier":"core","py":"mò zǐ"},{"name":"晶红","pinyin":"jinghong","hex":"#EEA6B7","rgb":[238,166,183],"cmyk":[0,48,15,0],"tier":"core","py":"jīng hóng"},{"name":"扁豆花红","pinyin":"biandouhuahong","hex":"#EF498B","rgb":[239,73,139],"cmyk":[0,82,16,0],"tier":"core","py":"biǎn dòu huā hóng"},{"name":"白芨红","pinyin":"baijihong","hex":"#DE7897","rgb":[222,120,151],"cmyk":[2,66,22,0],"tier":"core","py":"bái jī hóng"},{"name":"嫩菱红","pinyin":"nenlinghong","hex":"#DE3F7C","rgb":[222,63,124],"cmyk":[0,85,24,0],"tier":"core","py":"nèn líng hóng"},{"name":"菠根红","pinyin":"bogenhong","hex":"#D13C74","rgb":[209,60,116],"cmyk":[5,87,30,1],"tier":"core","py":"bō gēn hóng"},{"name":"酢酱草红","pinyin":"cujiangcaohong","hex":"#C5708B","rgb":[197,112,139],"cmyk":[15,68,28,2],"tier":"core","py":"cù jiàng cǎo hóng"},{"name":"洋葱紫","pinyin":"yangcongzi","hex":"#A8456B","rgb":[168,69,107],"cmyk":[22,83,34,11],"tier":"core","py":"yáng cōng zǐ"},{"name":"海象紫","pinyin":"haixiangzi","hex":"#4B1E2F","rgb":[75,30,47],"cmyk":[40,92,47,64],"tier":"core","py":"hǎi xiàng zǐ"},{"name":"绀紫","pinyin":"ganzi","hex":"#461629","rgb":[70,22,41],"cmyk":[41,97,49,68],"tier":"core","py":"gàn zǐ"},{"name":"古铜紫","pinyin":"gutongzi","hex":"#440E25","rgb":[68,14,37],"cmyk":[42,99,51,69],"tier":"core","py":"gǔ tóng zǐ"},{"name":"石蕊红","pinyin":"shiruihong","hex":"#F0C9CF","rgb":[240,201,207],"cmyk":[0,30,12,0],"tier":"core","py":"shí ruǐ hóng"},{"name":"芍药耕红","pinyin":"shaoyaogenghong","hex":"#EBA0B3","rgb":[235,160,179],"cmyk":[0,50,16,0],"tier":"core","py":"sháo yào gēng hóng"},{"name":"藏花红","pinyin":"canghuahong","hex":"#EC2D7A","rgb":[236,45,122],"cmyk":[0,88,23,0],"tier":"core","py":"cáng huā hóng"},{"name":"初荷红","pinyin":"chuhehong","hex":"#E16C96","rgb":[225,108,150],"cmyk":[0,71,18,0],"tier":"core","py":"chū hé hóng"},{"name":"马鞭草紫","pinyin":"mabiancaozi","hex":"#EDE3E7","rgb":[237,227,231],"cmyk":[6,13,7,0],"tier":"core","py":"mǎ biān cǎo zǐ"},{"name":"丁香淡紫","pinyin":"dingxiangdanzi","hex":"#E9D7DF","rgb":[233,215,223],"cmyk":[7,20,8,0],"tier":"core","py":"dīng xiāng dàn zǐ"},{"name":"丹紫红","pinyin":"danzihong","hex":"#D2568C","rgb":[210,86,140],"cmyk":[7,79,18,0],"tier":"core","py":"dān zǐ hóng"},{"name":"玫瑰红","pinyin":"meiguihong","hex":"#D2357D","rgb":[210,53,125],"cmyk":[4,89,21,0],"tier":"core","py":"méi guī hóng"},{"name":"淡牵牛紫","pinyin":"danqianniuzi","hex":"#D1C2D3","rgb":[209,194,211],"cmyk":[19,27,9,0],"tier":"core","py":"dàn qiān niú zǐ"},{"name":"凤信紫","pinyin":"fengxinzi","hex":"#C8ADC4","rgb":[200,173,196],"cmyk":[21,37,12,0],"tier":"core","py":"fèng xìn zǐ"},{"name":"萝兰紫","pinyin":"luolanzi","hex":"#C08EAF","rgb":[192,142,175],"cmyk":[23,53,14,1],"tier":"core","py":"luó lán zǐ"},{"name":"玫瑰紫","pinyin":"meiguizi","hex":"#BA2F7B","rgb":[186,47,123],"cmyk":[18,91,18,2],"tier":"core","py":"méi guī zǐ"},{"name":"藤萝紫","pinyin":"tengluozi","hex":"#8076A3","rgb":[128,118,163],"cmyk":[58,56,17,2],"tier":"core","py":"téng luó zǐ"},{"name":"槿紫","pinyin":"jinzi","hex":"#806D9E","rgb":[128,109,158],"cmyk":[57,62,16,2],"tier":"core","py":"jǐn zǐ"},{"name":"蕈紫","pinyin":"xunzi","hex":"#815C94","rgb":[129,92,148],"cmyk":[56,72,15,1],"tier":"core","py":"xùn zǐ"},{"name":"桔梗紫","pinyin":"jiegengzi","hex":"#813C85","rgb":[129,60,133],"cmyk":[54,89,12,1],"tier":"core","py":"jié gěng zǐ"},{"name":"魏紫","pinyin":"weizi","hex":"#7E1671","rgb":[126,22,113],"cmyk":[52,100,17,7],"tier":"core","py":"wèi zǐ"},{"name":"芝兰紫","pinyin":"zhilanzi","hex":"#E9CCD3","rgb":[233,204,211],"cmyk":[3,26,10,0],"tier":"core","py":"zhī lán zǐ"},{"name":"菱锰红","pinyin":"lingmenghong","hex":"#D276A3","rgb":[210,118,163],"cmyk":[10,67,12,0],"tier":"core","py":"líng měng hóng"},{"name":"龙须红","pinyin":"longxuhong","hex":"#CC5595","rgb":[204,85,149],"cmyk":[11,97,10,0],"tier":"core","py":"lóng xū hóng"},{"name":"蓟粉红","pinyin":"jifenhong","hex":"#E6D2D5","rgb":[230,210,213],"cmyk":[8,22,12,0],"tier":"core","py":"jì fěn hóng"},{"name":"电气石红","pinyin":"dianqishihong","hex":"#C35691","rgb":[195,86,145],"cmyk":[16,79,14,1],"tier":"core","py":"diàn qì shí hóng"},{"name":"樱草紫","pinyin":"yingcaozi","hex":"#C06F98","rgb":[192,111,152],"cmyk":[19,68,18,1],"tier":"core","py":"yīng cǎo zǐ"},{"name":"芦穗灰","pinyin":"lusuihui","hex":"#BDAEAD","rgb":[189,174,173],"cmyk":[25,31,26,5],"tier":"core","py":"lú suì huī"},{"name":"隐红灰","pinyin":"yinhonghui","hex":"#B598A1","rgb":[181,152,161],"cmyk":[26,43,26,6],"tier":"core","py":"yǐn hóng huī"},{"name":"苋菜紫","pinyin":"xiancaizi","hex":"#9B1E64","rgb":[155,30,100],"cmyk":[27,97,27,14],"tier":"core","py":"xiàn cài zǐ"},{"name":"芦灰","pinyin":"luhui","hex":"#856D72","rgb":[133,109,114],"cmyk":[39,53,38,25],"tier":"core","py":"lú huī"},{"name":"暮云灰","pinyin":"muyunhui","hex":"#4F383E","rgb":[79,56,62],"cmyk":[49,71,49,58],"tier":"core","py":"mù yún huī"},{"name":"斑鸠灰","pinyin":"banjiuhui","hex":"#482936","rgb":[72,41,54],"cmyk":[49,82,46,63],"tier":"core","py":"bān jiū huī"},{"name":"淡藤萝紫","pinyin":"dantengluozi","hex":"#F2E7E5","rgb":[242,231,229],"cmyk":[4,11,9,0],"tier":"core","py":"dàn téng luó zǐ"},{"name":"淡青紫","pinyin":"danqingzi","hex":"#E0C8D1","rgb":[224,200,209],"cmyk":[10,27,11,0],"tier":"core","py":"dàn qīng zǐ"},{"name":"青蛤壳紫","pinyin":"qinghakezi","hex":"#BC84A8","rgb":[188,132,168],"cmyk":[24,58,15,1],"tier":"core","py":"qīng há ké zǐ"},{"name":"豆蔻紫","pinyin":"doukouzi","hex":"#AD6598","rgb":[173,101,152],"cmyk":[31,71,15,1],"tier":"core","py":"dòu kòu zǐ"},{"name":"扁豆紫","pinyin":"biandouzi","hex":"#A35C8F","rgb":[163,92,143],"cmyk":[35,75,18,2],"tier":"core","py":"biǎn dòu zǐ"},{"name":"芥花紫","pinyin":"jiehuazi","hex":"#983680","rgb":[152,54,128],"cmyk":[39,91,15,3],"tier":"core","py":"jiè huā zǐ"},{"name":"青莲","pinyin":"qinglian","hex":"#8B2671","rgb":[139,38,113],"cmyk":[43,97,19,8],"tier":"core","py":"qīng lián"},{"name":"芓紫","pinyin":"zizi","hex":"#894276","rgb":[137,66,118],"cmyk":[44,85,24,10],"tier":"core","py":"zì zǐ"},{"name":"葛巾紫","pinyin":"gejinzi","hex":"#7E2065","rgb":[126,32,101],"cmyk":[45,99,24,16],"tier":"core","py":"gé jīn zǐ"},{"name":"牵牛紫","pinyin":"qianniuzi","hex":"#681752","rgb":[104,23,82],"cmyk":[49,100,29,32],"tier":"core","py":"qiān niú zǐ"},{"name":"紫灰","pinyin":"zihui","hex":"#5D3F51","rgb":[93,63,81],"cmyk":[53,75,41,41],"tier":"core","py":"zǐ huī"},{"name":"龙睛鱼紫","pinyin":"longjingyuzi","hex":"#4E2A40","rgb":[78,42,64],"cmyk":[55,87,41,52],"tier":"core","py":"lóng jīng yú zǐ"},{"name":"荸荠紫","pinyin":"biqizi","hex":"#411C35","rgb":[65,28,53],"cmyk":[58,96,40,61],"tier":"core","py":"bí qí zǐ"},{"name":"古鼎灰","pinyin":"gudinghui","hex":"#36292F","rgb":[54,41,47],"cmyk":[63,74,52,70],"tier":"core","py":"gǔ dǐng huī"},{"name":"乌梅紫","pinyin":"wumeizi","hex":"#1E131D","rgb":[30,19,29],"cmyk":[81,87,54,84],"tier":"core","py":"wū méi zǐ"},{"name":"深牵牛紫","pinyin":"shenqianniuzi","hex":"#1C0D1A","rgb":[28,13,26],"cmyk":[83,87,55,86],"tier":"core","py":"shēn qiān niú zǐ"},{"name":"银白","pinyin":"yinbai","hex":"#F1F0ED","rgb":[241,240,237],"cmyk":[7,5,7,0],"tier":"core","py":"yín bái"},{"name":"芡食白","pinyin":"qianshibai","hex":"#E2E1E4","rgb":[226,225,228],"cmyk":[13,10,9,0],"tier":"core","py":"qiàn shí bái"},{"name":"远山紫","pinyin":"yuanshanzi","hex":"#CCCCD6","rgb":[204,204,214],"cmyk":[23,18,12,1],"tier":"core","py":"yuǎn shān zǐ"},{"name":"淡蓝紫","pinyin":"danlanzi","hex":"#A7A8BD","rgb":[167,168,189],"cmyk":[39,31,17,2],"tier":"core","py":"dàn lán zǐ"},{"name":"山梗紫","pinyin":"shangengzi","hex":"#61649F","rgb":[97,100,159],"cmyk":[74,64,14,1],"tier":"core","py":"shān gěng zǐ"},{"name":"螺甸紫","pinyin":"luodianzi","hex":"#74759B","rgb":[116,117,155],"cmyk":[63,53,22,5],"tier":"core","py":"luó diān zǐ"},{"name":"玛瑙灰","pinyin":"manaohui","hex":"#CFCCC9","rgb":[207,204,201],"cmyk":[21,17,19,1],"tier":"core","py":"mǎ nǎo huī"},{"name":"野菊紫","pinyin":"yejuzi","hex":"#525288","rgb":[82,82,136],"cmyk":[80,73,21,6],"tier":"core","py":"yě jú zǐ"},{"name":"满天星紫","pinyin":"mantianxingzi","hex":"#2E317C","rgb":[46,49,124],"cmyk":[100,93,21,5],"tier":"core","py":"mǎn tiān xīng zǐ"},{"name":"锌灰","pinyin":"xinhui","hex":"#7A7374","rgb":[122,115,116],"cmyk":[48,45,40,26],"tier":"core","py":"xīn huī"},{"name":"野葡萄紫","pinyin":"yeputaozi","hex":"#302F4B","rgb":[48,47,75],"cmyk":[91,84,40,43],"tier":"core","py":"yě pú táo zǐ"},{"name":"剑锋紫","pinyin":"jianfengzi","hex":"#3E3841","rgb":[62,56,65],"cmyk":[70,69,49,56],"tier":"core","py":"jiàn fēng zǐ"},{"name":"龙葵紫","pinyin":"longkuizi","hex":"#322F3B","rgb":[50,47,59],"cmyk":[79,74,49,60],"tier":"core","py":"lóng kuí zǐ"},{"name":"暗龙胆紫","pinyin":"anlongdanzi","hex":"#22202E","rgb":[34,32,46],"cmyk":[90,84,50,69],"tier":"core","py":"àn lóng dǎn zǐ"},{"name":"晶石紫","pinyin":"jingshizi","hex":"#1F2040","rgb":[31,32,64],"cmyk":[98,93,48,73],"tier":"core","py":"jīng shí zǐ"},{"name":"暗蓝紫","pinyin":"anlanzi","hex":"#131124","rgb":[19,17,36],"cmyk":[100,94,52,77],"tier":"core","py":"àn lán zǐ"},{"name":"景泰蓝","pinyin":"jingtailan","hex":"#2775B6","rgb":[39,117,182],"cmyk":[95,46,10,1],"tier":"core","py":"jǐng tài lán"},{"name":"尼罗蓝","pinyin":"niluolan","hex":"#2474B5","rgb":[36,116,181],"cmyk":[96,47,11,1],"tier":"core","py":"ní luó lán"},{"name":"远天蓝","pinyin":"yuantianlan","hex":"#D0DFE6","rgb":[208,223,230],"cmyk":[25,6,10,0],"tier":"core","py":"yuǎn tiān lán"},{"name":"星蓝","pinyin":"xinglan","hex":"#93B5CF","rgb":[147,181,207],"cmyk":[53,19,15,1],"tier":"core","py":"xīng lán"},{"name":"羽扇豆蓝","pinyin":"yushandoulan","hex":"#619AC3","rgb":[97,154,195],"cmyk":[74,27,16,2],"tier":"core","py":"yǔ shàn dòu lán"},{"name":"花青","pinyin":"huaqing","hex":"#2376B7","rgb":[35,118,183],"cmyk":[95,45,10,1],"tier":"core","py":"huā qīng"},{"name":"睛蓝","pinyin":"jinglan","hex":"#5698C3","rgb":[86,152,195],"cmyk":[78,27,17,2],"tier":"core","py":"jīng lán"},{"name":"虹蓝","pinyin":"honglan","hex":"#2177B8","rgb":[33,119,184],"cmyk":[99,44,10,1],"tier":"core","py":"hóng lán"},{"name":"湖水蓝","pinyin":"hushuilan","hex":"#B0D5DF","rgb":[176,213,223],"cmyk":[43,4,16,0],"tier":"core","py":"hú shuǐ lán"},{"name":"秋波蓝","pinyin":"qiubolan","hex":"#8ABCD1","rgb":[138,188,209],"cmyk":[59,12,19,0],"tier":"core","py":"qiū bō lán"},{"name":"涧石蓝","pinyin":"jianshilan","hex":"#66A9C9","rgb":[102,169,201],"cmyk":[73,17,20,1],"tier":"core","py":"jiàn shí lán"},{"name":"潮蓝","pinyin":"chaolan","hex":"#2983BB","rgb":[41,131,187],"cmyk":[93,36,15,2],"tier":"core","py":"cháo lán"},{"name":"群青","pinyin":"qunqing","hex":"#1772B4","rgb":[23,114,180],"cmyk":[99,48,11,1],"tier":"core","py":"qún qīng"},{"name":"霁青","pinyin":"jiqing","hex":"#63BBD0","rgb":[99,187,208],"cmyk":[74,2,24,0],"tier":"core","py":"jì qīng"},{"name":"碧青","pinyin":"biqing","hex":"#5CB3CC","rgb":[92,179,204],"cmyk":[77,7,24,0],"tier":"core","py":"bì qīng"},{"name":"宝石蓝","pinyin":"baoshilan","hex":"#2486B9","rgb":[36,134,185],"cmyk":[94,32,17,3],"tier":"core","py":"bǎo shí lán"},{"name":"天蓝","pinyin":"tianlan","hex":"#1677B3","rgb":[22,119,179],"cmyk":[98,43,14,2],"tier":"core","py":"tiān lán"},{"name":"柏林蓝","pinyin":"bolinlan","hex":"#126BAE","rgb":[18,107,174],"cmyk":[100,52,11,1],"tier":"core","py":"bó lín lán"},{"name":"海青","pinyin":"haiqing","hex":"#22A2C3","rgb":[34,162,195],"cmyk":[92,10,25,1],"tier":"core","py":"hǎi qīng"},{"name":"钴蓝","pinyin":"gulan","hex":"#1A94BC","rgb":[26,148,188],"cmyk":[94,16,23,3],"tier":"core","py":"gǔ lán"},{"name":"鸢尾蓝","pinyin":"yuanweilan","hex":"#158BB8","rgb":[21,139,184],"cmyk":[95,25,20,4],"tier":"core","py":"yuān wěi lán"},{"name":"牵牛花蓝","pinyin":"qianniuhualan","hex":"#1177B0","rgb":[17,119,176],"cmyk":[98,42,16,3],"tier":"core","py":"qiān niú huā lán"},{"name":"飞燕草蓝","pinyin":"feiyancaolan","hex":"#0F59A4","rgb":[15,89,164],"cmyk":[100,65,11,1],"tier":"core","py":"fēi yàn cǎo lán"},{"name":"品蓝","pinyin":"pinlan","hex":"#2B73AF","rgb":[43,115,175],"cmyk":[95,47,14,2],"tier":"core","py":"pǐn lán"},{"name":"银鱼白","pinyin":"yinyubai","hex":"#CDD1D3","rgb":[205,209,211],"cmyk":[24,14,16,1],"tier":"core","py":"yín yú bái"},{"name":"安安蓝","pinyin":"ananlan","hex":"#3170A7","rgb":[49,112,167],"cmyk":[93,49,17,3],"tier":"core","py":"ān ān lán"},{"name":"鱼尾灰","pinyin":"yuweihui","hex":"#5E616D","rgb":[94,97,109],"cmyk":[64,52,39,28],"tier":"core","py":"yú wěi huī"},{"name":"鲸鱼灰","pinyin":"jingyuhui","hex":"#475164","rgb":[71,81,100],"cmyk":[78,60,40,31],"tier":"core","py":"jīng yú huī"},{"name":"海参灰","pinyin":"haishenhui","hex":"#FFFEFA","rgb":[255,254,250],"cmyk":[69,64,52,59],"tier":"core","py":"hǎi shēn huī"},{"name":"沙鱼灰","pinyin":"shayuhui","hex":"#35333C","rgb":[53,51,60],"cmyk":[76,70,51,60],"tier":"core","py":"shā yú huī"},{"name":"钢蓝","pinyin":"ganglan","hex":"#0F1423","rgb":[15,20,35],"cmyk":[100,89,54,79],"tier":"core","py":"gāng lán"},{"name":"云水蓝","pinyin":"yunshuilan","hex":"#BACCD9","rgb":[186,204,217],"cmyk":[35,13,13,0],"tier":"core","py":"yún shuǐ lán"},{"name":"晴山蓝","pinyin":"qingshanlan","hex":"#8FB2C9","rgb":[143,178,201],"cmyk":[55,20,18,1],"tier":"core","py":"qíng shān lán"},{"name":"靛青","pinyin":"dianqing","hex":"#1661AB","rgb":[22,97,171],"cmyk":[100,60,8,1],"tier":"core","py":"diàn qīng"},{"name":"大理石灰","pinyin":"dalishihui","hex":"#C4CBCF","rgb":[196,203,207],"cmyk":[29,16,17,1],"tier":"core","py":"dà lǐ shí huī"},{"name":"海涛蓝","pinyin":"haitaolan","hex":"#15559A","rgb":[21,85,154],"cmyk":[100,67,16,3],"tier":"core","py":"hǎi tāo lán"},{"name":"蝶翅蓝","pinyin":"diechilan","hex":"#4E7CA1","rgb":[78,124,161],"cmyk":[81,41,24,8],"tier":"core","py":"dié chì lán"},{"name":"海军蓝","pinyin":"haijunlan","hex":"#346C9C","rgb":[52,108,156],"cmyk":[93,50,21,6],"tier":"core","py":"hǎi jūn lán"},{"name":"水牛灰","pinyin":"shuiniuhui","hex":"#2F2F35","rgb":[47,47,53],"cmyk":[77,68,54,66],"tier":"core","py":"shuǐ niú huī"},{"name":"牛角灰","pinyin":"niujiaohui","hex":"#2D2E36","rgb":[45,46,54],"cmyk":[80,70,53,65],"tier":"core","py":"niú jiǎo huī"},{"name":"燕颔蓝","pinyin":"yanhanlan","hex":"#131824","rgb":[19,24,36],"cmyk":[100,86,54,78],"tier":"core","py":"yàn hàn lán"},{"name":"云峰白","pinyin":"yunfengbai","hex":"#D8E3E7","rgb":[216,227,231],"cmyk":[21,6,10,0],"tier":"core","py":"yún fēng bái"},{"name":"井天蓝","pinyin":"jingtianlan","hex":"#C3D7DF","rgb":[195,215,223],"cmyk":[32,8,13,0],"tier":"core","py":"jǐng tiān lán"},{"name":"云山蓝","pinyin":"yunshanlan","hex":"#2F90B9","rgb":[47,144,185],"cmyk":[91,24,22,4],"tier":"core","py":"yún shān lán"},{"name":"釉蓝","pinyin":"youlan","hex":"#1781B5","rgb":[23,129,181],"cmyk":[96,34,18,4],"tier":"core","py":"yòu lán"},{"name":"鸥蓝","pinyin":"oulan","hex":"#C7D2D4","rgb":[199,210,212],"cmyk":[28,12,17,0],"tier":"core","py":"ōu lán"},{"name":"搪磁蓝","pinyin":"tangcilan","hex":"#11659A","rgb":[17,101,154],"cmyk":[100,53,21,6],"tier":"core","py":"táng cí lán"},{"name":"月影白","pinyin":"yueyingbai","hex":"#C0C4C3","rgb":[192,196,195],"cmyk":[29,18,21,2],"tier":"core","py":"yuè yǐng bái"},{"name":"星灰","pinyin":"xinghui","hex":"#B2BBBE","rgb":[178,187,190],"cmyk":[36,20,23,2],"tier":"core","py":"xīng huī"},{"name":"淡蓝灰","pinyin":"danlanhui","hex":"#5E7987","rgb":[94,121,135],"cmyk":[70,38,36,18],"tier":"core","py":"dàn lán huī"},{"name":"鷃蓝","pinyin":"yanlan","hex":"#144A74","rgb":[20,74,116],"cmyk":[100,68,32,20],"tier":"core","py":"yàn lán"},{"name":"嫩灰","pinyin":"nenhui","hex":"#74787A","rgb":[116,120,122],"cmyk":[55,40,40,23],"tier":"core","py":"nèn huī"},{"name":"战舰灰","pinyin":"zhanjianhui","hex":"#495C69","rgb":[73,92,105],"cmyk":[77,50,41,31],"tier":"core","py":"zhàn jiàn huī"},{"name":"瓦罐灰","pinyin":"waguanhui","hex":"#47484C","rgb":[71,72,76],"cmyk":[67,57,49,49],"tier":"core","py":"wǎ guàn huī"},{"name":"青灰","pinyin":"qinghui","hex":"#2B333E","rgb":[43,51,62],"cmyk":[87,69,51,58],"tier":"core","py":"qīng huī"},{"name":"鸽蓝","pinyin":"gelan","hex":"#1C2938","rgb":[28,41,56],"cmyk":[100,77,50,62],"tier":"core","py":"gē lán"},{"name":"钢青","pinyin":"gangqing","hex":"#142334","rgb":[20,35,52],"cmyk":[100,82,51,64],"tier":"core","py":"gāng qīng"},{"name":"暗蓝","pinyin":"anlan","hex":"#101F30","rgb":[16,31,48],"cmyk":[100,84,51,68],"tier":"core","py":"àn lán"},{"name":"月白","pinyin":"yuebai","hex":"#EEF7F2","rgb":[238,247,242],"cmyk":[11,0,8,0],"tier":"core","py":"yuè bái"},{"name":"海天蓝","pinyin":"haitianlan","hex":"#C6E6E8","rgb":[198,230,232],"cmyk":[33,0,14,0],"tier":"core","py":"hǎi tiān lán"},{"name":"清水蓝","pinyin":"qingshuilan","hex":"#93D5DC","rgb":[147,213,220],"cmyk":[57,0,22,0],"tier":"core","py":"qīng shuǐ lán"},{"name":"瀑布蓝","pinyin":"pubulan","hex":"#51C4D3","rgb":[81,196,211],"cmyk":[79,0,27,0],"tier":"core","py":"pù bù lán"},{"name":"蔚蓝","pinyin":"weilan","hex":"#29B7CB","rgb":[41,183,203],"cmyk":[89,0,29,0],"tier":"core","py":"wèi lán"},{"name":"孔雀蓝","pinyin":"kongquelan","hex":"#0EB0C9","rgb":[14,176,201],"cmyk":[92,0,28,0],"tier":"core","py":"kǒng què lán"},{"name":"甸子蓝","pinyin":"dianzilan","hex":"#10AEC2","rgb":[16,174,194],"cmyk":[93,0,31,0],"tier":"core","py":"diàn zi lán"},{"name":"石绿","pinyin":"shilv","hex":"#57C3C2","rgb":[87,195,194],"cmyk":[78,36,0,0],"tier":"core","py":"shí lǜ"},{"name":"竹篁绿","pinyin":"zhuhuanglv","hex":"#B9DEC9","rgb":[185,222,201],"cmyk":[40,0,30,0],"tier":"core","py":"zhú huáng lǜ"},{"name":"粉绿","pinyin":"fenlv","hex":"#83CBAC","rgb":[131,203,172],"cmyk":[64,0,46,0],"tier":"core","py":"fěn lǜ"},{"name":"美蝶绿","pinyin":"meidielv","hex":"#12AA9C","rgb":[18,170,156],"cmyk":[95,0,52,0],"tier":"core","py":"měi dié lǜ"},{"name":"毛绿","pinyin":"maolv","hex":"#66C18C","rgb":[102,193,140],"cmyk":[75,0,61,0],"tier":"core","py":"máo lǜ"},{"name":"蔻梢绿","pinyin":"koushaolv","hex":"#5DBE8A","rgb":[93,190,138],"cmyk":[78,0,62,0],"tier":"core","py":"kòu shāo lǜ"},{"name":"麦苗绿","pinyin":"maimiaolv","hex":"#55BB8A","rgb":[85,187,138],"cmyk":[81,0,62,0],"tier":"core","py":"mài miáo lǜ"},{"name":"蛙绿","pinyin":"walv","hex":"#45B787","rgb":[69,183,135],"cmyk":[86,0,63,0],"tier":"core","py":"wā lǜ"},{"name":"铜绿","pinyin":"tonglv","hex":"#2BAE85","rgb":[43,174,133],"cmyk":[92,0,64,0],"tier":"core","py":"tóng lǜ"},{"name":"竹绿","pinyin":"zhulv","hex":"#1BA784","rgb":[27,167,132],"cmyk":[96,0,64,0],"tier":"core","py":"zhú lǜ"},{"name":"蓝绿","pinyin":"lanlv","hex":"#12A182","rgb":[18,161,130],"cmyk":[98,2,64,0],"tier":"core","py":"lán lǜ"},{"name":"穹灰","pinyin":"qionghui","hex":"#C4D7D6","rgb":[196,215,214],"cmyk":[32,7,18,0],"tier":"core","py":"qióng huī"},{"name":"翠蓝","pinyin":"cuilan","hex":"#1E9EB3","rgb":[30,158,179],"cmyk":[94,11,33,1],"tier":"core","py":"cuì lán"},{"name":"胆矾蓝","pinyin":"danfanlan","hex":"#0F95B0","rgb":[15,149,176],"cmyk":[96,16,31,3],"tier":"core","py":"dǎn fán lán"},{"name":"樫鸟蓝","pinyin":"jianniaolan","hex":"#1491A8","rgb":[20,145,168],"cmyk":[96,18,34,4],"tier":"core","py":"jiān niǎo lán"},{"name":"闪蓝","pinyin":"shanlan","hex":"#7CABB1","rgb":[124,171,177],"cmyk":[64,18,32,2],"tier":"core","py":"shǎn lán"},{"name":"冰山蓝","pinyin":"bingshanlan","hex":"#A4ACA7","rgb":[164,172,167],"cmyk":[40,24,32,6],"tier":"core","py":"bīng shān lán"},{"name":"虾壳青","pinyin":"xiakeqing","hex":"#869D9D","rgb":[134,157,157],"cmyk":[56,26,36,7],"tier":"core","py":"xiā ké qīng"},{"name":"晚波蓝","pinyin":"wanbolan","hex":"#648E93","rgb":[100,142,147],"cmyk":[71,28,39,10],"tier":"core","py":"wǎn bō lán"},{"name":"蜻蜓蓝","pinyin":"qingtinglan","hex":"#3B818C","rgb":[59,129,140],"cmyk":[89,27,41,13],"tier":"core","py":"qīng tíng lán"},{"name":"玉鈫蓝","pinyin":"yuqinlan","hex":"#126E82","rgb":[18,110,130],"cmyk":[99,33,38,21],"tier":"core","py":"yù qín lán"},{"name":"垩灰","pinyin":"ehui","hex":"#737C7B","rgb":[115,124,123],"cmyk":[57,37,42,21],"tier":"core","py":"è huī"},{"name":"夏云灰","pinyin":"xiayunhui","hex":"#617172","rgb":[97,113,114],"cmyk":[65,40,44,26],"tier":"core","py":"xià yún huī"},{"name":"苍蓝","pinyin":"canglan","hex":"#134857","rgb":[19,72,87],"cmyk":[100,52,46,43],"tier":"core","py":"cāng lán"},{"name":"黄昏灰","pinyin":"huanghunhui","hex":"#474B4C","rgb":[71,75,76],"cmyk":[67,53,51,50],"tier":"core","py":"huáng hūn huī"},{"name":"灰蓝","pinyin":"huilan","hex":"#21373D","rgb":[33,55,61],"cmyk":[94,58,54,60],"tier":"core","py":"huī lán"},{"name":"深灰蓝","pinyin":"shenhuilan","hex":"#132C33","rgb":[19,44,51],"cmyk":[100,64,56,68],"tier":"core","py":"shēn huī lán"},{"name":"玉簪绿","pinyin":"yuzanlv","hex":"#A4CAB6","rgb":[164,202,182],"cmyk":[49,5,37,0],"tier":"core","py":"yù zān lǜ"},{"name":"青矾绿","pinyin":"qingfanlv","hex":"#2C9678","rgb":[44,150,120],"cmyk":[96,12,66,2],"tier":"core","py":"qīng fán lǜ"},{"name":"草原远绿","pinyin":"caoyuanyuanlv","hex":"#9ABEAF","rgb":[154,190,175],"cmyk":[52,11,37,0],"tier":"core","py":"cǎo yuán yuǎn lǜ"},{"name":"梧枝绿","pinyin":"wuzhilv","hex":"#69A794","rgb":[105,167,148],"cmyk":[74,14,51,1],"tier":"core","py":"wú zhī lǜ"},{"name":"浪花绿","pinyin":"langhualv","hex":"#92B3A5","rgb":[146,179,165],"cmyk":[55,16,40,1],"tier":"core","py":"làng huā lǜ"},{"name":"海王绿","pinyin":"haiwanglv","hex":"#248067","rgb":[36,128,103],"cmyk":[99,23,70,10],"tier":"core","py":"hǎi wáng lǜ"},{"name":"亚丁绿","pinyin":"yadinglv","hex":"#428675","rgb":[66,134,117],"cmyk":[88,24,61,9],"tier":"core","py":"yà dīng lǜ"},{"name":"镍灰","pinyin":"niehui","hex":"#9FA39A","rgb":[159,163,154],"cmyk":[40,27,36,8],"tier":"core","py":"niè huī"},{"name":"明灰","pinyin":"minghui","hex":"#8A988E","rgb":[138,152,142],"cmyk":[52,28,42,10],"tier":"core","py":"míng huī"},{"name":"淡绿灰","pinyin":"danlvhui","hex":"#70887D","rgb":[112,136,125],"cmyk":[63,31,50,14],"tier":"core","py":"dàn lǜ huī"},{"name":"飞泉绿","pinyin":"feiquanlv","hex":"#497568","rgb":[73,117,104],"cmyk":[82,32,60,20],"tier":"core","py":"fēi quán lǜ"},{"name":"狼烟灰","pinyin":"langyanhui","hex":"#5D655F","rgb":[93,101,95],"cmyk":[62,43,52,34],"tier":"core","py":"láng yān huī"},{"name":"绿灰","pinyin":"lvhui","hex":"#314A43","rgb":[49,74,67],"cmyk":[85,44,64,52],"tier":"core","py":"lǜ huī"},{"name":"苍绿","pinyin":"canglv","hex":"#223E36","rgb":[34,62,54],"cmyk":[93,46,70,61],"tier":"core","py":"cāng lǜ"},{"name":"深海绿","pinyin":"shenhailv","hex":"#1A3B32","rgb":[26,59,50],"cmyk":[98,46,73,63],"tier":"core","py":"shēn hǎi lǜ"},{"name":"长石灰","pinyin":"changshihui","hex":"#363433","rgb":[54,52,51],"cmyk":[67,60,57,68],"tier":"core","py":"cháng shí huī"},{"name":"苷蓝绿","pinyin":"ganlanlv","hex":"#1F2623","rgb":[31,38,35],"cmyk":[82,60,65,80],"tier":"core","py":"gān lán lǜ"},{"name":"莽丛绿","pinyin":"mangconglv","hex":"#141E1B","rgb":[20,30,27],"cmyk":[90,62,67,86],"tier":"core","py":"mǎng cóng lǜ"},{"name":"淡翠绿","pinyin":"dancuilv","hex":"#C6DFC8","rgb":[198,223,200],"cmyk":[33,1,29,0],"tier":"core","py":"dàn cuì lǜ"},{"name":"明绿","pinyin":"minglv","hex":"#9ECCAB","rgb":[158,204,171],"cmyk":[53,1,44,0],"tier":"core","py":"míng lǜ"},{"name":"田园绿","pinyin":"tianyuanlv","hex":"#68B88E","rgb":[104,184,142],"cmyk":[75,0,59,0],"tier":"core","py":"tián yuán lǜ"},{"name":"翠绿","pinyin":"cuilv","hex":"#20A162","rgb":[32,161,98],"cmyk":[98,0,82,0],"tier":"core","py":"cuì lǜ"},{"name":"淡绿","pinyin":"danlv","hex":"#61AC85","rgb":[97,172,133],"cmyk":[78,6,62,0],"tier":"core","py":"dàn lǜ"},{"name":"葱绿","pinyin":"conglv","hex":"#40A070","rgb":[64,160,112],"cmyk":[90,7,73,0],"tier":"core","py":"cōng lǜ"},{"name":"孔雀绿","pinyin":"kongquelv","hex":"#229453","rgb":[34,148,83],"cmyk":[99,10,91,2],"tier":"core","py":"kǒng què lǜ"},{"name":"艾绿","pinyin":"ailv","hex":"#CAD3C3","rgb":[202,211,195],"cmyk":[27,11,27,1],"tier":"core","py":"ài lǜ"},{"name":"蟾绿","pinyin":"chanlv","hex":"#3C9566","rgb":[60,149,102],"cmyk":[92,14,76,2],"tier":"core","py":"chán lǜ"},{"name":"宫殿绿","pinyin":"gongdianlv","hex":"#20894D","rgb":[32,137,77],"cmyk":[100,17,92,5],"tier":"core","py":"gōng diàn lǜ"},{"name":"松霜绿","pinyin":"songshuanglv","hex":"#83A78D","rgb":[131,167,141],"cmyk":[61,19,52,3],"tier":"core","py":"sōng shuāng lǜ"},{"name":"蛋白石绿","pinyin":"danbaishilv","hex":"#579572","rgb":[87,149,114],"cmyk":[81,19,67,4],"tier":"core","py":"dàn bái shí lǜ"},{"name":"薄荷绿","pinyin":"bohelv","hex":"#207F4C","rgb":[32,127,76],"cmyk":[100,22,90,10],"tier":"core","py":"bò hé lǜ"},{"name":"瓦松绿","pinyin":"wasonglv","hex":"#6E8B74","rgb":[110,139,116],"cmyk":[66,29,58,12],"tier":"core","py":"wǎ sōng lǜ"},{"name":"荷叶绿","pinyin":"heyelv","hex":"#1A6840","rgb":[26,104,64],"cmyk":[100,31,91,25],"tier":"core","py":"hé yè lǜ"},{"name":"田螺绿","pinyin":"tianluolv","hex":"#5E665B","rgb":[94,102,91],"cmyk":[62,42,56,34],"tier":"core","py":"tián luó lǜ"},{"name":"白屈菜绿","pinyin":"baiqucailv","hex":"#485B4D","rgb":[72,91,77],"cmyk":[74,42,65,40],"tier":"core","py":"bái qū cài lǜ"},{"name":"河豚灰","pinyin":"hetunhui","hex":"#393733","rgb":[57,55,51],"cmyk":[64,57,60,67],"tier":"core","py":"hé tún huī"},{"name":"蒽油绿","pinyin":"enyoulv","hex":"#373834","rgb":[55,56,52],"cmyk":[68,56,60,66],"tier":"core","py":"ēn yóu lǜ"},{"name":"槲寄生绿","pinyin":"hujishenglv","hex":"#2B312C","rgb":[43,49,44],"cmyk":[76,56,75,72],"tier":"core","py":"hú jì shēng lǜ"},{"name":"云杉绿","pinyin":"yunshanlv","hex":"#15231B","rgb":[21,35,27],"cmyk":[91,60,76,83],"tier":"core","py":"yún shān lǜ"},{"name":"嫩菊绿","pinyin":"nenjulv","hex":"#F0F5E5","rgb":[240,245,229],"cmyk":[9,1,14,0],"tier":"core","py":"nèn jú lǜ"},{"name":"艾背绿","pinyin":"aibeilv","hex":"#DFECD5","rgb":[223,236,213],"cmyk":[20,1,23,0],"tier":"core","py":"ài bèi lǜ"},{"name":"嘉陵水绿","pinyin":"jialingshuilv","hex":"#ADD5A2","rgb":[173,213,162],"cmyk":[47,0,49,0],"tier":"core","py":"jiā líng shuǐ lǜ"},{"name":"玉髓绿","pinyin":"yusuilv","hex":"#41B349","rgb":[65,179,73],"cmyk":[89,0,96,0],"tier":"core","py":"yù suǐ lǜ"},{"name":"鲜绿","pinyin":"xianlv","hex":"#43B244","rgb":[67,178,68],"cmyk":[88,0,99,0],"tier":"core","py":"xiān lǜ"},{"name":"宝石绿","pinyin":"baoshilv","hex":"#41AE3C","rgb":[65,174,60],"cmyk":[90,0,100,0],"tier":"core","py":"bǎo shí lǜ"},{"name":"海沫绿","pinyin":"haimolyu","hex":"#E2E7BF","rgb":[226,231,191],"cmyk":[18,4,33,0],"tier":"core","py":"hǎi mò lǜ"},{"name":"姚黄","pinyin":"yaohuang","hex":"#D0DEAA","rgb":[208,222,170],"cmyk":[28,4,44,0],"tier":"core","py":"yáo huáng"},{"name":"橄榄石绿","pinyin":"ganlanshilv","hex":"#B2CF87","rgb":[178,207,135],"cmyk":[44,3,61,0],"tier":"core","py":"gǎn lǎn shí lǜ"},{"name":"水绿","pinyin":"shuilv","hex":"#8CC269","rgb":[140,194,105],"cmyk":[62,0,76,0],"tier":"core","py":"shuǐ lǜ"},{"name":"芦苇绿","pinyin":"luweilv","hex":"#B7D07A","rgb":[183,208,122],"cmyk":[42,3,67,0],"tier":"core","py":"lú wěi lǜ"},{"name":"槐花黄绿","pinyin":"huaihuahuanglv","hex":"#D2D97A","rgb":[210,217,122],"cmyk":[28,6,66,0],"tier":"core","py":"huái huā huáng lǜ"},{"name":"苹果绿","pinyin":"pingguolv","hex":"#BACF65","rgb":[186,207,101],"cmyk":[41,4,76,0],"tier":"core","py":"píng guǒ lǜ"},{"name":"芽绿","pinyin":"yalv","hex":"#96C24E","rgb":[150,194,78],"cmyk":[58,1,88,0],"tier":"core","py":"yá lǜ"},{"name":"蝶黄","pinyin":"diehuang","hex":"#E2D849","rgb":[226,216,73],"cmyk":[19,9,84,1],"tier":"core","py":"dié huáng"},{"name":"橄榄黄绿","pinyin":"ganlanhuanglv","hex":"#BEC936","rgb":[190,201,54],"cmyk":[38,8,94,1],"tier":"core","py":"gǎn lǎn huáng lǜ"},{"name":"鹦鹉绿","pinyin":"yingwulv","hex":"#5BAE23","rgb":[91,174,35],"cmyk":[81,0,100,0],"tier":"core","py":"yīng wǔ lǜ"},{"name":"油绿","pinyin":"youlv","hex":"#253D24","rgb":[37,61,36],"cmyk":[84,64,94,45],"tier":"core","py":"yóu lǜ"},{"name":"象牙白","pinyin":"xiangyabai","hex":"#FFFEF8","rgb":[255,254,248],"cmyk":[0,1,4,0],"tier":"core","py":"xiàng yá bái"},{"name":"汉白玉","pinyin":"hanbaiyu","hex":"#F8F4ED","rgb":[248,244,237],"cmyk":[3,5,8,0],"tier":"core","py":"hàn bái yù"},{"name":"雪白","pinyin":"xuebai","hex":"#FFFEF9","rgb":[255,254,249],"cmyk":[0,1,3,0],"tier":"core","py":"xuě bái"},{"name":"鱼肚白","pinyin":"yudubai","hex":"#F7F4ED","rgb":[247,244,237],"cmyk":[4,4,8,0],"tier":"core","py":"yú dù bái"},{"name":"珍珠灰","pinyin":"zhenzhuhui","hex":"#E4DFD7","rgb":[228,223,215],"cmyk":[12,12,16,0],"tier":"core","py":"zhēn zhū huī"},{"name":"浅灰","pinyin":"qianhui","hex":"#DAD4CB","rgb":[218,212,203],"cmyk":[16,15,20,1],"tier":"core","py":"qiǎn huī"},{"name":"铅灰","pinyin":"qianhui","hex":"#BBB5AC","rgb":[187,181,172],"cmyk":[28,5,30,5],"tier":"core","py":"qiān huī"},{"name":"中灰","pinyin":"zhonghui","hex":"#A49C93","rgb":[164,156,147],"cmyk":[35,33,38,4],"tier":"core","py":"zhōng huī"},{"name":"瓦灰","pinyin":"wahui","hex":"#867E76","rgb":[134,126,118],"cmyk":[42,40,43,23],"tier":"core","py":"wǎ huī"},{"name":"夜灰","pinyin":"yehui","hex":"#847C74","rgb":[132,124,116],"cmyk":[43,40,44,42],"tier":"core","py":"yè huī"},{"name":"雁灰","pinyin":"yanhui","hex":"#80766E","rgb":[128,118,110],"cmyk":[42,42,45,27],"tier":"core","py":"yàn huī"},{"name":"深灰","pinyin":"shenhui","hex":"#81776E","rgb":[129,119,110],"cmyk":[42,42,46,27],"tier":"core","py":"shēn huī"},{"name":"蓝翠竹","pinyin":"蓝翠竹","hex":"#4B8F8C","rgb":[75,143,140],"cmyk":[47,0,2,44],"tier":"extended","py":"lán cuì zhú"},{"name":"云青灰","pinyin":"云青灰","hex":"#8A9A9C","rgb":[138,154,156],"cmyk":[12,1,0,39],"tier":"extended","py":"yún qīng huī"},{"name":"黑","pinyin":"黑","hex":"#000000","rgb":[0,0,0],"cmyk":[0,0,0,100],"tier":"extended","py":"hēi"},{"name":"普鲁士蓝","pinyin":"普鲁士蓝","hex":"#003152","rgb":[0,49,82],"cmyk":[100,40,0,68],"tier":"extended","py":"pǔ lǔ shì lán"},{"name":"山岚","pinyin":"山岚","hex":"#B2C9B2","rgb":[178,201,178],"cmyk":[11,0,11,21],"tier":"extended","py":"shān lán"},{"name":"綟绶","pinyin":"綟绶","hex":"#6B8E23","rgb":[107,142,35],"cmyk":[25,0,75,44],"tier":"extended","py":"lì shòu"},{"name":"黛蓝","pinyin":"黛蓝","hex":"#2A3C5C","rgb":[42,60,92],"cmyk":[55,34,0,63],"tier":"extended","py":"dài lán"},{"name":"烟紫","pinyin":"烟紫","hex":"#704A70","rgb":[112,74,112],"cmyk":[0,34,0,56],"tier":"extended","py":"yān zǐ"},{"name":"暮山紫","pinyin":"暮山紫","hex":"#6E4D7E","rgb":[110,77,126],"cmyk":[13,39,0,51],"tier":"extended","py":"mù shān zǐ"},{"name":"月白天青","pinyin":"月白天青","hex":"#C6D7DB","rgb":[198,215,219],"cmyk":[10,2,0,14],"tier":"extended","py":"yuè bái tiān qīng"},{"name":"翠微","pinyin":"翠微","hex":"#3CB371","rgb":[60,179,113],"cmyk":[66,0,37,30],"tier":"extended","py":"cuì wēi"},{"name":"紫云","pinyin":"紫云","hex":"#A020F0","rgb":[160,32,240],"cmyk":[33,87,0,6],"tier":"extended","py":"zǐ yún"},{"name":"青霜","pinyin":"青霜","hex":"#4682B4","rgb":[70,130,180],"cmyk":[61,28,0,29],"tier":"extended","py":"qīng shuāng"},{"name":"梅子青","pinyin":"梅子青","hex":"#7BC092","rgb":[123,192,146],"cmyk":[36,0,24,25],"tier":"extended","py":"méi zi qīng"},{"name":"火焰红","pinyin":"火焰红","hex":"#F4512C","rgb":[244,81,44],"cmyk":[0,67,82,4],"tier":"extended","py":"huǒ yàn hóng"},{"name":"琥珀","pinyin":"琥珀","hex":"#CA6924","rgb":[202,105,36],"cmyk":[16,68,100,4],"tier":"extended","py":"hǔ pò"},{"name":"浅褐色","pinyin":"浅褐色","hex":"#D2B48C","rgb":[210,180,140],"cmyk":[0,14,33,18],"tier":"extended","py":"qiǎn hè sè"},{"name":"烟青","pinyin":"烟青","hex":"#708090","rgb":[112,128,144],"cmyk":[22,11,0,44],"tier":"extended","py":"yān qīng"},{"name":"苍碧","pinyin":"苍碧","hex":"#2A52BE","rgb":[42,82,190],"cmyk":[78,57,0,25],"tier":"extended","py":"cāng bì"},{"name":"月华","pinyin":"月华","hex":"#E0FFFF","rgb":[224,255,255],"cmyk":[12,0,0,0],"tier":"extended","py":"yuè huá"},{"name":"绫素白","pinyin":"绫素白","hex":"#F8F3E6","rgb":[248,243,230],"cmyk":[0,2,7,3],"tier":"extended","py":"líng sù bái"},{"name":"墨韵黑","pinyin":"墨韵黑","hex":"#2E2E2E","rgb":[46,46,46],"cmyk":[0,0,0,82],"tier":"extended","py":"mò yùn hēi"},{"name":"夜筵青","pinyin":"夜筵青","hex":"#1D3F5A","rgb":[29,63,90],"cmyk":[68,30,0,65],"tier":"extended","py":"yè yán qīng"},{"name":"霜白","pinyin":"霜白","hex":"#F2F3F4","rgb":[242,243,244],"cmyk":[1,0,0,4],"tier":"extended","py":"shuāng bái"},{"name":"秋香","pinyin":"秋香","hex":"#C3B787","rgb":[195,183,135],"cmyk":[0,6,31,24],"tier":"extended","py":"qiū xiāng"},{"name":"绯红","pinyin":"绯红","hex":"#E3256B","rgb":[227,37,107],"cmyk":[0,84,53,11],"tier":"extended","py":"fēi hóng"},{"name":"霞绯","pinyin":"霞绯","hex":"#FF6B6B","rgb":[255,107,107],"cmyk":[0,58,58,0],"tier":"extended","py":"xiá fēi"},{"name":"鸦青","pinyin":"鸦青","hex":"#424B50","rgb":[66,75,80],"cmyk":[18,6,0,69],"tier":"extended","py":"yā qīng"},{"name":"玄黑","pinyin":"玄黑","hex":"#0E100F","rgb":[14,16,15],"cmyk":[12,0,6,94],"tier":"extended","py":"xuán hēi"},{"name":"黛青","pinyin":"黛青","hex":"#2A475F","rgb":[42,71,95],"cmyk":[56,25,0,63],"tier":"extended","py":"dài qīng"},{"name":"缃绮","pinyin":"缃绮","hex":"#F8C471","rgb":[248,196,113],"cmyk":[0,21,54,3],"tier":"extended","py":"xiāng qǐ"},{"name":"烟褐","pinyin":"烟褐","hex":"#8B6D5C","rgb":[139,109,92],"cmyk":[0,22,34,45],"tier":"extended","py":"yān hè"},{"name":"柳苍","pinyin":"柳苍","hex":"#3E6A3D","rgb":[62,106,61],"cmyk":[41,0,42,58],"tier":"extended","py":"liǔ cāng"},{"name":"蟹壳青","pinyin":"蟹壳青","hex":"#86A1A7","rgb":[134,161,167],"cmyk":[20,4,0,35],"tier":"extended","py":"xiè ké qīng"},{"name":"雪青","pinyin":"雪青","hex":"#B0D8E8","rgb":[176,216,232],"cmyk":[24,7,0,9],"tier":"extended","py":"xuě qīng"},{"name":"云蓝","pinyin":"云蓝","hex":"#87CEEB","rgb":[135,206,235],"cmyk":[42,12,0,7],"tier":"extended","py":"yún lán"},{"name":"梅红","pinyin":"梅红","hex":"#B34B43","rgb":[179,75,67],"cmyk":[0,58,62,30],"tier":"extended","py":"méi hóng"},{"name":"柳绿","pinyin":"柳绿","hex":"#70C870","rgb":[112,200,112],"cmyk":[44,0,44,22],"tier":"extended","py":"liǔ lǜ"},{"name":"绀碧","pinyin":"绀碧","hex":"#4B6C8C","rgb":[75,108,140],"cmyk":[46,23,0,45],"tier":"extended","py":"gàn bì"},{"name":"月蓝","pinyin":"月蓝","hex":"#6B8E99","rgb":[107,142,153],"cmyk":[30,7,0,40],"tier":"extended","py":"yuè lán"},{"name":"霜蓝","pinyin":"霜蓝","hex":"#4A6FA6","rgb":[74,111,166],"cmyk":[55,33,0,35],"tier":"extended","py":"shuāng lán"},{"name":"松墨","pinyin":"松墨","hex":"#2E4B26","rgb":[46,75,38],"cmyk":[38,0,49,70],"tier":"extended","py":"sōng mò"},{"name":"竹青","pinyin":"竹青","hex":"#00A86B","rgb":[0,168,107],"cmyk":[100,0,36,34],"tier":"extended","py":"zhú qīng"},{"name":"湖蓝","pinyin":"湖蓝","hex":"#66B7D0","rgb":[102,183,208],"cmyk":[51,12,0,18],"tier":"extended","py":"hú lán"},{"name":"潆青","pinyin":"潆青","hex":"#6B8E9A","rgb":[107,142,154],"cmyk":[31,8,0,40],"tier":"extended","py":"yíng qīng"},{"name":"霜青","pinyin":"霜青","hex":"#7CB9A8","rgb":[124,185,168],"cmyk":[33,0,9,27],"tier":"extended","py":"shuāng qīng"},{"name":"烟萦紫","pinyin":"烟萦紫","hex":"#8A4B9C","rgb":[138,75,156],"cmyk":[12,52,0,39],"tier":"extended","py":"yān yíng zǐ"},{"name":"缥缃","pinyin":"缥缃","hex":"#A4C2A8","rgb":[164,194,168],"cmyk":[15,0,13,24],"tier":"extended","py":"piāo xiāng"},{"name":"露碧","pinyin":"露碧","hex":"#A0D8D8","rgb":[160,216,216],"cmyk":[25,0,0,15],"tier":"extended","py":"lù bì"},{"name":"绀青","pinyin":"绀青","hex":"#4F84FF","rgb":[79,132,255],"cmyk":[69,48,0,0],"tier":"extended","py":"gàn qīng"},{"name":"柳黄","pinyin":"柳黄","hex":"#C9E079","rgb":[201,224,121],"cmyk":[10,0,46,12],"tier":"extended","py":"liǔ huáng"},{"name":"槐黄","pinyin":"槐黄","hex":"#D8C37C","rgb":[216,195,124],"cmyk":[0,10,43,15],"tier":"extended","py":"huái huáng"},{"name":"缥色","pinyin":"缥色","hex":"#A8C9E4","rgb":[168,201,228],"cmyk":[26,12,0,11],"tier":"extended","py":"piāo sè"},{"name":"松花","pinyin":"松花","hex":"#B6D7A8","rgb":[182,215,168],"cmyk":[15,0,22,16],"tier":"extended","py":"sōng huā"},{"name":"缥碧","pinyin":"缥碧","hex":"#7AB9C1","rgb":[122,185,193],"cmyk":[37,4,0,24],"tier":"extended","py":"piāo bì"},{"name":"荷绿","pinyin":"荷绿","hex":"#4A7856","rgb":[74,120,86],"cmyk":[38,0,28,53],"tier":"extended","py":"hé lǜ"},{"name":"檀褐","pinyin":"檀褐","hex":"#8E443D","rgb":[142,68,61],"cmyk":[0,52,57,44],"tier":"extended","py":"tán hè"},{"name":"月魄","pinyin":"月魄","hex":"#E0E7EF","rgb":[224,231,239],"cmyk":[6,3,0,6],"tier":"extended","py":"yuè pò"},{"name":"滢蓝","pinyin":"滢蓝","hex":"#8EC4E9","rgb":[142,196,233],"cmyk":[39,16,0,9],"tier":"extended","py":"yíng lán"},{"name":"湖绿","pinyin":"湖绿","hex":"#70C8A4","rgb":[112,200,164],"cmyk":[44,0,18,22],"tier":"extended","py":"hú lǜ"},{"name":"枫丹","pinyin":"枫丹","hex":"#C92B27","rgb":[201,43,39],"cmyk":[0,79,80,21],"tier":"extended","py":"fēng dān"},{"name":"雾绡","pinyin":"雾绡","hex":"#CDE8F9","rgb":[205,232,249],"cmyk":[18,7,0,2],"tier":"extended","py":"wù xiāo"},{"name":"樱粉","pinyin":"樱粉","hex":"#F7B7C5","rgb":[247,183,197],"cmyk":[0,26,20,4],"tier":"extended","py":"yīng fěn"},{"name":"霜紫","pinyin":"霜紫","hex":"#B8A5D2","rgb":[184,165,210],"cmyk":[12,21,0,18],"tier":"extended","py":"shuāng zǐ"},{"name":"缥青","pinyin":"缥青","hex":"#2B5F7C","rgb":[43,95,124],"cmyk":[65,23,0,51],"tier":"extended","py":"piāo qīng"},{"name":"瑶碧","pinyin":"瑶碧","hex":"#4B9CD3","rgb":[75,156,211],"cmyk":[64,26,0,17],"tier":"extended","py":"yáo bì"},{"name":"墨玉","pinyin":"墨玉","hex":"#2E4B3A","rgb":[46,75,58],"cmyk":[38,0,23,71],"tier":"extended","py":"mò yù"},{"name":"莹翠","pinyin":"莹翠","hex":"#3EB489","rgb":[62,180,137],"cmyk":[65,0,24,29],"tier":"extended","py":"yíng cuì"},{"name":"茜色","pinyin":"茜色","hex":"#FF4D4D","rgb":[255,77,77],"cmyk":[0,70,70,0],"tier":"extended","py":"qiàn sè"},{"name":"鹅黄","pinyin":"鹅黄","hex":"#F2C867","rgb":[242,200,103],"cmyk":[5,25,65,0],"tier":"extended","py":"é huáng"},{"name":"霜华","pinyin":"霜华","hex":"#D0E7F9","rgb":[208,231,249],"cmyk":[16,7,0,2],"tier":"extended","py":"shuāng huá"},{"name":"粉色","pinyin":"粉色","hex":"#FADADD","rgb":[250,218,221],"cmyk":[0,13,12,2],"tier":"extended","py":"fěn sè"},{"name":"天青","pinyin":"天青","hex":"#6C9BCA","rgb":[108,155,202],"cmyk":[46,23,0,20],"tier":"extended","py":"tiān qīng"},{"name":"天水碧","pinyin":"天水碧","hex":"#AED9D4","rgb":[174,217,212],"cmyk":[20,0,2,15],"tier":"extended","py":"tiān shuǐ bì"},{"name":"檀色","pinyin":"檀色","hex":"#A65F2E","rgb":[166,95,46],"cmyk":[0,43,72,35],"tier":"extended","py":"tán sè"},{"name":"霜色","pinyin":"霜色","hex":"#E8F4F8","rgb":[232,244,248],"cmyk":[7,2,0,2],"tier":"extended","py":"shuāng sè"},{"name":"橙色","pinyin":"橙色","hex":"#FF8C00","rgb":[255,140,0],"cmyk":[0,45,100,0],"tier":"extended","py":"chéng sè"},{"name":"奶橙色","pinyin":"奶橙色","hex":"#FFD8B3","rgb":[255,216,179],"cmyk":[0,15,30,0],"tier":"extended","py":"nǎi chéng sè"},{"name":"黛绿","pinyin":"黛绿","hex":"#3B7A57","rgb":[59,122,87],"cmyk":[52,0,29,52],"tier":"extended","py":"dài lǜ"},{"name":"勃艮第红","pinyin":"勃艮第红","hex":"#6D0B1E","rgb":[109,11,30],"cmyk":[0,90,73,57],"tier":"extended","py":"bó gěn dì hóng"},{"name":"朱砂红","pinyin":"朱砂红","hex":"#D92121","rgb":[217,33,33],"cmyk":[0,85,85,15],"tier":"extended","py":"zhū shā hóng"},{"name":"朱墙","pinyin":"朱墙","hex":"#C41E3A","rgb":[196,30,58],"cmyk":[0,85,71,23],"tier":"extended","py":"zhū qiáng"},{"name":"东方既白","pinyin":"东方既白","hex":"#E6F2FF","rgb":[230,242,255],"cmyk":[10,5,0,0],"tier":"extended","py":"dōng fāng jì bái"},{"name":"藕丝","pinyin":"藕丝","hex":"#D8B0C8","rgb":[216,176,200],"cmyk":[0,19,7,15],"tier":"extended","py":"ǒu sī"},{"name":"奶黄色","pinyin":"奶黄色","hex":"#F9E4A5","rgb":[249,228,165],"cmyk":[0,8,34,2],"tier":"extended","py":"nǎi huáng sè"},{"name":"浅栗棕","pinyin":"浅栗棕","hex":"#C8A58E","rgb":[200,165,142],"cmyk":[0,17,29,22],"tier":"extended","py":"qiǎn lì zōng"},{"name":"浅绛","pinyin":"浅绛","hex":"#D9A594","rgb":[217,165,148],"cmyk":[0,24,32,15],"tier":"extended","py":"qiǎn jiàng"},{"name":"缁","pinyin":"缁","hex":"#2C2C2C","rgb":[44,44,44],"cmyk":[0,0,0,83],"tier":"extended","py":"zī"},{"name":"緅","pinyin":"緅","hex":"#5C4A43","rgb":[92,74,67],"cmyk":[0,19,27,64],"tier":"extended","py":"zōu"},{"name":"缊","pinyin":"缊","hex":"#C79A6A","rgb":[199,154,106],"cmyk":[0,23,47,22],"tier":"extended","py":"yūn"},{"name":"青组缨","pinyin":"青组缨","hex":"#3B7C7F","rgb":[59,124,127],"cmyk":[53,2,0,50],"tier":"extended","py":"qīng zǔ yīng"},{"name":"爵弁","pinyin":"爵弁","hex":"#6B3E3C","rgb":[107,62,60],"cmyk":[0,42,44,58],"tier":"extended","py":"jué biàn"},{"name":"玄色","pinyin":"玄色","hex":"#1A1A1A","rgb":[26,26,26],"cmyk":[0,0,0,90],"tier":"extended","py":"xuán sè"},{"name":"黛紫","pinyin":"黛紫","hex":"#5D3A6F","rgb":[93,58,111],"cmyk":[16,47,0,56],"tier":"extended","py":"dài zǐ"},{"name":"浅肤色","pinyin":"浅肤色","hex":"#EBCDA8","rgb":[235,205,168],"cmyk":[0,13,28,8],"tier":"extended","py":"qiǎn fū sè"},{"name":"海棠","pinyin":"海棠","hex":"#FF6F61","rgb":[255,111,97],"cmyk":[0,56,58,0],"tier":"extended","py":"hǎi táng"},{"name":"黛青山","pinyin":"黛青山","hex":"#2E5A6F","rgb":[46,90,111],"cmyk":[59,19,0,56],"tier":"extended","py":"dài qīng shān"},{"name":"银红","pinyin":"银红","hex":"#C74A4D","rgb":[199,74,77],"cmyk":[0,63,61,22],"tier":"extended","py":"yín hóng"},{"name":"蓝色","pinyin":"蓝色","hex":"#4A8DDA","rgb":[74,141,218],"cmyk":[66,35,0,15],"tier":"extended","py":"lán sè"},{"name":"绛紫","pinyin":"绛紫","hex":"#8E354A","rgb":[142,53,74],"cmyk":[0,63,48,44],"tier":"extended","py":"jiàng zǐ"},{"name":"醋","pinyin":"醋","hex":"#8A3A3A","rgb":[138,58,58],"cmyk":[0,58,58,46],"tier":"extended","py":"cù"},{"name":"玄青","pinyin":"玄青","hex":"#2B3A4F","rgb":[43,58,79],"cmyk":[45,27,0,69],"tier":"extended","py":"xuán qīng"},{"name":"霜叶红","pinyin":"霜叶红","hex":"#C73B44","rgb":[199,59,68],"cmyk":[0,70,66,22],"tier":"extended","py":"shuāng yè hóng"},{"name":"竹月","pinyin":"竹月","hex":"#BCE5D6","rgb":[188,229,214],"cmyk":[18,0,7,10],"tier":"extended","py":"zhú yuè"},{"name":"银褐","pinyin":"银褐","hex":"#A88A6F","rgb":[168,138,111],"cmyk":[0,18,34,34],"tier":"extended","py":"yín hè"},{"name":"荞麦","pinyin":"荞麦","hex":"#D2B89A","rgb":[210,184,154],"cmyk":[0,12,27,18],"tier":"extended","py":"qiáo mài"},{"name":"茶粉绿","pinyin":"茶粉绿","hex":"#B8C7A0","rgb":[184,199,160],"cmyk":[8,0,20,22],"tier":"extended","py":"chá fěn lǜ"},{"name":"长春花蓝","pinyin":"长春花蓝","hex":"#7EC0EE","rgb":[126,192,238],"cmyk":[47,19,0,7],"tier":"extended","py":"cháng chūn huā lán"},{"name":"青骊","pinyin":"青骊","hex":"#2E3439","rgb":[46,52,57],"cmyk":[19,9,0,78],"tier":"extended","py":"qīng lí"},{"name":"荞麦棕","pinyin":"荞麦棕","hex":"#8B6D47","rgb":[139,109,71],"cmyk":[0,22,49,45],"tier":"extended","py":"qiáo mài zōng"},{"name":"纯衣","pinyin":"纯衣","hex":"#F5F3E9","rgb":[245,243,233],"cmyk":[0,1,5,4],"tier":"extended","py":"chún yī"},{"name":"緇","pinyin":"緇","hex":"#3B3131","rgb":[59,49,49],"cmyk":[0,17,17,77],"tier":"extended","py":"zī"},{"name":"纁裳","pinyin":"纁裳","hex":"#D46A6A","rgb":[212,106,106],"cmyk":[0,50,50,17],"tier":"extended","py":"xūn shang"},{"name":"韎韐","pinyin":"韎韐","hex":"#A5441B","rgb":[165,68,27],"cmyk":[0,59,84,35],"tier":"extended","py":"mèi gé"},{"name":"纁屦","pinyin":"纁屦","hex":"#D47A5E","rgb":[212,122,94],"cmyk":[0,42,56,17],"tier":"extended","py":"xūn jù"},{"name":"皮弁","pinyin":"皮弁","hex":"#8B5D33","rgb":[139,93,51],"cmyk":[0,33,63,45],"tier":"extended","py":"pí biàn"},{"name":"素衣","pinyin":"素衣","hex":"#F2F0E6","rgb":[242,240,230],"cmyk":[0,1,5,5],"tier":"extended","py":"sù yī"},{"name":"素积","pinyin":"素积","hex":"#D2C8BC","rgb":[210,200,188],"cmyk":[0,5,10,17],"tier":"extended","py":"sù jī"},{"name":"缁带","pinyin":"缁带","hex":"#2E2A2D","rgb":[46,42,45],"cmyk":[0,8,2,82],"tier":"extended","py":"zī dài"},{"name":"素鞸","pinyin":"素鞸","hex":"#D6C9B8","rgb":[214,201,184],"cmyk":[0,6,14,16],"tier":"extended","py":"sù bì"},{"name":"白屦","pinyin":"白屦","hex":"#F5F3E6","rgb":[245,243,230],"cmyk":[0,1,6,4],"tier":"extended","py":"bái jù"},{"name":"缁絇繶纯","pinyin":"缁絇繶纯","hex":"#2E2014","rgb":[46,32,20],"cmyk":[0,30,57,82],"tier":"extended","py":"zī qú yì chún"},{"name":"黄裳","pinyin":"黄裳","hex":"#F5D87E","rgb":[245,216,126],"cmyk":[0,0,0,0],"tier":"extended","py":"huáng shang"},{"name":"青絇繶纯","pinyin":"青絇繶纯","hex":"#3B7A5D","rgb":[59,122,93],"cmyk":[0,0,0,0],"tier":"extended","py":"qīng qú yì chún"},{"name":"浅灰蓝","pinyin":"浅灰蓝","hex":"#C2D1E0","rgb":[194,209,224],"cmyk":[13,7,0,12],"tier":"extended","py":"qiǎn huī lán"},{"name":"官绿","pinyin":"官绿","hex":"#7AA35A","rgb":[122,163,90],"cmyk":[25,0,45,36],"tier":"extended","py":"guān lǜ"},{"name":"明黄","pinyin":"明黄","hex":"#FFD700","rgb":[255,215,0],"cmyk":[0,16,100,0],"tier":"extended","py":"míng huáng"},{"name":"玉青","pinyin":"玉青","hex":"#4A9D9C","rgb":[74,157,156],"cmyk":[53,0,1,38],"tier":"extended","py":"yù qīng"},{"name":"暖灰","pinyin":"暖灰","hex":"#B7A8A5","rgb":[183,168,165],"cmyk":[0,8,10,28],"tier":"extended","py":"nuǎn huī"},{"name":"墨色","pinyin":"墨色","hex":"#1D1B1C","rgb":[29,27,28],"cmyk":[0,6,3,88],"tier":"extended","py":"mò sè"},{"name":"宝蓝","pinyin":"宝蓝","hex":"#1A3E72","rgb":[26,62,114],"cmyk":[77,46,0,55],"tier":"extended","py":"bǎo lán"},{"name":"帝王紫","pinyin":"帝王紫","hex":"#7B3F61","rgb":[123,63,97],"cmyk":[0,49,21,52],"tier":"extended","py":"dì wáng zǐ"},{"name":"暗金","pinyin":"暗金","hex":"#9C8B4D","rgb":[156,139,77],"cmyk":[0,11,51,39],"tier":"extended","py":"àn jīn"},{"name":"灰橙色","pinyin":"灰橙色","hex":"#C48A69","rgb":[196,138,105],"cmyk":[0,30,46,23],"tier":"extended","py":"huī chéng sè"},{"name":"茜红","pinyin":"茜红","hex":"#C70039","rgb":[199,0,57],"cmyk":[0,100,71,22],"tier":"extended","py":"qiàn hóng"},{"name":"烟蓝","pinyin":"烟蓝","hex":"#7BA4B8","rgb":[123,164,184],"cmyk":[33,11,0,28],"tier":"extended","py":"yān lán"},{"name":"落霞","pinyin":"落霞","hex":"#FA7C5E","rgb":[250,124,94],"cmyk":[0,50,62,2],"tier":"extended","py":"luò xiá"},{"name":"纁色","pinyin":"纁色","hex":"#D46D3A","rgb":[212,109,58],"cmyk":[0,48,73,17],"tier":"extended","py":"xūn sè"},{"name":"緅色","pinyin":"緅色","hex":"#5C4033","rgb":[92,64,51],"cmyk":[0,30,44,64],"tier":"extended","py":"zōu sè"},{"name":"雾霾蓝","pinyin":"雾霾蓝","hex":"#7BA0A5","rgb":[123,160,165],"cmyk":[26,3,0,35],"tier":"extended","py":"wù mái lán"},{"name":"浅薄荷绿","pinyin":"浅薄荷绿","hex":"#B2F0D9","rgb":[178,240,217],"cmyk":[26,0,10,6],"tier":"extended","py":"qiǎn bó hé lǜ"},{"name":"丁香紫","pinyin":"丁香紫","hex":"#C8A2C8","rgb":[200,162,200],"cmyk":[0,19,0,22],"tier":"extended","py":"dīng xiāng zǐ"},{"name":"烟粉","pinyin":"烟粉","hex":"#E4B5C4","rgb":[228,181,196],"cmyk":[0,21,14,10],"tier":"extended","py":"yān fěn"},{"name":"灰粉","pinyin":"灰粉","hex":"#D8B0B0","rgb":[216,176,176],"cmyk":[0,19,19,15],"tier":"extended","py":"huī fěn"},{"name":"棉花糖白","pinyin":"棉花糖白","hex":"#FFF8F0","rgb":[255,248,240],"cmyk":[0,3,6,0],"tier":"extended","py":"mián huā táng bái"},{"name":"金棕","pinyin":"金棕","hex":"#B8860B","rgb":[184,134,11],"cmyk":[0,27,94,28],"tier":"extended","py":"jīn zōng"},{"name":"复方甘草","pinyin":"复方甘草","hex":"#8B6E4F","rgb":[139,110,79],"cmyk":[0,21,43,45],"tier":"extended","py":"fù fāng gān cǎo"},{"name":"天际灰","pinyin":"天际灰","hex":"#C8D3D7","rgb":[200,211,215],"cmyk":[7,2,0,16],"tier":"extended","py":"tiān jì huī"},{"name":"藕粉","pinyin":"藕粉","hex":"#FEDBE1","rgb":[254,219,225],"cmyk":[0,14,11,0],"tier":"extended","py":"ǒu fěn"},{"name":"紫藤萝","pinyin":"紫藤萝","hex":"#9B8AE8","rgb":[155,138,232],"cmyk":[33,40,0,9],"tier":"extended","py":"zǐ téng luó"},{"name":"浅紫藤萝","pinyin":"浅紫藤萝","hex":"#D1B3FF","rgb":[209,179,255],"cmyk":[18,30,0,0],"tier":"extended","py":"qiǎn zǐ téng luó"},{"name":"粉紫藤萝","pinyin":"粉紫藤萝","hex":"#D8B0D8","rgb":[216,176,216],"cmyk":[0,19,0,15],"tier":"extended","py":"fěn zǐ téng luó"},{"name":"白雪藤","pinyin":"白雪藤","hex":"#E8F4F0","rgb":[232,244,240],"cmyk":[5,0,2,4],"tier":"extended","py":"bái xuě téng"},{"name":"凝脂莲青","pinyin":"凝脂莲青","hex":"#C6E3E1","rgb":[198,227,225],"cmyk":[13,0,1,11],"tier":"extended","py":"níng zhī lián qīng"},{"name":"焦绿","pinyin":"焦绿","hex":"#3B5F3A","rgb":[59,95,58],"cmyk":[38,0,39,63],"tier":"extended","py":"jiāo lǜ"},{"name":"奶油白","pinyin":"奶油白","hex":"#FFF8E7","rgb":[255,248,231],"cmyk":[0,3,9,0],"tier":"extended","py":"nǎi yóu bái"},{"name":"浅豆绿","pinyin":"浅豆绿","hex":"#B2C8A0","rgb":[178,200,160],"cmyk":[11,0,20,22],"tier":"extended","py":"qiǎn dòu lǜ"},{"name":"茉莉白","pinyin":"茉莉白","hex":"#F8F4E9","rgb":[248,244,233],"cmyk":[0,1,6,3],"tier":"extended","py":"mò lì bái"},{"name":"芝麻黑","pinyin":"芝麻黑","hex":"#2E292B","rgb":[46,41,43],"cmyk":[0,11,7,82],"tier":"extended","py":"zhī má hēi"},{"name":"流黄","pinyin":"流黄","hex":"#D4A017","rgb":[212,160,23],"cmyk":[0,24,89,17],"tier":"extended","py":"liú huáng"},{"name":"柠檬绿","pinyin":"柠檬绿","hex":"#CCFF00","rgb":[204,255,0],"cmyk":[20,0,100,0],"tier":"extended","py":"níng méng lǜ"},{"name":"青绿","pinyin":"青绿","hex":"#2E8B57","rgb":[46,139,87],"cmyk":[0,0,0,0],"tier":"extended","py":"qīng lǜ"},{"name":"木色","pinyin":"木色","hex":"#8B4513","rgb":[139,69,19],"cmyk":[0,50,86,45],"tier":"extended","py":"mù sè"},{"name":"高级灰","pinyin":"高级灰","hex":"#9C9CA4","rgb":[156,156,164],"cmyk":[5,5,0,36],"tier":"extended","py":"gāo jí huī"},{"name":"云峰灰","pinyin":"云峰灰","hex":"#C1C8D6","rgb":[193,200,214],"cmyk":[10,7,0,16],"tier":"extended","py":"yún fēng huī"},{"name":"檀香紫","pinyin":"檀香紫","hex":"#8A6E8B","rgb":[138,110,139],"cmyk":[0,21,0,45],"tier":"extended","py":"tán xiāng zǐ"},{"name":"松烟墨","pinyin":"松烟墨","hex":"#3B3A3E","rgb":[59,58,62],"cmyk":[4,6,0,75],"tier":"extended","py":"sōng yān mò"},{"name":"杏子","pinyin":"杏子","hex":"#FDDA9F","rgb":[253,218,159],"cmyk":[0,14,37,1],"tier":"extended","py":"xìng zi"},{"name":"霁蓝","pinyin":"霁蓝","hex":"#1E5A8F","rgb":[30,90,143],"cmyk":[79,37,0,44],"tier":"extended","py":"jì lán"},{"name":"靛蓝","pinyin":"靛蓝","hex":"#4B0082","rgb":[75,0,130],"cmyk":[42,100,0,49],"tier":"extended","py":"diàn lán"},{"name":"玫红色","pinyin":"玫红色","hex":"#FF007F","rgb":[255,0,127],"cmyk":[0,100,50,0],"tier":"extended","py":"méi hóng sè"},{"name":"新绿","pinyin":"新绿","hex":"#6CC788","rgb":[108,199,136],"cmyk":[46,0,32,22],"tier":"extended","py":"xīn lǜ"},{"name":"杏子灰","pinyin":"杏子灰","hex":"#D9CBB8","rgb":[217,203,184],"cmyk":[0,6,15,15],"tier":"extended","py":"xìng zi huī"},{"name":"玉色","pinyin":"玉色","hex":"#F0F8FF","rgb":[240,248,255],"cmyk":[6,3,0,0],"tier":"extended","py":"yù sè"},{"name":"霜地","pinyin":"霜地","hex":"#E2F0CB","rgb":[226,240,203],"cmyk":[6,0,15,6],"tier":"extended","py":"shuāng dì"},{"name":"黛绿色","pinyin":"黛绿色","hex":"#3AB08C","rgb":[58,176,140],"cmyk":[67,0,20,31],"tier":"extended","py":"dài lǜ sè"},{"name":"茜裙","pinyin":"茜裙","hex":"#C75A6B","rgb":[199,90,107],"cmyk":[0,55,46,22],"tier":"extended","py":"qiàn qún"},{"name":"黛色","pinyin":"黛色","hex":"#3B4F5C","rgb":[59,79,92],"cmyk":[36,14,0,64],"tier":"extended","py":"dài sè"},{"name":"松花绿","pinyin":"松花绿","hex":"#A0D6B4","rgb":[160,214,180],"cmyk":[25,0,16,16],"tier":"extended","py":"sōng huā lǜ"},{"name":"灰色","pinyin":"灰色","hex":"#8A8A8A","rgb":[138,138,138],"cmyk":[0,0,0,46],"tier":"extended","py":"huī sè"},{"name":"白色","pinyin":"白色","hex":"#F8F8F8","rgb":[248,248,248],"cmyk":[0,0,0,3],"tier":"extended","py":"bái sè"},{"name":"马尔斯绿","pinyin":"马尔斯绿","hex":"#3A5F4B","rgb":[58,95,75],"cmyk":[39,0,21,63],"tier":"extended","py":"mǎ ěr sī lǜ"},{"name":"藕丝秋半","pinyin":"藕丝秋半","hex":"#D9C6B0","rgb":[217,198,176],"cmyk":[0,9,19,15],"tier":"extended","py":"ǒu sī qiū bàn"},{"name":"浅蓝","pinyin":"浅蓝","hex":"#B0D4E3","rgb":[176,212,227],"cmyk":[23,7,0,11],"tier":"extended","py":"qiǎn lán"},{"name":"湘蓝","pinyin":"湘蓝","hex":"#4A76A8","rgb":[74,118,168],"cmyk":[56,30,0,34],"tier":"extended","py":"xiāng lán"},{"name":"荔色","pinyin":"荔色","hex":"#F57C00","rgb":[245,124,0],"cmyk":[0,49,100,4],"tier":"extended","py":"lì sè"},{"name":"鸦青色","pinyin":"鸦青色","hex":"#2F4F4F","rgb":[47,79,79],"cmyk":[40,0,0,69],"tier":"extended","py":"yā qīng sè"},{"name":"杏粉","pinyin":"杏粉","hex":"#F0D9D0","rgb":[240,217,208],"cmyk":[0,10,13,6],"tier":"extended","py":"xìng fěn"},{"name":"浅杏粉","pinyin":"浅杏粉","hex":"#F5E6E0","rgb":[245,230,224],"cmyk":[0,6,9,4],"tier":"extended","py":"qiǎn xìng fěn"},{"name":"米白","pinyin":"米白","hex":"#F5F0E6","rgb":[245,240,230],"cmyk":[0,2,6,4],"tier":"extended","py":"mǐ bái"},{"name":"梨花白","pinyin":"梨花白","hex":"#F8F5F0","rgb":[248,245,240],"cmyk":[0,1,3,3],"tier":"extended","py":"lí huā bái"},{"name":"荠麦绿","pinyin":"荠麦绿","hex":"#8DB67A","rgb":[141,182,122],"cmyk":[23,0,33,29],"tier":"extended","py":"jì mài lǜ"},{"name":"蓼蓝青","pinyin":"蓼蓝青","hex":"#2E5A88","rgb":[46,90,136],"cmyk":[66,34,0,47],"tier":"extended","py":"liǎo lán qīng"},{"name":"胭脂泪","pinyin":"胭脂泪","hex":"#9D4E5C","rgb":[157,78,92],"cmyk":[0,50,41,38],"tier":"extended","py":"yān zhī lèi"},{"name":"藕荷色","pinyin":"藕荷色","hex":"#B5A0C2","rgb":[181,160,194],"cmyk":[15,25,0,24],"tier":"extended","py":"ǒu hé sè"},{"name":"杏子阴","pinyin":"杏子阴","hex":"#B8A996","rgb":[184,169,150],"cmyk":[0,8,18,28],"tier":"extended","py":"xìng zi yīn"},{"name":"浅苋菜紫","pinyin":"浅苋菜紫","hex":"#D8BFD8","rgb":[216,191,216],"cmyk":[0,12,0,15],"tier":"extended","py":"qiǎn xiàn cài zǐ"},{"name":"社红配","pinyin":"社红配","hex":"#C83737","rgb":[200,55,55],"cmyk":[0,72,72,22],"tier":"extended","py":"shè hóng pèi"},{"name":"猩红","pinyin":"猩红","hex":"#BC1E46","rgb":[188,30,70],"cmyk":[0,84,63,26],"tier":"extended","py":"xīng hóng"},{"name":"莺儿","pinyin":"莺儿","hex":"#A8D865","rgb":[168,216,101],"cmyk":[22,0,53,15],"tier":"extended","py":"yīng ér"},{"name":"青蓝","pinyin":"青蓝","hex":"#2A5C82","rgb":[42,92,130],"cmyk":[68,29,0,49],"tier":"extended","py":"qīng lán"},{"name":"苍筤","pinyin":"苍筤","hex":"#2E5D4A","rgb":[46,93,74],"cmyk":[51,0,20,64],"tier":"extended","py":"cāng láng"},{"name":"汉绣绿","pinyin":"汉绣绿","hex":"#2E7D32","rgb":[46,125,50],"cmyk":[63,0,60,51],"tier":"extended","py":"hàn xiù lǜ"},{"name":"汉绣红","pinyin":"汉绣红","hex":"#9E2F2F","rgb":[158,47,47],"cmyk":[0,70,70,38],"tier":"extended","py":"hàn xiù hóng"},{"name":"藕丝秋","pinyin":"藕丝秋","hex":"#D9C6B3","rgb":[217,198,179],"cmyk":[0,9,18,15],"tier":"extended","py":"ǒu sī qiū"},{"name":"墨绿","pinyin":"墨绿","hex":"#1A3B2E","rgb":[26,59,46],"cmyk":[82,0,22,77],"tier":"extended","py":"mò lǜ"},{"name":"荼蘼白","pinyin":"荼蘼白","hex":"#F8F4F0","rgb":[248,244,240],"cmyk":[0,2,4,3],"tier":"extended","py":"tú mí bái"},{"name":"石青","pinyin":"石青","hex":"#2E5D8C","rgb":[46,93,140],"cmyk":[67,34,0,45],"tier":"extended","py":"shí qīng"},{"name":"鎏金","pinyin":"鎏金","hex":"#D4AF37","rgb":[212,175,55],"cmyk":[0,17,74,17],"tier":"extended","py":"liú jīn"},{"name":"墨黑","pinyin":"墨黑","hex":"#0F1A20","rgb":[15,26,32],"cmyk":[53,19,0,87],"tier":"extended","py":"mò hēi"},{"name":"藕丝秋色","pinyin":"藕丝秋色","hex":"#DCC6B5","rgb":[220,198,181],"cmyk":[0,10,18,14],"tier":"extended","py":"ǒu sī qiū sè"},{"name":"胭脂晕","pinyin":"胭脂晕","hex":"#C94A5E","rgb":[201,74,94],"cmyk":[0,63,53,21],"tier":"extended","py":"yān zhī yūn"},{"name":"鸦黄","pinyin":"鸦黄","hex":"#E6C24D","rgb":[230,194,77],"cmyk":[0,16,67,10],"tier":"extended","py":"yā huáng"},{"name":"翠青","pinyin":"翠青","hex":"#2AAE6F","rgb":[42,174,111],"cmyk":[76,0,36,32],"tier":"extended","py":"cuì qīng"},{"name":"青黛","pinyin":"青黛","hex":"#1A3A5F","rgb":[26,58,95],"cmyk":[73,39,0,63],"tier":"extended","py":"qīng dài"},{"name":"深绿","pinyin":"深绿","hex":"#0D5E3A","rgb":[13,94,58],"cmyk":[86,0,38,63],"tier":"extended","py":"shēn lǜ"},{"name":"檀心","pinyin":"檀心","hex":"#8C5E53","rgb":[140,94,83],"cmyk":[0,33,41,45],"tier":"extended","py":"tán xīn"},{"name":"绛缨","pinyin":"绛缨","hex":"#9E3B3B","rgb":[158,59,59],"cmyk":[0,63,63,38],"tier":"extended","py":"jiàng yīng"},{"name":"黄棕色","pinyin":"黄棕色","hex":"#C19A6B","rgb":[193,154,107],"cmyk":[0,20,44,24],"tier":"extended","py":"huáng zōng sè"},{"name":"藕色","pinyin":"藕色","hex":"#D9C7B8","rgb":[217,199,184],"cmyk":[0,8,15,15],"tier":"extended","py":"ǒu sè"},{"name":"石榴裙","pinyin":"石榴裙","hex":"#E63946","rgb":[230,57,70],"cmyk":[0,75,69,10],"tier":"extended","py":"shí liú qún"},{"name":"烟雨青","pinyin":"烟雨青","hex":"#6A8D8C","rgb":[106,141,140],"cmyk":[25,0,1,45],"tier":"extended","py":"yān yǔ qīng"},{"name":"墨蓝","pinyin":"墨蓝","hex":"#1E2D4C","rgb":[30,45,76],"cmyk":[61,41,0,70],"tier":"extended","py":"mò lán"},{"name":"沙色","pinyin":"沙色","hex":"#D9C7A9","rgb":[217,199,169],"cmyk":[0,8,22,15],"tier":"extended","py":"shā sè"},{"name":"薰衣草紫","pinyin":"薰衣草紫","hex":"#B57EDC","rgb":[181,126,220],"cmyk":[18,43,0,14],"tier":"extended","py":"xūn yī cǎo zǐ"},{"name":"苍葭","pinyin":"苍葭","hex":"#6E8B7D","rgb":[110,139,125],"cmyk":[21,0,10,45],"tier":"extended","py":"cāng jiā"},{"name":"缃叶","pinyin":"缃叶","hex":"#F0E68C","rgb":[240,230,140],"cmyk":[0,4,42,6],"tier":"extended","py":"xiāng yè"},{"name":"碧落","pinyin":"碧落","hex":"#4A90E2","rgb":[74,144,226],"cmyk":[67,36,0,11],"tier":"extended","py":"bì luò"},{"name":"松绿","pinyin":"松绿","hex":"#4A6741","rgb":[74,103,65],"cmyk":[28,0,37,60],"tier":"extended","py":"sōng lǜ"},{"name":"簕杜鹃紫","pinyin":"簕杜鹃紫","hex":"#6A3A9E","rgb":[106,58,158],"cmyk":[33,63,0,38],"tier":"extended","py":"lè dù juān zǐ"},{"name":"灼华","pinyin":"灼华","hex":"#FF5C7F","rgb":[255,92,127],"cmyk":[0,64,50,0],"tier":"extended","py":"zhuó huá"},{"name":"星黑","pinyin":"星黑","hex":"#0B1026","rgb":[11,16,38],"cmyk":[71,58,0,85],"tier":"extended","py":"xīng hēi"},{"name":"胭脂","pinyin":"胭脂","hex":"#9D2933","rgb":[157,41,51],"cmyk":[0,74,68,38],"tier":"extended","py":"yān zhī"},{"name":"雾澜","pinyin":"雾澜","hex":"#9BAFBE","rgb":[155,175,190],"cmyk":[18,8,0,25],"tier":"extended","py":"wù lán"}];
  var JP = [{"index":1,"name":"撫子","romaji":"NADESHIKO","hex":"#DC9FB4","rgb":[220,159,180],"cmyk":[2,43,3,0],"py":"fǔ zi"},{"index":2,"name":"紅梅","romaji":"KOHBAI","hex":"#E16B8C","rgb":[225,107,140],"cmyk":[0,73,24,0],"py":"hóng méi"},{"index":3,"name":"蘇芳","romaji":"SUOH","hex":"#8E354A","rgb":[142,53,74],"cmyk":[51,93,58,10],"py":"sū fāng"},{"index":4,"name":"退紅","romaji":"TAIKOH","hex":"#F8C3CD","rgb":[248,195,205],"cmyk":[0,31,9,0],"py":"tuì hóng"},{"index":5,"name":"一斥染","romaji":"IKKONZOME","hex":"#F4A7B9","rgb":[244,167,185],"cmyk":[0,48,15,0],"py":"yī chì rǎn"},{"index":6,"name":"桑染","romaji":"KUWAZOME","hex":"#64363C","rgb":[100,54,60],"cmyk":[69,86,65,35],"py":"sāng rǎn"},{"index":7,"name":"桃","romaji":"MOMO","hex":"#F596AA","rgb":[245,150,170],"cmyk":[0,55,19,0],"py":"táo"},{"index":8,"name":"苺","romaji":"ICHIGO","hex":"#B5495B","rgb":[181,73,91],"cmyk":[2,70,38,30],"py":"méi"},{"index":9,"name":"薄紅","romaji":"USUBENI","hex":"#E87A90","rgb":[232,122,144],"cmyk":[0,64,26,0],"py":"báo hóng"},{"index":10,"name":"今様","romaji":"IMAYOH","hex":"#D05A6E","rgb":[208,90,110],"cmyk":[0,75,38,20],"py":"jīn yàng"},{"index":11,"name":"中紅","romaji":"NAKABENI","hex":"#DB4D6D","rgb":[219,77,109],"cmyk":[5,83,40,0],"py":"zhōng hóng"},{"index":12,"name":"桜","romaji":"SAKURA","hex":"#FEDFE1","rgb":[254,223,225],"cmyk":[0,17,6,0],"py":"yīng"},{"index":13,"name":"梅鼠","romaji":"UMENEZUMI","hex":"#9E7A7A","rgb":[158,122,122],"cmyk":[48,59,49,0],"py":"méi shǔ"},{"index":14,"name":"韓紅花","romaji":"KARAKURENAI","hex":"#D0104C","rgb":[208,16,76],"cmyk":[15,98,61,0],"py":"hán hóng huā"},{"index":15,"name":"燕脂","romaji":"ENJI","hex":"#9F353A","rgb":[159,53,58],"cmyk":[42,93,68,6],"py":"yàn zhī"},{"index":16,"name":"紅","romaji":"KURENAI","hex":"#CB1B45","rgb":[203,27,69],"cmyk":[0,100,65,10],"py":"hóng"},{"index":17,"name":"鴇","romaji":"TOKI","hex":"#EEA9A9","rgb":[238,169,169],"cmyk":[2,45,27,0],"py":"bǎo"},{"index":18,"name":"長春","romaji":"CYOHSYUN","hex":"#BF6766","rgb":[191,103,102],"cmyk":[25,70,53,0],"py":"zhǎng chūn"},{"index":19,"name":"深緋","romaji":"KOKIAKE","hex":"#86473F","rgb":[134,71,63],"cmyk":[54,75,65,14],"py":"shēn fēi"},{"index":20,"name":"桜鼠","romaji":"SAKURANEZUMI","hex":"#B19693","rgb":[177,150,147],"cmyk":[34,46,39,0],"py":"yīng shǔ"},{"index":21,"name":"甚三紅","romaji":"JINZAMOMI","hex":"#EB7A77","rgb":[235,122,119],"cmyk":[0,65,46,0],"py":"shèn sān hóng"},{"index":22,"name":"小豆","romaji":"AZUKI","hex":"#954A45","rgb":[149,74,69],"cmyk":[48,78,66,10],"py":"xiǎo dòu"},{"index":23,"name":"蘇芳香","romaji":"SUOHKOH","hex":"#A96360","rgb":[169,99,96],"cmyk":[42,70,58,1],"py":"sū fāng xiāng"},{"index":24,"name":"赤紅","romaji":"AKABENI","hex":"#CB4042","rgb":[203,64,66],"cmyk":[15,85,68,0],"py":"chì hóng"},{"index":25,"name":"真朱","romaji":"SHINSYU","hex":"#AB3B3A","rgb":[171,59,58],"cmyk":[35,85,70,2],"py":"zhēn zhū"},{"index":26,"name":"灰桜","romaji":"HAIZAKURA","hex":"#D7C4BB","rgb":[215,196,187],"cmyk":[2,12,12,10],"py":"huī yīng"},{"index":27,"name":"栗梅","romaji":"KURIUME","hex":"#904840","rgb":[144,72,64],"cmyk":[50,78,68,13],"py":"lì méi"},{"index":28,"name":"海老茶","romaji":"EBICHA","hex":"#734338","rgb":[115,67,56],"cmyk":[55,77,68,27],"py":"hǎi lǎo chá"},{"index":29,"name":"銀朱","romaji":"GINSYU","hex":"#C73E3A","rgb":[199,62,58],"cmyk":[16,86,70,0],"py":"yín zhū"},{"index":30,"name":"黒鳶","romaji":"KUROTOBI","hex":"#554236","rgb":[85,66,54],"cmyk":[71,74,69,41],"py":"hēi yuān"},{"index":31,"name":"紅鳶","romaji":"BENITOBI","hex":"#994639","rgb":[153,70,57],"cmyk":[45,82,72,11],"py":"hóng yuān"},{"index":32,"name":"曙","romaji":"AKEBONO","hex":"#F19483","rgb":[241,148,131],"cmyk":[0,57,47,0],"py":"shǔ"},{"index":33,"name":"紅樺","romaji":"BENIKABA","hex":"#B54434","rgb":[181,68,52],"cmyk":[35,87,79,1],"py":"hóng huà"},{"index":34,"name":"水がき","romaji":"MIZUGAKI","hex":"#B9887D","rgb":[185,136,125],"cmyk":[30,54,46,0],"py":"shuǐ"},{"index":35,"name":"珊瑚朱","romaji":"SANGOSYU","hex":"#F17C67","rgb":[241,124,103],"cmyk":[0,65,58,0],"py":"shān hú zhū"},{"index":36,"name":"紅檜皮","romaji":"BENIHIWADA","hex":"#884C3A","rgb":[136,76,58],"cmyk":[52,74,70,18],"py":"hóng guì pí"},{"index":37,"name":"猩猩緋","romaji":"SYOJYOHI","hex":"#E83015","rgb":[232,48,21],"cmyk":[0,89,79,0],"py":"xīng xīng fēi"},{"index":38,"name":"鉛丹","romaji":"ENTAN","hex":"#D75455","rgb":[215,84,85],"cmyk":[0,72,63,7],"py":"qiān dān"},{"index":39,"name":"芝翫茶","romaji":"SHIKANCHA","hex":"#B55D4C","rgb":[181,93,76],"cmyk":[37,72,68,0],"py":"zhī wán chá"},{"index":40,"name":"檜皮","romaji":"HIWADA","hex":"#854836","rgb":[133,72,54],"cmyk":[49,73,70,18],"py":"guì pí"},{"index":41,"name":"柿渋","romaji":"KAKISHIBU","hex":"#A35E47","rgb":[163,94,71],"cmyk":[43,72,71,4],"py":"shì sè"},{"index":42,"name":"緋","romaji":"AKE","hex":"#CC543A","rgb":[204,84,58],"cmyk":[17,79,74,0],"py":"fēi"},{"index":43,"name":"鳶","romaji":"TOBI","hex":"#724832","rgb":[114,72,50],"cmyk":[58,73,70,26],"py":"yuān"},{"index":44,"name":"紅緋","romaji":"BENIHI","hex":"#F75C2F","rgb":[247,92,47],"cmyk":[0,75,74,0],"py":"hóng fēi"},{"index":45,"name":"栗皮茶","romaji":"KURIKAWACHA","hex":"#6A4028","rgb":[106,64,40],"cmyk":[58,74,72,30],"py":"lì pí chá"},{"index":46,"name":"弁柄","romaji":"BENGARA","hex":"#9A5034","rgb":[154,80,52],"cmyk":[44,74,75,12],"py":"biàn bǐng"},{"index":47,"name":"照柿","romaji":"TERIGAKI","hex":"#C46243","rgb":[196,98,67],"cmyk":[24,72,72,0],"py":"zhào shì"},{"index":48,"name":"江戸茶","romaji":"EDOCHA","hex":"#AF5F3C","rgb":[175,95,60],"cmyk":[38,70,71,3],"py":"jiāng hù chá"},{"index":49,"name":"洗朱","romaji":"ARAISYU","hex":"#FB966E","rgb":[251,150,110],"cmyk":[0,54,56,0],"py":"xǐ zhū"},{"index":50,"name":"百塩茶","romaji":"MOMOSHIOCHA","hex":"#724938","rgb":[114,73,56],"cmyk":[61,70,68,25],"py":"bǎi yán chá"},{"index":51,"name":"唐茶","romaji":"KARACHA","hex":"#B47157","rgb":[180,113,87],"cmyk":[38,64,65,0],"py":"táng chá"},{"index":52,"name":"ときがら茶","romaji":"TOKIGARACHA","hex":"#DB8E71","rgb":[219,142,113],"cmyk":[10,55,57,0],"py":"chá"},{"index":53,"name":"黄丹","romaji":"OHNI","hex":"#F05E1C","rgb":[240,94,28],"cmyk":[0,72,90,0],"py":"huáng dān"},{"index":54,"name":"纁","romaji":"SOHI","hex":"#ED784A","rgb":[237,120,74],"cmyk":[0,65,73,0],"py":"xūn"},{"index":55,"name":"遠州茶","romaji":"ENSYUCHA","hex":"#CA7853","rgb":[202,120,83],"cmyk":[21,64,67,0],"py":"yuǎn zhōu chá"},{"index":56,"name":"樺茶","romaji":"KABACHA","hex":"#B35C37","rgb":[179,92,55],"cmyk":[36,72,76,2],"py":"huà chá"},{"index":57,"name":"焦茶","romaji":"KOGECHA","hex":"#563F2E","rgb":[86,63,46],"cmyk":[68,73,71,40],"py":"jiāo chá"},{"index":58,"name":"赤香","romaji":"AKAKOH","hex":"#E3916E","rgb":[227,145,110],"cmyk":[5,55,60,0],"py":"chì xiāng"},{"index":59,"name":"雀茶","romaji":"SUZUMECHA","hex":"#8F5A3C","rgb":[143,90,60],"cmyk":[52,69,73,15],"py":"què chá"},{"index":60,"name":"宍","romaji":"SHISHI","hex":"#F0A986","rgb":[240,169,134],"cmyk":[0,47,50,0],"py":"ròu"},{"index":61,"name":"宗伝唐茶","romaji":"SODENKARACHA","hex":"#A0674B","rgb":[160,103,75],"cmyk":[48,66,70,6],"py":"zōng yún táng chá"},{"index":62,"name":"樺","romaji":"KABA","hex":"#C1693C","rgb":[193,105,60],"cmyk":[26,70,78,0],"py":"huà"},{"index":63,"name":"深支子","romaji":"KOKIKUCHINASHI","hex":"#FB9966","rgb":[251,153,102],"cmyk":[0,53,65,0],"py":"shēn zhī zi"},{"index":64,"name":"胡桃","romaji":"KURUMI","hex":"#947A6D","rgb":[148,122,109],"cmyk":[51,56,57,1],"py":"hú táo"},{"index":65,"name":"代赭","romaji":"TAISYA","hex":"#A36336","rgb":[163,99,54],"cmyk":[38,67,82,3],"py":"dài zhě"},{"index":66,"name":"洗柿","romaji":"ARAIGAKI","hex":"#E79460","rgb":[231,148,96],"cmyk":[0,53,67,0],"py":"xǐ shì"},{"index":67,"name":"黄櫨染","romaji":"KOHROZEN","hex":"#7D532C","rgb":[125,83,44],"cmyk":[55,68,78,23],"py":"huáng lú rǎn"},{"index":68,"name":"赤朽葉","romaji":"AKAKUCHIBA","hex":"#C78550","rgb":[199,133,80],"cmyk":[5,52,70,14],"py":"chì xiǔ yè"},{"index":69,"name":"礪茶","romaji":"TONOCHA","hex":"#985F2A","rgb":[152,95,42],"cmyk":[48,66,79,7],"py":"lì chá"},{"index":70,"name":"赤白橡","romaji":"AKASHIROTSURUBAMI","hex":"#E1A679","rgb":[225,166,121],"cmyk":[6,42,55,0],"py":"chì bái xiàng"},{"index":71,"name":"煎茶","romaji":"SENCHA","hex":"#855B32","rgb":[133,91,50],"cmyk":[55,66,75,14],"py":"jiān chá"},{"index":72,"name":"萱草","romaji":"KANZO","hex":"#FC9F4D","rgb":[252,159,77],"cmyk":[0,49,72,0],"py":"xuān cǎo"},{"index":73,"name":"洒落柿","romaji":"SHAREGAKI","hex":"#FFBA84","rgb":[255,186,132],"cmyk":[0,36,53,0],"py":"sǎ luò shì"},{"index":74,"name":"紅鬱金","romaji":"BENIUKON","hex":"#E98B2A","rgb":[233,139,42],"cmyk":[0,52,80,0],"py":"hóng yù jīn"},{"index":75,"name":"梅染","romaji":"UMEZOME","hex":"#E9A368","rgb":[233,163,104],"cmyk":[3,45,62,0],"py":"méi rǎn"},{"index":76,"name":"枇杷茶","romaji":"BIWACHA","hex":"#B17844","rgb":[177,120,68],"cmyk":[35,58,75,0],"py":"pí pá chá"},{"index":77,"name":"丁子茶","romaji":"CHOJICHA","hex":"#96632E","rgb":[150,99,46],"cmyk":[50,61,76,9],"py":"dīng zi chá"},{"index":78,"name":"憲法染","romaji":"KENPOHZOME","hex":"#43341B","rgb":[67,52,27],"cmyk":[76,71,73,47],"py":"xiàn fǎ rǎn"},{"index":79,"name":"琥珀","romaji":"KOHAKU","hex":"#CA7A2C","rgb":[202,122,44],"cmyk":[20,58,85,0],"py":"hǔ pò"},{"index":80,"name":"薄柿","romaji":"USUGAKI","hex":"#ECB88A","rgb":[236,184,138],"cmyk":[0,34,52,0],"py":"báo shì"},{"index":81,"name":"伽羅","romaji":"KYARA","hex":"#78552B","rgb":[120,85,43],"cmyk":[58,62,72,16],"py":"gā luó"},{"index":82,"name":"丁子染","romaji":"CHOJIZOME","hex":"#B07736","rgb":[176,119,54],"cmyk":[36,57,79,0],"py":"dīng zi rǎn"},{"index":83,"name":"柴染","romaji":"FUSHIZOME","hex":"#967249","rgb":[150,114,73],"cmyk":[50,56,71,5],"py":"chái rǎn"},{"index":84,"name":"朽葉","romaji":"KUCHIBA","hex":"#E2943B","rgb":[226,148,59],"cmyk":[7,49,80,0],"py":"xiǔ yè"},{"index":85,"name":"金茶","romaji":"KINCHA","hex":"#C7802D","rgb":[199,128,45],"cmyk":[20,56,89,0],"py":"jīn chá"},{"index":86,"name":"狐","romaji":"KITSUNE","hex":"#9B6E23","rgb":[155,110,35],"cmyk":[46,57,80,4],"py":"hú"},{"index":87,"name":"煤竹","romaji":"SUSUTAKE","hex":"#6E552F","rgb":[110,85,47],"cmyk":[62,63,73,21],"py":"méi zhú"},{"index":88,"name":"薄香","romaji":"USUKOH","hex":"#EBB471","rgb":[235,180,113],"cmyk":[0,34,60,0],"py":"báo xiāng"},{"index":89,"name":"砥粉","romaji":"TONOKO","hex":"#D7B98E","rgb":[215,185,142],"cmyk":[5,20,38,15],"py":"dǐ fěn"},{"index":90,"name":"銀煤竹","romaji":"GINSUSUTAKE","hex":"#82663A","rgb":[130,102,58],"cmyk":[54,58,76,10],"py":"yín méi zhú"},{"index":91,"name":"黄土","romaji":"OHDO","hex":"#B68E55","rgb":[182,142,85],"cmyk":[31,45,66,0],"py":"huáng tǔ"},{"index":92,"name":"白茶","romaji":"SHIRACHA","hex":"#BC9F77","rgb":[188,159,119],"cmyk":[32,40,57,0],"py":"bái chá"},{"index":93,"name":"媚茶","romaji":"KOBICHA","hex":"#876633","rgb":[135,102,51],"cmyk":[58,59,78,14],"py":"mèi chá"},{"index":94,"name":"黄唐茶","romaji":"KIGARACHA","hex":"#C18A26","rgb":[193,138,38],"cmyk":[28,48,83,0],"py":"huáng táng chá"},{"index":95,"name":"山吹","romaji":"YAMABUKI","hex":"#FFB11B","rgb":[255,177,27],"cmyk":[0,37,87,0],"py":"shān chuī"},{"index":96,"name":"山吹茶","romaji":"YAMABUKICHA","hex":"#D19826","rgb":[209,152,38],"cmyk":[17,44,89,0],"py":"shān chuī chá"},{"index":97,"name":"櫨染","romaji":"HAJIZOME","hex":"#DDA52D","rgb":[221,165,45],"cmyk":[8,40,83,0],"py":"lú rǎn"},{"index":98,"name":"桑茶","romaji":"KUWACHA","hex":"#C99833","rgb":[201,152,51],"cmyk":[25,44,83,0],"py":"sāng chá"},{"index":99,"name":"玉子","romaji":"TAMAGO","hex":"#F9BF45","rgb":[249,191,69],"cmyk":[0,29,74,0],"py":"yù zi"},{"index":100,"name":"白橡","romaji":"SHIROTSURUBAMI","hex":"#DCB879","rgb":[220,184,121],"cmyk":[16,30,60,0],"py":"bái xiàng"},{"index":101,"name":"黄橡","romaji":"KITSURUBAMI","hex":"#BA9132","rgb":[186,145,50],"cmyk":[31,44,77,0],"py":"huáng xiàng"},{"index":102,"name":"玉蜀黍","romaji":"TAMAMOROKOSHI","hex":"#E8B647","rgb":[232,182,71],"cmyk":[4,29,71,0],"py":"yù shǔ shǔ"},{"index":103,"name":"花葉","romaji":"HANABA","hex":"#F7C242","rgb":[247,194,66],"cmyk":[0,25,72,0],"py":"huā yè"},{"index":104,"name":"生壁","romaji":"NAMAKABE","hex":"#7D6C46","rgb":[125,108,70],"cmyk":[58,56,70,8],"py":"shēng bì"},{"index":105,"name":"鳥の子","romaji":"TORINOKO","hex":"#DAC9A6","rgb":[218,201,166],"cmyk":[14,20,39,0],"py":"niǎo  zi"},{"index":106,"name":"浅黄","romaji":"USUKI","hex":"#FAD689","rgb":[250,214,137],"cmyk":[0,17,53,0],"py":"qiǎn huáng"},{"index":107,"name":"黄朽葉","romaji":"KIKUCHIBA","hex":"#D9AB42","rgb":[217,171,66],"cmyk":[14,33,75,0],"py":"huáng xiǔ yè"},{"index":108,"name":"梔子","romaji":"KUCHINASHI","hex":"#F6C555","rgb":[246,197,85],"cmyk":[0,25,70,0],"py":"zhī zi"},{"index":109,"name":"籐黄","romaji":"TOHOH","hex":"#FFC408","rgb":[255,196,8],"cmyk":[0,25,86,0],"py":"téng huáng"},{"index":110,"name":"鬱金","romaji":"UKON","hex":"#EFBB24","rgb":[239,187,36],"cmyk":[3,29,88,0],"py":"yù jīn"},{"index":111,"name":"芥子","romaji":"KARASHI","hex":"#CAAD5F","rgb":[202,173,95],"cmyk":[0,16,70,27],"py":"jiè zǐ"},{"index":112,"name":"肥後煤竹","romaji":"HIGOSUSUTAKE","hex":"#8D742A","rgb":[141,116,42],"cmyk":[55,53,82,7],"py":"féi hòu méi zhú"},{"index":113,"name":"利休白茶","romaji":"RIKYUSHIRACHA","hex":"#B4A582","rgb":[180,165,130],"cmyk":[36,33,54,0],"py":"lì xiū bái chá"},{"index":114,"name":"灰汁","romaji":"AKU","hex":"#877F6C","rgb":[135,127,108],"cmyk":[58,51,60,1],"py":"huī zhī"},{"index":115,"name":"利休茶","romaji":"RIKYUCHA","hex":"#897D55","rgb":[137,125,85],"cmyk":[57,50,70,3],"py":"lì xiū chá"},{"index":116,"name":"路考茶","romaji":"ROKOHCHA","hex":"#74673E","rgb":[116,103,62],"cmyk":[64,57,73,10],"py":"lù kǎo chá"},{"index":117,"name":"菜種油","romaji":"NATANEYU","hex":"#A28C37","rgb":[162,140,55],"cmyk":[46,42,84,0],"py":"cài zhǒng yóu"},{"index":118,"name":"鶯茶","romaji":"UGUISUCHA","hex":"#6C6024","rgb":[108,96,36],"cmyk":[64,56,78,16],"py":"yīng chá"},{"index":119,"name":"黄海松茶","romaji":"KIMIRUCHA","hex":"#867835","rgb":[134,120,53],"cmyk":[57,48,78,6],"py":"huáng hǎi sōng chá"},{"index":120,"name":"海松茶","romaji":"MIRUCHA","hex":"#62592C","rgb":[98,89,44],"cmyk":[68,59,75,22],"py":"hǎi sōng chá"},{"index":121,"name":"刈安","romaji":"KARIYASU","hex":"#E9CD4C","rgb":[233,205,76],"cmyk":[7,15,74,0],"py":"yì ān"},{"index":122,"name":"菜の花","romaji":"NANOHANA","hex":"#F7D94C","rgb":[247,217,76],"cmyk":[2,11,75,0],"py":"cài  huā"},{"index":123,"name":"黄蘗","romaji":"KIHADA","hex":"#FBE251","rgb":[251,226,81],"cmyk":[0,5,73,0],"py":"huáng bò"},{"index":124,"name":"蒸栗","romaji":"MUSHIKURI","hex":"#D9CD90","rgb":[217,205,144],"cmyk":[16,15,52,0],"py":"zhēng lì"},{"index":125,"name":"青朽葉","romaji":"AOKUCHIBA","hex":"#ADA142","rgb":[173,161,66],"cmyk":[38,31,76,0],"py":"qīng xiǔ yè"},{"index":126,"name":"女郎花","romaji":"OMINAESHI","hex":"#DDD23B","rgb":[221,210,59],"cmyk":[16,9,82,0],"py":"nǚ láng huā"},{"index":127,"name":"鶸茶","romaji":"HIWACHA","hex":"#A5A051","rgb":[165,160,81],"cmyk":[45,33,76,0],"py":"ruò chá"},{"index":128,"name":"鶸","romaji":"HIWA","hex":"#BEC23F","rgb":[190,194,63],"cmyk":[32,15,85,0],"py":"ruò"},{"index":129,"name":"鶯","romaji":"UGUISU","hex":"#6C6A2D","rgb":[108,106,45],"cmyk":[67,54,84,14],"py":"yīng"},{"index":130,"name":"柳茶","romaji":"YANAGICHA","hex":"#939650","rgb":[147,150,80],"cmyk":[52,37,73,0],"py":"liǔ chá"},{"index":131,"name":"苔","romaji":"KOKE","hex":"#838A2D","rgb":[131,138,45],"cmyk":[62,41,83,2],"py":"tái"},{"index":132,"name":"麹塵","romaji":"KIKUJIN","hex":"#B1B479","rgb":[177,180,121],"cmyk":[37,23,63,0],"py":"qū chén"},{"index":133,"name":"璃寛茶","romaji":"RIKANCHA","hex":"#616138","rgb":[97,97,56],"cmyk":[72,58,73,19],"py":"lí kuān chá"},{"index":134,"name":"藍媚茶","romaji":"AIKOBICHA","hex":"#4B4E2A","rgb":[75,78,42],"cmyk":[76,61,74,30],"py":"lán mèi chá"},{"index":135,"name":"海松","romaji":"MIRU","hex":"#5B622E","rgb":[91,98,46],"cmyk":[72,56,78,20],"py":"hǎi sōng"},{"index":136,"name":"千歳茶","romaji":"SENSAICHA","hex":"#4D5139","rgb":[77,81,57],"cmyk":[77,61,70,30],"py":"qiān suì chá"},{"index":137,"name":"梅幸茶","romaji":"BAIKOCHA","hex":"#89916B","rgb":[137,145,107],"cmyk":[57,38,63,0],"py":"méi xìng chá"},{"index":138,"name":"鶸萌黄","romaji":"HIWAMOEGI","hex":"#90B44B","rgb":[144,180,75],"cmyk":[56,13,77,0],"py":"ruò méng huáng"},{"index":139,"name":"柳染","romaji":"YANAGIZOME","hex":"#91AD70","rgb":[145,173,112],"cmyk":[56,24,65,0],"py":"liǔ rǎn"},{"index":140,"name":"裏柳","romaji":"URAYANAGI","hex":"#B5CAA0","rgb":[181,202,160],"cmyk":[36,10,45,0],"py":"lǐ liǔ"},{"index":141,"name":"岩井茶","romaji":"IWAICHA","hex":"#646A58","rgb":[100,106,88],"cmyk":[69,52,63,7],"py":"yán jǐng chá"},{"index":142,"name":"萌黄","romaji":"MOEGI","hex":"#7BA23F","rgb":[123,162,63],"cmyk":[70,23,86,0],"py":"méng huáng"},{"index":143,"name":"苗","romaji":"NAE","hex":"#86C166","rgb":[134,193,102],"cmyk":[57,1,72,0],"py":"miáo"},{"index":144,"name":"柳煤竹","romaji":"YANAGISUSUTAKE","hex":"#4A593D","rgb":[74,89,61],"cmyk":[76,57,70,17],"py":"liǔ méi zhú"},{"index":145,"name":"松葉","romaji":"MATSUBA","hex":"#42602D","rgb":[66,96,45],"cmyk":[80,55,79,20],"py":"sōng yè"},{"index":146,"name":"青丹","romaji":"AONI","hex":"#516E41","rgb":[81,110,65],"cmyk":[76,51,75,12],"py":"qīng dān"},{"index":147,"name":"薄青","romaji":"USUAO","hex":"#91B493","rgb":[145,180,147],"cmyk":[57,19,52,0],"py":"báo qīng"},{"index":148,"name":"柳鼠","romaji":"YANAGINEZUMI","hex":"#808F7C","rgb":[128,143,124],"cmyk":[61,41,53,0],"py":"liǔ shǔ"},{"index":149,"name":"常磐","romaji":"TOKIWA","hex":"#1B813E","rgb":[27,129,62],"cmyk":[82,0,78,40],"py":"cháng pán"},{"index":150,"name":"若竹","romaji":"WAKATAKE","hex":"#5DAC81","rgb":[93,172,129],"cmyk":[68,13,59,0],"py":"ruò zhú"},{"index":151,"name":"千歳緑","romaji":"CHITOSEMIDORI","hex":"#36563C","rgb":[54,86,60],"cmyk":[83,55,69,22],"py":"qiān suì lǜ"},{"index":152,"name":"緑","romaji":"MIDORI","hex":"#227D51","rgb":[34,125,81],"cmyk":[86,36,70,0],"py":"lǜ"},{"index":153,"name":"白緑","romaji":"BYAKUROKU","hex":"#A8D8B9","rgb":[168,216,185],"cmyk":[44,0,37,0],"py":"bái lǜ"},{"index":154,"name":"老竹","romaji":"OITAKE","hex":"#6A8372","rgb":[106,131,114],"cmyk":[71,46,60,2],"py":"lǎo zhú"},{"index":155,"name":"木賊","romaji":"TOKUSA","hex":"#2D6D4B","rgb":[45,109,75],"cmyk":[86,46,70,8],"py":"mù zéi"},{"index":156,"name":"御納戸茶","romaji":"ONANDOCHA","hex":"#465D4C","rgb":[70,93,76],"cmyk":[81,60,68,22],"py":"yù nà hù chá"},{"index":157,"name":"緑青","romaji":"ROKUSYOH","hex":"#24936E","rgb":[36,147,110],"cmyk":[83,23,63,0],"py":"lǜ qīng"},{"index":158,"name":"錆青磁","romaji":"SABISEIJI","hex":"#86A697","rgb":[134,166,151],"cmyk":[58,30,45,0],"py":"qiāng qīng cí"},{"index":159,"name":"青竹","romaji":"AOTAKE","hex":"#00896C","rgb":[0,137,108],"cmyk":[92,28,67,0],"py":"qīng zhú"},{"index":160,"name":"ビロード","romaji":"VELUDO","hex":"#096148","rgb":[9,97,72],"cmyk":[93,54,71,20],"py":"tiān é róng"},{"index":161,"name":"虫襖","romaji":"MUSHIAO","hex":"#20604F","rgb":[32,96,79],"cmyk":[89,55,67,17],"py":"chóng ǎo"},{"index":162,"name":"藍海松茶","romaji":"AIMIRUCHA","hex":"#0F4C3A","rgb":[15,76,58],"cmyk":[89,60,67,30],"py":"lán hǎi sōng chá"},{"index":163,"name":"沈香茶","romaji":"TONOCHA2","hex":"#4F726C","rgb":[79,114,108],"cmyk":[77,50,57,4],"py":"shěn xiāng chá"},{"index":164,"name":"青緑","romaji":"AOMIDORI","hex":"#00AA90","rgb":[0,170,144],"cmyk":[88,0,53,0],"py":"qīng lǜ"},{"index":165,"name":"青磁","romaji":"SEIJI","hex":"#69B0AC","rgb":[105,176,172],"cmyk":[61,14,34,0],"py":"qīng cí"},{"index":166,"name":"鉄","romaji":"TETSU","hex":"#26453D","rgb":[38,69,61],"cmyk":[90,63,66,30],"py":"tiě"},{"index":167,"name":"水浅葱","romaji":"MIZUASAGI","hex":"#66BAB7","rgb":[102,186,183],"cmyk":[68,10,33,0],"py":"shuǐ qiǎn cōng"},{"index":168,"name":"青碧","romaji":"SEIHEKI","hex":"#268785","rgb":[38,135,133],"cmyk":[85,35,50,0],"py":"qīng bì"},{"index":169,"name":"錆鉄御納戸","romaji":"SABITETSUONANDO","hex":"#405B55","rgb":[64,91,85],"cmyk":[83,59,60,13],"py":"qiāng tiě yù nà hù"},{"index":170,"name":"高麗納戸","romaji":"KORAINANDO","hex":"#305A56","rgb":[48,90,86],"cmyk":[88,58,61,15],"py":"gāo lì nà hù"},{"index":171,"name":"白群","romaji":"BYAKUGUN","hex":"#78C2C4","rgb":[120,194,196],"cmyk":[52,0,20,0],"py":"bái qún"},{"index":172,"name":"御召茶","romaji":"OMESHICHA","hex":"#376B6D","rgb":[55,107,109],"cmyk":[87,54,54,5],"py":"yù zhào chá"},{"index":173,"name":"瓶覗","romaji":"KAMENOZOKI","hex":"#A5DEE4","rgb":[165,222,228],"cmyk":[42,0,11,0],"py":"píng sì"},{"index":174,"name":"深川鼠","romaji":"FUKAGAWANEZUMI","hex":"#77969A","rgb":[119,150,154],"cmyk":[63,38,40,0],"py":"shēn chuān shǔ"},{"index":175,"name":"錆浅葱","romaji":"SABIASAGI","hex":"#6699A1","rgb":[102,153,161],"cmyk":[66,30,34,0],"py":"qiāng qiǎn cōng"},{"index":176,"name":"水","romaji":"MIZU","hex":"#81C7D4","rgb":[129,199,212],"cmyk":[55,6,17,0],"py":"shuǐ"},{"index":177,"name":"浅葱","romaji":"ASAGI","hex":"#33A6B8","rgb":[51,166,184],"cmyk":[82,18,27,0],"py":"qiǎn cōng"},{"index":178,"name":"御納戸","romaji":"ONANDO","hex":"#0C4842","rgb":[12,72,66],"cmyk":[92,65,62,25],"py":"yù nà hù"},{"index":179,"name":"藍","romaji":"AI","hex":"#0D5661","rgb":[13,86,97],"cmyk":[95,63,56,17],"py":"lán"},{"index":180,"name":"新橋","romaji":"SHINBASHI","hex":"#0089A7","rgb":[0,137,167],"cmyk":[95,31,30,0],"py":"xīn qiáo"},{"index":181,"name":"錆御納戸","romaji":"SABIONANDO","hex":"#336774","rgb":[51,103,116],"cmyk":[87,56,52,6],"py":"qiāng yù nà hù"},{"index":182,"name":"鉄御納戸","romaji":"TETSUONANDO","hex":"#255359","rgb":[37,83,89],"cmyk":[90,63,59,21],"py":"tiě yù nà hù"},{"index":183,"name":"花浅葱","romaji":"HANAASAGI","hex":"#1E88A8","rgb":[30,136,168],"cmyk":[90,32,23,0],"py":"huā qiǎn cōng"},{"index":184,"name":"藍鼠","romaji":"AINEZUMI","hex":"#566C73","rgb":[86,108,115],"cmyk":[78,57,52,7],"py":"lán shǔ"},{"index":185,"name":"舛花","romaji":"MASUHANA","hex":"#577C8A","rgb":[87,124,138],"cmyk":[78,48,42,0],"py":"chuǎn huā"},{"index":186,"name":"空","romaji":"SORA","hex":"#58B2DC","rgb":[88,178,220],"cmyk":[72,13,7,0],"py":"kōng"},{"index":187,"name":"熨斗目花","romaji":"NOSHIMEHANA","hex":"#2B5F75","rgb":[43,95,117],"cmyk":[92,60,47,4],"py":"yùn dǒu mù huā"},{"index":188,"name":"千草","romaji":"CHIGUSA","hex":"#3A8FB7","rgb":[58,143,183],"cmyk":[83,31,17,0],"py":"qiān cǎo"},{"index":189,"name":"御召御納戸","romaji":"OMESHIONANDO","hex":"#2E5C6E","rgb":[46,92,110],"cmyk":[90,63,51,7],"py":"yù zhào yù nà hù"},{"index":190,"name":"縹","romaji":"HANADA","hex":"#006284","rgb":[0,98,132],"cmyk":[100,60,41,2],"py":"piǎo"},{"index":191,"name":"勿忘草","romaji":"WASURENAGUSA","hex":"#7DB9DE","rgb":[125,185,222],"cmyk":[52,10,0,0],"py":"wù wàng cǎo"},{"index":192,"name":"群青","romaji":"GUNJYO","hex":"#51A8DD","rgb":[81,168,221],"cmyk":[67,21,0,0],"py":"qún qīng"},{"index":193,"name":"露草","romaji":"TSUYUKUSA","hex":"#2EA9DF","rgb":[46,169,223],"cmyk":[73,20,0,0],"py":"lù cǎo"},{"index":194,"name":"黒橡","romaji":"KUROTSURUBAMI","hex":"#0B1013","rgb":[11,16,19],"cmyk":[92,78,64,48],"py":"hēi xiàng"},{"index":195,"name":"紺","romaji":"KON","hex":"#0F2540","rgb":[15,37,64],"cmyk":[100,85,50,24],"py":"gàn"},{"index":196,"name":"褐","romaji":"KACHI","hex":"#08192D","rgb":[8,25,45],"cmyk":[100,86,60,45],"py":"hè"},{"index":197,"name":"瑠璃","romaji":"RURI","hex":"#005CAF","rgb":[0,92,175],"cmyk":[97,65,0,0],"py":"liú lí"},{"index":198,"name":"瑠璃紺","romaji":"RURIKON","hex":"#0B346E","rgb":[11,52,110],"cmyk":[100,85,39,4],"py":"liú lí gàn"},{"index":199,"name":"紅碧","romaji":"BENIMIDORI","hex":"#7B90D2","rgb":[123,144,210],"cmyk":[64,44,0,0],"py":"hóng bì"},{"index":200,"name":"藤鼠","romaji":"FUJINEZUMI","hex":"#6E75A4","rgb":[110,117,164],"cmyk":[69,56,17,0],"py":"téng shǔ"},{"index":201,"name":"鉄紺","romaji":"TETSUKON","hex":"#261E47","rgb":[38,30,71],"cmyk":[80,65,0,77],"py":"tiě gàn"},{"index":202,"name":"紺青","romaji":"KONJYO","hex":"#113285","rgb":[17,50,133],"cmyk":[100,85,15,0],"py":"gàn qīng"},{"index":203,"name":"紅掛花","romaji":"BENIKAKEHANA","hex":"#4E4F97","rgb":[78,79,151],"cmyk":[82,70,14,0],"py":"hóng guà huā"},{"index":204,"name":"紺桔梗","romaji":"KONKIKYO","hex":"#211E55","rgb":[33,30,85],"cmyk":[100,90,42,12],"py":"gàn jié gěng"},{"index":205,"name":"藤","romaji":"FUJI","hex":"#8B81C3","rgb":[139,129,195],"cmyk":[58,52,0,0],"py":"téng"},{"index":206,"name":"二藍","romaji":"FUTAAI","hex":"#70649A","rgb":[112,100,154],"cmyk":[72,67,21,0],"py":"èr lán"},{"index":207,"name":"楝","romaji":"OUCHI","hex":"#9B90C2","rgb":[155,144,194],"cmyk":[42,42,0,0],"py":"liàn"},{"index":208,"name":"藤紫","romaji":"FUJIMURASAKI","hex":"#8A6BBE","rgb":[138,107,190],"cmyk":[58,60,0,0],"py":"téng zǐ"},{"index":209,"name":"桔梗","romaji":"KIKYO","hex":"#6A4C9C","rgb":[106,76,156],"cmyk":[75,75,10,0],"py":"jié gěng"},{"index":210,"name":"紫苑","romaji":"SHION","hex":"#8F77B5","rgb":[143,119,181],"cmyk":[55,58,1,0],"py":"zǐ yuàn"},{"index":211,"name":"滅紫","romaji":"MESSHI","hex":"#533D5B","rgb":[83,61,91],"cmyk":[82,80,48,15],"py":"miè zǐ"},{"index":212,"name":"薄","romaji":"USU","hex":"#B28FCE","rgb":[178,143,206],"cmyk":[43,51,0,0],"py":"báo"},{"index":213,"name":"半","romaji":"HASHITA","hex":"#986DB2","rgb":[152,109,178],"cmyk":[55,63,0,0],"py":"bàn"},{"index":214,"name":"江戸紫","romaji":"EDOMURASAKI","hex":"#77428D","rgb":[119,66,141],"cmyk":[60,74,0,14],"py":"jiāng hù zǐ"},{"index":215,"name":"紫紺","romaji":"SHIKON","hex":"#3C2F41","rgb":[60,47,65],"cmyk":[88,84,60,45],"py":"zǐ gàn"},{"index":216,"name":"深紫","romaji":"KOKIMURASAKI","hex":"#4A225D","rgb":[74,34,93],"cmyk":[90,93,43,16],"py":"shēn zǐ"},{"index":217,"name":"菫","romaji":"SUMIRE","hex":"#66327C","rgb":[102,50,124],"cmyk":[74,83,22,0],"py":"jǐn"},{"index":218,"name":"紫","romaji":"MURASAKI","hex":"#592C63","rgb":[89,44,99],"cmyk":[81,87,40,7],"py":"zǐ"},{"index":219,"name":"菖蒲","romaji":"AYAME","hex":"#6F3381","rgb":[111,51,129],"cmyk":[71,87,14,0],"py":"chāng pú"},{"index":220,"name":"藤煤竹","romaji":"FUJISUSUTAKE","hex":"#574C57","rgb":[87,76,87],"cmyk":[75,70,57,25],"py":"téng méi zhú"},{"index":221,"name":"紅藤","romaji":"BENIFUJI","hex":"#B481BB","rgb":[180,129,187],"cmyk":[38,60,0,0],"py":"hóng téng"},{"index":222,"name":"黒紅","romaji":"KUROBENI","hex":"#3F2B36","rgb":[63,43,54],"cmyk":[86,85,64,50],"py":"hēi hóng"},{"index":223,"name":"茄子紺","romaji":"NASUKON","hex":"#572A3F","rgb":[87,42,63],"cmyk":[40,73,10,73],"py":"qié zi gàn"},{"index":224,"name":"葡萄鼠","romaji":"BUDOHNEZUMI","hex":"#5E3D50","rgb":[94,61,80],"cmyk":[73,77,54,17],"py":"pú táo shǔ"},{"index":225,"name":"鳩羽鼠","romaji":"HATOBANEZUMI","hex":"#72636E","rgb":[114,99,110],"cmyk":[68,64,51,6],"py":"jiū yǔ shǔ"},{"index":226,"name":"杜若","romaji":"KAKITSUBATA","hex":"#622954","rgb":[98,41,84],"cmyk":[77,92,48,21],"py":"dù ruò"},{"index":227,"name":"蒲葡","romaji":"EBIZOME","hex":"#6D2E5B","rgb":[109,46,91],"cmyk":[71,89,48,12],"py":"pú pú"},{"index":228,"name":"牡丹","romaji":"BOTAN","hex":"#C1328E","rgb":[193,50,142],"cmyk":[25,91,8,0],"py":"mǔ dān"},{"index":229,"name":"梅紫","romaji":"UMEMURASAKI","hex":"#A8497A","rgb":[168,73,122],"cmyk":[45,80,37,0],"py":"méi zǐ"},{"index":230,"name":"似紫","romaji":"NISEMURASAKI","hex":"#562E37","rgb":[86,46,55],"cmyk":[75,84,62,42],"py":"shì zǐ"},{"index":231,"name":"躑躅","romaji":"TSUTSUJI","hex":"#E03C8A","rgb":[224,60,138],"cmyk":[0,80,3,0],"py":"zhí zhú"},{"index":232,"name":"紫鳶","romaji":"MURASAKITOBI","hex":"#60373E","rgb":[96,55,62],"cmyk":[70,78,61,30],"py":"zǐ yuān"},{"index":233,"name":"白練","romaji":"SHIRONERI","hex":"#FCFAF2","rgb":[252,250,242],"cmyk":[0,3,11,0],"py":"bái liàn"},{"index":234,"name":"胡粉","romaji":"GOFUN","hex":"#FFFFFB","rgb":[255,255,251],"cmyk":[0,0,2,0],"py":"hú fěn"},{"index":235,"name":"白鼠","romaji":"SHIRONEZUMI","hex":"#BDC0BA","rgb":[189,192,186],"cmyk":[31,23,28,0],"py":"bái shǔ"},{"index":236,"name":"銀鼠","romaji":"GINNEZUMI","hex":"#91989F","rgb":[145,152,159],"cmyk":[52,39,36,0],"py":"yín shǔ"},{"index":237,"name":"鉛","romaji":"NAMARI","hex":"#787878","rgb":[120,120,120],"cmyk":[8,0,0,73],"py":"qiān"},{"index":238,"name":"灰","romaji":"HAI","hex":"#828282","rgb":[130,130,130],"cmyk":[0,0,0,70],"py":"huī"},{"index":239,"name":"素鼠","romaji":"SUNEZUMI","hex":"#787D7B","rgb":[120,125,123],"cmyk":[65,53,53,0],"py":"sù shǔ"},{"index":240,"name":"利休鼠","romaji":"RIKYUNEZUMI","hex":"#707C74","rgb":[112,124,116],"cmyk":[66,50,54,1],"py":"lì xiū shǔ"},{"index":241,"name":"鈍","romaji":"NIBI","hex":"#656765","rgb":[101,103,101],"cmyk":[5,0,0,80],"py":"dùn"},{"index":242,"name":"青鈍","romaji":"AONIBI","hex":"#535953","rgb":[83,89,83],"cmyk":[78,63,62,20],"py":"qīng dùn"},{"index":243,"name":"溝鼠","romaji":"DOBUNEZUMI","hex":"#4F4F48","rgb":[79,79,72],"cmyk":[78,65,65,30],"py":"gōu shǔ"},{"index":244,"name":"紅消鼠","romaji":"BENIKESHINEZUMI","hex":"#52433D","rgb":[82,67,61],"cmyk":[73,69,63,30],"py":"hóng xiāo shǔ"},{"index":245,"name":"藍墨茶","romaji":"AISUMICHA","hex":"#373C38","rgb":[55,60,56],"cmyk":[86,72,68,47],"py":"lán mò chá"},{"index":246,"name":"檳榔子染","romaji":"BINROJIZOME","hex":"#3A3226","rgb":[58,50,38],"cmyk":[79,72,72,50],"py":"bīn láng zi rǎn"},{"index":247,"name":"消炭","romaji":"KESHIZUMI","hex":"#434343","rgb":[67,67,67],"cmyk":[0,0,0,88],"py":"xiāo tàn"},{"index":248,"name":"墨","romaji":"SUMI","hex":"#1C1C1C","rgb":[28,28,28],"cmyk":[92,78,73,66],"py":"mò"},{"index":249,"name":"黒","romaji":"KURO","hex":"#080808","rgb":[8,8,8],"cmyk":[91,84,74,71],"py":"hēi"},{"index":250,"name":"呂","romaji":"RO","hex":"#0C0C0C","rgb":[12,12,12],"cmyk":[0,0,0,100],"py":"lǚ"}];
  var PALETTES = {
 "meta": {
  "generated": "",
  "sizes": [
   6,
   9,
   12,
   24,
   36,
   48
  ],
  "method": "OKLCh 色相分族 + 族内明度阶梯取样 + 底/主/辅/点/墨角色名额；同类别下小套严格包含于大套",
  "roles": {
   "底": "底色",
   "主": "主色",
   "辅": "辅色",
   "点": "点缀",
   "墨": "墨色"
  }
 },
 "categories": {
  "cn": {
   "label": "中国色",
   "note": "月白为纸、靛青立骨、石绿与竹绿铺陈青翠、藤黄提暖、朱红点睛、钢蓝收墨；冷色同族渐变，暖色互补破局。",
   "palettes": {
    "6": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "9": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "羽扇豆蓝",
      "hex": "#619AC3",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "翠蓝",
      "hex": "#1E9EB3",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "竹绿",
      "hex": "#1BA784",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "12": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "羽扇豆蓝",
      "hex": "#619AC3",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "翠蓝",
      "hex": "#1E9EB3",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "竹绿",
      "hex": "#1BA784",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "海王绿",
      "hex": "#248067",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "新禾绿",
      "hex": "#D2B116",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "24": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "羽扇豆蓝",
      "hex": "#619AC3",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "鷃蓝",
      "hex": "#144A74",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "翠蓝",
      "hex": "#1E9EB3",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "清水蓝",
      "hex": "#93D5DC",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "竹绿",
      "hex": "#1BA784",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "海王绿",
      "hex": "#248067",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "粉绿",
      "hex": "#83CBAC",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "新禾绿",
      "hex": "#D2B116",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "枯绿",
      "hex": "#B78D12",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "淡茧黄",
      "hex": "#F9D770",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "蒿黄",
      "hex": "#DFC243",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "灰蓝",
      "hex": "#21373D",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "古鼎灰",
      "hex": "#36292F",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "36": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "远山紫",
      "hex": "#CCCCD6",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "羽扇豆蓝",
      "hex": "#619AC3",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "鷃蓝",
      "hex": "#144A74",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "品蓝",
      "hex": "#2B73AF",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "宝石蓝",
      "hex": "#2486B9",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "翠蓝",
      "hex": "#1E9EB3",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "清水蓝",
      "hex": "#93D5DC",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "蔚蓝",
      "hex": "#29B7CB",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "竹绿",
      "hex": "#1BA784",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "海王绿",
      "hex": "#248067",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "粉绿",
      "hex": "#83CBAC",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "荷叶绿",
      "hex": "#1A6840",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "青矾绿",
      "hex": "#2C9678",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "新禾绿",
      "hex": "#D2B116",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "枯绿",
      "hex": "#B78D12",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "淡茧黄",
      "hex": "#F9D770",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "蒿黄",
      "hex": "#DFC243",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "碧螺春绿",
      "hex": "#867018",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "淡灰绿",
      "hex": "#AD9E5F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "豆蔻紫",
      "hex": "#AD6598",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "瓜瓤红",
      "hex": "#F68C60",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "赭石",
      "hex": "#862617",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "秋海棠红",
      "hex": "#EC2B24",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "灰蓝",
      "hex": "#21373D",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "古鼎灰",
      "hex": "#36292F",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "48": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "远山紫",
      "hex": "#CCCCD6",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "星灰",
      "hex": "#B2BBBE",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "靛青",
      "hex": "#1661AB",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "羽扇豆蓝",
      "hex": "#619AC3",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "鷃蓝",
      "hex": "#144A74",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "品蓝",
      "hex": "#2B73AF",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "宝石蓝",
      "hex": "#2486B9",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "蝶翅蓝",
      "hex": "#4E7CA1",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "翠蓝",
      "hex": "#1E9EB3",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "清水蓝",
      "hex": "#93D5DC",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "蔚蓝",
      "hex": "#29B7CB",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "闪蓝",
      "hex": "#7CABB1",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "蜻蜓蓝",
      "hex": "#3B818C",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "竹绿",
      "hex": "#1BA784",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "海王绿",
      "hex": "#248067",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "粉绿",
      "hex": "#83CBAC",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "荷叶绿",
      "hex": "#1A6840",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "青矾绿",
      "hex": "#2C9678",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "田园绿",
      "hex": "#68B88E",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "梧枝绿",
      "hex": "#69A794",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "宫殿绿",
      "hex": "#20894D",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "藤黄",
      "hex": "#FFD111",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "新禾绿",
      "hex": "#D2B116",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "枯绿",
      "hex": "#B78D12",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "淡茧黄",
      "hex": "#F9D770",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "蒿黄",
      "hex": "#DFC243",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "碧螺春绿",
      "hex": "#867018",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "淡灰绿",
      "hex": "#AD9E5F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "杏仁黄",
      "hex": "#F7E8AA",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "橄榄绿",
      "hex": "#5E5314",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "豆蔻紫",
      "hex": "#AD6598",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "牵牛紫",
      "hex": "#681752",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "菱锰红",
      "hex": "#D276A3",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "瓜瓤红",
      "hex": "#F68C60",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "赭石",
      "hex": "#862617",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "秋海棠红",
      "hex": "#EC2B24",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "淡罂粟红",
      "hex": "#EEA08C",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "钢蓝",
      "hex": "#0F1423",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "灰蓝",
      "hex": "#21373D",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "古鼎灰",
      "hex": "#36292F",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ]
   }
  },
  "jp": {
   "label": "日本传统色",
   "note": "胡粉作底、瑠璃立骨、若竹与浅葱铺青绿、山吹提暖、紅作一点、墨色收束；蓝绿同调，绯红破色。",
   "palettes": {
    "6": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "9": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "燕脂",
      "hex": "#9F353A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "12": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "浅葱",
      "hex": "#33A6B8",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "山吹茶",
      "hex": "#D19826",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "燕脂",
      "hex": "#9F353A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "猩猩緋",
      "hex": "#E83015",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "24": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "白鼠",
      "hex": "#BDC0BA",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "灰桜",
      "hex": "#D7C4BB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紅碧",
      "hex": "#7B90D2",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "浅葱",
      "hex": "#33A6B8",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "藍",
      "hex": "#0D5661",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "山吹茶",
      "hex": "#D19826",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "狐",
      "hex": "#9B6E23",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "浅黄",
      "hex": "#FAD689",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "菖蒲",
      "hex": "#6F3381",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "燕脂",
      "hex": "#9F353A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "猩猩緋",
      "hex": "#E83015",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "鉛丹",
      "hex": "#D75455",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "甚三紅",
      "hex": "#EB7A77",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "檳榔子染",
      "hex": "#3A3226",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "36": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "白鼠",
      "hex": "#BDC0BA",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "灰桜",
      "hex": "#D7C4BB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紅碧",
      "hex": "#7B90D2",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "千草",
      "hex": "#3A8FB7",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "浅葱",
      "hex": "#33A6B8",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "藍",
      "hex": "#0D5661",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "白群",
      "hex": "#78C2C4",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "木賊",
      "hex": "#2D6D4B",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "山吹茶",
      "hex": "#D19826",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "狐",
      "hex": "#9B6E23",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "浅黄",
      "hex": "#FAD689",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "薄香",
      "hex": "#EBB471",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "丁子染",
      "hex": "#B07736",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "金茶",
      "hex": "#C7802D",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "菖蒲",
      "hex": "#6F3381",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "半",
      "hex": "#986DB2",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "燕脂",
      "hex": "#9F353A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "猩猩緋",
      "hex": "#E83015",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "鉛丹",
      "hex": "#D75455",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "甚三紅",
      "hex": "#EB7A77",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "苺",
      "hex": "#B5495B",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "躑躅",
      "hex": "#E03C8A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "紅梅",
      "hex": "#E16B8C",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "長春",
      "hex": "#BF6766",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "檳榔子染",
      "hex": "#3A3226",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "紫紺",
      "hex": "#3C2F41",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "48": [
     {
      "name": "胡粉",
      "hex": "#FFFFFB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "白鼠",
      "hex": "#BDC0BA",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "灰桜",
      "hex": "#D7C4BB",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紅碧",
      "hex": "#7B90D2",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "千草",
      "hex": "#3A8FB7",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "勿忘草",
      "hex": "#7DB9DE",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "瑠璃紺",
      "hex": "#0B346E",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "浅葱",
      "hex": "#33A6B8",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "藍",
      "hex": "#0D5661",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "白群",
      "hex": "#78C2C4",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "錆御納戸",
      "hex": "#336774",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "錆浅葱",
      "hex": "#6699A1",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "木賊",
      "hex": "#2D6D4B",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑青",
      "hex": "#24936E",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "薄青",
      "hex": "#91B493",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "藍海松茶",
      "hex": "#0F4C3A",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "山吹茶",
      "hex": "#D19826",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "狐",
      "hex": "#9B6E23",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "浅黄",
      "hex": "#FAD689",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "薄香",
      "hex": "#EBB471",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "丁子染",
      "hex": "#B07736",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "金茶",
      "hex": "#C7802D",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "黄朽葉",
      "hex": "#D9AB42",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "菖蒲",
      "hex": "#6F3381",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "半",
      "hex": "#986DB2",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "深紫",
      "hex": "#4A225D",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "紅藤",
      "hex": "#B481BB",
      "role": "辅",
      "family": "purple",
      "origin": "jp"
     },
     {
      "name": "紅",
      "hex": "#CB1B45",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "燕脂",
      "hex": "#9F353A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "猩猩緋",
      "hex": "#E83015",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "鉛丹",
      "hex": "#D75455",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "甚三紅",
      "hex": "#EB7A77",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "苺",
      "hex": "#B5495B",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "躑躅",
      "hex": "#E03C8A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "紅梅",
      "hex": "#E16B8C",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "長春",
      "hex": "#BF6766",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "深緋",
      "hex": "#86473F",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "鴇",
      "hex": "#EEA9A9",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "檳榔子染",
      "hex": "#3A3226",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "紫紺",
      "hex": "#3C2F41",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ]
   }
  },
  "all": {
   "label": "中日合璧",
   "note": "取两国经典色合为一炉：月白（中）为底、瑠璃（日）立骨、石绿（中）与若竹（日）接青绿、山吹（日）提暖、朱红（中）点睛、墨（日）收束。",
   "palettes": {
    "6": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "9": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "青碧",
      "hex": "#268785",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "12": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "青碧",
      "hex": "#268785",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "风帆黄",
      "hex": "#DC9123",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     }
    ],
    "24": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "青碧",
      "hex": "#268785",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "瓶覗",
      "hex": "#A5DEE4",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "风帆黄",
      "hex": "#DC9123",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "黄唐茶",
      "hex": "#C18A26",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "雅梨黄",
      "hex": "#FBC82F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "肉色",
      "hex": "#F7C173",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "长石灰",
      "hex": "#363433",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "野葡萄紫",
      "hex": "#302F4B",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "36": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "远山紫",
      "hex": "#CCCCD6",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "景泰蓝",
      "hex": "#2775B6",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "鷃蓝",
      "hex": "#144A74",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "青碧",
      "hex": "#268785",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "瓶覗",
      "hex": "#A5DEE4",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "御召茶",
      "hex": "#376B6D",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "青磁",
      "hex": "#69B0AC",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "荷叶绿",
      "hex": "#1A6840",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "葱绿",
      "hex": "#40A070",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "风帆黄",
      "hex": "#DC9123",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "黄唐茶",
      "hex": "#C18A26",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "雅梨黄",
      "hex": "#FBC82F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "肉色",
      "hex": "#F7C173",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "蜴蜊绿",
      "hex": "#835E1D",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "豆蔻紫",
      "hex": "#AD6598",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "洗朱",
      "hex": "#FB966E",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "赭石",
      "hex": "#862617",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "緋",
      "hex": "#CC543A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "长石灰",
      "hex": "#363433",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "野葡萄紫",
      "hex": "#302F4B",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ],
    "48": [
     {
      "name": "月白",
      "hex": "#EEF7F2",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "珍珠灰",
      "hex": "#E4DFD7",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "远山紫",
      "hex": "#CCCCD6",
      "role": "底",
      "family": "base",
      "origin": "cn"
     },
     {
      "name": "白鼠",
      "hex": "#BDC0BA",
      "role": "底",
      "family": "base",
      "origin": "jp"
     },
     {
      "name": "瑠璃",
      "hex": "#005CAF",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "群青",
      "hex": "#51A8DD",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "紺青",
      "hex": "#113285",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "景泰蓝",
      "hex": "#2775B6",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "鷃蓝",
      "hex": "#144A74",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "勿忘草",
      "hex": "#7DB9DE",
      "role": "主",
      "family": "blue",
      "origin": "jp"
     },
     {
      "name": "宝石蓝",
      "hex": "#2486B9",
      "role": "主",
      "family": "blue",
      "origin": "cn"
     },
     {
      "name": "石绿",
      "hex": "#57C3C2",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "青碧",
      "hex": "#268785",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "瓶覗",
      "hex": "#A5DEE4",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "御召茶",
      "hex": "#376B6D",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "青磁",
      "hex": "#69B0AC",
      "role": "辅",
      "family": "teal",
      "origin": "jp"
     },
     {
      "name": "蔚蓝",
      "hex": "#29B7CB",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "美蝶绿",
      "hex": "#12AA9C",
      "role": "辅",
      "family": "teal",
      "origin": "cn"
     },
     {
      "name": "若竹",
      "hex": "#5DAC81",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "緑",
      "hex": "#227D51",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "白緑",
      "hex": "#A8D8B9",
      "role": "辅",
      "family": "green",
      "origin": "jp"
     },
     {
      "name": "荷叶绿",
      "hex": "#1A6840",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "葱绿",
      "hex": "#40A070",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "粉绿",
      "hex": "#83CBAC",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "毛绿",
      "hex": "#66C18C",
      "role": "辅",
      "family": "green",
      "origin": "cn"
     },
     {
      "name": "山吹",
      "hex": "#FFB11B",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "风帆黄",
      "hex": "#DC9123",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "黄唐茶",
      "hex": "#C18A26",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "雅梨黄",
      "hex": "#FBC82F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "肉色",
      "hex": "#F7C173",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "蜴蜊绿",
      "hex": "#835E1D",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "凋叶棕",
      "hex": "#E7A23F",
      "role": "辅",
      "family": "yellow",
      "origin": "cn"
     },
     {
      "name": "白橡",
      "hex": "#DCB879",
      "role": "辅",
      "family": "yellow",
      "origin": "jp"
     },
     {
      "name": "青莲",
      "hex": "#8B2671",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "豆蔻紫",
      "hex": "#AD6598",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "牵牛紫",
      "hex": "#681752",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "菱锰红",
      "hex": "#D276A3",
      "role": "辅",
      "family": "purple",
      "origin": "cn"
     },
     {
      "name": "朱红",
      "hex": "#ED5126",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "鹤顶红",
      "hex": "#D42517",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "覆盆子红",
      "hex": "#AC1F18",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "草莓红",
      "hex": "#EF6F48",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "洗朱",
      "hex": "#FB966E",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "赭石",
      "hex": "#862617",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "緋",
      "hex": "#CC543A",
      "role": "点",
      "family": "red",
      "origin": "jp"
     },
     {
      "name": "颊红",
      "hex": "#EEAA9C",
      "role": "点",
      "family": "red",
      "origin": "cn"
     },
     {
      "name": "墨",
      "hex": "#1C1C1C",
      "role": "墨",
      "family": "ink",
      "origin": "jp"
     },
     {
      "name": "长石灰",
      "hex": "#363433",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     },
     {
      "name": "野葡萄紫",
      "hex": "#302F4B",
      "role": "墨",
      "family": "ink",
      "origin": "cn"
     }
    ]
   }
  }
 }
};
  var API = {
    meta: {"generated": "", "cn": {"count": 760, "core": 526, "extended": 234}, "jp": {"count": 250}},
    cn: CN,
    jp: JP,
    palettes: PALETTES,
    find: function (q, set) {
      q = String(q || '').trim().toLowerCase();
      if (!q) return [];
      var pool = set === 'jp' ? JP : set === 'cn' ? CN : CN.concat(JP);
      return pool.filter(function (c) {
        return (c.name + ' ' + (c.pinyin || '') + ' ' + (c.py || '') + ' ' + (c.romaji || '') + ' ' + c.hex).toLowerCase().indexOf(q) !== -1;
      });
    },
    byHex: function (hex) {
      hex = '#' + String(hex || '').replace('#', '').toUpperCase();
      return CN.concat(JP).filter(function (c) { return c.hex === hex; });
    },
    random: function (set, tier) {
      var pool = set === 'jp' ? JP : set === 'cn' ? CN : CN.concat(JP);
      if (tier) pool = pool.filter(function (c) { return c.tier === tier; });
      return pool[Math.floor(Math.random() * pool.length)];
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = API;
  root.TraditionalColors = API;
})(typeof window !== 'undefined' ? window : globalThis);

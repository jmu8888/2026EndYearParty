/**
 * 2026年度总结会出席名单：把勾选保存在这个 Google 表格里。
 * 第一次使用：上方函数选 setup，点“运行”并授权，然后部署为网页应用。
 * @OnlyCurrentDoc
 */
var SHEET = '出席名单';

// 编号、姓名、身份。编号和网页对应，不要改动或重复使用。
var LIST = [
  [1, "龚锦", "第1届会长"],
  [2, "何晓慧", "第3、4届会长"],
  [3, "冯宁平", "第7届会长；前任理事长"],
  [4, "孙杰", "第8、9届会长"],
  [5, "周刚", "第10、11届会长；甘肃同乡联谊会会长"],
  [6, "徐江", "第12届会长（现任）；前任理事长"],
  [7, "黄雷", "前任理事长"],
  [8, "袁小方", "安徽同乡联合会会长"],
  [9, "王维", "北京同乡会会长"],
  [10, "朱晓波", "重庆同乡会会长"],
  [11, "乔景渌", "东北同乡会会长"],
  [12, "郑乔云", "美国福建同乡联合会会长；商务发展委员会"],
  [13, "陈思和", "福建同乡会会长"],
  [14, "叶爱军", "广东同乡会会长"],
  [15, "伍泽强", "广东同乡会继任会长"],
  [16, "黄胭樱", "广西同乡会会长；白金赞助商（国田集团）"],
  [17, "王超杰", "海南同乡会会长；副秘书长（Eric Wang）"],
  [18, "张明慧", "河北同乡会会长；副秘书长"],
  [19, "白任奎", "河南同乡会会长"],
  [20, "王晴阳", "黑龙江同乡会会长；财务经理"],
  [21, "蔡春生", "湖北同乡会会长；秘书长、社区服务部部长"],
  [22, "朱峻", "湖北同乡会会长"],
  [23, "谢红", "湖南同乡会会长"],
  [24, "彭根永", "湖南同乡会会长（卸任会长）"],
  [25, "高杨", "华北同乡会会长；副会长"],
  [26, "金英姬", "吉林同乡会会长；志愿者部部长"],
  [27, "傅有彤", "江苏暨南京同乡会会长"],
  [28, "龚文萍", "江西同乡会会长"],
  [29, "黄闪", "辽宁同乡会会长"],
  [30, "康雨鑫", "南通同乡会会长；副会长、信息技术部部长"],
  [31, "杨小平", "内蒙古同乡会会长；健康服务部部长"],
  [32, "李燕", "宁夏同乡会会长"],
  [33, "潘玮", "青海同乡会会长"],
  [34, "侯赣东", "山东同乡会会长；会员服务部部长"],
  [35, "李莹", "山西同乡会会长"],
  [36, "闫格", "陕西同乡会会长；副秘书长"],
  [37, "何洁", "上海同乡联合会会长；摄影"],
  [38, "杨帆", "四川暨重庆同乡会会长"],
  [39, "郭辉灵", "天津同乡会会长；副会长、总务后勤部部长"],
  [40, "曹秋华", "无锡同乡会会长"],
  [41, "孙焰", "西北同乡会会长"],
  [42, "王晓辉", "海外新疆联合会会长"],
  [43, "马六生", "徐州同乡会会长"],
  [44, "徐敏", "盐城同乡会会长；副会长"],
  [45, "程绍铭", "云南同乡会会长；法律顾问、理事会秘书长"],
  [46, "包昌鑫", "浙江同乡会会长；副秘书长"],
  [47, "姜岳洋", "常务副会长、商务发展委员会"],
  [48, "龚剑平", "副会长、讲座部部长"],
  [49, "胡宏", "副会长、艺术委员会"],
  [50, "廖伟", "副会长、公共关系部部长"],
  [51, "穆建西", "副会长、艺术委员会"],
  [52, "王博", "副会长、赞助筹款部部长；黄金赞助商（跨聚签证服务中心）"],
  [53, "许纲", "副会长、资产管理部部长"],
  [54, "余本智", "副会长、会计、票务部部长"],
  [55, "翟相林", "副会长、科技发展部部长"],
  [56, "林芳", "财务总监"],
  [57, "钟家钰", "法律顾问；白金赞助商（钟家钰律师事务所）"],
  [58, "胡荣华", "理事长（现任）、艺术委员会"],
  [59, "刘佳", "商务发展委员会"],
  [60, "刘玉红", "体育部部长"],
  [61, "钱美华", "青少年部部长"],
  [62, "于川江", "技术支持部部长"],
  [63, "乔楠", "前任副会长（第10届）"],
  [64, "王龙来", "前任秘书长（第4届）；海南同乡会前会长"],
  [65, "严建华", "摄影义工"],
  [66, "夏正（华府童心）", "摄影义工"],
  [67, "燕松虎", "摄影义工"],
  [68, "小小鸟", "摄影"],
  [69, "杨莉", "摄像"],
  [70, "龙工", "视频制作播放义工"],
  [71, "唐爽", "音响义工"],
  [72, "徐洪庆", "音响义工"],
  [73, "Jennifer", "匹克球公开赛义工；内蒙古同乡会"],
  [74, "代表待定", "冠名赞助商：切萨彼葡萄园&酒庄"],
  [75, "张卫国", "冠名赞助商：阿斯蒂星 Osteosyn"],
  [76, "尹倩", "冠名赞助商：阿斯蒂星 Osteosyn"],
  [77, "Hanna He", "白金赞助商：BNK HOME LLC"],
  [78, "董晓", "白金赞助商：BuildUhome"],
  [79, "代表待定", "白金赞助商：王道酒业"],
  [80, "代表待定", "白金赞助商：Wei’s Windows & Door"],
  [81, "邹老师", "白金赞助商：华盛顿科技大学"],
  [82, "厉达", "白金赞助商：瑞麦地产"],
  [83, "饶博士 Tony Rao", "白金赞助商：BitradeX 币睿交易所"],
  [84, "代表待定", "黄金赞助商：乐康居家护理服务"],
  [85, "张菊梅", "黄金赞助商：盛达地产"],
  [86, "代表待定", "黄金赞助商：方太 FOTILE"],
  [87, "张丽清", "黄金赞助商：梅张会计师楼"],
  [88, "代表待定", "黄金赞助商：老板电器 ROBAM"],
  [89, "大为", "黄金赞助商：瓷禧茶坊"],
  [90, "杨震", "黄金赞助商：美东学苑（院长）"],
  [91, "李振山", "黄金赞助商：美国天下单身同年同月同日生旅游（CEO）"],
  [92, "代表待定", "黄金赞助商：乐园老人康养中心"],
  [93, "张女士", "黄金赞助商：极光财富集团"],
  [94, "代表待定", "黄金赞助商：美亚理财保险公司"],
  [95, "代表待定", "黄金赞助商：美国环线地产公司"],
  [96, "何渭礼", "捐款人"]
];

// 建表并填入名单。重复运行会按 LIST 重写名单，已有的勾选会保留。
function setup() {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET, 0);
    var old = read_(sh);
    sh.getRange('A:D').clearContent().clearDataValidations();
    sh.getRange(1, 1, 1, 4).setValues([['编号', '姓名', '身份', '是否出席']]).setFontWeight('bold');
    sh.getRange(2, 1, LIST.length, 4).setValues(LIST.map(function (p) {
      return [p[0], p[1], p[2], old[p[0]] === true];
    }));
    sh.getRange(2, 4, LIST.length, 1).insertCheckboxes();
    sh.getRange('F1').setValue('确认出席人数').setFontWeight('bold');
    sh.getRange('G1').setFormula('=COUNTIF(D2:D,TRUE)');
    sh.setFrozenRows(1);
    sh.setColumnWidth(2, 140);
    sh.setColumnWidth(3, 380);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

// 网页读取：只返回编号和是否出席。
function doGet() {
  return json_({ ok: true, present: read_(sheet_()) });
}

// 网页勾选：只能改一个人的“是否出席”，其他内容改不了。
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    if (typeof d.id !== 'number' || typeof d.present !== 'boolean') return json_({ ok: false, error: 'bad request' });
    lock.waitLock(20000);
    var sh = sheet_(), n = sh.getLastRow() - 1;
    var ids = n > 0 ? sh.getRange(2, 1, n, 1).getValues() : [];
    for (var i = 0; i < ids.length; i++) {
      if (ids[i][0] === d.id) {
        sh.getRange(i + 2, 4).setValue(d.present);
        SpreadsheetApp.flush();
        return json_({ ok: true });
      }
    }
    return json_({ ok: false, error: 'not found' });
  } catch (err) {
    return json_({ ok: false, error: 'failed' });
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  if (!sh) throw new Error('请先运行 setup');
  return sh;
}

function read_(sh) {
  var out = {}, n = sh.getLastRow() - 1;
  if (n > 0) sh.getRange(2, 1, n, 4).getValues().forEach(function (r) {
    if (typeof r[0] === 'number') out[r[0]] = r[3] === true;
  });
  return out;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

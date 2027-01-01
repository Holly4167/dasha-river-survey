'use strict';
const revision='12';
window.visit={
 "gender": ["男", "女", "不愿透露"],
 "groups": [
  "通行",
  "休息乘凉",
  "运动娱乐",
  "交流陪伴",
  "玩耍探索"
 ],
 "recognized": [
  "通行",
  "休息乘凉",
  "运动娱乐",
  "交流陪伴",
  "玩耍探索",
  "其他",
  "没特别留意",
  "都不适合"
 ],
 "trips": [
  "步行",
  "骑自行车",
  "跑步",
  "推婴儿车",
  "推自行车",
  "其他方式"
 ],
 "purpose10": [
  "散步放松",
  "跑步健身",
  "骑行",
  "带孩子玩",
  "休息乘凉",
  "朋友聚会",
  "观赏自然",
  "日常通行",
  "摄影",
  "其他"
 ],
 "improvements": [
  "改善照明",
  "减少人车干扰",
  "增加舒适坐处",
  "改善绿化卫生",
  "加强临水防护",
  "保障儿童安全",
  "增加运动空间",
  "自然科普互动",
  "大沙河文化展示",
  "改善入口指引",
  "保留现状",
  "其他"
 ],
 "outcome10": [
  "直接完成",
  "调整后完成",
  "中途停止",
  "说不清"
 ],
 "items": {
  "A1": [
   "找到入口并进入桥下",
   "从您来的方向找到入口、进入桥下，容易吗？"
  ],
  "A2": [
   "沿河通过",
   "按这次的通行方式，连续穿过桥下容易吗？"
  ],
  "A3": [
   "与人错身让行",
   "遇到迎面来的人或车，错身通过容易吗？"
  ],
  "B1": [
   "找座位",
   "当时找到合适的地方坐下，容易吗？"
  ],
  "B2": [
   "停下乘凉",
   "想歇脚时，找到能遮住阳光的地方容易吗？"
  ],
  "B3": [
   "坐下休息",
   "坐下后，不受打扰地继续休息容易吗？"
  ],
  "C1": [
   "个人健身",
   "在原地伸展手脚、完成动作容易吗？"
  ],
  "C2": [
   "集体锻炼",
   "和大家保持间距、一起完成动作容易吗？"
  ],
  "C3": [
   "唱歌、跳舞等文艺活动",
   "按计划唱歌、跳舞或参加其他文艺活动，容易吗？"
  ],
  "D1": [
   "和别人聊天",
   "聊天时听清对方说话，容易吗？"
  ],
  "D2": [
   "与同伴一起停留",
   "和同伴一起坐着或站着停留，容易吗？"
  ],
  "D3": [
   "看护孩子",
   "留在原处，持续看清孩子的活动容易吗？"
  ],
  "D4": [
   "走到孩子身边",
   "需要过去时，走到孩子身边容易吗？"
  ],
  "E1": [
   "孩子攀爬护坡",
   "孩子用手脚借力爬上坡面，容易吗？"
  ],
  "E2": [
   "孩子观察动植物",
   "从孩子的高度看清动植物，容易吗？"
  ],
  "E3": [
   "孩子沿坡滑下",
   "孩子滑到坡脚时，停稳脚步容易吗？"
  ],
  "T1": [
   "从上层步道下到临栏平台",
   "走到靠水的木平台，容易吗？"
  ],
  "O1": [
   "观鱼"
  ],
  "O2": [
   "喂鱼"
  ],
  "O3": [
   "钓鱼"
  ],
  "O4": [
   "看鸟"
  ],
  "O5": [
   "倚栏看景"
  ],
  "O6": [
   "拍照"
  ],
  "O7": [
   "陪孩子玩"
  ],
  "O8": [
   "自己沿坡面滑下"
  ],
  "O9": [
   "在岸边观察水生动植物"
  ],
  "O10": [
   "在卵石面上走动"
  ],
  "O11": [
   "轮滑"
  ],
  "O12": [
   "看赛艇或龙舟"
  ],
  "O13": [
   "在低岸停留"
  ],
  "O14": [
   "临栏站立"
  ],
  "O15": [
   "自带坐具歇脚"
  ],
  "O16": [
   "观看表演"
  ]
 },
 "recall": {
  "labels": {
   "C": "锻炼、唱歌或跳舞",
   "D": "和人聊天、一起停留或照看孩子",
   "E": "孩子在这里玩耍、观察动植物"
  },
  "states": {
   "past": "以前在这里做过",
   "known": "知道能做，没做过",
   "unnoticed": "之前没想到能这样做",
   "blocked": "想过，但觉得做不了",
   "na": "与我无关",
   "unsure": "说不清"
  },
  "child": {
   "past": "孩子以前在这儿玩过",
   "known": "知道能玩，孩子没玩过",
   "unnoticed": "之前没想到能这样玩",
   "blocked": "想过，但觉得玩不了",
   "na": "没带孩子来过",
   "unsure": "说不清"
  },
  "reasons": {
   "need": "没有需要",
   "time": "没时间",
   "company": "缺少同伴",
   "gear": "没带用具",
   "space": "地方不够或被占用",
   "noise": "太吵或不舒服",
   "risk": "担心不安全",
   "rule": "不确定是否允许",
   "ban": "有明确规定限制",
   "other": "其他"
  }
 }
};
window.shoreBook={
 "B03-east": {
  "id": "03e",
  "ref": "P495",
  "detail": "木道沿砾坡转弯，外侧是浅水河床",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K07"
  ]
 },
 "B06-east": {
  "id": "06e",
  "ref": "P481",
  "detail": "台阶下接木栈道，临河一侧是红色栏杆",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5",
   "O14",
   "O15"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K07",
   "K08"
  ]
 },
 "B07-east": {
  "id": "07e",
  "ref": "P475",
  "detail": "草坡与芦苇之间的石铺小路",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K07"
  ]
 },
 "B10-west": {
  "id": "10w",
  "ref": "P454",
  "detail": "斜撑和挡墙之间的木道，入口有侧门",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06"
  ]
 },
 "B11-east": {
  "id": "11e",
  "ref": "P444",
  "detail": "蓝边路与临栏步道，桥面种有花带",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O2",
   "O5",
   "O6",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08",
   "K09"
  ]
 },
 "B11-west": {
  "id": "11w",
  "ref": "P431",
  "detail": "石坎靠坡，柱列与绿带在步道另一侧",
  "seat": "石坎",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O6"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K07",
   "K08"
  ],
  "outside": [
   "K08"
  ]
 },
 "B12-east": {
  "id": "12e",
  "ref": "P425",
  "detail": "圆柱分隔骑行道和临河木平台",
  "seat": "石坎",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O2",
   "O4",
   "O5",
   "O6",
   "O7",
   "O14",
   "O16"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09"
  ]
 },
 "B12-west": {
  "id": "12w",
  "ref": "P412",
  "detail": "低矮石墙与桥墩之间的沿河路",
  "seat": "石坎",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08"
  ]
 },
 "B13-east": {
  "id": "13e",
  "ref": "P404",
  "detail": "沿河通道一侧是护坡，另一侧是红色栏杆",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "D3",
   "D4",
   "O5",
   "O6",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08"
  ],
  "unpictured": [
   "D"
  ]
 },
 "B13-west": {
  "id": "13w",
  "ref": "P379",
  "detail": "白色挡墙与木栏杆夹出的沿岸窄道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "O5",
   "O6",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08"
  ]
 },
 "B15-east": {
  "id": "15e",
  "ref": "P361",
  "detail": "草坡下有长椅，木道沿水边延伸",
  "seat": "长椅",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O7"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06"
  ]
 },
 "B15-west": {
  "id": "15w",
  "ref": "P366",
  "detail": "红拱桥下的坡边长椅，步道在椅子前方",
  "seat": "长椅",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O7"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06"
  ]
 },
 "B16-east": {
  "id": "16e",
  "ref": "P350",
  "detail": "蓝线旁是护坡，行人走临河一侧的步道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D3",
   "D4",
   "O5",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08",
   "K09"
  ]
 },
 "B16-west": {
  "id": "16w",
  "ref": "P332",
  "detail": "柱间木坐阶，临栏通道在坐阶前",
  "seat": "木坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08"
  ]
 },
 "B17-east": {
  "id": "17e",
  "ref": "P325",
  "detail": "廊桥下方的宽梯和木坐阶，步道在座前",
  "seat": "木坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "D3",
   "D4",
   "O5",
   "O6",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K08",
   "K09"
  ],
  "outside": [
   "K08"
  ]
 },
 "B17-west": {
  "id": "17w",
  "ref": "P323",
  "detail": "钢桁架下方的沿河步道与临水护栏",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5",
   "O6",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08"
  ]
 },
 "B18-east": {
  "id": "18e",
  "ref": "P297",
  "detail": "蓝线沿车道转弯，紧贴混凝土护坡",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "D3",
   "D4",
   "O5",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08",
   "K09"
  ],
  "outside": [
   "K08"
  ],
  "unpictured": [
   "D"
  ]
 },
 "B18-west": {
  "id": "18w",
  "ref": "P290",
  "detail": "沿河步道外侧是栏杆，内侧为连续坐阶",
  "seat": "坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08"
  ]
 },
 "B19-east": {
  "id": "19e",
  "ref": "P267",
  "detail": "上层路旁是桥柱和砌石坡，下方是浅水岸线",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O2",
   "O3",
   "O4",
   "O7",
   "O9",
   "O13"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K07",
   "K09"
  ]
 },
 "B19-west": {
  "id": "19w",
  "ref": "P250",
  "detail": "桥柱穿过石坡，坡下是近水浅滩",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O3",
   "O7",
   "O9",
   "O13"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K07"
  ]
 },
 "B20-east": {
  "id": "20e",
  "ref": "P237",
  "detail": "木平台与连续坐阶相连，桥下有开敞区域",
  "seat": "木坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O2",
   "O3",
   "O5",
   "O6",
   "O7",
   "O14",
   "O16"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09"
  ]
 },
 "B20-west": {
  "id": "20w",
  "ref": "P216",
  "detail": "靠花池的长座，通行带与临水栏杆并行",
  "seat": "花池座缘",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O2",
   "O4",
   "O5",
   "O6",
   "O7",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09"
  ]
 },
 "B21-east": {
  "id": "21e",
  "ref": "P183",
  "detail": "绿化紧贴斜撑，桥下通道较窄",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K07"
  ]
 },
 "B21-west": {
  "id": "21w",
  "ref": "P199",
  "detail": "斜撑与挡墙之间的沿岸窄道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K07"
  ]
 },
 "B22-east": {
  "id": "22e",
  "ref": "P148",
  "detail": "梁下窄路与木坐阶相邻，靠近绿带",
  "seat": "木坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C3",
   "D1",
   "D2",
   "O6",
   "O16"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K09"
  ]
 },
 "B22-west": {
  "id": "22w",
  "ref": "P154",
  "detail": "宽木平台一侧是连续的浅色斜墙",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "C1",
   "C2",
   "D1",
   "D2",
   "D3",
   "D4",
   "E1",
   "O6",
   "O7",
   "O10"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K07",
   "K09"
  ]
 },
 "B23-east": {
  "id": "23e",
  "ref": "P110",
  "detail": "蓝边道旁的硬坡和坐台，靠河侧为木平台",
  "seat": "坐台",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E1",
   "O5",
   "O6",
   "O7",
   "O14",
   "O16"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09"
  ]
 },
 "B23-west": {
  "id": "23w",
  "ref": "P119",
  "detail": "桥墩旁的分道通路，沿河一侧有栏杆",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5",
   "O6",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08"
  ]
 },
 "B24-east": {
  "id": "24e",
  "ref": "P092",
  "detail": "肋梁下的蓝边道与树池旁步道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K09",
   "K08"
  ],
  "outside": [
   "K08"
  ]
 },
 "B24-west": {
  "id": "24w",
  "ref": "P071",
  "detail": "桥柱和绿带之间的窄步道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08"
  ],
  "outside": [
   "K08"
  ]
 },
 "B25-east": {
  "id": "25e",
  "ref": "P097",
  "detail": "平梁段的蓝边通道、花盆和分隔绿带",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08",
   "K09"
  ],
  "outside": [
   "K08"
  ]
 },
 "B25-west": {
  "id": "25w",
  "ref": "P064",
  "detail": "立交桥下有栏杆的窄木道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08"
  ]
 },
 "B26-east": {
  "id": "26e",
  "ref": "P051",
  "detail": "柱列与栏杆之间的沿河路",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08"
  ]
 },
 "B26-west": {
  "id": "26w",
  "ref": "P050",
  "detail": "绿带旁的长木座，椅前有骑行通道",
  "seat": "长木座",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K08"
  ]
 },
 "B27-east": {
  "id": "27e",
  "ref": "P030",
  "detail": "低梁下的转弯口，通道在前方汇合",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K07",
   "K08"
  ]
 },
 "B27-west": {
  "id": "27w",
  "ref": "P029",
  "detail": "临河步道与草地边的长椅",
  "seat": "长椅",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K08"
  ]
 },
 "B28-east": {
  "id": "28e",
  "ref": "P021",
  "detail": "花桥下的错位围栏和沿河步道",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "O5",
   "O11",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K08"
  ]
 },
 "B28-west": {
  "id": "28w",
  "ref": "P023",
  "detail": "柱间有木质阶座，步道旁是条形绿带",
  "seat": "木坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "D1",
   "D2",
   "O5",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K08"
  ],
  "outside": [
   "K08"
  ]
 },
 "B29-east": {
  "id": "29e",
  "ref": "P004",
  "detail": "圆柱旁的临水木平台与石铺路",
  "seat": "",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "C1",
   "C2",
   "D1",
   "D2",
   "D3",
   "D4",
   "E2",
   "O1",
   "O4",
   "O5",
   "O6",
   "O7",
   "O12",
   "O14"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K06",
   "K08",
   "K09"
  ]
 },
 "B29-west": {
  "id": "29w",
  "ref": "P010",
  "detail": "通道靠近木平台与绿地，长椅在路边",
  "seat": "长椅",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "O5",
   "O6",
   "O12",
   "O14",
   "O16"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K10",
   "K05",
   "K06",
   "K08",
   "K09"
  ]
 },
 "B14-east": {
  "id": "east",
  "ref": "P580、P562",
  "detail": "上层步道、面水坐阶与下层临栏平台",
  "seat": "坐阶",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E1",
   "E2",
   "E3",
   "T1",
   "O1",
   "O2",
   "O3",
   "O4",
   "O5",
   "O6",
   "O7",
   "O8"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09",
   "K10"
  ]
 },
 "B14-west": {
  "id": "west",
  "ref": "P574、P604",
  "detail": "木坐台、沿河通道与护坡",
  "seat": "木坐台",
  "allowed": [
   "A1",
   "A2",
   "A3",
   "B1",
   "B2",
   "B3",
   "C1",
   "C2",
   "C3",
   "D1",
   "D2",
   "D3",
   "D4",
   "E1",
   "E2",
   "E3",
   "O1",
   "O2",
   "O3",
   "O4",
   "O5",
   "O6",
   "O7",
   "O8"
  ],
  "conditions": [
   "K01",
   "K02",
   "K03",
   "K04",
   "K05",
   "K06",
   "K07",
   "K08",
   "K09",
   "K10"
  ]
 }
};

;
// Source rectangles and outlines refer to the user's 1360 × 2048 illustrated guide.
// The last column traces each leader from the corresponding river reach on the bridge map.
const places=[
 ['研理平台',[1061,315,276,160,'0,0 276,0 276,123 107,122 105,160 75,160 75,130 0,100'],[1115,-49,196],'1127,221 1121,116 1212,116 1212,92'],
 ['密林栈道',[974,483,286,217,'5,95 32,49 150,24 197,1 285,0 285,202 23,217 0,204'],[1078,300,210],'1054,226 1079,281 1184,281 1184,300'],
 ['嘻游草坪',[716,147,364,206,'0,85 83,85 92,0 364,0 364,204 250,192 94,177 0,171'],[762,-53,248],'951,300 957,271 957,127 895,127 895,110'],
 ['河畔剧场',[528,274,352,214,'0,0 183,0 226,40 298,74 352,74 352,214 300,214 294,202 64,211 65,142 0,119'],[498,9,227],'775,332 780,297 780,196 715,187 620,187 620,170'],
 ['学院茶室',[687,598,315,195,'0,83 22,83 25,57 85,14 134,4 284,0 284,97 315,126 315,195 0,195'],[638,484,188],'658,340 636,369 636,469 735,469 735,484'],
 ['水上赛道',[452,447,146,88,'0,0 146,0 146,55 101,55 101,66 60,68 59,88 0,88'],[403,84,93],'497,344 510,319 510,215 450,215 450,162'],
 ['自然教室',[306,314,188,105,'1,29 64,4 178,4 177,59 188,76 182,96 72,105 3,90'],[164,124,175],'378,371 344,319 249,319 249,245'],
 ['九祥岭湿地公园',[10,214,438,329,'0,0 299,0 299,134 304,168 294,189 334,204 337,231 438,231 438,329 287,329 232,295 205,278 0,278'],[29,315,215],'355,455 316,455 316,523 137,523 137,500'],
 ['河岸挑台',[357,705,229,205,'0,37 71,37 86,0 229,0 229,205 137,205 137,145 0,142'],[436,485,144],'309,549 385,549 385,575 436,575'],
 ['树屋、林中栈道',[18,593,330,211,'0,0 296,0 296,83 259,83 259,105 330,105 330,211 208,211 208,148 0,148'],[4,571,210],'280,741 226,741 226,751 110,751 110,730'],
 ['猜火车',[63,882,262,70],[9,829,205],'326,878 250,878 250,919 110,919 110,906'],
 ['游客服务中心',[525,939,350,239,'0,0 350,0 350,239 183,239 183,185 0,185'],[588,771,256],'325,944 502,944 502,900 588,900'],
 ['“昆虫之家”',[477,1214,316,198,'0,0 316,0 316,198 48,198 48,136 0,103'],[575,1010,232],'342,1051 425,1051 425,1112 575,1112'],
 ['找“大象”',[13,1032,329,200],[17,1043,223],'349,1169 266,1169 266,1222 128,1222 128,1202'],
 ['大看台',[94,1269,265,177,'0,0 69,0 93,28 125,32 150,47 215,49 222,95 265,166 211,172 187,166 166,166 157,151 0,158'],[29,1269,195],'282,1356 245,1356 245,1414 126,1414 126,1412'],
 ['紫花风铃木',[427,1409,231,159,'0,0 231,0 231,159 147,159 147,114 0,114'],[419,1334,214],'265,1451 351,1451 351,1402 419,1402'],
 ['悠时光环保书吧',[5,1470,316,250,'0,0 208,0 249,46 300,44 300,94 277,94 277,164 113,164 124,249 0,249'],[9,1442,189],'263,1519 224,1519 224,1622 103,1622 103,1610'],
 ['赛艇俱乐部',[255,1388,103,62,'0,25 47,0 80,24 103,44 103,55 59,49 34,52 12,43 0,45'],[419,1539,128],'261,1569 350,1569 350,1580 419,1580']
];
function artwork([x,y,w,h,outline]){
 const shape=outline?'clip-path:polygon('+outline.split(' ').map(pt=>{let [u,v]=pt.split(',');return u/w*100+'% '+v/h*100+'%'}).join(',')+');':'';
 return '<i class="vignette" style="'+shape+'aspect-ratio:'+w+'/'+h+';background-size:'+136000/w+'% auto;background-position:'+x/(1360-w)*100+'% '+y/(2048-h)*100+'%"></i>'
}
function landscape(){
 const leaders=places.map(([name,src,box,path])=>{
 let [x,y]=path.split(' ')[0].split(',');
 return '<polyline points="'+path+'"/><circle cx="'+x+'" cy="'+y+'" r="4.1" fill="#8b5b22" stroke="#fff"/>'
 }).join('');
 const art=places.map(([name,src,[x,y,w]],i)=>'<button data-a="land" data-v="'+i+'" class="land" style="left:'+x+'px;top:'+y+'px;width:'+w+'px">'+artwork(src)+'<span>'+name+'</span></button>').join('');
 const accents=[
 [1041,693,192,122,905,618,163],[950,899,96,60,805,710,80],[392,1561,99,119,318,1624,88],[398,861,73,148,391,741,47],[325,1180,71,89,491,1174,65],[587,771,108,65,708,1265,105]
 ].map(([sx,sy,w,h,x,y,width])=>'<div aria-hidden="true" class="accent" style="left:'+x+'px;top:'+y+'px;width:'+width+'px">'+artwork([sx,sy,w,h])+'</div>').join('');
 return accents+'<svg class="leaders" viewBox="0 0 1340 1788" aria-hidden="true" fill="none" stroke="#946824" stroke-width="1.85">'+leaders+'</svg>'+art
}
function landModal(i){
 const [name,src]=places[i];
 show(name,'<div class="placard">'+artwork(src)+'</div><p class="muted">图源为《大沙河生态长廊导览图》。棕色虚线标出所在河段的大致位置。</p><div class="rowbtn">'+btn('guide','完整导览图','','second')+btn('locate','在地图上看',i,'primary')+'</div>')
}
function centerPlace(i){
 const [name,src,[x,y,w],p]=places[i],d=zone(),h=w*src[3]/src[2]+30;
 const [u,v]=p.split(' ')[0].split(',').map(Number);
 let l=Math.min(x,u),r=Math.max(x+w,u),a=Math.min(y,v),b=Math.max(y+h,v);
 const ww=innerWidth>=850?card.getBoundingClientRect().left:innerWidth-38;
 const z=Math.max(.54,Math.min(1.55,(ww-40)/(r-l),(d.h-152)/(b-a)));
 cameraKind="manual";cam={x:ww*.5-z*(l+r)/2,y:d.h*.51+12-z*(a+b)/2,z};
 hide();paint()
}
function placeAction(a,v){
 if(a==='land'&&!hit)landModal(+v);
 if(a==='locate')centerPlace(+v);
 if(a==='guide')show('大沙河生态长廊导览图','<img class="guidewhole" src="guide.webp" alt="全线原始节点导览图">'+btn('places','按名称找景点','','second full'));
 if(a==='places')show('沿河节点', '<p>选一处，在地图上查看它与桥梁的位置关系。</p>'+btn('guide','查看完整导览图','','text')+'<div class="directory">'+places.map(([name,src],i)=>btn('locate',artwork(src)+'<span>'+name+'</span>',i,'landitem')).join('')+'</div>');
}

;
// Coordinates in pixels of the supplied bridge distribution map's frame, original origin (43,123).
// Crossing centre, original label centre, rotation from vertical, and type of crossing.
const sites=[
['南科大四号门桥',1161,198,1233,130,-19],['南科大三号桥',1080,222,1135,136,-23],['南科大二号门桥',1017,260,1049,154,-36],['南科大一号桥',984,293,999,210,-21],['修远桥',933,293,932,185,5],['南科一路桥',877,281,876,216,0],['校园步行小桥',852,293,815,173,-16],['深大内部桥Ⅰ',827,295,765,220,-15],['深大内部桥Ⅱ',805,306,716,178,-40],['笃学路桥',789,325,678,253,-22],['幽兰路附近跨河桥',719,341,728,408,-8],['南科路桥',685,342,679,451,6],['学康路桥',644,334,623,408,14],['丽水路桥',604,321,574,451,-4],['彩虹桥',548,339,524,408,-14],['秋实路桥',513,344,475,451,-6],['科技图书馆廊桥',481,344,426,407,0],['春华路桥',428,345,370,451,-18],['丽山路桥',370,385,284,395,-62],['留仙大道桥',342,504,432,507,-65],['珠光路桥',281,574,197,574,-71],['龙珠一路跨河桥',277,714,185,716,81],['龙珠大道—茶光路桥',327,854,432,852,77],['南坪沙河西立交',324,969,444,935,90],['京港澳高速跨河桥',324,983,506,980,85],['北环沙河西立交',324,1001,444,1034,88],['沙河大桥',336,1233,432,1228,-83],['白石路高架桥',270,1378,179,1377,-78],['滨海大道桥组',261,1588,179,1586,-85]
].map(([name,x,y,u,v,rot],i)=>{let n=i+1;return {name,x,y,u,v,rot,n,id:String(n).padStart(2,'0'),closed:[1,2,4,5,8,9].includes(n),type:[5,7,15,17].includes(n)?'人行桥 / 廊桥':[24,25,26,27,28,29].includes(n)?'高架 / 立交桥组':'普通跨河桥'}});
const river='M1177 174 Q1170 190 1161 198 Q1135 231 1103 223 C1073 216 1036 217 1017 260 Q993 297 973 299 Q952 301 933 293 Q900 263 868 287 Q854 298 828 295 Q812 294 789 325 C768 340 740 342 696 342 C655 343 636 313 590 322 C558 327 552 347 522 344 L446 344 Q408 340 392 355 Q363 384 356 447 L342 504 Q325 535 281 574 Q269 581 269 610 L272 687 C274 740 332 793 327 854 L324 1001 C322 1047 370 1062 360 1118 C355 1154 331 1181 336 1233 Q341 1265 293 1332 Q267 1366 267 1403 L261 1617';
const ico={
list:'M4 6h2m4 0h10M4 12h2m4 0h10M4 18h2m4 0h10',
about:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5m0-9v.3',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M3 10l9-7 9 7v10h-6v-7H9v7H3Z',
full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',close:'M6 6l12 12M6 18 18 6',back:'M14 5l-7 7 7 7',
check:'M4 12l5 5L20 6',
search:'M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
bridge:'M2 9h20M3 6v9M21 6v9M3 15c5-7 13-7 18 0M3 17q2 2 5 0q2 2 4 0 2 2 4 0 3 2 5 0M7 6v3M12 6v3M17 6v3',
file:'M6 3h9l4 4v14H6zM14 3v5h4M9 12h7m-7 4h5'}
const icon=(n,w=20)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ico[n]+'"/></svg>';
let cameraKind="center",current=14,cam,view,world,card,raf,hit=false,mapEvents;
function baseArt(){
 let hides=sites.map(s=>'<circle cx="'+s.u+'" cy="'+s.v+'" r="34" fill="black"/><path d="M'+s.u+' '+s.v+' L'+s.x+' '+s.y+'" stroke="black" stroke-width="6"/>').join('');
 return '<svg class="plate" viewBox="0 0 1340 1788" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><mask id="roads"><rect width="1340" height="1788" fill="white"/>'+hides+'<rect x="1041" y="63" width="169" height="50" fill="black"/><rect x="645" y="265" width="72" height="40" fill="black"/><rect x="550" y="1693" width="178" height="65" fill="black"/><rect x="380" y="382" width="166" height="87" fill="black"/><rect x="411" y="1040" width="96" height="95" fill="black"/></mask><filter id="chalk" x="-5%" width="110%"><feTurbulence baseFrequency=".05" numOctaves="3" result="p"/><feDisplacementMap in="SourceGraphic" in2="p" scale="5"/></filter></defs><g mask="url(#roads)" opacity=".17"><image x="-43" y="-123" width="2011" height="2048" href="source.webp"/></g><path d="'+river+'" fill="none" stroke="#addfcf" stroke-width="28" opacity=".82" filter="url(#chalk)"/><path d="'+river+'" fill="none" stroke="#459eaa" stroke-width="16"/><path d="'+river+'" fill="none" stroke="#82cfdf" stroke-width="11" filter="url(#chalk)"/><path d="'+river+'" fill="none" stroke="white" stroke-width="1.7" stroke-dasharray="7 17" opacity=".85"/><g fill="#3d726c" font-size="18" font-family="serif"><text transform="translate(394 1074) rotate(83)" letter-spacing="6">大沙河</text><text x="540" y="1711" font-size="28" letter-spacing="12">深圳湾</text><text x="973" y="40">长岭陂方向</text></g></svg>'+landscape()
}
const fmt=n=>String(n).padStart(2,'0');
function mapPage(){
 app.innerHTML='<div class="atlas"><div id="view" aria-label="大沙河桥位导览图，可拖动并缩放"><div id="world"><div class="draw">'+baseArt()+'</div><svg id="lines" viewBox="0 0 1340 1788"></svg><div id="pins"></div></div></div><div class="mast"><img src="title.webp" alt="大沙河生态长廊"><div>桥下的一天 <b>·</b> 29 处桥位体验地图</div></div><div class="tools"><button class="pill" data-a="list">'+icon('search',18)+'找桥</button><button data-a="about" aria-label="调研说明">'+icon('about',21)+'</button></div><button class="findland pill" data-a="places">沿河节点　⌄</button><div class="key"><span>至少一岸可通行</span><span>不可通行</span></div><div class="ztools"><button data-a="full" aria-label="全线总览">'+icon('full')+'<small>全图</small></button><button data-a="plus" aria-label="放大">'+icon('plus')+'</button><button data-a="minus" aria-label="缩小">'+icon('minus')+'</button></div><div id="sheet"></div></div>';
 view=document.querySelector('#view');world=document.querySelector('#world');card=document.querySelector('#sheet');
 document.querySelector('#pins').innerHTML=sites.map(({n,id,closed,name})=>'<button aria-label="'+id+' '+name+'" class="marker '+(closed?'closed':'')+'" id="pin'+n+'" data-a="pick" data-v="'+n+'"><span>'+id+'</span></button>').join('');
 sheetResize15?.disconnect()
 sheetResize15=new ResizeObserver(()=>card.parentElement?.style.setProperty('--map-card-bottom',(card.offsetHeight+19)+'px'))
 sheetResize15.observe(card)
 mapDetails();if(!cam)centerOn(current);paint();pan();
}
// Preview is deliberately independent of a started response and never stored in its URL.
let previewBank='', sheetResize15
const closedPhotos={1:'P528',2:'P505',4:'P492',5:'P485',8:'P472',9:'P465'}
const bridgeArt=n=>'bridge-'+fmt(n)+'.webp'
function bankPhoto(s,large=false){
 const allPics=pictures(s)
 const images=(large||previewBank===s?allPics:allPics.slice(0,1))
 return '<span class="view15 '+(images.length===2?'two15':'')+'">'+images.map(p=>'<img src="'+image14(p)+'" alt="'+bridgeName()+sides[s]+' · '+pictureNames[p]+'">').join('')+'<strong>'+sides[s]+'</strong></span>'
}
function viewScene15(){
 const {n,name,closed}=sites[current-1]
 const list=previewBank?[previewBank]:openBanks()
 const scene=closed?'<img class="closedLarge15" src="'+bridgeArt(n)+'" alt="'+name+'">':list.map(s=>bankPhoto(s,true)+'<p>'+shoreFor(s).detail+'</p>').join('')
 show(fmt(n)+' · '+name,'<div class="inspect15">'+scene+'</div>')
}
function bankTap15(s){
 if(stage!=='map'||!openBanks().includes(s))return
 if(previewBank===s){start(s);return}
 mapDetails(s)
 card.querySelector('[data-v="'+s+'"]')?.focus({preventScroll:true})
}
function mapDetails(selection=''){
 const {n,name,id,closed,type}=sites[current-1],banks=openBanks(n)
 previewBank=banks.includes(selection)?selection:''
 const shown=previewBank?[previewBank]:banks
 const thumb=closed?'<img src="'+bridgeArt(n)+'" alt="'+name+'桥景">':shown.map(s=>bankPhoto(s)).join('')
 const choice=['east','west'].map(s=>{
  const label=sides[s],on=s===previewBank
  if(!banks.includes(s))return '<button class="second" disabled>'+label+'不评分</button>'
  return '<button class="'+(on?'primary ready15':'second')+'" data-a="bank" data-v="'+s+'" aria-pressed="'+on+'">'+(on?icon('check',17)+'进入'+label+'问卷':label+'问卷')+'</button>'
 }).join('')
 const hint=closed?'点插画可放大查看桥景。':previewBank?shoreFor(previewBank).detail:banks.length===1?'仅'+sides[banks[0]]+'可填。点一次看图，再点进入。':'先点东岸或西岸看图，再点同一岸进入。'
 const area=closed?'桥景':previewBank?sides[previewBank]+'预览':banks.length===2?'两岸对照':sides[banks[0]]+'桥景'
 const caption=closed?'桥位 '+id+' / 29　'+type:'桥位 '+id+'　·　'+area
 card.innerHTML='<div class="sheetline"></div><div class="intro mapIntro15"><button class="thumb mapThumb15 '+(shown.length===2?'split15 ':'')+(closed?'closed15':'')+'" data-a="viewScene" aria-label="放大'+name+area+'">'+thumb+'<i>'+icon('full',15)+'</i></button><div class="desc" aria-live="polite" aria-atomic="true"><small>'+caption+'</small><h1>'+name+'</h1><div>'+hint+'</div></div><button data-a="list" class="all" aria-label="桥位名录">'+icon('list',22)+'</button></div><div class="rowbtn">'+(closed?'<p class="noscore14" role="status">此处无可评价的桥下公共空间，不参与问卷评分。</p>':choice)+'</div>'
}
function zone(){const box=card.getBoundingClientRect(),bounds=view.getBoundingClientRect(),wide=bounds.width>=850,w=bounds.width,h=wide?bounds.height:box.top-bounds.top;return {w,h,cx:wide?Math.min(w*.44,box.left*.74):w*.5,cy:h*(wide?.47:.52)}}
function centerOn(n){cameraKind="center";let s=sites[n-1],d=zone(),z=Math.min(1.42,Math.max(.91,d.w/1210));if(n===14&&d.w>=850){z=Math.min(1.18,(d.w-206)/1340,Math.max(.59,(card.getBoundingClientRect().top-view.getBoundingClientRect().top-134)/494));cam={x:Math.max(88,(d.w-1340*z)/2-35),y:118,z};return}
 if(d.w<850)z=Math.max(.66,Math.min(.98,d.w/555));cam={x:d.cx-z*s.x,y:d.cy-z*s.y,z};}
function fit(){cameraKind="all";let d=zone(),w=d.w>=850?card.getBoundingClientRect().left:d.w-22,z=Math.min((w-22)/1340,(d.h-142)/1790);cam={x:w*.5-z*667,y:119+z*50,z};}
const clamp=(x,l,h)=>Math.max(l,Math.min(x,h));
function paint(){
 let {x,y,z}=cam;let d=zone();cam.x=x=clamp(x,Math.min(d.cx-1320*z,d.w-1390*z-35),Math.max(d.cx-120*z,d.w*.65));cam.y=y=clamp(y,Math.min(d.cy-1660*z,d.h-1770*z),d.cy);
 world.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
 let lines='',tiny=z<.57;
 for(let s of sites){
 let px=s.u,py=s.v;
  if(s.n>=11&&s.n<=18){let k=s.n-11;px=s.x+(k%2===0?4:-12);py=s.y+((k%2===0?-1:1)*(64+(s.n===14?14:0)));}
  if(s.n===10){px=809;py=404} if(s.n===9){px=744;py=215} if(s.n===8){px=875;py=377}if(s.n===7){px=815;py=181}
  if(s.n===6){px=884;py=210}if(s.n===5){px=912;py=150}if(s.n===4){py=370;px=1010}
  if(s.n===19){px=290;py=395}
  if(s.n===25){px=242;py=994} if(s.n===1){px=1280;py=165}if(s.n===2){px=1148;py=164}
  if(s.n===20){px=400;py=483}if(s.n===21){px=335;py=613} if(s.n===22){px=350;py=704}
  if(s.n===28){px=352;py=1350} if(s.n===29){px=352;py=1611}
  if(s.n===24||s.n===26){py=s.n===24?929:1043}
  lines+='<line x1="'+s.x+'" y1="'+s.y+'" x2="'+px+'" y2="'+py+'" stroke="'+(s.n===current?'#b3522e':'#575e57')+'" stroke-width="1.7" stroke-dasharray="3 3" />'
 let sz=(s.n===current?1.32:1)*(z<.6?1.1:1);
 lines+='<g transform="translate('+s.x+' '+s.y+') rotate('+s.rot+') scale('+sz+')"><rect x="-6" y="-16" width="12" height="32" rx="2" fill="'+(s.n===current?'#d35f37':s.closed?'#ab7024':'#1c6c61')+'" stroke="white" stroke-width="1.6"/><path d="M-3 -12v24 M3 -12v24" stroke="#fffcdf" stroke-width="1.3" stroke-dasharray="2 2"/></g>';
 let el=document.getElementById('pin'+s.n);el.classList.toggle('active',current===s.n);el.style.left=px+'px';el.style.top=py+'px';el.style.transform='translate(-50%,-50%) scale('+(tiny?1.54:Math.min(1.26,1/z))+')';
 }
 document.getElementById('lines').innerHTML=lines;world.classList.toggle('tiny',tiny);
}
function zoomAt(v,x,y){cameraKind="manual";let d=zone(),z=clamp(v,Math.max(.07,Math.min((d.w-40)/1340,(d.h-142)/1790)),2.75);cam.x=x-(x-cam.x)*z/cam.z;cam.y=y-(y-cam.y)*z/cam.z;cam.z=z;paint()}
function pan(){
 let tracks=new Map(),last,first;
 const delta=()=>{let [a,b]=[...tracks.values()];return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:a};
 view.onpointerdown=e=>{if(!tracks.size)hit=false;tracks.set(e.pointerId,[e.clientX,(e.clientY-view.getBoundingClientRect().top)]);first=last=delta();e.target.setPointerCapture(e.pointerId)};
 view.onpointermove=e=>{if(!tracks.has(e.pointerId))return;tracks.set(e.pointerId,[e.clientX,(e.clientY-view.getBoundingClientRect().top)]);let pos=delta();if(Math.hypot(pos[0]-first[0],pos[1]-first[1])>5||tracks.size>1)hit=true;if(hit){cameraKind="manual";cam.x+=pos[0]-last[0];cam.y+=pos[1]-last[1];if(pos[2]&&last[2])zoomAt(cam.z*pos[2]/last[2],pos[0],pos[1]);else world.style.transform='translate('+cam.x+'px,'+cam.y+'px) scale('+cam.z+')';} last=pos};
 view.onpointerup=view.onpointercancel=e=>{tracks.delete(e.pointerId);last=delta();if(!tracks.size)paint()};
 view.addEventListener('click',e=>{
 if(hit||e.target.closest('button'))return;
 const sorted=sites.map(s=>[s.n,Math.hypot(e.clientX-cam.x-s.x*cam.z,(e.clientY-view.getBoundingClientRect().top)-cam.y-s.y*cam.z)]).sort((a,b)=>a[1]-b[1]);
 if(sorted[0][1]<Math.max(13,18*cam.z)){eventTarget=e.target;mapAction('pick',String(sorted[0][0]))}
 });
 view.onwheel=e=>{e.preventDefault();zoomAt(cam.z*Math.exp(-e.deltaY*.0014),e.clientX,(e.clientY-view.getBoundingClientRect().top))};
}
function mapAction(a,v){
 placeAction(a,v);
 if(a==='pick'){if(hit&&!popup.open&&eventTarget?.closest('#view')){hit=false;return}hide();current=Number(v);history.replaceState(null,'',bridgeURL());mapDetails();centerOn(current);paint()}
 if(a==='full'){fit();paint()}
 if(a==='plus'||a==='minus'){let d=zone();zoomAt(cam.z*(a==='plus'?1.35:.74),d.cx,d.cy)}
 if(a==='list'){show('查找桥位','<input id="find" placeholder="输入桥名或编号" type="search" aria-label="桥名或编号"><div id="choices"></div>');const search=document.getElementById('find');search.oninput=()=>{let word=search.value.trim().replace(/^B/i,'');document.getElementById('choices').innerHTML=sites.filter(s=>(s.id+s.name).includes(word)).map(s=>'<button class="option '+(s.n===current?'featured':'')+'" data-a="pick" data-v="'+s.n+'"><b>'+s.id+'</b><strong>'+s.name+'</strong><small>'+(s.closed?'不评分':openBanks(s.n).length===1?'仅'+sides[openBanks(s.n)[0]]:'东岸 / 西岸')+'</small></button>').join('')||'<p>没有找到，试试输入 14。</p>'};search.oninput()}
 if(a==='about')show('关于这次体验','<p>这是一份关于深圳大沙河桥下空间的体验问卷。点击桥号查看桥位，拖动地图或双指缩放。</p><p>29 处桥位按所提供的分布图定位，桥位短线标出过河位置。棕色引线按原导览图的沿河顺序与邻近道路示意景点所在河段。点插画可看大图。通行情况为调查记录，不作实时导航。</p><p>19 处双岸、4 处单岸，共 42 个岸段开放问卷。其余 6 处仅展示桥位。先点岸别看图，再点同一岸进入问卷。点图中人物回顾今天的实际活动。插画依据现场影像和分岸台账绘制，人物示意可能的活动，不代表实测人数。24、25 号按连续桥组影像示意。每份只抽一项经历追问空间条件。填写自愿，提交内容仅供研究者分析。请勿填写个人信息。</p>')
}


;
// One key per photographed bank. Coordinates are percentages in each panel,
// ordered by activity group, then approach, path, slope and protection.
const guides14={
 '03e':'17,65 - - - - / 15,51 26,85 6,57',
 '06e':'16,77 - - 43,58 - / 39,48 32,74 24,89 74,60',
 '07e':'43,66 - - - - / 37,52 54,86 19,66',
 '10w':'52,66 - - - - / 31,48 46,86',
 '11e':'14,74 - 34,64 64,67 67,78 / 55,58 40,84 - 79,81',
 '11w':'38,64 64,69 - 70,60 - / 33,55 42,86 81,52',
 '12e':'14,64 30,62 58,74 82,62 85,70 / 20,55 24,73 8,60 93,72',
 '12w':'56,67 24,74 - 29,66 - / 54,54 52,89 - 90,64',
 '13e':'57,53 - - - - / 48,54 56,85 26,71 79,71',
 '13w':'39,57 - - - - / 30,50 46,82 - 15,69',
 '15e':'45,63 88,68 - 79,61 - / 40,55 56,86',
 '15w':'49,70 19,76 - 24,69 - / 44,65 44,86',
 '16e':'90,74 - - 78,62 - / 72,56 50,84 43,60 94,64',
 '16w':'36,69 88,70 - 81,63 - / 44,57 51,86 - 21,67',
 '17e':'70,80 21,80 - 28,74 - / 73,62 51,92 - 12,47',
 '17w':'27,73 - - 16,61 - / 21,54 33,89 - 54,80',
 '18e':'21,66 - - - - / 9,63 40,85 64,62',
 '18w':'38,62 86,63 - 82,56 - / 42,53 53,84 - 18,68',
 '19e':'94,50 - - 14,69 10,78 / 91,43 95,74 54,76 88,59',
 '19w':'5,43 - - 63,75 70,81 / 3,37 15,61 39,82',
 '20e':'14,61 75,61 37,61 82,55 65,83 / 22,51 25,82 - 7,67',
 '20w':'50,60 21,68 - 66,65 70,72 / 50,51 51,86 - 83,75',
 '21e':'72,68 - - - - / 84,59 60,87 32,71',
 '21w':'57,68 - - - - / 29,60 42,85 10,64',
 '22e':'46,64 87,67 66,58 80,58 - / 36,49 36,82',
 '22w':'75,62 - 63,61 21,61 13,69 / 83,58 76,85 32,61',
 '23e':'47,62 28,60 80,65 33,57 11,57 / 61,55 39,78 11,51 91,65',
 '23w':'80,69 - - 44,68 - / 71,57 66,87 - 20,75',
 '24e':'67,67 - - 89,64 - / 72,59 57,86',
 '24w':'15,78 - - - - / 36,57 36,86 - 55,73',
 '25e':'56,64 - - 86,66 - / 50,56 48,84 - 96,63',
 '25w':'63,60 - - - - / 57,54 66,83 - 79,74',
 '26e':'96,62 - - 82,70 - / 93,53 63,86 - 50,72',
 '26w':'79,68 31,73 - 35,64 - / 65,51 59,84 - 87,61',
 '27e':'33,71 - - - - / 40,62 46,86 75,69 19,78',
 '27w':'58,66 13,74 - 19,67 - / 65,57 53,84 - 79,74',
 '28e':'52,65 - - - - / 44,58 44,86 - 71,76',
 '28w':'92,71 24,71 - 32,65 - / 90,60 86,86 - 8,43',
 '29e':'93,59 - 68,67 16,61 13,67 / 86,55 87,73 - 7,70',
 '29w':'48,66 86,69 19,60 81,64 - / 39,56 41,86 - 11,56'
}
function bridgeCode(n=current){return 'B'+fmt(n)}
function bridgeName(){return sites[current-1].name}
function shoreFor(s=side,n=current){return window.shoreBook[bridgeCode(n)+'-'+({'东岸':'east','西岸':'west'}[s]||s)]}
function openBanks(n=current){return ['east','west'].filter(s=>shoreFor(s,n))}
function bridgeURL(s='',n=current){return '?bridge='+fmt(n)+'&study='+dataset+(s?'&bank='+s:'')}
function image14(p){return (guides14[p]?'bridge-':'')+p+'.webp'+(['13e','16e','18e','22w'].includes(p)?'?v=15':'')}
function condition15(c,k){
 return shoreFor().conditions.includes(k)&&!(current!==14&&k==='K07'&&c.startsWith('B'))
}
function enabled(c,s=side){return shoreFor(s).allowed.includes(c)}
function offers(i,s=side){return shoreFor(s).allowed.some(c=>c[0]===codes[i])}
function groupDesc(i){
 if(current===14)return ['沿河通过、进入桥下、错身避让','找座、坐下休息、乘凉','个人健身、集体锻炼、文艺活动','聊天、一起停留、照看孩子','陪同成人代述孩子的活动'][i]
 return ['进入桥下、沿河通过、错身避让',shoreFor().seat+'歇脚、停下乘凉',[enabled('C1')?'个人健身':'',enabled('C2')?'集体锻炼':'',enabled('C3')?'文艺活动':''].filter(Boolean).join('、'),[enabled('D1')?'聊天、结伴停留':'',enabled('D3')?'照看孩子':''].filter(Boolean).join('、'),enabled('E2')?'孩子观察动植物':enabled('E3')?'孩子攀爬或滑坡':'孩子攀爬护坡'][i]
}
function siteOptions14(k,values){
 if(current===14)return values
 const children=offers(4)||enabled('D3')
 const rules={purposes:{3:children,4:offers(1),5:enabled('D1')},issues:{4:shoreFor().conditions.includes('K07'),7:offers(1),8:enabled('D1'),9:offers(2)||children},context6:{3:offers(1),5:children},improvements:{2:offers(1),5:children,6:offers(2)}}
 return values.filter((v,i)=>['future','obstacle'].includes(k)?offers(visit.groups.indexOf(v)):rules[k]?.[i]!==false)
}
function anchor14(p){return guides14[p].replace(' / ',' ').split(' ').map(v=>v==='-'?null:v.split(',').map(Number))}
function markers14(p){
 const pts=anchor14(p).slice(0,5).map((v,i)=>v&&[i+1,...v]).filter(Boolean).sort((a,b)=>a[1]-b[1])
 return pts.map(([n,x,y],i)=>[n,x,y,pts.length===1?Math.max(20,Math.min(74,x+12)):14+i*72/(pts.length-1),i%2?36:22])
}
function geo14(c,k){
 const p=shoreFor().id,[a,b,t,d,e,path,width,slope,rail]=anchor14(p)
 const point={K01:path,K02:width,K03:[50,23],K04:[38,40],K05:b&&[b[0],Math.min(91,b[1]+8)],K06:[54,81],K07:slope,K08:rail,K09:t?[t[0],Math.min(88,t[1]+14)]:[33,74],K10:[Math.min(86,path[0]+16),path[1]-9]}[k]
 return [p,...(point||a).map(x=>Math.min(93,Math.max(7,x)))]
}


;
const withDashboard=true
const app=document.querySelector('#app'),popup=document.querySelector('#popup'),key='dasha:trial:2';
let stage="map",side,data,records=[],eventTarget,noticeTimer,lastSaved=true;
let manager17=false
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(text){clearTimeout(noticeTimer);const box=document.querySelector('#notice');box.textContent=text;noticeTimer=setTimeout(()=>box.textContent='',3000)}
function show(title,html,restore=0){
 popup.innerHTML='<div class="dh"><h2>'+esc(title)+'</h2><button data-a="hide" class="circle" aria-label="关闭">'+icon('close')+'</button></div><div class="dc">'+html+'</div>';if(!popup.open)popup.showModal();popup.scrollTop=restore
}
function hide(){popup.close();popup.innerHTML=''}
function btn(a,txt,v='',cls='chip'){return '<button type="button" data-a="'+a+'" data-v="'+esc(v)+'" class="'+cls+'">'+txt+'</button>'}
const input=(k,t='',value=data[k]||'')=>'<textarea rows="2" maxlength="450" aria-label="'+esc(t)+'" data-field="'+k+'" placeholder="'+esc(t)+'">'+esc(value)+'</textarea>';
const opts=(k,values,selected=data[k],a='choose',klass='chips')=>'<div class="'+klass+'">'+values.map((t,i)=>btn(a,t,k+':'+i,(klass==='chips'?'chip':'pick')+(selected===i?' on':''))).join('')+'</div>';
const section=(label,text)=>'<section><h2>'+label+'</h2>'+text+'</section>';
const age=['18 岁以下','18–25 岁','26–35 岁','36–45 岁','46–59 岁','60 岁及以上','不透露'];
const freq=['第一次来','每月不到 1 次','每月 1–3 次','每周 1 次','每周 2–3 次','每周 4–6 次','每天至少 1 次','其他'];
const purposes=['散步放松','带孩子玩','跑步健身','骑行','看风景、拍照','观鸟、看鱼','休息聊天','顺路经过','其他'];
const sides={east:'东岸',west:'西岸'},sources={east:'F44',west:'F41',slope:'F36'};
const pictures=s=>current!==14?[shoreFor(s).id]:s==='east'?['east']:['west','slope'];
const labels=['很困难','较困难','一般','较容易','很容易'];
const issues=['人车容易相撞','夜间太暗','地面积水或打滑','临水防护不足','坡脚与行人冲突','通道太窄','入口难找或绕路','坐着不舒服','太吵，聊天费劲','缺少活动空间','环境单调','其他','没遇到问题'];
const culture=['希望增加','维持原样','说不准'];
const ideas=['本地鸟类和植物','大沙河的历史故事','沿河地标和路线','亲子观察小游戏','社区作品展','其他'];
const wish=['通行和安全','休息和交流','运动和玩耍','自然与文化体验','清洁与维护','保留现状','暂无偏好'];
let params=new URLSearchParams(location.search),dataset='field',studyName='公众问卷'
// An activity score measures the respondent's perceived ease. K codes are
// candidate conditions for later fieldwork, never scores inferred from answers.
// The first five entries refer to the common matrix. The last is the
// supplementary inventory; the scene is a navigation aid, never a response.
const categories8=[
 ['通行','通行','步行、骑车、慢跑、推车与避让','#176554','#e3f1e8'],
 ['休憩','休憩','坐下歇脚、乘凉','#94551e','#fbefd7'],
 ['文体','文体活动','锻炼身体、唱歌、跳舞','#2c6386','#e4f1f7'],
 ['交往','社会交往','聊天、一起歇脚、照看孩子','#a54a43','#fbe9e3'],
 ['游戏','游戏与探索','孩子爬坡、从坡上滑下、观察动植物','#705689','#f0ebf7'],
 ['临水','临水及其他活动','看鱼、喂鱼、观鸟、拍照等','#286a78','#def1f1']
]
// Category number, figure centre, label centre (in % of each panel)
const fig8={
 east:[[1,40,59,29,33],[2,37,65,36,89],[3,61.5,58,53,35],[4,52.5,65,62,88],[5,79,55,78,30],[6,18,65,12,87]],
 west:[[1,24,75,17,38],[2,39.5,62,44,15],[4,55.5,65,76,38]],
 slope:[[3,54,42,46,14],[5,64,61,78,84],[6,8.5,60,20,33]]
}
function color8(n){const cat=categories8[n-1];return '--cat:'+cat[3]+';--tint:'+cat[4]+';'}
// Illustrations provide optional shortcuts only. The same bank-specific
// inventory drives the survey, the backend validation and the report.
const list=s=>['10','11','12'].includes(revision)?inventory(s):window.riverInventory[s];
const lookup=id=>list(side).find(a=>a[0]===id);
const selected=(a,t,v,on,cls='chip')=>btn(a,t,v,cls+(on?' on':'')).replace('<button','<button aria-pressed="'+!!on+'"');
const noticeChoices=['能','不能','没留意','说不准']
const barriers=['这次没需要','没带车或用品','没找到合适位置','担心不安全','太挤或被占用','现场规定限制','不清楚是否允许','其他']
const achieved=['完全满足','部分满足','没有满足','说不准']
const safeLevels=['很不安全','较不安全','一般','较安全','很安全','难判断']
const safeContexts=['步行时','骑车时','与人或车交会时','坐着休息时','靠近水边时','孩子玩耍时','进出桥下时','其他']
const exposure=['白天','天黑后','两个时段都有']
const activityWords={walk:'沿河步行',cycle:'沿河骑车',enter:'进入桥下',pass:'与来人错身',pram:'推婴儿车通过',jog:'慢跑通过',lower:'下到临水平台',sit:'坐下休息一会儿',seat:'找地方坐',shade:'乘凉避晒',chat:'和同伴聊天',stay:'和同伴一起停留',care:'照看孩子',reach:'走到孩子身边',stretch:'原地锻炼',group:'结伴锻炼',sing:'唱歌',dance:'跳舞',climb:'孩子在坡面攀爬',observe:'孩子观察动植物',stop:'孩子下坡后站稳',fishwatch:'看水里的鱼',feed:'给鱼投食',fish:'钓鱼',birds:'观鸟',camera:'拍照',view:'倚栏看景',play:'和孩子一起玩',slide:'沿坡面滑下'}
const word9={seat:'找座位',sit:'坐下后持续休息',stretch:'独自锻炼时伸展手脚',group:'一起锻炼时保持间距',chat:'听清对方说话',stay:'找到大家能一起坐或站的位置',care:'看清孩子的活动',reach:'走到孩子身边',shade:'找阴凉处乘凉',enter:'从入口进入桥下',pass:'与迎面来的人错身',lower:'从上层步道走到临水平台',stop:'孩子从坡上滑下来',view:'在栏边看河景',slide:'自己沿坡面滑下',play:'陪孩子玩',jog:'沿河跑步'}
const activityTitle=id=>['10','11','12'].includes(revision)?visit.items[id][0]:((params.has('research')&&['5','6','7'].includes(params.get('version')))?activityWords[id]:word9[id])||activityWords[id]||lookup(id)[1]
const routeIds=['walk','cycle']
function goMap(){hide();stage='map';history.replaceState(null,'',bridgeURL());mapPage()}
document.addEventListener('click',e=>{
 eventTarget=e.target;const b=e.target.closest('[data-a]');if(!b)return;
 const {a,v}=b.dataset,[k,t]=v?.split(':')||[];
 if(!manager17&&['records','remove','delete','export'].includes(a))return
 switch(a){
 case 'hide':hide();break;
 case 'bank':bankTap15(v);break;
 case 'viewScene':viewScene15();break;
 case 'goMap':goMap();break;
 default:mapAction(a,v)
 }
});
window.addEventListener('resize',()=>{if(stage==='map'&&view){if(cameraKind==="all")fit();else if(cameraKind==="center")centerOn(current);paint()}});
function launch(){
 if(params.get('connection')==='1')return connection28()
 if(params.get('recover')==='1')return recover28()
 const requested=params.get('bridge')
 const bridgeIndex=Number((requested||'14').replace(/^b/i,''))
 const valid=Number.isInteger(bridgeIndex)&&bridgeIndex>=1&&bridgeIndex<=29
 current=valid?bridgeIndex:14
 if(!valid){mapPage();toast('未找到该桥号，请从地图中重新选择。');return}
 const bank=new URLSearchParams(location.search).get('bank');if(openBanks(current).includes(bank))start(bank);else {mapPage();if(bank)toast('该岸没有纳入评分的桥下空间。');if(new URLSearchParams(location.search).get('map')==='all'){fit();paint()}}
}

const matrix=[["通行","A1","进入桥下",[["常规","K01","出入衔接","入口和你来的那条路连得顺吗？"],["常规","K10","视线联系","走到岔路时能看清入口吗？"],["情境","K02","通路宽度","带着车从入口进去"],["情境","K07","坡面地形","入口有一段坡路"]]],["通行","A2","连续通过",[["常规","K01","出入衔接","能从这一头一直走到另一头吗？"],["常规","K02","通路宽度","经过最窄处时够宽吗？"],["常规","K03","梁底净空","走到最低处时需要低头吗？"],["情境","K07","坡面地形","途中遇到上下坡"],["情境","K08","临水防护","经过栏杆尽头的窄处"]]],["通行","A3","交会避让",[["常规","K02","通路宽度","跟对方错开时，身旁还留有空隙吗？"],["常规","K10","视线联系","你能提前看见对方吗？"],["情境","K06","边缘平台","退到平台上让路"],["情境","K09","开敞场地","借旁边的空地让路"]]],["休憩","B1","选择坐处",[["常规","K01","出入衔接","你能顺利走到想坐的地方吗？"],["常规","K05","坐阶坐面","坐面够深、高度合适吗？"],["情境","K06","边缘平台","坐的位置紧挨平台"],["情境","K07","坡面地形","坐在坡面上"]]],["休憩","B2","避开日晒",[["常规","K04","桥体遮蔽","坐下时，阴影能遮住身体吗？"],["常规","K05","坐阶坐面","阴凉处有合适的座位吗？"],["情境","K07","坡面地形","坐在坡上避晒"]]],["休憩","B3","持续休息",[["常规","K02","通路宽度","别人经过时，你需要收脚或起身吗？"],["常规","K05","坐阶坐面","你能坐得稳、坐得久吗？"],["情境","K06","边缘平台","需要在座位前的平台转身"],["情境","K09","开敞场地","旁边有人在集体活动"]]],["文体活动","C1","原地锻炼",[["常规","K09","开敞场地","你能伸展手脚吗？"],["情境","K03","梁底净空","向上伸手或举起物品"],["情境","K06","边缘平台","在平台边缘锻炼"]]],["文体活动","C2","结伴锻炼",[["常规","K09","开敞场地","大家能按想要的队形站开吗？"],["情境","K02","通路宽度","在通道旁锻炼"],["情境","K10","视线联系","需要看着领练的人"]]],["文体活动","C3","文艺活动",[["常规","K09","开敞场地","参与者和围观者都有地方站吗？"],["情境","K02","通路宽度","身旁有人经过"],["情境","K03","梁底净空","需要举起道具"],["情境","K04","桥体遮蔽","想找阴凉处活动"]]],["社会交往","D1","交谈听辨",[["情境","K05","坐阶坐面","坐在一起说话"],["情境","K06","边缘平台","在栏杆旁说话"],["情境","K09","开敞场地","围在空地上聊天"]]],["社会交往","D2","结伴停留",[["情境","K05","坐阶坐面","想坐在一起"],["情境","K06","边缘平台","想在栏杆旁并排站"],["情境","K09","开敞场地","想在空地上围在一起"]]],["社会交往","D3","看护视线",[["常规","K10","视线联系","从你当时的位置，能一直看清孩子吗？"],["情境","K05","坐阶坐面","坐着看孩子"],["情境","K07","坡面地形","隔着坡看孩子"],["情境","K08","临水防护","隔着栏杆看孩子"]]],["社会交往","D4","接近儿童",[["常规","K01","出入衔接","从你的位置能直接走到孩子身边吗？"],["常规","K02","通路宽度","旁边有人时，你能顺利穿过去吗？"],["情境","K06","边缘平台","需要经过平台转弯"],["情境","K07","坡面地形","需要走上或走下坡面"],["情境","K08","临水防护","需要从栏杆开口通过"]]],["游戏与探索","E1","坡面攀爬",[["常规","K07","坡面地形","孩子能找到可以撑手、落脚的地方吗？"],["情境","K06","边缘平台","从平台开始爬坡"]]],["游戏与探索","E2","自然观察",[["常规","K10","视线联系","孩子从自己的高度能看清吗？"],["情境","K06","边缘平台","站在平台边看"],["情境","K08","临水防护","隔着栏杆看"],["情境","K05","坐阶坐面","坐着观察"]]],["游戏与探索","E3","坡脚停稳",[["常规","K07","坡面地形","从斜坡过渡到平地时，孩子能停稳吗？"],["情境","K02","通路宽度","坡脚连着步道"],["情境","K06","边缘平台","坡脚连着平台"],["情境","K09","开敞场地","坡脚连着空地"]]],["东岸补题","T1","下到临栏平台",[["常规","K01","出入衔接","从上层步道能顺利找到下去的路吗？"],["常规","K06","边缘平台","下去之后有地方站稳、转身吗？"],["情境","K07","坡面地形","经过一段下坡路"]]]];

;
const effect=['很妨碍','有些妨碍','没影响','有些帮助','很有帮助'];
const parts={
 K01:'进出这段路是否连通',K02:'可用的通路宽度',K03:'头顶的空间',K04:'桥下的遮阴范围',K05:'座位的高度和宽度',
 K06:'平台上的活动空间',K07:'坡度和高差',K08:'临水栏杆和开口',K09:'可用的空地',K10:'视线是否通畅'
};
const specific={B1K01:'走到座位的路',B1K05:'可供落座的位置和大小',C1K09:'伸展手脚的空间',C2K09:'大家一起做动作时可用的场地',C2K02:'锻炼区和通道之间的距离',C2K10:'能否看到领练的人',A2K01:'通道两头和沿河路线的衔接',A2K02:'最窄处可通过的宽度',A2K03:'桥底最低处的高度',A2K07:'坡道和平路的连接',A2K08:'栏杆端头留出的通行空间',B3K02:'座位前供人经过的空间',B3K05:'坐面的高度和深度',A3K10:'能否提早看见来人',A1K10:'能否看清入口',D1K05:'座位的距离和朝向',D1K06:'靠近对方的空间',D1K09:'聊天时彼此的站位',D2K05:'能并排坐下的位置',D2K06:'能并肩站立的地方',D2K09:'容纳同伴的空地',D3K10:'看向孩子的视线',E1K07:'手脚能用力的地方',E2K10:'孩子所在高度的视野',E3K07:'坡脚与平地的过渡',B2K05:'阴凉处能坐的位置',T1K06:'到达平台后转身的空间',T1K01:'上层步道和下行路段的连接'};

;
const visit=window.visit
const inventory=s=>Object.entries(visit.items).filter(([c])=>enabled(c,s)).map(([c,a])=>[c,a[0],c.startsWith('O')?'O':c])
const vg=['通行','休憩','文体','交往','探索'],codes=['A','B','C','D','E']
const tints=['#176857','#a75d17','#316a90','#ab5041','#805691']
const glyphs=[
'M3 23a6 6 0 1 0 12 0 6 6 0 1 0-12 0m18 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M9 23l6-11 4 11H9M14 12h10l-5 11M27 23 22 7h5M11 9h6',
'M5 11h26v8H5zM4 22h28v3H4zM8 25v5m20-5v5M9 19v3m18-3v3M16 5v3m5-4-1 4',
'M20 6a3 3 0 1 1 6 0 3 3 0 1 1-6 0M6 15l6-5 8 2 5 6 6-3M19 13l-5 8 8 3 4 7M14 21l-4 6H4',
'M5 19Q-1 4 14 5q13 1 10 11-2 6-13 6l-6 5zM14 25q2 3 11 2l5 4-1-5q8-6-1-12M9 14h.6m4 0h.6m4 0h.6',
'M17 16C8-3-3 8 8 20c-6 6 2 15 9 2M19 16C28-3 39 8 28 20c6 6-2 15-9 2M18 13v12m-4-17 4 5 4-5',
'M14 26h8M15 30h6M5 15H2m32 0h-3M18 3V1M7 6l2 2m18 0 2-2M14 23q0-3-3-6a9 9 0 1 1 14 0q-3 3-3 6Z',
'M6 25L13 5m10 0 7 20M18 5v4m0 5v5m0 5v6M2 31h32',
'M5 29h26M18 28V12M18 24Q4 23 4 9q12-2 14 10 1-15 14-16 2 16-14 18',
'M18 4 5 9v8q1 9 13 15 12-6 13-15V9zM11 17l5 5 9-10',
'M5 13l13-8 13 8M8 12v14m20-14v14M4 27h28M14 27V17h8v10',
'M17 4v28M5 8h23l5 5-5 5H5z',
'M18 30C-8 12 10 1 18 11 26 1 44 12 18 30Z',
'M6 18h24M18 6v24',
'M4 26c10 0 16-14 28-14-4 11-11 18-22 11M16 21Q10 3 24 6q4 0 5 5l5 1M24 10h.2M15 27l-2 4m7-5-1 5']
function ink(i){return '<svg viewBox="0 0 38 36" class="ink10" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M3 22Q1 10 14 5T34 12Q40 30 18 31T3 22"/><path stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="currentColor" d="'+glyphs[i]+'"/></svg>'}
let pg=0,reached13=0,openGroup=-1,selectedK='',sending=false,returning27=false
const itemName=c=>current!==14&&c==='B1'?'选择坐处':visit.items[c][0],active=c=>data.used.includes(c),isE=c=>c[0]==='E'
const mainList=()=>matrix.map(m=>m[1]).filter(active)
const mainOf=()=>{const a=mainList();return a.length?a[parseInt(data.id.slice(0,8),16)%a.length]:null}
const qFor=c=>matrix.find(m=>m[1]===c)?.[3].filter(q=>condition15(c,q[1]))||[]
const arrToggle=(a,x)=>a.includes(x)?a.filter(p=>p!==x):[...a,x]
const hasGroup=(n,u=data.used)=>u.some(x=>x.startsWith(codes[n])||n===0&&x==='T1')
// Shared with the static client. Selection is independent of the scores.
const core29={
 'B14东岸':['B1','B3','T1','E3'], 'B14西岸':['B1','B3','A3','E3'],
 'B19东岸':['D3','D4'], 'B19西岸':['D3','D4'],
 'B20东岸':['B3','D3','D4'], 'B20西岸':['B3','D3','D4']
}
const choices29={
 company:['独自','和成人同行','带孩子','其他'],
 care:['无需过去','想去但没动身','尝试了，没到达','绕行到达','直接到达'],
 same:['是','不是','记不清'],
 passing:['没人经过','照常坐着','收脚或挪位','提前离开','起身时才相遇'],
 discover:['有','没有','说不清'],
 source:['网页自填','现场邀请','定向补访'],
 finish:['直接完成','调整后完成','中途停止','说不清'],
 cause:['人多或占用','光线或噪声','管理规定','个人原因','其他','说不清']
}
function plan29(bridge,bank,eligible,id){
 const core=core29[bridge+bank]||[]
 const fixed=eligible.filter(c=>core.includes(c))
 const others=eligible.filter(c=>!core.includes(c))
 const sample=others.length?others[parseInt(id.slice(0,8),16)%others.length]:null
 return {fixed,sample}
}

const entry29=new URLSearchParams(location.search)
function init29(){
 if(!core29[data.bridge+data.bank])return
 data.version=13
 const p=entry29
 const source=({invite:'现场邀请',interview:'定向补访'})[p.get('via')]
 data.follow={events:{},causes:{},source:choices29.source.includes(source)?source:'网页自填',session:(p.get('slot')||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,24)}
}
function eligible29(){return plan29(data.bridge,data.bank,mainList(),data.id)}
function difficult29(c){
 return [1,2].includes(data.scores[c])||choices29.finish.slice(1,3).includes(data.follow.events[c]?.finish)
}
function shown29(c,e){
 return qFor(c).filter(([t,k])=>(t==='常规'||e.triggers.includes(k))&&!(k==='K02'&&c==='B3'&&e.passing===choices29.passing[0]))
}
function sync29(){
 const f=data.follow,{fixed,sample}=eligible29()
 if(!fixed.length||sample!==f.sample)f.sampleOpen=false
 f.sample=sample
 const ids=[...fixed,...(sample&&(!fixed.length||f.sampleOpen)?[sample]:[])]
 const changed=ids.join()!==Object.keys(f.events).join()
 f.events=Object.fromEntries(ids.map(c=>[c,f.events[c]||{checks:{},triggers:[]}]))
 if(!active('D3')||!active('D4'))delete f.same
 if(f.care!=='想去但没动身')delete f.careNote
 if(!data.obstacle)delete f.obstacleStage
 if(f.discover!=='有')delete f.interest
 if(f.events.D4)f.events.D4.finish=choices29.finish[[0,0,2,1,0][choices29.care.indexOf(f.care)]]||null
 for(const c in f.causes)if(!active(c)||!difficult29(c))delete f.causes[c]
 return changed
}
function chips29(k,opts=choices29[k],obj=data.follow,c=''){
 return '<div class="chips29">'+opts.map(v=>tag('v29',[c,k,v].join('|'),esc(v),obj[k]===v)).join('')+'</div>'
}
function note29(field,label,c=''){
 const d=c?data.follow.events[c]:data.follow
 return '<input class="note29" type="text" data-note29="'+c+'|'+field+'" value="'+esc(d[field])+'" maxlength="130" placeholder="'+label+'" aria-label="'+label+'">'
}
function care29(){
 const f=data.follow
 return use10('D3')+'<p>照看孩子时，需要走到孩子身边吗？</p>'+chips29('care')+
 (f.care==='想去但没动身'?note29('careNote','为什么没动身？（选填）'):'')+rate10('D4')
}
function wish29(){
 const f=data.follow
 return ask10('今天有没有什么想了解、却不太清楚的事物？',chips29('discover')+
 (f.discover==='有'?note29('interest','是什么？您当时怎么了解的？（选填）'):'')+
 (f.discover==='有'||data.culture?ask10('希望增加大沙河历史或自然科普内容吗？',tiles('culture')+(data.culture===culture[0]?'<p>想看什么？最多选两项。</p>'+tiles('ideas'):'')):!f.discover?'':'<details class="optional10"><summary>补充历史或自然科普偏好（选填）</summary>'+tiles('culture')+'</details>'),'选填')
}
function scale29(c,k,e){
 const v=e.checks[k],label=kName(c,k)
 return '<div class="scale10" id="rate-'+c+'-'+k+'" role="group" aria-label="'+esc(label)+'"><strong>'+esc(label)+'</strong><div class="levels10">'+effect.map((t,i)=>tag('v29',c+'|'+k+'|'+(i+1),'<b>'+(i+1)+'</b>'+t,v===i+1,'rate10')).join('')+'</div><div class="skip10">'+tag('v29',c+'|'+k+'|X','难判断',v==='X')+tag('v29',c+'|'+k+'|Z','没遇到',v==='Z')+'</div></div>'
}
function cause29(c){
 const d=data.follow.causes
 const list=[...qFor(c).map(([,k])=>[k,kName(c,k)]),...choices29.cause.map(x=>[x,x])]
 return '<label class="cause29">'+esc(itemName(c))+' · 最主要的影响<select data-cause29="'+c+'"><option value="">请选择（选填）</option>'+list.map(([k,t])=>'<option value="'+esc(k)+'" '+(d[c]===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'
}
function card29(c,e){
 const more=qFor(c).filter(([t])=>t==='情境')
 const extra=more.length?'<details class="context29 ctx'+c+'" open><summary>遇到哪些情况？可多选或跳过</summary><div class="chips29">'+more.map(([,k,,h])=>tag('v29',c+'|trigger|'+k,current!==14&&k==='K06'&&['D1','D2'].includes(c)?'在通道边停留':esc(h),e.triggers.includes(k))).join('')+tag('v29',c+'|none|yes','以上都没有',!!e.none)+'</div></details>':''
 return '<section class="follow29"><h2>'+esc(c==='A2'?data.mode+'通过':itemName(c))+'</h2>'+
 (c==='B3'?'<p>坐着休息时，座前有人经过吗？</p>'+chips29('passing',choices29.passing,e,c):'')+
 shown29(c,e).filter(x=>x[0]==='常规').map(([,k])=>scale29(c,k,e)).join('')+extra+
 shown29(c,e).filter(x=>x[0]==='情境').map(([,k])=>scale29(c,k,e)).join('')+
 (c==='D4'?'':'<p>最后做成了吗？</p>'+chips29('finish',choices29.finish,e,c))+
 (difficult29(c)?cause29(c):'')+note29('place',c==='D3'?'您和孩子分别在哪儿？（选填）':c==='D4'?'从哪里走，经过了哪里？（选填）':'具体在哪儿？（选填）',c)+'</section>'
}
function details29(){
 const f=data.follow,{fixed,sample}=eligible29()
 const outside=mainList().filter(c=>!f.events[c]&&difficult29(c))
 return intro10('回想最近一次经历','哪些地方帮了忙，哪些碍了事？按实际情况点选。下面的题都可跳过。')+
 (active('D3')&&active('D4')?ask10('看孩子和走过去，是同一次、同一个孩子、同一起点吗？',chips29('same')):'')+
 Object.entries(f.events).map(([c,e])=>card29(c,e)).join('')+
 (fixed.length&&sample&&!f.sampleOpen?tag('v29','|more|yes','再说说「'+esc(itemName(sample))+'」（选填）',false,'act10'):'')+
 outside.map(cause29).join('')+
 (pending12().length?'<details class="optional10 recall29"><summary>补充以前的经历（选填）</summary>'+recall12()+'</details>':'')+safety13()
}
function click29(key){
 const [c,k,x]=key.split('|'),f=data.follow,e=c?f.events[c]:f
 if(k==='more')f.sampleOpen=true
 else if(k==='trigger'){e.triggers=arrToggle(e.triggers,x);e.none=false;delete e.checks[x]}
 else if(k==='none'){e.none=!e.none;for(const j of e.triggers)delete e.checks[j];e.triggers=[]}
 else if(/^K/.test(k)){const v=+x||x;if(e.checks[k]===v)delete e.checks[k];else e.checks[k]=v}
 else {
  e[k]=e[k]===x?null:x
  if(k==='care'){
   if(active('D4')&&choices29.care.indexOf(f.care)<2)setUse('D4',false)
   delete f.careNote;delete f.same
   if(choices29.care.indexOf(f.care)>=2)setUse('D4',true)
  }
  if(k==='passing'&&e.passing===choices29.passing[0])delete e.checks.K02
 }
 if(pg===2)sync29()
 if(f.discover!=='有')delete f.interest
 if(k==='discover'&&!f.discover){data.culture=null;data.ideas=[]}
}
document.addEventListener('input',e=>{
 if(!e.target.dataset.note29||!data?.follow)return
 const [c,k]=e.target.dataset.note29.split('|')
 ;(c?data.follow.events[c]:data.follow)[k]=e.target.value
})
document.addEventListener('change',e=>{
 const c=e.target.dataset.cause29
 if(c&&data?.follow){if(e.target.value)data.follow.causes[c]=e.target.value;else delete data.follow.causes[c]}
})

if(document.head){const sheet29=document.createElement("style");sheet29.textContent='.v10 .follow29{padding:15px;margin:15px 0;border:1px solid #d5e3d9;background:#fff;border-radius:18px;box-shadow:0 3px 9px #154e3407}.follow29 h2{margin:0 0 10px;font-size:19px;color:#155848}.follow29 p,.context29 summary,.cause29{font-size:14px;font-weight:600;margin:10px 0 6px}.context29 summary{cursor:pointer;padding:7px 0;color:#316c5a}.chips29{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 9px}.v10 .chips29 button{font-size:14px;min-height:40px;border:1px solid #c7dacf;border-radius:11px;background:#f5f9f5;color:#22483c;padding:7px 12px}.v10 .chips29 button.chosen10{background:#176554;color:white;border-color:#176554}.v10 .note29,.v10 .cause29 select{box-sizing:border-box;width:100%;max-width:100%;background:#fcfcfa;color:#26463e;padding:10px;border:1px solid #d6ddd5;border-radius:9px;font:inherit;font-size:16px;margin-top:7px}.cause29{display:block;color:#92552a}.follow29 .scale10{margin:9px 0}.v10 .follow29 .levels10{gap:3px}.v10 .follow29 .rate10{padding-inline:0;font-size:12px}\n';document.head.appendChild(sheet29)}

function start(s){
 if(!shoreFor(s))return
 history.replaceState(null,'',bridgeURL(s))
 returning27=false;side=s;stage='visit';pg=0;reached13=0;openGroup=-1;selectedK=''
 data={bridge:bridgeCode(),version:12,recall:{},dataset,id:crypto.randomUUID(),bank:sides[s],start:Date.now(),used:[],future:[],purposes:[],trips:[],scores:{},checks:{},triggers:[],ideas:[],issues:[],improvements:[]}
 init29();draw10()
}
function tag(act,key,label,on=false,cls='',alt='',tint=''){
 return '<button type="button" data-u="'+act+'" data-key="'+esc(key)+'" '+(alt?'aria-label="'+esc(alt)+'" ':'')+(tint?'style="--t:'+esc(tint)+'" ':'')+'class="tap10 '+cls+(on?' chosen10':'')+'" aria-pressed="'+on+'">'+label+'</button>'
}
const opt10={age,gender:visit.gender,freq,purposes:visit.purpose10,future:visit.groups,trips:visit.trips,rest:['坐下了','找过，没坐下','没找也没坐'],safety:safeLevels,period6:exposure,context6:safeContexts,issues,improvements:visit.improvements,culture,ideas,outcome:visit.outcome10,fulfil:achieved,obstacle:visit.groups,reason:barriers}
const tiles=(k,ls=opt10[k],css='')=>'<div class="tiles10 '+css+'">'+siteOptions14(k,ls).map(x=>tag('choose',k+'|'+x,esc(x),Array.isArray(data[k])?data[k].includes(x):data[k]===x)).join('')+'</div>'
function write10(k,placeholder){return '<textarea data-field="'+k+'" placeholder="'+placeholder+'" aria-label="'+placeholder+'" rows="2" maxlength="450">'+esc(data[k])+'</textarea>'}
function ask10(title,content,note=''){return '<div class="ask10"><h2>'+title+(note?'<small>'+note+'</small>':'')+'</h2>'+content+'</div>'}
const steps10=['到访','经历','感受','心愿']
function nav13(){
 const steps=steps10.map((t,i)=>{
  const cls=i===pg?'now':i<pg?'past':i<=reached13?'visited':'later'
  const state=i===pg?'aria-current="step"':i>reached13?'disabled':''
  return '<button type="button" class="'+cls+'" data-u="step" data-key="'+i+'" '+state+' aria-label="'+t+'"><span aria-hidden="true">'+(i<pg?'✓':i+1)+'</span>'+t+'</button>'
 }).join('')
 return '<nav class="path10" aria-label="问卷步骤">'+steps+'</nav>'
}
function bar13(){
 const status=studyName+'　'+(pg+1)+' / 4'
 const label=pg===3?(sending?'正在保存…':'提交问卷'):returning27?'返回提交页　→':['下一步，看图选活动','下一步，填写感受','下一步，填写心愿'][pg]+'　→'
 const back=pg?'<button type="button" data-u="back" data-key="" class="prev13">'+icon('back',16)+'上一步</button>':'<small>'+status+'</small>'
 return '<div class="bar10">'+back+'<button type="button" data-u="next" data-key="" class="go10">'+label+'</button></div>'
}
function draw10(keep=false){
 const y=scrollY
 const body=[about10,experience10,details10,wish10][pg]()
 const left=tag('back','',icon('back'),false,'nav10',pg?'返回'+steps10[pg-1]:'返回地图')
 const info=pg===1&&mainList().length?'已评 '+mainList().filter(c=>data.scores[c]).length+' / '+mainList().length+' 项':studyName
 const title='<span>'+bridgeName()+' <em>/</em> '+sides[side]+'<small class="mode13">'+info+'</small></span>'
 const top='<div class="top10">'+left+title+tag('map','',icon('home'),false,'nav10','返回地图')+'</div>'
 app.innerHTML='<div class="v10 step10-'+pg+'">'+top+nav13()+body+bar13()+'</div>'
 scrollTo(0,keep?y:0)
}
const intro10=(h,p)=>'<div class="intro10"><h1>'+h+'</h1><p>'+p+'</p></div>'
const pictureNames={...Object.fromEntries(Object.values(window.shoreBook).map(v=>[v.id,v.detail])),east:'东岸步道与临栏平台',west:'西岸坐台与通道',slope:'西岸护坡旁步道'}
function panel10(pic,mode,big=false){
 let pins=[],paths=[]
 if(mode==='act')pins=(current===14?fig8[pic]:markers14(pic)).filter(([n])=>n<6).map(([n,x,y,u,v])=>[n,x,y,u,v,vg[n-1],tints[n-1],hasGroup(n-1),'group'])
 if(mode==='check')pins=currentQuestions().map(([t,k],i)=>{
 if(shoreFor().outside?.includes(k))return null
 let [p,x,y]=location10(data.main,k)
 if(current!==14){
  const old=paths.filter(a=>Array.isArray(a))
  const clear=(a,b)=>old.every(([u,v])=>Math.hypot(a-u,.75*(b-v))>12)
  if(!clear(x,y)){
   const found=[-16,16,-24,24].flatMap(d=>[[x+d,y],[x,y+d],[x+d,y+d]]).find(([a,b])=>a>=7&&a<=93&&b>=9&&b<=91&&clear(a,b))
   if(found)[x,y]=found
  }
  paths.push([x,y])
 }
 return p===pic?[k,x,y,x,y,String(i+1),'#995524',!!data.checks[k],'locate']:null
 }).filter(Boolean)
 const tags=pins.map(([n,x,y,u,v,txt,c,on,a])=>{
 if(a==='group')paths.push('<line x1="'+u+'" y1="'+v+'" x2="'+x+'" y2="'+y+'" stroke="'+c+'" stroke-width=".5" stroke-dasharray="1 1"/><circle cx="'+x+'" cy="'+y+'" r="1" fill="'+c+'" stroke="white" stroke-width=".45"/>')
 const label=a==='group'?n+' '+visit.groups[n-1]:'查看'+kName(data.main,n)
 const mark=(x,y,content,cls)=>'<button style="--t:'+c+';left:'+x+'%;top:'+y+'%" data-u="'+a+'" data-key="'+n+'" class="spot10 '+cls+(on?' set10':'')+(a==='locate'&&n===selectedK?' hot10':'')+'" aria-label="'+(cls==='target10'?'图中人物 · ':'')+label+'">'+content+'</button>'
 return mark(u,v,'<span>'+(a==='group'?'<b>'+(on?'✓':n)+'</b>':'')+txt+'</span>',a==='group'?'':'num10')+(a==='group'?mark(x,y,'','target10'):'')
 }).join('')
 return '<div class="art10 '+(big?'big10':'')+'"><img src="' +image14(pic)+'" alt="'+pictureNames[pic]+'活动示意图'+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+paths.filter(v=>typeof v==='string').join('')+'</svg>'+tags+(big?'':tag('zoom',pic+'|'+mode,icon('full',15),false,'zoom10','放大'+pictureNames[pic]))+'</div>'
}
function river10(mode){
 let pics=pictures(side)
 if(mode==='check'){let ps=currentQuestions().map(q=>location10(data.main,q[1])[0]);if(ps.length)pics=pics.filter(p=>ps.includes(p))}
 return '<div class="river10 '+(pics.length>1?'pair10':'')+'">'+pics.map(p=>panel10(p,mode)).join('')+'</div>'
}
function about10(){
 return '<div class="welcome11">'+river10('view')+'</div>'+
 '<p class="shore14"><b>'+fmt(current)+' · '+sides[side]+'</b> '+esc(shoreFor().detail)+([24,25].includes(current)?'。24、25 号为相邻桥组，画面为分段示意，请核对桥号。':current===21?'。请按实际走过的通道作答。':'')+'</p>'+
 '<p class="hint10">本问卷自愿填写，用于大沙河桥下空间研究。提交后仅研究者可查看答卷，请勿填写姓名、电话等个人信息。</p>'+
 intro10('今天为什么来大沙河？','可以多选。请按您在'+bridgeName()+''+sides[side]+'的实际经历填写。')+
 tiles('purposes',undefined,'grid10')+(data.purposes.includes('其他')?write10('other','其他目的'):'')+
 ask10('您多久来一次'+bridgeName()+''+sides[side]+'桥下？',tiles('freq',undefined,'grid10')+(data.freq==='其他'?write10('freqOther','请写下您的到访频率'):''))
 +ask10('您的年龄段',tiles('age',undefined,'three10'))
 +(data.follow?ask10('今天和谁一起来？',chips29('company'),'选填'):'')+ask10('您的性别',tiles('gender',undefined,'three10'),'选填')+'<p class="hint10">自愿作答，可跳过。插画中的人物仅作示意，请勿填写个人信息。</p>'
}
function scale10(id,txt,kind='scores',title=''){
 const kk=kind==='checks',val=data[kind][id]
 return '<div class="scale10" id="rate-'+id+'" role="group" aria-label="'+esc(txt)+'">'+(title||'')+'<strong>'+txt+'</strong><div class="levels10">'+(kk?effect:labels).map((t,i)=>tag(kind,id+'|'+(i+1),'<b>'+(i+1)+'</b>'+t,val===i+1,'rate10')).join('')+'</div><div class="skip10">'+tag(kind,id+'|X','难判断',val==='X')+(kk?tag(kind,id+'|Z','没遇到',val==='Z'):'')+'</div></div>'
}
function rate10(c){return active(c)?scale10(c,c==='D2'&&!offers(1)?'和同伴一起站着停留，容易吗？':visit.items[c][1]):''}
function use10(c){return '<div class="use10">'+tag('use',c,'<i>'+(active(c)?'✓':'+')+'</i>'+itemName(c),active(c),'act10')+rate10(c)+'</div>'}
function inside10(i){
 if(i===3&&data.follow)return '<p>按最近一次经历填写，尝试过但没走到也算。</p>'+use10('D1')+use10('D2')+care29()
 if(i===0)return '<p>您怎样从桥下通过？选用过的方式，中途停下也算。全程推车只选推车。</p>'+tiles('trips')+(data.trips.length>1?'<p>请选最近一次通过的方式，按这次经历评分。</p>'+tiles('mode',data.trips):'')+rate10('A2')+'<p>还经历了哪些情况？点选后可以评分。</p>'+['A1','A3',...(enabled('T1')?['T1']:[])].map(use10).join('')
 if(i===1)return '<p>'+(current===14?'今天在这里坐着歇脚了吗？':'今天在这里歇脚时，您在'+shoreFor().seat+'上坐下来了吗？')+'</p>'+tiles('rest')+rate10('B1')+rate10('B3')+use10('B2')
 if(i===4&&!data.proxy)return data.age===age[0]?'<p>这组题由亲眼看到孩子活动的陪同成人回答。自己的经历可以写在下面的补充栏。</p>':'<p>孩子今天在这里玩过吗？这组题请亲眼看到活动的陪同成人代答。</p>'+tag('proxy','','我是陪同成人，亲眼看到了')
 const ls=i===2?['C1','C2','C3']:i===3?['D1','D2','D3','D4']:['E1','E2','E3']
 return '<p>'+(i===4?'只选亲眼看见的活动，无法代为判断时选“难判断”。':'点选您今天做过的事，可多选。')+'</p>'+ls.filter(c=>enabled(c)).map(use10).join('')
}
function experience10(){
 const more=inventory(side).filter(x=>x[2]==='O')
 return intro10('今天，您在这里做了什么？','点图中人物或下方类别，选今天做过或尝试过的事。每项按最近一次评分。')+river10('act')+
 '<div class="guide10">1 分很困难，5 分很容易。'+(shoreFor().unpictured?'交往经历可在下方补选。':'图中人物仅示意。')+'</div>'+
 visit.groups.map((t,i)=>!offers(i)?'':'<div class="group10" id="cat-'+i+'" style="--t:'+tints[i]+';--p:'+categories8[i][4]+'">'+tag('group',i+1,ink(i)+'<span>'+t+'<small>'+groupDesc(i)+'</small></span><em>'+(hasGroup(i)?'✓ ':'')+(openGroup===i?'−':'+')+'</em>',openGroup===i,'fold10')+(openGroup===i?'<div class="inner10">'+inside10(i)+'</div>':'')+'</div>').join('')+
 ask10(more.length?'还做过这些事吗？':'还有其他活动吗？','<div class="tiles10">'+more.map(([id,name])=>tag('use',id,name,active(id))).join('')+'</div>'+write10('note','平时在这边桥下，您还做过哪些上面没提到的事？可以写下具体位置。（选填）'),'选填')+
 (!data.used.length?tag('none','','以上活动都没做过',data.noActivity,'none10'):'')+
 '<details class="optional10" '+(data.obstacle?'open':'')+'><summary>有活动没做成？可以补充原因</summary>'+tiles('obstacle')+(data.obstacle?(data.follow?chips29('obstacleStage',['想做，没开始','试了没做成','换到别处完成']):'')+tiles('reason')+write10('why','当时在哪里，后来怎么办？（选填）'):'')+'</details>'
}
const kName=(c,k)=>current!==14&&k==='K05'&&c==='B1'?shoreFor().seat+'的高度、宽度和位置':current!==14&&['D1','D2'].includes(c)&&k==='K06'?'边缘可供停留的空间':({
 A3K02:'与来人错身的余宽',B1K05:'座位的位置、高度和进深',B1K06:'座位前的平台余地',B1K07:'坡面对身体的支撑',B2K04:'阴影覆盖身体的范围',B3K09:'旁边集体活动占用的空间',C3K09:'表演和围观可用的空地',D3K08:'栏杆对看护视线的影响',D4K08:'栏杆开口的位置与宽度',E2K08:'栏杆对孩子视线的影响',E3K02:'坡脚与步道相接的位置',E3K06:'坡脚平台的缓冲余地',T1K06:'平台上站稳和转身的余地'
})[c+k]||specific[c+k]||parts[k]
const currentQuestions=()=>qFor(data.main).filter(([type,k])=>type==='常规'||data.triggers.includes(k))
function location10(c,k){
 if(current!==14)return geo14(c,k)
 const east=[[29,60],[49,59],[55,24],[31,39],[43,68],[67,74],[77,55],[20,69],[64,51],[36,52]]
 const west=[[22,62],[36,80],[41,27],[27,38],[57,68],[72,83],[61,65],[12,68],[36,65],[24,51]]
 const slope=[[26,55],[25,84],[39,21],[38,37],[84,41],[39,78],[62,64],[11,62],[78,46],[28,59]]
 const n=+k.slice(1)-1
 if(side==='east')return ['east',...({A2K08:[89,71],D4K08:[87,68],T1K01:[91,52],T1K06:[70,75],T1K07:[90,73],B3K02:[33,74],B3K05:[48,67],B1K01:[86,66],E3K06:[56,61],E3K02:[37,60],E3K09:[64,45],A1K10:[12,55],A3K10:[25,57],D4K10:[46,47]}[c+k]||east[n])]
 const right=k==='K07'||k==='K08'||(k==='K06'&&['A3','D1','D2'].includes(c))||(['E','C'].includes(c[0])&&k!=='K03'&&!(c==='E2'&&k==='K05'))||(['D3','D4'].includes(c)&&k!=='K05')
 return right?['slope',...({D4K01:[29,51],D4K06:[46,80],D3K10:[40,49],E2K10:[44,42],C2K09:[80,47],C2K10:[55,43],D1K06:[21,72],D2K06:[21,72]}[c+k]||slope[n])]:['west',...({A1K01:[26,60],A1K10:[10,40],A1K02:[45,82],A2K01:[19,55],A2K02:[36,83],A3K10:[14,52],A3K09:[13,84],A3K02:[40,78],B1K06:[78,86],B3K02:[42,78],B3K06:[70,85],B3K09:[17,73]}[c+k]||west[n])]
}
function pending12(){
 if(!data.noActivity&&!data.used.length)return []
 return Object.keys(visit.recall.labels).filter(g=>offers(codes.indexOf(g))&&!hasGroup(codes.indexOf(g))&&!(g==='E'&&(data.age===age[0]||active('O7'))))
}
function recall12(){
 const pending=pending12(),spec=visit.recall
 if(!pending.length)return ''
 const cards=pending.map(g=>{
  const j=codes.indexOf(g),r=data.recall[g]||{},child=g==='E'
  const reasons=['past','known','blocked'].includes(r.state)
  const why=r.state==='past'?'今天没做，主要是因为…':r.state==='known'?'一直没做，主要是因为…':'是什么让您觉得做不了？'
  return '<article style="--t:'+tints[j]+'"><h3>'+ink(j)+(current===14?spec.labels[g]:groupDesc(j))+'</h3>'+
   (child?'<p>仅陪同成人回答，请按您自己的判断选择。</p>':'')+
   '<div class="answers12" role="group" aria-label="'+(current===14?spec.labels[g]:groupDesc(j))+'">'+Object.entries(child?spec.child:spec.states).map(([id,t])=>tag('recall',g+'|'+id,t,r.state===id)).join('')+'</div>'+
   (reasons?'<label class="why12"><span>'+why+'</span><select aria-label="'+(current===14?spec.labels[g]:groupDesc(j))+'的原因" data-reason="'+g+'"><option value="">选填原因</option>'+Object.entries(spec.reasons).map(([id,t])=>'<option value="'+id+'" '+(r.reason===id?'selected':'')+'>'+t+'</option>').join('')+'</select></label>':'')+'</article>'
 }).join('')
 return '<section class="recap12">'+intro10('这些事，您以前在这里做过吗？','只问今天没勾选的活动。请回想填写问卷前的情况，每类选最符合的一项，也可以跳过。')+cards+
 tag('correct','','今天做过但漏选了？返回补选',false,'correct12')+'</section>'
}
function safety13(){
 return ask10('今天在这里，您感觉安全吗？',tiles('safety',safeLevels,'three10')+(safeLevels.slice(0,3).includes(data.safety)?'<p>什么时候最不放心？</p>'+tiles('context6'):''))
 +ask10('您今天什么时候来过这里？',tiles('period6'))
}
function details10(){
 if(data.follow)return details29()
 if(!data.main)return (pending12().length?recall12():intro10('今天在桥下的感受如何？','请按您今天在这一岸的实际感受填写。'))+safety13()
 const c=data.main,qs=qFor(c),more=qs.filter(a=>a[0]==='情境')
 const applicable=currentQuestions()
 const tags=more.length?ask10(qs.length===more.length?'当时您在哪儿？':'还遇到了这些情况吗？','<div class="tiles10">'+more.map(([t,k,l,x])=>tag('trigger',k,current!==14&&k==='K06'&&['D1','D2'].includes(c)?'在通道边停留':x,data.triggers.includes(k))).join('')+'</div>','只选亲历的情况'):''
 const rows=applicable.map(([t,k],i)=>scale10(k,kName(c,k)+(shoreFor().outside?.includes(k)?'（图外）':''),'checks','<i>'+(i+1)+'</i>'))
 const count=qs.length-more.length
 return intro10('回想一下'+(c==='A2'?data.mode+'通过':itemName(c))+'的时候','抽取一项经历来回顾。下面这些地方帮了忙，还是碍了事？')+
 river10('check')+'<div class="guide10">图中数字仅提示大致位置，请按实际经历作答。</div>'+
 rows.slice(0,count).join('')+tags+rows.slice(count).join('')+
 ask10('这件事最后做成了吗？',tiles('outcome'),'选填')+ask10('这里能满足'+(isE(c)?'孩子':'您')+'的需要吗？',tiles('fulfil'),'选填')+recall12()+safety13()
}
function wish10(){
 const ill=[5,6,1,7,8,8,2,13,9,10,11,12]
 const count=data.improvements.length
 const list=count?data.improvements.map(esc).join('、'):'暂未选择'
 return reviewLink27()+intro10('您希望桥下哪些地方能再优化？','最多选 3 项，再点一次可以取消。也可以选“保留现状”。')+
 '<div class="picked13" role="status" aria-live="polite"><strong>已选 '+count+' / 3</strong><span>'+list+'</span></div>'+
 '<div class="cards10">'+visit.improvements.map((t,i)=>!siteOptions14('improvements',visit.improvements).includes(t)?'':tag('choose','improvements|'+t,ink(ill[i])+'<span>'+t+'</span>',data.improvements.includes(t),'card10','',tints[i%5])).join('')+'</div>'+
 (data.improvements.includes('其他')?write10('suggestion','其他改善建议（选填）'):'')+
 (data.follow?wish29():ask10('希望增加大沙河历史或自然科普内容吗？',tiles('culture')+(data.culture===culture[0]?'<p>想看什么？最多选两项。</p>'+tiles('ideas'):'')))
 +'<details class="optional10" '+(data.issues.length?'open':'')+'><summary>补充不便之处和具体位置（选填）</summary><p>今天有哪些不方便？最多两项。</p>'+tiles('issues')+write10('location','当时在哪里、发生了什么？')+'</details>'+
 '<details class="future11" '+(data.future.length||data.want?'open':'')+'><summary>以后，您还希望在这里做什么？<small>选填</small></summary><div class="stamps10">'+
 visit.groups.map((t,i)=>!offers(i)?'':tag('choose','future|'+t,ink(i)+'<span>'+t+'</span>',data.future.includes(t),'seal10','',tints[i])).join('')+'</div>'+write10('want','写下您希望在桥下开展的具体活动')+'</details>'+
 '<p class="hint10">经历、感受或心愿至少填写一项即可提交。评分选填，请勿填写个人信息。</p>'
}
function choose10(k,x){
 if(k==='rest'){
  data.rest=data.rest===x?null:x
  for(const c of ['B1','B3'])setUse(c,data.rest===opt10.rest[0]||c==='B1'&&data.rest===opt10.rest[1])
  return
 }
 if(Array.isArray(data[k])){
  const exclusive={issues:[issues.at(-1)],improvements:['保留现状']}[k]||[]
  const a=data[k].includes(x)?data[k].filter(y=>y!==x):exclusive.includes(x)?[x]:[...data[k].filter(y=>!exclusive.includes(y)),x]
  let cap={improvements:3,issues:2,ideas:2}[k]
  if(a.length>cap){toast('最多选 '+cap+' 项，点已选项可取消');return}
  data[k]=a
  if(k==='trips'){
   if(!a.includes(data.mode)){data.mode=a[0];delete data.scores.A2;if(data.follow){delete data.follow.events.A2;delete data.follow.causes.A2;}if(data.main==='A2')data.main=null}
   setUse('A2',!!a.length)
  }
 }else{
  if(k==='mode'&&x!==data.mode){delete data.scores.A2;if(data.follow){delete data.follow.events.A2;delete data.follow.causes.A2;}if(data.main==='A2')data.main=null}
  data[k]=x===data[k]&&k!=='mode'?null:x
  if(k==='age'&&x===age[0]){data.proxy=false;for(let c of ['E1','E2','E3'])setUse(c,false)}
  if(k==='obstacle'){if(data.follow)delete data.follow.obstacleStage;data.reason=null;data.why=''}
  if(k==='culture'&&data[k]!==culture[0])data.ideas=[]
 }
}
function setUse(c,on){
 if(on!==active(c))data.used=arrToggle(data.used,c)
 if(on)delete data.recall[c==='O7'?'E':c[0]]
 if(!on){if(data.follow){delete data.follow.events[c];delete data.follow.causes[c];if(c==='D3'||c==='D4')delete data.follow.same}delete data.scores[c];if(data.main===c)data.main=null}
 else data.noActivity=false
}
function jump10(id){
 const node=document.getElementById(id);if(!node)return
 node.scrollIntoView({block:'start',behavior:'instant'})
}
function goStep13(target){
 if(sending||!Number.isInteger(target)||target<0||target>3||pg===target)return
 if(pg<=1&&target>=2){
  const current=data.follow?null:mainOf()
  const changed=data.follow?sync29():data.main!==current
  if(changed||!current){
   data.main=current;data.checks={};data.triggers=[];data.fulfil=null;data.outcome=null;selectedK=''
  }
  const todo=pending12()
  for(const g of Object.keys(data.recall))if(!todo.includes(g))delete data.recall[g]
  if(target===3&&changed&&(current||data.follow)){
   target=2
   toast('活动已变更，请查看相应的感受题。心愿已保留。')
  }
 }
 if(target===3||target===0)returning27=false
 pg=target
 reached13=Math.max(reached13,pg)
 draw10()
}
function next10(){
 if(pg===3)return save10()
 goStep13(returning27?3:pg+1)
}
// A single answer about the space is sufficient. Ratings are always optional.
const targets27={
 activities:[1,'今天做过的活动','.group10'],
 safety:[2,'桥下的安全感','[data-key^="safety|"]'],
 wishes:[3,'希望优化的地方','.cards10'],
 trips:[1,'通过桥下的方式','[data-key^="trips|"]',0],
 rest:[1,'是否坐下休息','[data-key^="rest|"]',1],
 child:[1,'孩子的活动','#cat-4',4],
 issues:[3,'遇到的不便','[data-key^="issues|"]'],
 conditions:[2,'活动时的空间感受','.scale10']
}
function required27(){
 if(data.trips.length&&!data.trips.includes(data.mode))return 'trips'
 if(!(data.follow?.discover||data.follow?.care||data.used.length||data.noActivity||data.rest||data.obstacle||data.safety||data.issues.length||
   data.improvements.length||data.culture||data.future.length||[data.note,data.location,data.want].some(s=>s?.trim())))return 'empty'
}
function skipped27(){
 const items=mainList().filter(c=>!data.scores[c]).map(c=>[1,itemName(c),'#rate-'+c,c==='T1'?0:codes.indexOf(c[0])])
 if(data.follow)for(const [c,e] of Object.entries(data.follow.events))for(const [,k] of shown29(c,e))if(!e.checks[k])items.push([2,itemName(c)+' · '+kName(c,k),'#rate-'+c+'-'+k])
 if(data.main)for(const [,k] of currentQuestions())if(!data.checks[k])items.push([2,kName(data.main,k),'#rate-'+k])
 return items
}
const mark27='<span class="mark27" aria-hidden="true">!</span>'
function reviewLink27(){
 const n=skipped27().length
 return n?'<button type="button" data-u="review" data-key="" class="review27">'+mark27+n+' 项评分未填（选填）<span>去补填 ›</span></button>':''
}
let links27=[]
function guide27(kind){
 const optional=kind==='optional',empty=kind==='empty'
 links27=optional?skipped27():(empty?['activities','safety','wishes']:[kind]).map(k=>targets27[k])
 const title=optional?'可补填的评分':empty?'还差一项回答':'请核对这道题'
 const hint=optional?'点题目回去补分。评分是选填项，也可以直接提交。':empty?'请补充一项桥下经历、感受或心愿。以下任选一项即可。':'请检查「'+links27[0][1]+'」的选择，再提交。'
 const rows=links27.map(([page,name],i)=>'<button type="button" class="row27" data-u="fix" data-key="'+i+'"><small>'+steps10[page]+'</small><span>'+esc(name)+'</span>'+icon('back',18)+'</button>').join('')
 show(title,'<div class="guide27"><p>'+mark27+'<span>'+hint+'</span></p>'+rows+(optional?'<button type="button" class="primary full" data-u="submitNow" data-key="">直接提交</button>':'')+'</div>')
 popup.querySelector('.row27')?.focus({preventScroll:true})
}
function fix27(i){
 const target=links27[i]
 if(!target)return
 const [page,,selector,group]=target
 hide()
 if(page===1)openGroup=group??-1
 returning27=page!==3
 goStep13(page)
 const item=app.querySelector(selector)
 if(!item)return
 const details=item.closest('details')
 if(details)details.open=true
 const box=item.closest('.ask10,.inner10 .tiles10,details')||item
 const focus=box.querySelector('button')||item
 box.classList.add('target27')
 focus.focus({preventScroll:true})
 box.scrollIntoView({block:box.offsetHeight>innerHeight-160?'start':'center',behavior:'instant'})
}
// Both hosts post the same JSON text. text/plain is CORS-safelisted and
// avoids a separate preflight on cross-origin embedded mobile browsers.
async function post28(payload,type='text/plain;charset=UTF-8'){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),18000)
 try{
  const r=await fetch('https://dasha-river-survey.lonegiraffe32.chatgpt.site/api/surveys',{method:'POST',credentials:'omit',headers:{'Content-Type':type},body:JSON.stringify(payload),signal:ctl.signal})
  const result=await r.json().catch(()=>({}))
  return {r,result}
 }finally{clearTimeout(timer)}
}
function connection28(){
 stage='connection'
 app.innerHTML='<div class="v10 end10"><h1>回收服务检测</h1><p>测试当前浏览器能否收到回执。检测不会提交个人答卷。</p><button type="button" id="test28" class="primary full">开始检测</button><div role="status" id="log28"></div><a href="./">返回地图</a></div>'
 const button=document.getElementById('test28'),log=document.getElementById('log28')
 button.onclick=async()=>{
  button.disabled=true
  log.textContent='正在检测…'
  const check=async(label,type)=>{
   const nonce=crypto.randomUUID()
   try{
    const {r,result}=await post28({probe:nonce},type)
    return label+(r.ok&&result.probe===nonce?'已收到回执':'未能确认（'+r.status+'）')
   }catch(e){return label+(e.name==='AbortError'?'等待超时':'连接未完成')}
  }
  const lines=await Promise.all([check('当前提交方式 · '),check('旧版提交方式 · ','application/json')])
  log.innerHTML=lines.map(line=>'<p>'+esc(line)+'</p>').join('')
  button.disabled=false
 }
}
function code28(payload){
 const {id,version,bridge,bank,dataset,used,scores,main,checks,triggers,trips,mode,rest,proxy,noActivity,age,gender,freq,freqOther,other,purposes,recall,obstacle,reason,why,note,outcome,fulfil,safety,context6,period6,improvements,suggestion,culture,ideas,issues,location:place,future,want,seconds}=payload
 const record={follow:payload.follow,id,version,bridge,bank,dataset,used,scores,main,checks,triggers,trips,mode,rest,proxy,noActivity,age,gender,freq,freqOther:freq==='其他'?freqOther:undefined,other:purposes.includes('其他')?other:undefined,purposes,recall,obstacle,reason,why,note,outcome,fulfil,safety,context6:safeLevels.slice(0,3).includes(safety)?context6:undefined,period6,improvements,suggestion:improvements.includes('其他')?suggestion:undefined,culture,ideas,issues,location:place,future,want,seconds}
 return 'DSH1-'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(record))))
}
function backup28(){
 const code=code28(payload28())
 show('保留答卷','<div class="guide27"><p>答卷码包含您的回答。请自行保管，或仅交给调研人员，请勿公开。</p><textarea id="saved28" aria-label="答卷码" rows="3" readonly>'+esc(code)+'</textarea><button type="button" class="primary full" id="copy28">复制答卷码</button><p role="status" id="status28"></p><p>复制后，可在网络畅通的浏览器中打开下方页面，粘贴答卷码并提交。原页面也可以继续重试。</p><a target="_blank" rel="noopener noreferrer" href="./?recover=1">打开答卷补交页 ↗</a></div>')
 const input=document.getElementById('saved28'),status=document.getElementById('status28')
 document.getElementById('copy28').onclick=async()=>{
  try{await navigator.clipboard.writeText(code);status.textContent='已复制。请妥善保存，尚未确认回收。'}
  catch{input.focus();input.select();status.textContent='请长按文本框，全选并复制答卷码。'}
 }
}
function decode28(input){
 const s=input.trim().replace(/\s/g,'')
 if(!s.startsWith('DSH1-')||s.length>33000)throw Error()
 const payload=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.slice(5)),x=>x.charCodeAt(0))))
 const {bridge,bank,version,dataset,id,used}=payload
 if(!/^B\d{2}$/.test(bridge)||!['东岸','西岸'].includes(bank)||!shoreFor(bank,Number(bridge.slice(1)))||![12,13].includes(version)||dataset!=='field'||!Array.isArray(used)||typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id))throw Error()
 return payload
}
function recover28(){
 stage='recover'
 app.innerHTML='<div class="v10"><div class="intro10"><h1>补交答卷</h1><p>粘贴之前复制的完整答卷码，核对桥名和岸别后再提交。相同编号只会回收一次。</p></div><textarea id="restore28" rows="4" placeholder="粘贴 DSH1- 开头的答卷码" aria-label="答卷码"></textarea><p id="summary28" role="status"></p><button type="button" id="send28" class="primary full" disabled>确认补交</button><p class="hint10"><a href="./">回到大沙河地图</a></p></div>'
 const input=document.getElementById('restore28'),summary=document.getElementById('summary28'),send=document.getElementById('send28')
 input.oninput=()=>{
  send.disabled=true;summary.textContent=''
  if(!input.value.trim())return
  try{
   const p=decode28(input.value)
   summary.textContent=sites[Number(p.bridge.slice(1))-1].name+' · '+p.bank+' · '+p.id.slice(0,8)
   send.disabled=false
  }catch{summary.textContent='未识别完整答卷码，请重新复制。'}
 }
 send.onclick=async()=>{
  if(send.disabled)return
  const p=decode28(input.value)
  send.disabled=true;input.readOnly=true;summary.textContent='正在确认回执…'
  try{
   const {r,result}=await post28(p)
   if(r.ok&&result.ok&&result.id===p.id){
    input.value='';input.hidden=true;send.hidden=true
    summary.textContent='已确认回收，答卷编号 '+p.id.slice(0,8)+'。'
    return
   }
   summary.textContent=r.status===409?'此编号已有答卷，未覆盖原有内容。':r.status===400?'答卷码内容有误，请核对。':'尚未确认回收，请稍后重试。'
  }catch{summary.textContent='未收到回执，请保留答卷码，换个网络后重试。'}
  send.disabled=false;input.readOnly=false
 }
}
function payload28(){
 return {...data,rest:['sat','looked','none'][opt10.rest.indexOf(data.rest)]||null,seconds:(Date.now()-data.start)/1000}
}
function retry27(text,allow=true){
 show('提交未完成','<div class="guide27"><p>'+mark27+'<span>'+esc(text)+'</span></p><p>回答仍在本页。可以切换网络后重试，或先复制答卷码，稍后补交。</p>'+
 (allow?'<button type="button" class="primary full" data-u="retry" data-key="">重新提交</button>':btn('hide','返回问卷','','primary full'))+'<button type="button" class="full" data-u="backup" data-key="">保留答卷，稍后补交</button></div>')
}
async function save10(){
 if(sending||stage!=='visit'||pg!==3)return
 const problem=required27()
 if(problem)return guide27(problem)
 sending=true;const go=app.querySelector('.go10')
 go.disabled=true;go.textContent='保存中…'
 try{
 const {r,result}=await post28(payload28())
 if(!r.ok||!result.ok||result.id!==data.id){
  if(r.status===400&&(result.field==='empty'||Object.hasOwn(targets27,result.field)))return guide27(result.field)
  if(r.status===409)return retry27('此编号已有一份答卷，当前修改没有覆盖原答卷。请勿重复提交。',false)
  if(r.status===429)return retry27('提交次数较多，请稍等一分钟再试。')
  if(r.status===403)return retry27('当前页面无法连接回收服务，请确认使用的是问卷原链接。')
  if(r.status===400)return retry27('服务器未能识别这份问卷。请联系发放问卷的人，无需逐题重填。',false)
  return retry27('暂时无法确认提交结果，请稍后重试。')
 }
 stage='done';app.innerHTML='<div class="v10 end10">'+river10('view')+'<div class="sealend10">'+icon('check',32)+'</div><h1>谢谢您分享桥下的一天</h1><p>'+bridgeName()+' · '+data.bank+'　'+studyName+'已保存</p><p>答卷编号 '+data.id.slice(0,8)+'</p>'+btn('goMap','回到大沙河地图','','primary full')+(openBanks().length===2?'<a href="'+bridgeURL(side==='east'?'west':'east')+'">去看看另一岸 →</a>':'')+'</div>';scrollTo(0,0)
 }catch(err){
 retry27(err.name==='AbortError'?'等待回执超时，尚未确认回收。':'未收到回执。请检查网络，或在系统浏览器中补交。')
 }finally{
  sending=false
  if(stage==='visit'){go.disabled=false;go.textContent='重新提交'}
 }
}
document.addEventListener('change',e=>{
 const g=e.target.dataset.reason
 if(g&&data?.recall?.[g])data.recall[g].reason=e.target.value||null
})
document.addEventListener('input',e=>{const k=e.target.dataset.field;if(k&&data)data[k]=e.target.value})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-u]');if(!b||sending)return
 const {u,key}=b.dataset,[k,x]=key.split('|')
 let anchor=''
 switch(u){
 case 'v29':click29(key);break
 case 'backup':return backup28()
 case 'fix':return fix27(+key)
 case 'retry':case 'submitNow':hide();return save10()
 case 'review':return guide27('optional')
 case 'step':if(+key<=reached13)goStep13(+key);return
 case 'map':case 'back':
 if(stage==='done')return
 if(u==='back'&&pg>0)return goStep13(pg-1)
 if(pg===0&&reached13===0&&!data.future.length&&!data.used.length&&!data.age&&!data.gender&&!data.purposes.length&&!data.freq&&!data.note&&!data.improvements.length&&!data.safety&&!data.culture&&!data.issues.length&&!data.want&&!data.noActivity)return goMap()
 show('回到地图？','<p>尚未提交的内容不会保存。</p>'+btn('goMap','回到地图','','primary full'));return
 case 'correct':openGroup=-1;goStep13(1);return
 case 'recall':
 if(data.recall[k]?.state===x)delete data.recall[k]
 else data.recall[k]={state:x,reason:null}
 break
 case 'next':next10();return
 case 'zoom':show(pictureNames[k],panel10(k,x,true));return
 case 'group':{
 const n=+k-1
 const toggle=b.classList.contains('fold10')
 if(popup.open)hide()
 openGroup=toggle&&n===openGroup?-1:n
 anchor='cat-'+n;break}
 case 'choose':
 choose10(k,x)
 if(k==='rest'&&active('B1'))anchor='rate-B1'
 if(k==='trips'&&active('A2')&&data.trips.length===1)anchor='rate-A2'
 break
 case 'proxy':data.proxy=true;anchor='cat-4';break
 case 'use':setUse(k,!active(k));if(active(k)&&!k.startsWith('O'))anchor='rate-'+k;break
 case 'none':data.noActivity=!data.noActivity;break
 case 'scores':case 'checks':{
 const val=+x||x
 if(data[u][k]===val)delete data[u][k];else data[u][k]=val
 if(u==='checks')selectedK=k
 break}
 case 'trigger':data.triggers=arrToggle(data.triggers,k);delete data.checks[k];if(data.triggers.includes(k))anchor='rate-'+k;break
 case 'locate':if(popup.open)hide();selectedK=k;anchor='rate-'+k;break
 default:return
 }
 const savedOpen=Array.from(document.querySelectorAll('.v10 details[open]'),n=>n.className)
 const yy=scrollY;draw10(true)
 for(const name of savedOpen){const n=document.querySelector('details.'+name.split(' ').join('.'));if(n)n.open=true}
 if(savedOpen.length)scrollTo(0,yy)
 if(anchor){
 const a=document.getElementById(anchor)
 if(a&&(anchor.startsWith('cat-')||u==='locate'||a.getBoundingClientRect().bottom>innerHeight-90))jump10(anchor)
 if(a&&u==='locate')a.classList.add('glow10')
 }
})


;
launch()
import { workshop } from './geometry.js';
import { finishes } from './finishes.js';
import { pines } from './pines.js';
import {
  main,
  climb,
  branch,
  palace,
  marks,
  trace,
  summitWalk,
  walkwayHeight,
  offset,
} from './path.js';
import { architecture } from './architecture.js';
import { buildRoad, vegetation } from './stoneWay.js';
import { sanctuaries } from './sanctuaries.js';
import { goldenPeak } from './goldenPeak.js';

const fromLane = (lane, t, h = 0) =>
  offset(lane.data[Math.round(t * (lane.data.length - 1))], 0, h);
function routes() {
  const ancient = [
    ['南岩游客中心', marks.visitor],
    ['七星树', marks.qixing],
    ['黄龙洞', marks.cave],
    ['朝天宫', marks.chaotian],
    ['一天门', marks.first],
    ['二天门', marks.second],
    ['三天门', marks.third],
    ['天云楼广场', marks.tianyun],
  ];
  const lower = [
    ['紫霄宫外广场', 0],
    ['问道石', offset(main[0].data[231])],
    ['林海弯道', fromLane(main[0], 0.329)],
    ['山脊', fromLane(main[0], 0.578)],
    ['南岩山道', fromLane(main[0], 0.811)],
  ];
  const upper = [
    ['天云楼广场', 0],
    ['太和宫', marks.taihe],
    ['南天门', marks.south],
    ['紫金城', marks.fork],
    ['天柱峰', marks.upper],
    ['金殿月台', 1],
  ];
  function trail(name, walk, stops) {
    return { name, walk, stops, start: stops[0][0], end: stops.at(-1)[0] };
  }
  return [
    trail('登山挑战 · 紫霄宫至天云楼', trace(main), [...lower, ...ancient]),
    trail('紫霄宫 · 穿堂登殿', trace(palace), [
      ['外广场', 0],
      ['龙虎殿', [1710, -817, -2794]],
      ['十方堂', [1710, -813.4, -2833]],
      ['石栏御阶', [1710, -813.4, -2850]],
      ['紫霄殿', 1],
    ]),
    trail(
      '南岩 · 悬崖石殿',
      trace(branch).concat([
        [682, -655, -2463],
        [680.5, -655, -2461],
        [680.5, -655, -2456.63],
      ]),
      [
        ['南岩游客中心', 0],
        ['林间石道', fromLane(branch[0], 0.4)],
        ['南岩宫门', [741, -655, -2463]],
        ['沿崖廊庑', [711, -655, -2463]],
        ['天乙真庆宫', [682, -655, -2463]],
        ['龙头香', 1],
      ],
    ),
    trail('古神道 · 连过三天门', trace(main.slice(1)), ancient),
    trail('金顶 · 沿紫金城登峰', trace(climb).concat(summitWalk.slice(1)), upper),
    trail('朝天宫至金殿', trace(main.slice(4)).concat(trace(climb).slice(1), summitWalk.slice(1)), [
      ...ancient.slice(3),
      ...upper.slice(1),
    ]),
  ];
}
function cameras() {
  const items = [];
  const v = (id, name, desc, eye, target, trail = 0) =>
    items.push({ id, name, desc, eye, target, trail });
  v(
    'summit',
    '天柱峰金顶',
    '天柱峰顶的鎏金铜殿坐西向东，两侧朱墙夹住城台，石阶沿峰脊折回。',
    [26.7, 9.31, 4.74],
    [1.62, 0.06, 0],
    4,
  );
  v(
    'zixiao',
    '紫霄宫',
    '展旗峰下，三进院落沿石阶逐级抬升。登山挑战线从外广场西行。',
    [1753, -765, -2724],
    [1710, -808.172, -2836],
  );
  v(
    'longhu',
    '龙虎殿',
    '沿幢幡夹道走入龙虎殿，再从门洞望向第一重石台。',
    [1710, -813.98, -2771],
    [1710, -813.36, -2794],
    1,
  );
  v(
    'cloister',
    '十方堂',
    '穿堂而过，两翼长廊与青石栏板围起殿前庭院。',
    [1710, -811.38, -2820],
    [1710, -810.04, -2833],
    1,
  );
  v(
    'purple',
    '紫霄殿',
    '青绿琉璃瓦下，彩绘斗拱托起重檐。沿中轴线可辨三道横匾与紫霄殿竖匾。',
    [1710, -808.61, -2844],
    [1710, -803.413, -2877],
    1,
  );
  v(
    'road',
    '盘山道',
    '山道穿过常绿林与阔叶林，逐渐转入南岩一带的山脊。',
    fromLane(main[0], 0.372, 2.48),
    fromLane(main[0], 0.384, 2.03),
  );
  v(
    'visitor',
    '南岩游客中心',
    '往西走南岩支路可到石殿，往南走古神道继续登山。',
    [1040, -666.14, -2511],
    [1041, -667.7, -2471],
    3,
  );
  v(
    'nanyan',
    '南岩宫',
    '宫观嵌在南向绝壁的岩腔内，檐下石廊紧贴崖沿。',
    [754, -634, -2391],
    [681, -647, -2472],
    2,
  );
  v(
    'stonehall',
    '天乙真庆宫',
    '沿崖廊穿行，台基与石栏之外就是山谷。',
    [698, -651.86, -2461.028],
    [682, -652.07, -2475],
    2,
  );
  v(
    'dragon',
    '龙头香',
    '石梁从殿前探出绝壁，龙首上托着小香炉。视点停在石栏内侧。',
    [680.505, -653.033, -2455.77],
    [680.5, -654.502, -2451.248],
    2,
  );
  v(
    'qixing',
    '七星树',
    '林间平地两侧留出茶舍，越过树影便进入更密的石阶。',
    [900, -568.65, -1833],
    [896, -568.78, -1807],
    3,
  );
  v(
    'huanglong',
    '黄龙洞',
    '旧道绕过刻字岩壁，从转折处回望层叠林冠。',
    [804, -512.477, -1472],
    [797, -513.151, -1461],
    3,
  );
  v(
    'chaotian',
    '朝天宫',
    '穿过朝天宫的红墙碧瓦，古神道开始向三重天门攀升。',
    [614, -447.85, -1127],
    [611, -448.73, -1099],
    3,
  );
  for (const [i, id, name, desc] of [
    [4, 'gate1', '一天门', '青石须弥座托起朱红门墙，石阶从券洞下穿过。'],
    [5, 'gate2', '二天门', '登过回折石梯，抬头可见绿釉檐口和题额。'],
    [6, 'gate3', '三天门', '过最后一重天门，继续朝天柱峰北坡攀登。'],
  ]) {
    const lane = main[i],
      end = lane.data.at(-1);
    v(id, name, desc, [end.x, end.y + 2.13, end.z - 13.9], [end.x, end.y + 3.981, end.z], 3);
  }
  v(
    'tianyun',
    '天云楼广场',
    '这里是登山挑战线的终点。穿过广场，还能继续走到金殿。',
    [111, -56.12, -61],
    [121, -57.61, -36],
    4,
  );
  v(
    'taihe',
    '太和宫',
    '宫宇顺着峰下鞍部铺开，城墙内侧的石阶折向天柱峰。',
    [97, -27.21, 53],
    [57, -45.03, 16],
    4,
  );
  v(
    'south',
    '南天门',
    '穿过石券门便进入紫金城，攀登路线转向北侧城台。',
    [34, -26.51, 37],
    [34, -27.17, 25],
    4,
  );
  v(
    'fortress',
    '紫金城',
    '城垣依山岩垒砌，狭长石阶把层层城台连在一起。',
    [44, 3.74, -32],
    [12, -9.18, 0],
    4,
  );
  v(
    'gold',
    '武当金殿',
    '云纹石栏和铜鹤分列月台两侧。金属构件仿木榫卯，屋脊排列铸造小兽。',
    [10.85, 2.189, 0.21],
    [0, 2.891, 0],
    4,
  );
  v(
    'shrine',
    '玄帝神龛',
    '从金殿正面望向殿内的真武造像，可见铜门格扇和亮金色柱础。',
    [4.63, 2.816, 0.488],
    [0.486, 2.13, 0],
    4,
  );
  return items;
}
export function buildLandmarks({ scene, height, random, season }) {
  const g = workshop(scene),
    m = finishes(),
    trails = routes();
  const site = {
    trails,
    walk: trails[0].walk,
    views: cameras(),
    obstacles: [],
    airObstacles: [],
    walkwayHeight,
  };
  const builder = architecture(g, m, site, random);
  site.steps = buildRoad(g, m, random);
  const trees = vegetation(g, m, random, height);
  sanctuaries(g, m, builder, random, trees, height);
  goldenPeak(g, m, builder, random, trees, height);
  g.flush('天柱峰');
  const update = pines(scene, g, m, random, season, trees);
  m.light.emissive.setHex(0xe88620);
  m.light.emissiveIntensity = 0.346;
  site.update = (seconds, camera, mode) => {
    update();
    m.light.emissiveIntensity = mode === 'night' ? 3.18 + 0.126 * Math.sin(seconds * 4.11) : 0.346;
    m.glass.emissive.setHex(mode === 'night' ? 0xb14b18 : 0);
    m.glass.emissiveIntensity = 0.58;
  };
  return site;
}

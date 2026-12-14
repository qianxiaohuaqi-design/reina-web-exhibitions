export const HOUSE = {
  halfW: 8,
  halfD: 5.5,
  width: 16,
  depth: 11,
  plinthTop: 0.45,
  story: 3.3,
  slab: 0.28,
  wallThickness: 0.22,
};

export const F1_Y = HOUSE.plinthTop;
export const F2_Y = F1_Y + HOUSE.story + HOUSE.slab;
export const F3_Y = F2_Y + HOUSE.story + HOUSE.slab;
export const ROOF_Y = F3_Y + HOUSE.story;
export const ROOF_TOP = ROOF_Y + HOUSE.slab;

export const LEVELS = [
  {
    id: 1,
    y: F1_Y,
    height: HOUSE.story,
    name: '一层',
    title: '山水入席',
    en: 'GROUND / GATHERING',
    code: 'LEVEL 01',
    desc: '南向无界客厅与餐茶并置，挑空玄关将庭院天光引入室内。厨房、客卫与楼梯隐于木格栅之后，公共与私密在一条横向石阶上完成转换。',
    tags: ['玄关', '客厅', '餐厅', '厨房', '茶室', '客卫'],
    rooms: [
      ['客厅', 'LIVING', 41],
      ['餐厅', 'DINING', 24],
      ['茶室', 'TEA ROOM', 18],
      ['厨房', 'KITCHEN', 19],
      ['玄关', 'FOYER', 16],
      ['客卫', 'GUEST WC', 5],
    ],
  },
  {
    id: 2,
    y: F2_Y,
    height: HOUSE.story,
    name: '二层',
    title: '枕松而居',
    en: 'MIDDLE / REST',
    code: 'LEVEL 02',
    desc: '主卧套间占据西侧，衣帽、卫浴沿后墙展开；东侧次卧与书房共享一方静院。前廊贯穿全屋，挑空玄关与楼梯厅在中央交汇，风与光自由穿行。',
    tags: ['主卧套房', '次卧', '书房', '挑空玄关', '观景阳台'],
    rooms: [
      ['主卧', 'MASTER BEDROOM', 31],
      ['主卫', 'MASTER BATH', 13],
      ['衣帽间', 'WALK-IN', 9],
      ['次卧', 'BEDROOM', 25],
      ['书房', 'STUDY', 14],
      ['观景阳台', 'BALCONY', 23],
    ],
  },
  {
    id: 3,
    y: F3_Y,
    height: HOUSE.story,
    name: '三层',
    title: '云上茶烟',
    en: 'TOP / CONTEMPLATION',
    code: 'LEVEL 03',
    desc: '整层退让为一座空中茶院。西侧茶席与客房被木与纸包裹，东侧与南侧的露台向天空敞开；一道轻钢木格架投下随时间移动的影子。',
    tags: ['云端茶室', '客房', '观景露台', '空中花园'],
    rooms: [
      ['茶室', 'TEA LOUNGE', 29],
      ['客房', 'GUEST ROOM', 23],
      ['卫浴', 'BATH', 9],
      ['观景露台', 'SKY TERRACE', 60],
      ['空中花园', 'ROOF GARDEN', 26],
    ],
  },
];

export const SITE = {
  width: 36,
  depth: 34,
  front: 17,
  back: -17,
};

export const VIEW_PRESETS = {
  overview: {
    position: [33, 25, 43],
    target: [0, 3.5, 1.0],
    fov: 35,
  },
  overviewMobile: {
    position: [38, 30, 49],
    target: [0, 3.8, 1.0],
    fov: 39,
  },
  entry: {
    position: [4.2, 5.8, 33],
    target: [0.2, 4.2, 3.2],
    fov: 39,
  },
  garden: {
    position: [30, 10.5, 31],
    target: [8.0, 3.2, 9.5],
    fov: 39,
  },
  terrace: {
    position: [26, 21, 25],
    target: [4.4, 9.2, 2.0],
    fov: 37,
  },
};

export function getFloorView(floor, mobile = false) {
  if (floor === 1) {
    return {
      position: mobile ? [18, 22, 28] : [12.5, 22, 28],
      target: [0, 2.0, 0.2],
      fov: mobile ? 43 : 36,
    };
  }
  if (floor === 2) {
    return {
      position: mobile ? [19, 25, 29] : [12.5, 24.5, 29],
      target: [0, 5.7, 0.3],
      fov: mobile ? 43 : 36,
    };
  }
  if (floor === 3) {
    return {
      position: mobile ? [20, 28, 30] : [13.5, 27, 30],
      target: [0.5, 9.3, 0.8],
      fov: mobile ? 44 : 37,
    };
  }
  return mobile ? VIEW_PRESETS.overviewMobile : VIEW_PRESETS.overview;
}

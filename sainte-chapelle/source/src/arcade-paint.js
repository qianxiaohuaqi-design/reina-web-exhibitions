import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

// Flat artwork of the painted stonework. Motifs use a common miniature-painter's palette.
const gold = '#d6a752', light = '#fae0a4', umber = '#592e20'
const ink = '#251927', lapis = '#193763', vermilion = '#8d2c25'
const tau = Math.PI * 2

function texture(width, height, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const c = canvas.getContext('2d')
  c.lineCap = c.lineJoin = 'round'
  paint(c)
  const map = new CanvasTexture(canvas)
  map.wrapS = map.wrapT = RepeatWrapping
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function path(c, d, fill, stroke = null, w = 1) {
  const p = typeof d === 'string' ? new Path2D(d) : d
  if (fill) { c.fillStyle = fill; c.fill(p) }
  if (stroke) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(p) }
  return p
}

function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill
  c.fillRect(x, y, w, h)
}

function dot(c, x, y, r, fill, stroke, w) {
  const p = new Path2D()
  p.arc(x, y, r, 0, tau)
  return path(c, p, fill, stroke, w)
}

function lys(c, x, y, s = 1) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  path(c, 'M0 -36 Q-14 -18 -8 -7 Q-1 6 -5 14 Q-7 22 -15 23 L-5 22 L0 32 L5 22 Q11 25 15 23 Q6 20 5 14 Q2 5 8 -7 Q14 -18 0 -36Z', gold, umber, 1.6)
  for (let i = 0; i < 2; i++) {
    path(c, 'M5 14 C9 -19 44 -19 29 7 Q25 12 18 13 C28 -2 11 -1 9 14Z', gold, umber, 1.7)
    path(c, 'M9 2 Q21 -15 28 -4 M12 7 Q20 -3 22 6', null, light, 1.5)
    c.scale(-1, 1)
  }
  path(c, 'M0 -29 Q-9 -15 -3 -7 L0 8', null, light, 1.8)
  rect(c, -12, 9, 24, 6, umber)
  rect(c, -11, 10, 22, 4, light)
  c.restore()
}

function castile(c, x, y) {
  c.save()
  c.translate(x, y)
  path(c, 'M-31 28L-27 0H27L31 28Z', gold, umber, 2)
  for (const x of [-21, 0, 21]) {
    const y = x ? -21 : -33
    rect(c, x-8, y, 16, -y, gold)
    for (let j = -1; j <= 1; j++) rect(c, x + j*7 - 2.5, y - 5, 5, 6, light)
    rect(c, x-9, y+3, 18, 2, umber)
    rect(c, x-2, y+9, 4, 8, ink)
    rect(c, x-8, y, 2, -y, light)
  }
  path(c, 'M-9 28V17 Q-9 6 0 4 Q9 6 9 17V28', ink, light, 2)
  path(c, 'M-29 1H29 M-32 27H32', null, light, 3)
  c.restore()
}

function stem(c, size = 1) {
  c.save()
  c.scale(size, size)
  path(c, 'M0 89 C-8 45 54 48 47 21 C43 6 18 8 24 23 C30 37 43 16 34 17 M0 74 Q5 40 21 43 C8 25 10 14 0 3', null, umber, 8)
  path(c, 'M0 89 C-8 45 54 48 47 21 C43 6 18 8 24 23 C30 37 43 16 34 17 M0 74 Q5 40 21 43 C8 25 10 14 0 3', null, gold, 5)
  path(c, 'M5 59 Q28 56 24 71 Q21 80 17 69 C30 88 11 84 7 78 Q7 73 11 68 L0 79Z', gold, umber, 2)
  path(c, 'M0 75 L11 62 M1 55 Q4 44 13 42 M43 32 Q50 13 35 13', null, light, 2)
  c.restore()
}

function shaft(c, red) {
  rect(c, 0, 0, 384, 384, red ? vermilion : lapis)
  for (let i = -1; i < 7; i++) for (let j = -1; j < 5; j++) {
    const x = (j + (i%2)*.5)*96
    const y = i*64
    if (red) castile(c, x, y)
    else lys(c, x, y)
    dot(c, x+48, y, 3.4, light, umber, 1)
  }
}

function twist(c) {
  rect(c, 0, 0, 384, 384, '#6c241d')
  c.transform(1, -1, 0, 1, 0, 0)
  for (let i = 0; i < 4; i++) {
    const y = 192*i
    rect(c, 0, y, 384, 96, '#d3b47f')
    rect(c, 0, y+10, 384, 76, lapis)
    rect(c, 0, y+17, 384, 62, gold)
    rect(c, 0, y+24, 384, 48, '#203939')
    for (let j = 0; j < 8; j++) {
      const x = 48*j
      path(c, 'M'+x+' '+(y+48)+'l24 -20 24 20 -24 20Z', gold, umber, 1.5)
      dot(c,x+24,y+48,8,vermilion,light,1.5)
      dot(c,x+24,y+144,8,light,umber,3)
    }
  }
}

function frieze(c) {
  rect(c, 0, 0, 512, 128, '#312726')
  for (let x = 0; x <= 512; x += 128) {
    c.save()
    c.translate(x, 8)
    for (let i = 0; i < 2; i++) {
      stem(c,1.25)
      c.scale(-1,1)
    }
    dot(c,0,50,10,'#75302d',light,2)
    lys(c,64,77,.72)
    c.restore()
  }
}

// Four small narrative scenes. The gilded border follows the same arcs as the raised stone moulding.
export function lobePoint(t) {
  const a = ((t + Math.PI / 4) % (Math.PI / 2)) - Math.PI / 4
  const r = (.46*Math.cos(a) + Math.sqrt(.54**2 - (.46*Math.sin(a))**2))
  return [r*Math.cos(t), r*Math.sin(t)]
}

function figure(c, x, y, s, robe, mantle, elder, flip) {
  c.save()
  c.translate(x,y)
  c.scale(flip ? -s : s, s)
  dot(c, -2, 0, 34, '#deb25e', umber, 3)
  dot(c, -2, 0, 28, null, light, 1.6)
  path(c, 'M-30 161 Q-10 155 -5 166 L-34 168 M2 163 Q20 154 30 166 L0 168', umber, ink, 3)
  path(c, 'M-15 20 Q-43 22 -34 65 L-45 156 Q-28 165 5 158 L30 162 L25 22Z', robe, ink, 3)
  path(c, 'M-4 72 L-14 146 L-2 132 L2 93 L6 156 M-25 89 L-32 144 M18 101 L13 135 L25 155', null, ink, 4)
  path(c, 'M-8 82 L-16 151 M-24 96 L-26 124 M7 94 L10 141 M13 140 L19 110', null, '#fff4c488', 2.5)
  path(c, 'M-15 17 Q-47 20 -43 56 L-51 149 Q-28 119 -19 85 Q19 65 37 41 Q28 24 14 19 L0 36Z', mantle, ink, 3)
  path(c, 'M-17 20 Q-8 32 -1 38 L16 22 M35 41 Q21 70 -20 85 L-45 140 M-42 152 Q0 164 26 154', null, gold, 4)
  path(c, 'M-38 30 Q-27 78 23 42 Q-10 75 -32 69 L-46 122 Q-40 79 -43 52Z', '#22142480')
  path(c, 'M-19 21 Q-25 4 -17 -14 Q-9 -29 10 -18 L18 -10 L18 0 L22 6 L18 7 Q21 25 5 24 L4 31 Z', '#e9c391', umber, 2.5)
  path(c, 'M-19 17 Q-33 9 -24 -14 C-18 -29 12 -30 14 -16 Q-11 -19 -9 3 Q-18 -7 -15 7 L-11 13Z', elder ? '#c5b199' : '#6c4230', ink, 2.5)
  if (elder) path(c, 'M-7 6 Q9 16 17 8 Q24 20 13 41 Q-10 34 -7 6Z', '#d3c4ad', umber, 2)
  path(c, 'M3 -6 Q9 -9 12 -5 L15 6 L11 8 M6 -2L10 -2 M9 13 L15 12', null, umber, 2)
  path(c, 'M-41 37 Q-57 78 -31 80 L11 71 L7 51 L-19 54 L-22 35', mantle, ink, 3)
  path(c, 'M7 54 Q23 52 27 60 L19 66 L8 68', '#e5c099', umber, 2)
  path(c, 'M1 54 L4 72 M-35 43 Q-40 73 -11 62 M-27 45 Q-28 63 -16 56', null, light, 2)
  if (elder) {
    path(c, 'M26 151 L30 13 M21 22 L39 22', null, umber, 6)
    path(c, 'M26 151 L30 13 M21 22 L39 22', null, light, 2)
  } else {
    path(c, 'M14 47 L42 35 L50 65 L24 77Z', '#774029', light, 3)
    path(c, 'M29 46 L36 66 M25 54 L39 49', null, gold, 2)
  }
  c.restore()
}

function quatrefoil(c, variant) {
  const foil = new Path2D()
  for (let i = 0; i <= 96; i++) {
    const [x,y] = lobePoint(i*tau/96)
    foil.lineTo(178*x,178*y)
  }
  foil.closePath()
  for(const [width, pigment] of [[56,ink],[46,gold],[37,umber],[31,'#b94b33'],[24,lapis],[11,light],[6,umber]]) {
    path(c, foil, null, pigment, width)
  }
  for (let i = 0; i < 80; i++) {
    const [x,y] = lobePoint(i*tau/80)
    dot(c,178*x,178*y,4.5,light,umber,1.5)
  }
  c.save()
  c.clip(foil)
  const leaf = c.createLinearGradient(-160,-60,130,100)
  for(const [t,b] of [[0,'#a56a32'],[.44,'#efcb7f'],[.63,'#dbac56'],[1,'#946331']]) leaf.addColorStop(t,b)
  path(c, foil, leaf)
  for(let i=-9; i<10; i++) for(let j=-9;j<10;j++) dot(c,18*i,18*j,4,null,'#65412544',1.5)
  rect(c,-180,84,360,120,'#426260')
  rect(c,-180,95,360,4,gold)
  for(let j=0;j<2;j++) {
    path(c,'M57 82 L60 -49 L102 -96 L140 -49 V83Z', '#ad664a', umber, 2)
    path(c,'M64 82 V-32 Q73 -52 82 -32 V82 M89 82 V-32 Q98 -52 107 -32 V82', lapis, light, 4)
    c.scale(-1,1)
  }
  const teal = '#355c58', ivory = '#d3b384'
  if (variant === 0) {
    figure(c,-47,-65,1,lapis,vermilion,false,false)
    figure(c,47,-52,.93,vermilion,teal,true,true)
  } else if (variant === 1) {
    figure(c,0,-68,1.09,ivory,vermilion,true,false)
    figure(c,-83,-17,.60,lapis,teal,false,false)
    figure(c,84,-19,.62,ivory,lapis,false,true)
  } else if (variant === 2) {
    path(c,'M0 -81 V81 M-35 -49 H35', null, umber,16)
    path(c,'M0 -81 V81 M-35 -49 H35', null, light,8)
    path(c,'M-72 89 L-35 73 H35 L72 89 V100 H-72Z',ivory,umber,3)
    figure(c,-69,-34,.77,vermilion,lapis,true,false)
    figure(c,67,-34,.77,lapis,ivory,false,true)
  } else {
    figure(c,-44,-52,.9,teal,ivory,true,false)
    figure(c,47,-68,1.05,vermilion,lapis,false,true)
  }
  dot(c,0,-125,27,variant%2 ? vermilion : lapis,umber,4)
  lys(c,0,-125,.68)
  c.restore()
}

function angel(c, x) {
  c.save()
  c.translate(x,56)
  for (let i = 0; i < 2; i++) {
    path(c,'M0 78 C12 41 47 7 103 -6 L85 13 L94 12 L71 32 L82 32 Q45 73 18 94Z',gold,umber,4)
    path(c,'M17 67 Q40 30 91 2 M16 77 Q38 56 67 40 M14 84 L52 62',null,light,3)
    c.scale(-1,1)
  }
  dot(c,0,35,29,gold,umber,3)
  path(c,'M-42 187 L-19 83 L-67 46 L-59 35 L-10 62 L10 62 L59 35 L67 46 L19 83 L42 187Z',gold,umber,3)
  path(c,'M-14 168 L-6 79 M9 91 L22 180 M-21 72 L-49 48 M21 72 L49 48',null,light,4)
  dot(c,0,37,16,umber)
  dot(c,0,43,12,'#f1cea3')
  path(c,'M-6 40H-3 M3 40H6 M-1 48H2',null,umber,2)
  c.restore()
}

function panel(c, variant) {
  rect(c,0,0,500,1200,'#1a3459')
  for (let i = 0; i < 16; i++) for(let j=0;j<=5;j++) lys(c, (j+(i%2)*.5)*100, i*75,.92)
  // The lower register is a painted, pleated hanging with a patterned selvedge.
  for (let i=0; i<10; i++) {
    const x=i*50
    const cloth=c.createLinearGradient(x,0,x+50,0)
    for (const [s,color] of [[0,'#3c2932'],[.23,'#82413a'],[.72,'#692d29'],[1,'#3c2932']]) cloth.addColorStop(s,color)
    rect(c,x,807,51,395,cloth)
    lys(c,x+21,906,.47)
    lys(c,x+21,1040,.47)
    dot(c,x+21,976,4,gold)
  }
  for (const y of [787,1110]) {
    rect(c,0,y,500,58,ink)
    for(const dy of [4,11,43,50]) rect(c,0,y+dy,500,3,gold)
    for(let j=0;j<10;j++) {
      path(c,'M'+50*j+' '+(y+28)+'l25 -14 25 14 -25 14Z', '#31605b',gold,3)
      dot(c,50*j+25,y+28,5,light)
    }
  }
  for (const x of [0,500]) {
    angel(c,x)
    const shade=c.createLinearGradient(x,0,x?397:103,0)
    shade.addColorStop(0,'#100b1a88')
    shade.addColorStop(1,'#100b1a00')
    rect(c, x?397:0,0,103,1200,shade)
  }
  const shade = c.createLinearGradient(0,0,0,1200)
  for (const [t,a] of [[0,.8],[.1,0],[.87,0],[1,.78]]) shade.addColorStop(t,'rgba(20,12,24,'+a+')')
  rect(c,0,0,500,1200,shade)
  c.translate(250,530)
  quatrefoil(c,variant)
}

export function arcadePaint() {
  // The geometry-only checks can run without a DOM or a WebGL context.
  if (typeof document === 'undefined') return {}
  return {
    lapis: texture(384,384,c=>shaft(c,false)),
    scarlet: texture(384,384,c=>shaft(c,true)),
    twist: texture(384,384,twist),
    vine: texture(512,128,frieze),
    fresco: texture(2048,1280,c=>{
      for(let i=0;i<4;i++) {
        c.save()
        c.translate(i*512,0)
        c.scale(512/500,1280/1200)
        c.beginPath()
        c.rect(0,0,500,1200)
        c.clip()
        panel(c,i)
        c.restore()
      }
    })
  }
}

// Western tympana. A new miniature cycle, composed to fit the three lancet fields.
function kneeling(c, x, y, scale, robe, reverse=false) {
  c.save()
  c.translate(x,y)
  c.scale(reverse ? -scale : scale,scale)
  const skin = '#e7bc84'
  path(c,'M-11 26 C-98 -8 -114 37 -174 100 Q-108 54 -109 172 Q-55 154 1 62Z', '#497577', umber,4)
  for(let i=0;i<6;i++) {
    c.save()
    c.translate(-4,44)
    c.rotate(-.72+i*.14)
    path(c,'M0 0 Q-38 -28 -117 38 Q-91 -26 -32 -23 0 -11Z',i%2?'#cda36a':'#ded6b1',umber,2)
    c.restore()
  }
  dot(c,0,0,47,gold,umber,5)
  dot(c,0,0,40,null,light,3)
  path(c,'M-18 41 L-18 17 Q-40 -26 -10 -30 Q22 -39 27 -15 L28 -1 L34 6 L28 7 Q29 23 21 24 L7 24 L12 53Z',skin,umber,3)
  path(c,'M10 -24 Q26 -25 26 -12 Q38 -29 5 -35 Q-30 -42 -36 -11 Q-38 27 -60 42 Q-8 45 -7 12 Q-22 -12 -5 -1 L-5 -18Z','#875028',umber,3)
  path(c,'M-31 13 Q-6 -1 -22 -4 Q-23 -1 -22 5 M-17 -13 Q-11 -29 11 -29 M12 -8 Q21 -13 23 -9 L25 4 M15 -4 L22 -5 M20 15 H26',null,umber,2.7)
  path(c,'M-1 2 Q1 19 -27 32 Q1 29 12 23 Q9 15 -1 2 M27 6 L31 5 L24 -4Z','#9b5e395d')
  path(c,'M-34 29 Q-14 17 -18 10 M-30 -4 Q-28 -36 4 -32 M-27 5 Q-29 12 -40 28 M-9 -6 Q-6 -30 18 -20',null,gold,1.8)
  path(c,'M-10 36 Q-68 42 -63 124 L-79 194 L-157 213 L59 215 Q91 166 19 146 L21 42Z',robe,ink,5)
  path(c,'M-48 75 Q-46 161 27 169 L-55 190 L-106 204 M-35 118 L-58 171 L-30 152 M-87 204 Q11 176 61 195 M37 187 Q46 183 47 198',null,'#392635b3',6)
  path(c,'M-42 88 C-31 155 -34 168 17 168 L-24 178 M-60 95 Q-58 139 -41 151 M-50 204 Q-18 192 21 193 M-123 208 H60',null,light,3)
  path(c,'M-40 58 Q-82 159 -12 166 Q-50 152 -44 103 Q-34 127 17 121 L-1 95 L-21 64 M-57 155 Q-61 193 12 182 L-106 211 L-73 190Z','#57233352')
  path(c,'M-17 32 Q6 43 14 38 M-118 205 H56 M-106 199 H43',null,'#aa7533',3)
  path(c,'M-7 43 Q30 43 17 85 L61 75 L77 99 Q-27 148 -35 74',robe,ink,5)
  path(c,'M-23 60 Q-20 129 66 92 M56 78 L70 102 M48 83 L59 105 M-6 67 Q-7 98 28 93',null,light,4)
  path(c,'M63 76 Q78 66 89 49 L97 52 L91 69 L107 64 Q95 86 74 92Z',skin,umber,3)
  path(c,'M96 51 Q133 102 88 144 L78 146 L104 151 L115 147 L88 144 M100 52 L115 147',null,umber,2)
  dot(c,101,149,13,gold,umber,3)
  c.restore()
}

function majesty(c) {
  const skin='#edc087'
  // Throne, nimbus and royal blue mantle.
  path(c,'M-112 441 L-98 201 L98 201 L112 441Z', '#6b3230',umber,6)
  for(const x of [-105,105]){
    rect(c,x-9,198,18,241,umber)
    rect(c,x-6,198,12,241,gold)
    dot(c,x,197,14,vermilion,umber,4)
  }
  for(let i=0;i<3;i++) {
    rect(c,-123+i*16,490-i*17,246-i*32,18,umber)
    rect(c,-120+i*16,490-i*17,240-i*32,9,light)
  }
  for(const s of [-1,1])kneeling(c,s*244,259,1.19,'#dfcba7',s>0)
  dot(c,0,152,76,'#edc76a',ink,5)
  dot(c,0,152,69,null,light,3)
  for(let i=0;i<40;i++)dot(c,63*Math.cos(tau*i/40),152+63*Math.sin(tau*i/40),2.6,light,umber,1)
  path(c,'M0 84 V220 M-68 152 H68',null,vermilion,19)
  path(c,'M0 84 V220 M-68 152 H68',null,gold,6)
  path(c,'M-33 461 L-63 469 Q-70 472 -63 478 H-16 L-13 453 M31 461 L61 469 Q68 472 61 478 H14 L11 453',skin,umber,4)
  path(c,'M-26 194 Q-87 211 -71 271 Q-124 308 -82 335 L-57 454 L47 459 L76 314 L65 224 L32 197Z','#274571',ink,5)
  path(c,'M-4 276 Q-60 298 -77 323 L-42 445 L-40 360 L-11 378 L-8 454 L18 455 L33 357 L58 326 Q9 348 -4 276Z','#152841')
  path(c,'M-66 322 Q-52 355 -44 418 M-16 321 Q-43 326 -15 363 L-20 433 M-40 325 Q-25 388 5 380 L-1 426 M13 350 L43 343 L30 392 M42 360 L38 418',null,'#90aab6',4)
  path(c,'M-57 440 Q-15 455 47 450 M-53 429 Q-15 444 51 441',null,gold,5)
  path(c,'M20 192 Q5 256 -78 277 L-67 325 Q-24 276 45 281 L67 242 L48 202Z','#466392',ink,4)
  path(c,'M27 197 Q1 255 -68 281 M-68 316 Q-15 269 47 279 M13 245 L45 203 L36 249',null,gold,5)
  path(c,'M-64 223 L-82 255 L-91 222 L-113 224 Q-112 333 -54 284',lapis,ink,5)
  path(c,'M-109 235 L-88 234 M-105 245 H-86 M-95 261 Q-87 286 -71 263',null,light,4)
  path(c,'M-108 222 L-121 200 L-119 194 L-113 192 L-112 172 L-107 167 L-102 172 L-101 190 L-100 168 L-94 165 L-90 168 L-91 194 L-82 185 L-79 190 L-83 210 L-92 222Z',skin,umber,3)
  path(c,'M-113 193 L-101 192 L-100 199 L-115 201 M-112 202 L-102 201 L-101 207 L-110 209 M-90 194 Q-103 203 -94 209',null,umber,2)
  path(c,'M50 211 C85 207 80 298 51 301 L20 277 L22 263 L58 274',lapis,ink,5)
  dot(c,43,251,32,vermilion,umber,4)
  path(c,'M43 198 V278 M34 206 H52 M14 246 Q44 255 72 246',null,gold,5)
  path(c,'M16 278 Q35 290 54 277 L49 269 L36 270 L27 260 L25 269Z',skin,umber,3)
  path(c,'M-40 205 C-52 96 -29 109 0 106 C50 109 40 155 48 197 L24 194 L-20 192Z','#694228',ink,4)
  path(c,'M-31 141 Q-24 124 0 117 Q15 131 30 135 L29 160 Q16 202 0 194 Q-33 188 -31 141Z',skin,umber,3)
  path(c,'M-29 162 Q0 197 29 162 Q20 207 0 213 Q-16 212 -29 162Z',umber,ink,2)
  path(c,'M-25 146 Q-17 140 -6 146 L-4 165 L4 166 M6 146 Q17 141 24 146 M-22 151 Q-14 148 -9 151 M8 151 Q15 148 21 151 M-8 175 Q0 172 8 175',null,umber,3.5)
  path(c,'M-29 142 Q0 135 -3 149 L-8 163 L4 166 Q-19 163 -15 151 L-28 150Z M18 154 Q26 155 28 149 L23 166 L10 176 L13 164Z','#8c463566')
  for(const sign of [-1,1]){
    c.save()
    c.scale(sign,1)
    path(c,'M7 112 Q46 114 39 191 M19 122 C39 139 27 171 37 183 M8 200 L13 188 M2 204 L6 186 M13 192 L20 180',null,'#caa16d',2)
    dot(c,15,152,2.7,ink)
    c.restore()
  }
  path(c,'M24 218 Q5 247 -31 266 Q-5 263 4 257 Q-14 268 -39 287 M-70 343 L-54 399 M-40 440 Q-20 412 -23 396 M-7 389 L4 437 M38 357 L15 421 M62 329 L43 430',null,'#b4bdcb',2.5)
}

function offering(c, right) {
  if(right)c.scale(-1,1)
  for(let i=-2;i<=2;i++){
    const height=196-Math.abs(i)*34
    c.save()
    c.translate(i*162,468)
    path(c,'M-64 0 V-'+height+' L0 -'+(height+67)+' L64 -'+height+' V0Z',i%2?'#905035':'#b07b53',umber,5)
    for(const x of [-36,0,36]){
      c.save()
      c.translate(x,-height)
      path(c,'M-12 93 V33 Q-9 18 0 14 Q9 18 12 33 V93Z',lapis,light,3)
      c.restore()
    }
    c.restore()
  }
  if (right) {
    kneeling(c,-249,290,1.02,'#557a72')
    kneeling(c,251,290,1.02,'#d9ab79',true)
  } else {
    figure(c,-239,251,1.54,lapis,'#dad0b7',false,false)
    figure(c,224,264,1.51,vermilion,'#45716d',true,true)
  }
  figure(c,-89,188,1.98,'#ab772d',right?lapis:vermilion,true,false)
  figure(c,94,209,1.86,'#c6b58d',right?'#477068':lapis,false,true)
  path(c,'M-89 304 H116 V499 H-89Z','#ddc99e',umber,5)
  for(let x=-65; x<110; x+=51)lys(c,x,403,.68)
  path(c,'M-95 311 H121 M-86 336 H112 M-85 473 H114 M-86 483 H114',null,vermilion,8)
  path(c,'M-19 298 H43 L13 285 L13 270 Q51 264 47 234 H-23 Q-20 263 9 270 L9 285Z',gold,umber,4)
  dot(c,11,208,20,'#fff0cc',gold,4)
  path(c,'M11 194 V221 M1 203 H21',null,umber,3)
  for(const x of [-355,351])lys(c,x,462,1.08)
}

export function westMural(index) {
  return texture(1024,600,c=>{
    c.translate(512,0)
    const base=c.createLinearGradient(-406,421,398,116)
    for(const [t,p] of [[0,'#87562e'],[.43,'#ddb667'],[.68,'#c58a46'],[1,'#8b5824']])base.addColorStop(t,p)
    rect(c,-512,0,1024,600,base)
    let seed=3341+index
    for(let i=0;i<64;i++)for(let j=0;j<38;j++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      rect(c,i*16-512,j*16,15,15,seed%3?'#ffe19916':'#54230f21')
    }
    rect(c,-512,457,1024,143,'#536c60')
    rect(c,-512,458,1024,7,gold)
    rect(c,-512,518,1024,82,lapis)
    for(const y of [519,529,563,573])rect(c,-512,y,1024,4,gold)
    for(let i=-10;i<10;i++) {
      path(c,'M'+(51*i)+' 548 l25 -14 25 14 -25 14Z',vermilion,gold,3)
      dot(c,51*i+25,548,4,light)
    }
    if(index===1)majesty(c)
    else offering(c,index===2)
    const edge = new Path2D()
    for(let i=-64;i<=64;i++) {
      const t=i/64
      const h=.76*Math.sqrt(1-t*t)+.24*(1-Math.abs(t))
      edge.lineTo(508*t,600-596*h)
    }
    for(const [width,col] of [[82,'#3c182c84'],[66,umber],[58,gold],[48,vermilion],[27,light],[17,ink]])path(c,edge,null,col,width)
  })
}

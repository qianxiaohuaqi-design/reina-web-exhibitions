import * as T from '../vendor/three.module.js';

// The two standards, the seat and all the mouldings are made once per church.
// Local coordinates in metres. The organ end of each stall faces positive Z.
export function buildPews({add, mat}) {
  const {wood, woodDark, bronze, gold, inlay, redVelvet} = mat;
  const parts = [];
  function part(geo, material, x, y, z, pitch=0, yaw=0) {
    parts.push({geo, material, x, y, z, pitch, yaw});
  }

  // Centre the thickness around the XY section. The two chamfers leave a
  // crisp highlight at grazing angles on rails and on the carved standards.
  function board(path, thickness, bevel, segments=3) {
    return new T.ExtrudeGeometry(path, {
      depth: thickness-2*bevel, bevelThickness: bevel, bevelSize: bevel,
      bevelSegments: 1, curveSegments: segments
    }).translate(0,0,bevel-thickness/2);
  }
  function beam(w, h, d, r=.005) {
    if (!r) return new T.BoxGeometry(w,h,d);
    const a=w/2-r, b=h/2-r;
    return board(new T.Shape().moveTo(-a,-b).lineTo(a,-b)
      .lineTo(a,b).lineTo(-a,b).closePath(),d,r);
  }

  // Sections of the oval marquetry insert, its gilt fillet and raised bezel.
  // A section is [radius ratio, projection from the flat face, edge fluting].
  function relief(rx, ry, section, steps=24) {
    const coords=[], uv=[], ix=[];
    for (const [r,d,flute=0] of section) {
      for (let i=0;i<steps;i++) {
        const a=i*Math.PI*2/steps, c=Math.cos(a), s=Math.sin(a);
        const t=r*(1+flute*Math.cos(8*a));
        coords.push(rx*c*t,ry*s*t,d);
        uv.push(.5+.495*r*c,.5+.495*r*s);
      }
    }
    for (let j=0;j<section.length-1;j++) for (let i=0;i<steps;i++) {
      const l=j*steps+i, n=j*steps+(i+1)%steps;
      ix.push(l,l+steps,n+steps);
      if (section[j][0]) ix.push(l,n+steps,n);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  }

  // Low-relief leaf-shaped beading follows the handrail and rolls into its
  // volute. Keep the strip's edges slightly embedded in the timber.
  function beading(points, sign, width) {
    const curve=new T.CatmullRomCurve3(points.map(([z,y])=>new T.Vector3(-sign*z,y,0)));
    const coords=[], uv=[], ix=[], samples=2*points.length;
    for (let i=0;i<=samples;i++) {
      const u=i/samples, p=curve.getPoint(u), t=curve.getTangent(u);
      const r=width*(.15+.85*Math.pow(Math.sin(Math.PI*u),.42));
      for (const j of [-1,0,1]) {
        coords.push(p.x-t.y*j*r,p.y+t.x*j*r,j?-.001:r*.82);
        uv.push(u,.5+.5*j);
      }
      if (i) for (const l of [3*i-3,3*i-2]) ix.push(l,l+3,l+1,l+1,l+3,l+4);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  }

  // A continuous sawn profile in the local (-Z,Y) plane. The undercut at
  // the front returns into a carved scroll. Crown and foot meet the rails.
  const outline=new T.Shape()
    .moveTo(-.303,.055).lineTo(.294,.055).lineTo(.294,.113)
    .bezierCurveTo(.215,.16,.191,.205,.205,.28)
    .bezierCurveTo(.217,.36,.27,.383,.27,.443)
    .bezierCurveTo(.27,.495,.214,.514,.233,.535)
    .bezierCurveTo(.332,.535,.363,.638,.309,.686)
    .bezierCurveTo(.268,.728,.201,.724,.144,.704)
    .bezierCurveTo(.044,.674,-.018,.712,-.066,.783)
    .bezierCurveTo(-.109,.846,-.11,.94,-.17,.981)
    .bezierCurveTo(-.213,1.018,-.29,1.027,-.328,.971)
    .bezierCurveTo(-.37,.906,-.291,.867,-.282,.808)
    .lineTo(-.244,.549)
    .bezierCurveTo(-.228,.417,-.288,.444,-.286,.361)
    .bezierCurveTo(-.28,.313,-.23,.296,-.237,.233)
    .bezierCurveTo(-.239,.177,-.303,.148,-.303,.115)
    .closePath();
  const side=board(outline,.082,.006,4);
  const base=beam(.127,.071,.668,.009), baseLip=beam(.12,.032,.635,.006);
  const plaque=relief(.122,.15,[[0,.006],[1,.006]]);
  const insetRim=relief(.122,.15,[[.99,.005],[1.045,.012],[1.083,.006]]);
  const bezel=relief(.122,.15,[[1.08,.006],[1.18,.017],[1.29,-.001]]);
  const flower=relief(.050,.050,[[0,.006],[.57,.017,.26],[1,-.001,.18]],32);
  const button=relief(.016,.016,[[0,.02],[.74,.018],[1,.008]],12);
  for (const s of [-1,1]) {
    part(side,wood,.862*s,0,0,0,Math.PI/2);
    part(base,woodDark,.86*s,.0355,.001);
    part(baseLip,wood,.86*s,.084,0);
    const face=(g,m,z,y)=>part(g,m,s*.903,y,z,0,s*Math.PI/2);
    face(plaque,inlay,.017,.374);
    face(insetRim,gold,.017,.374);
    face(bezel,woodDark,.017,.374);
    face(flower,bronze,-.246,.628);
    face(button,gold,-.246,.628);
    face(beading([
      [-.202,.581],[-.241,.559],[-.298,.578],[-.315,.631],
      [-.285,.679],[-.222,.691],[-.081,.665],[.015,.683],
      [.092,.761],[.152,.897],[.2,.954],[.249,.969],[.305,.946]
    ],s,.013),woodDark,0,0);
    face(beading([
      [-.18,.625],[-.132,.598],[-.054,.593],[.075,.63],
      [.15,.702],[.207,.845],[.252,.885]
    ],s,.006),bronze,0,0);
    for (const dir of [-1,1]) {
      face(beading([
        [.017+dir*.02,.147],[.017+dir*.131,.177],[.017+dir*.168,.222],
        [.017+dir*.165,.263],[.017+dir*.187,.32]
      ],s,.01),woodDark,0,0);
    }
  }

  // Upholstered seat, recessed stretcher, lower rail and footrest.
  part(beam(1.65,.074,.087),woodDark,0,.353,-.169);
  part(beam(1.65,.068,.119),woodDark,0,.32,.136);
  part(beam(1.65,.063,.432,.009),wood,0,.419,-.039);
  part(beam(1.634,.048,.365,.016),redVelvet,0,.473,-.044);
  part(beam(1.65,.055,.117,.007),woodDark,0,.108,-.224);
  part(beam(1.65,.031,.133,.005),wood,0,.144,-.224);
  part(beam(1.65,.103,.057),woodDark,0,.157,.195);

  // All the joinery on the back is in the same reclined frame, including
  // the raised fields. The highest point of the handrail remains below 1 m.
  const lean=.204, cos=Math.cos(lean), sin=Math.sin(lean);
  const back=(g,m,x,y,z)=>part(g,m,x,.389+y*cos-z*sin,.146+y*sin+z*cos,lean);
  back(beam(1.66,.595,.052),woodDark,0,.277,0);
  back(beam(1.663,.059,.089,.012),wood,0,.576,0);
  back(beam(1.66,.02,.077),woodDark,0,.54,.002);
  back(beam(1.66,.004,.005,0),bronze,0,.567,.044);
  back(beam(1.66,.049,.073),wood,0,.04,.003);
  const stile=beam(.053,.476,.021);
  for (const x of [-.791,-.264,.264,.791]) back(stile,wood,x,.3,.034);
  const field=new T.Shape().moveTo(-.222,-.142)
    .quadraticCurveTo(-.17,-.142,-.17,-.187)
    .lineTo(.17,-.187).quadraticCurveTo(.17,-.142,.222,-.142)
    .lineTo(.222,.124).quadraticCurveTo(.165,.124,.165,.166)
    .bezierCurveTo(.083,.166,.081,.2,0,.2)
    .bezierCurveTo(-.081,.2,-.083,.166,-.165,.166)
    .quadraticCurveTo(-.165,.124,-.222,.124).closePath();
  const raised=board(field,.023,.01);
  for (const x of [-.527,0,.527]) back(raised,wood,x,.292,.036);
  back(relief(.098,.11,[[0,.006],[1,.006]]),inlay,0,.292,.047);
  back(relief(.098,.11,[[.99,.006],[1.056,.011],[1.12,-.001]]),bronze,0,.292,.047);

  for (let row=0;row<10;row++) for (const s of [-1,1]) {
    const x=s*1.835, z=6.6-row*1.12;
    for (const p of parts) add(p.geo,p.material,x+p.x,p.y,z+p.z,p.pitch,p.yaw);
  }
}

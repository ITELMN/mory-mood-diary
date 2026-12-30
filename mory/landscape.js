// A small landscape print. Rebuild at the size of the paper so the grain stays fine.
function paint(mood){
  const palettes=[
    'ed9462 ffdba0 fff5cd e7a16b d78353 b35c3f 873f35 552e2b 302328',
    '82b5ad e7efd3 fffff2 a4c7ad 76a795 518982 326664 214e50 163539',
    '758da7 c8d6d9 ebf2f1 9aafbd 7892a8 597895 405874 263e5c 192b43',
    'ca5753 ffb78e ffe7ae d4775f c55948 94393a 712d34 4d2533 2d1c2c',
    '463d73 f0aec2 fff4db ac83a4 926995 704d7d 503d68 342550 211c39'
  ];
  const p=palettes[mood].split(' ').map(h=>'#'+h);
  const canvas=document.getElementById('scene'),c=canvas.getContext('2d');
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(2,devicePixelRatio,2000/Math.max(w,h));
  canvas.width=w*scale;canvas.height=h*scale;
  c.scale(scale,scale);
  let seed=742+mood*91;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function noise(x){
    let v=0;
    for(let i=1;i<=128;i*=2)v+=Math.sin(x*i*7+13*i+seedBase)/Math.pow(i,.83);
    return v;
  }
  function blend(y,z,...colors){
    const g=c.createLinearGradient(0,y,0,z);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function shape(points,color){
    c.fillStyle=color;c.beginPath();
    for(const [x,y] of points)c.lineTo(x,y);
    c.closePath();c.fill();
  }
  function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  const horizon=.615*h,unit=Math.min(w,h),sx=w*[.57,.46,.65,.38,.58][mood],sy=h*[.306,.26,.29,.32,.245][mood];
  const r=unit*(w>h?.118:.108);
  c.fillStyle=blend(0,horizon,p[0],p[1],p[1]);c.fillRect(0,0,w,horizon+1);
  if(mood===4)for(let i=0;i<130;i++)dot(rand()*w,rand()*h*.35,.3+rand()*.75,p[2]+'ae');
  dot(sx,sy,r,p[2]);
  for(let i=0;i<17;i++){
    const x=rand()*w,y=h*(.08+rand()*.34),long=w*(.05+rand()*.31);
    for(let k=0;k<45;k++){
      const t=rand()-.5;
      c.fillStyle=p[2]+'16';c.fillRect(x+t*long,y+(rand()-.5)*unit*.017*(1-1.6*Math.abs(t)),rand()*long*.5,.4+rand()*1.5);
    }
  }
  let seedBase=0;
  function pine(x,y,height,col){
    c.fillStyle=col;c.fillRect(x-height*.009,y-height,height*.018,height);
    for(let j=0;j<15;j++){
      const t=(j+1)/17,wide=height*(.021+.16*t)*(.4+rand()*.68),base=y-height*(1-t);
      shape([[x,base-height*.12],[x-wide,base+rand()*height*.07],[x,base],[x+wide,base+rand()*height*.08]],col);
    }
  }
  const hills=[
    [.33,.39,.37,.42,.39,.44,.41,.34,.30],
    [.38,.4,.45,.405,.445,.48,.42,.41,.36],
    [.4,.435,.47,.49,.53,.49,.475,.46,.425],
    [.46,.48,.52,.55,.57,.54,.53,.48,.455],
    [.51,.545,.56,.59,.615,.59,.56,.525,.49]
  ];
  hills.forEach((points,k)=>{
    seedBase=mood*2+k*19.1;
    const path=[];
    for(let x=0;x<=w+1;x++){
      const u=x/w*8,i=Math.min(7,Math.floor(u)),t=u-i;
      const y=h*(points[i]*(1-t)+points[i+1]*t+noise(x/w*2.2)*(.024-k*.003))+(rand()-.5)*1.6;
      path.push([x,y]);
      if(k>=3&&rand()<.55)pine(x,y+2,2+rand()*unit*.018,p[k+3]);
    }
    shape([[0,horizon+2],...path,[w,horizon+2]],blend(h*.39,h*.635,p[k+3],p[k+3],k<3?p[1]:p[5]));
  });
  c.fillStyle=blend(horizon,h,p[1],p[4],p[6],p[8]);c.fillRect(0,horizon,w,h);
  for(let i=0;i<3600;i++){
    const t=rand(),y=horizon+t*(h-horizon),x=rand()*w;
    const edge=Math.abs(x/w-.49);
    c.fillStyle=edge>.23+t*.58?p[7]+'42':rand()>.5?p[2]+'39':p[7]+'24';
    c.fillRect(x,y,w*(.004+rand()*.09)*(.25+t),.3+rand()*1.3);
  }
  for(let i=0;i<670;i++){
    const t=rand()**1.7,spread=r*(.3+1.9*t),y=horizon+t*h*.31;
    c.globalAlpha=(1-t)**2*.9;
    c.fillStyle=p[2];c.fillRect(sx+(rand()+rand()-1)*spread,y,.5+rand()*r*.42,.35+rand()*1.5);
  }
  c.globalAlpha=1;
  for(const side of [1,-1]){
    c.save();if(side===-1){c.translate(w,0);c.scale(-1,1)}
    const n=side===1?.34:.26;
    const path=[];
    for(let x=0;x<w*n;x++){
      const t=x/(w*n),y=h*(.655-.108*(1-t)**1.7)+noise(t)*3;
      path.push([x,y]);
      if(rand()<.42)pine(x,y+2,unit*(.006+rand()*.115)*(1-t)**.74,p[7]);
      c.fillStyle=p[7]+'55';c.fillRect(x,h*.656,1,(1-t)*h*.06*rand());
    }
    shape([[0,.658*h],...path,[n*w,.658*h]],p[7]);
    c.restore();
  }
  // Distant birds
  c.strokeStyle=p[7];
  for(let i=0;i<7;i++){
    const x=w*(.18+.19*rand()),y=h*(.18+rand()*.1),a=(.005+rand()*.012)*unit;
    c.save();c.translate(x,y);c.rotate(rand()*.6-.3);c.lineWidth=Math.max(.9,a*.14);
    c.beginPath();c.moveTo(-a,-a*.3);c.quadraticCurveTo(-a*.35,-a*.42,0,a*.12);c.quadraticCurveTo(a*.4,-a*.45,a,-a*.44);c.stroke();c.restore();
  }
  // A single passenger in a wooden skiff
  c.save();c.translate(.46*w,h*.745);const z=Math.max(.55,unit/600);c.scale(z,z);
  for(let i=0;i<34;i++){c.fillStyle=p[8]+'66';c.fillRect(rand()*64-37,4+rand()*12,rand()*14,.7)}
  shape([[-41,-6],[-22,-3],[18,-3],[44,-8],[31,1],[18,4],[-29,3]],p[8]);
  shape([[-9,-3],[-6,-17],[-1,-19],[4,-14],[7,-3]],p[8]);dot(-3,-21,3.5,p[8]);
  shape([[-12,-22],[-3,-27],[6,-22]],p[8]);
  shape([[-8,-18],[2,-18],[10,-15],[20,-18],[11,-13]],p[2]);
  c.strokeStyle=p[8];c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-15);c.lineTo(26,9);c.stroke();c.restore();
  // Foreground shore
  const front=[];
  for(let x=0;x<=w*.43;x++){
    const t=x/(w*.43),y=h*(.85+.17*t)+noise(t*1.3)*unit*.015;
    front.push([x,y]);
    if(rand()<.27)pine(x,y+3,unit*(.04+rand()*.22)*(1-t),p[8]);
  }
  shape([[0,h],...front,[w*.43,h]],p[8]);
  if(mood===2)for(let i=0;i<650;i++){
    const x=rand()*w,y=rand()*h;
    c.beginPath();c.strokeStyle='#ffffff52';c.lineWidth=.65;c.moveTo(x,y);c.lineTo(x-3,y+9);c.stroke();
  }
  const image=c.getImageData(0,0,canvas.width,canvas.height),a=image.data;
  for(let i=0;i<a.length;i+=4){const d=(rand()+rand()-1)*24;a[i]+=d;a[i+1]+=d;a[i+2]+=d}
  c.putImageData(image,0,0);
}
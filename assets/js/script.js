// ---- EDIT THIS: your content ----
const AV='assets/images/arun-profile.webp';
const ICON={cap:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',link:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3c0-2 4-3 4 0v3"/>',award:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'};
const ic=n=>`<span class='ic'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>${ICON[n]}</svg></span>`;
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const tags=a=>`<div class='tags'>${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
const skill=(t,i,a)=>`<div class='cx'>${ic(i)}<h4>${t}</h4><div class='tiles'>${a.map(([n,m])=>`<div class='tile'><i>${m}</i>${n}</div>`).join('')}</div></div>`;
const link=(i,l,v,h,x)=>`<a class='cx link' href='${h}' ${x||''}>${ic(i)}<span><b>${l}</b><em>${v}</em></span></a>`;
const cert=(t,d)=>`<div class='cx'>${ic('award')}<h4>${t}</h4><p class='sub'>${d}</p></div>`;
const MQ=['Python','Django','Pandas','NumPy','Scikit-learn','SQLite3','HTML','CSS','JavaScript','Bootstrap 5'];
const WORKSTAGE=`<div class='sec'><div class='cx stage'><svg class='code' viewBox='0 0 220 130' aria-hidden='true'><rect x='2' y='2' width='216' height='126' rx='12' fill='#1b2340'/><circle cx='20' cy='18' r='4' fill='#ff6b57'/><circle cx='34' cy='18' r='4' fill='#ffd166'/><circle cx='48' cy='18' r='4' fill='#5ec2b7'/><rect class='ln' x='18' y='38' width='120' height='8' rx='4' fill='#4fc3ff'/><rect class='ln' style='animation-delay:.5s' x='34' y='56' width='150' height='8' rx='4' fill='#ff6b57'/><rect class='ln' style='animation-delay:1s' x='34' y='74' width='96' height='8' rx='4' fill='#ffd166'/><rect class='ln' style='animation-delay:1.5s' x='18' y='92' width='140' height='8' rx='4' fill='#5ec2b7'/><rect class='cur' x='170' y='90' width='8' height='12' fill='#fff'/></svg><div><p class='sub'>Hands-on experience</p><p class='big'>I built <b data-words='a Django web app|a diabetes prediction model|PDF certificate export|data visualizations'></b></p></div></div><div class='marq' aria-hidden='true'><div>${[...MQ,...MQ].map(t=>`<span>${t}</span>`).join('')}</div></div></div>`;
const dotsOf=(a,r)=>a.map((m,k)=>`<span class='dot' style='--a:${k*360/a.length}deg;--r:${r}px'><b>${m}</b></span>`).join('');
const SKSTAGE=`<div class='sec'><div class='cx stage'><div class='orbit' aria-hidden='true'><div class='core'>&lt;/&gt;</div><div class='ring r1'>${dotsOf(['Py','Dj','JS','SQ'],88)}</div><div class='ring r2'>${dotsOf(['Pd','Np','C+'],52)}</div></div><div><p class='sub'>Comfortable with</p><p class='big'><b data-words='Python|Django|SQL|Pandas|C++|Debugging'></b></p></div></div></div>`;
const CTSTAGE=`<div class='sec'><div class='cx stage'><div class='fly' aria-hidden='true'><svg viewBox='0 0 220 110'><path class='trail' d='M10 95 C 60 5, 150 5, 205 55' fill='none' stroke='rgba(42,127,214,.5)' stroke-width='2' stroke-dasharray='5 7'/></svg><span class='plane'><svg viewBox='0 0 24 24' width='26' height='26' fill='currentColor'><path d='M2 12 22 3l-5 18-5-7z'/></svg></span></div><div><p class='sub'>Say</p><p class='big'><b data-words="Hello|Hi there|Let's talk"></b></p></div></div></div>`;
const STATIONS=[
 {name:'About me',color:0xffd166,i:-1.5,title:'About me',html:`<div class='hero cx'><img class='mono pic' src='${AV}' alt='Cartoon avatar of Arun R'><div><h4>Arun R</h4><p class='sub'>Computer Science graduate</p><p class='typed'>I work with <b data-words='Python|Django|Data Science|Web Development|Debugging'></b></p><p>Computer Science graduate with knowledge in Python, Django, Data Science, and Web Development. Strong in problem-solving and debugging with hands-on experience through academic projects and a Data Science internship. Quick learner, adaptable, and eager to build a career in technical support and software development.</p></div></div>
<div class='sec'><div class='stats'><div class='stat'><b>80.8%</b><span>B.Sc. Computer Science</span></div><div class='stat'><b>86.17%</b><span>Higher Secondary</span></div><div class='stat'><b>1st</b><span>Prize in debugging and quiz</span></div></div></div>
<div class='sec'><h3>Education</h3><div class='tl'><div class='it'><b>B.Sc. Computer Science</b><span>Government Arts and Science College, Idappadi</span><em>2026 · 80.8%</em></div><div class='it'><b>Higher Secondary (12th)</b><span>Model School, Edappadi</span><em>86.17%</em></div></div></div>
<div class='sec'><h3>Achievements</h3><div class='cx'>${ic('award')}<h4>1st Prize</h4><p class='sub'>Secured 1st Prize in debugging and quiz at multiple technical symposiums.</p></div></div>`},
 {name:'Work',color:0xff6b57,i:-.5,title:'Work',html:`${WORKSTAGE}<div class='sec'><h3>Internship</h3><div class='cx'>${ic('brief')}<span class='badge'>Internship · 1 month</span><h4>Data Science Intern</h4><p class='sub'>Imagecon India Academy Pvt Ltd, Salem</p>${li(['Completed hands-on training in Data Science, Python, and Machine Learning concepts.','Built a Diabetes Prediction model using Python, Pandas, NumPy, and Scikit-learn.','Performed data cleaning, exploratory data analysis (EDA), and data visualization on real-world datasets.','Worked with Python for data analysis and basic data processing tasks.','Developed foundational knowledge in model building, prediction, and analytical problem-solving.'])}${tags(['Python','Pandas','NumPy','Scikit-learn'])}</div></div>
<div class='sec'><h3>Project</h3><div class='cx'>${ic('code')}<span class='badge'>Web application</span><h4>Transfer Certificate Management System (TCMS)</h4><p class='sub'>Automates transfer certificate generation for student records.</p>${li(['Developed a web-based Transfer Certificate Management System using Django and SQLite3 to automate certificate generation.','Implemented Excel upload and manual data entry features with validation for accurate student record management.','Generated dynamic Transfer Certificates with automated PDF export functionality.','Integrated secure login authentication and student record search/edit modules for authorized access.','Developed a register-number search and edit module enabling staff to verify and update student details before final TC generation and PDF export.'])}${tags(['Django','Python','SQLite3','HTML','CSS','JavaScript','Bootstrap 5'])}</div></div>`},
 {name:'Skills',color:0xb9a7ff,i:.5,title:'Skills',html:`${SKSTAGE}<div class='sec grid'>${skill('Programming Languages','code',[['Python','Py'],['C','C'],['C++','C+']])}${skill('Web Development','globe',[['HTML','H5'],['CSS','C3'],['JavaScript','JS'],['Django','Dj']])}${skill('Databases','db',[['MySQL','My'],['SQLite3','Sq'],['SQL','SQ']])}${skill('Data Science and ML','chart',[['Pandas','Pd'],['NumPy','Np'],['Scikit-learn','Sk'],['Machine Learning','ML'],['Data Analysis','DA']])}${skill('Tools and Technologies','tool',[['VS Code','VS'],['MS Word','W'],['MS Excel','X'],['MS PowerPoint','P']])}${skill('Core Concepts','cap',[['OOPS','OO'],['Basic Data Structures','DS'],['Debugging','Db'],['Troubleshooting','Tr']])}${skill('Soft Skills','user',[['Problem Solving','PS'],['Quick Learner','QL'],['Teamwork','TW'],['Time Management','TM'],['Adaptability','Ad']])}</div>
<div class='sec'><h3>Certifications</h3><div class='grid'>${cert('Python Essentials 1','Cisco Networking Academy and Python Institute (2026)')}${cert('Diploma in Computer Applications (DCA)','Certified in MS Office, C, and C++.')}${cert('Typewriting Certification','Tamil Higher and Lower, English Higher and Lower')}</div></div>`},
 {name:'Contact',color:0x5ec2b7,i:1.5,title:'Say hello',html:`${CTSTAGE}<div class='sec'><p class='lead'>Open to opportunities in technical support and software development. The quickest way to reach me is email.</p></div>
<div class='sec grid'>${link('mail','Email','arun.coder2006@gmail.com','mailto:arun.coder2006@gmail.com')}${link('phone','Phone','6381948105','tel:6381948105')}${link('link','LinkedIn','linkedin.com/in/arun-r-9706303a4','https://www.linkedin.com/in/arun-r-9706303a4',"target='_blank' rel='noopener noreferrer'")}
${link('code','GitHub','github.com/arun-coder2006','https://github.com/arun-coder2006',"target='_blank' rel='noopener noreferrer'")}</div><div class='sec'><h3>Send a message</h3><form id='portfolio-contact-form' class='cx contact-form'><label>Your name<input name='name' minlength='2' maxlength='100' required autocomplete='name'></label><label>Email address<input name='email' type='email' maxlength='254' required autocomplete='email'></label><label>Subject<input name='subject' minlength='2' maxlength='160' required></label><label>Message<textarea name='message' minlength='10' maxlength='5000' rows='5' required></textarea></label><button type='submit'>Send message</button><p role='status' aria-live='polite'></p></form></div>`}
];
// ---------------------------------
window.PORTFOLIO_STATIONS = STATIONS;
const TZ=-14,TY=3,G=9.8,REST=new THREE.Vector3(0,1.9,6),PLAY=new THREE.Vector3(0,2.7,9.5);
const LF=new THREE.Vector3(-.5,2.3,6),RF=new THREE.Vector3(.5,2.3,6);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let baseFov=50,zoom=null;
const scene=new THREE.Scene();const sc=document.createElement('canvas');sc.width=2;sc.height=256;const sx=sc.getContext('2d'),skyTexture=new THREE.CanvasTexture(sc);
function paintSky(night){const gradient=sx.createLinearGradient(0,0,0,256),stops=night?[[0,'#071329'],[.48,'#101d3c'],[.76,'#202b50'],[1,'#354267']]:[[0,'#5f8fd0'],[.45,'#f2c6a8'],[.7,'#ffc9a2'],[1,'#ffd9b8']];stops.forEach(([o,c])=>gradient.addColorStop(o,c));sx.fillStyle=gradient;sx.fillRect(0,0,2,256);skyTexture.needsUpdate=true}
paintSky(false);scene.background=skyTexture;scene.fog=new THREE.Fog(0xffcfa8,35,100);
const MN=90,moteV=new Float32Array(MN),mp=new Float32Array(MN*3);for(let i=0;i<MN;i++){const a=Math.random()*6.28,r=Math.random()*21;mp.set([Math.cos(a)*r,Math.random()*14,Math.sin(a)*r],i*3);moteV[i]=.3+Math.random()*.7}
const moteGeo=new THREE.BufferGeometry();moteGeo.setAttribute('position',new THREE.BufferAttribute(mp,3));const moteMat=new THREE.PointsMaterial({color:0xfff6c8,size:.22,transparent:true,opacity:.9,depthWrite:false});scene.add(new THREE.Points(moteGeo,moteMat));
const starPositions=new Float32Array(180*3);for(let i=0;i<180;i++){const a=Math.random()*Math.PI*2,r=72+Math.random()*20;starPositions.set([Math.cos(a)*r,22+Math.random()*42,Math.sin(a)*r],i*3)}
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));const starField=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xdceaff,size:1.5,sizeAttenuation:false,transparent:true,opacity:.9,depthWrite:false,fog:false}));starField.visible=false;scene.add(starField);
const cam=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,100);
const ren=new THREE.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(innerWidth,innerHeight);
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;document.body.prepend(ren.domElement);
const hemi=new THREE.HemisphereLight(0xfff0dd,0x3f6b5c,.9);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe0b8,.9);sun.position.set(10,18,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;
Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25});scene.add(sun);
const M=c=>new THREE.MeshLambertMaterial({color:c});
const ground=new THREE.Mesh(new THREE.CylinderGeometry(24,24,2,40),M(0x4f8a6f));ground.position.y=-1;ground.receiveShadow=true;scene.add(ground);
const rim=new THREE.Mesh(new THREE.CylinderGeometry(24.6,24.6,1.6,40),M(0xe9c9a0));rim.position.y=-1.3;scene.add(rim);
const treeG=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// Rounded 3D trees: a tapered trunk under overlapping soft spherical crowns.
for(let i=0;i<30;i++){const a=rnd()*6.28,r=8+rnd()*14,x=Math.cos(a)*r,z=Math.sin(a)*r;
 if(Math.abs(x)<10&&z<9&&z>-18)continue;
 const g=new THREE.Group(),h=1+rnd()*1.2;
 const tr=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,h,10),M(0x795038));tr.position.y=h/2;tr.castShadow=true;
 const greens=[0x397b53,0x438b5d,0x34724d,0x4a9563],green=greens[i%greens.length];
 const crown=new THREE.Group();
 const blobs=[[-.42,.0,0,.72], [.38,.08,.02,.78], [0,.42,.02,.82], [0,-.28,.28,.67], [.05,.02,-.34,.68]];
 blobs.forEach(([bx,by,bz,sc],j)=>{const leaf=new THREE.Mesh(new THREE.SphereGeometry(sc,16,12),new THREE.MeshLambertMaterial({color:new THREE.Color(green).multiplyScalar(1+(j-2)*.035)}));leaf.position.set(bx,by,bz);leaf.scale.set(1,1.02,.94);leaf.castShadow=true;leaf.receiveShadow=true;crown.add(leaf)});
 crown.position.y=h+1.05;crown.scale.set(1+rnd()*.16,1+rnd()*.12,1+rnd()*.14);
 g.add(tr,crown);g.position.set(x,0,z);scene.add(g);treeG.push(g);}
// clouds
const clouds=[];const cm=new THREE.MeshBasicMaterial({color:0xfff4e6});
for(let i=0;i<6;i++){const g=new THREE.Group();for(let k=0;k<3;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.4-k*.2,10,8),cm);s.position.set(k*1.5-1.5,k%2*.4,0);g.add(s)}
 g.position.set(-35+i*14,14+rnd()*5,-22-rnd()*10);g.userData.sp=.3+rnd()*.4;scene.add(g);clouds.push(g)}
// Mountain ranges sit on a continuous ground plane so their foothills never float.
// A broad terrain envelope rises from ground level, forms irregular ridges, then
// eases back to ground level at the rear edge.
const farGround=new THREE.Mesh(new THREE.PlaneGeometry(180,120),M(0x4f8a6f));
farGround.rotation.x=-Math.PI/2;farGround.position.set(0,0,-66);farGround.receiveShadow=true;scene.add(farGround);
function mountainRange(opts){
 const {z,depth,peak,seedOffset=0,peaks=9,phase=0,low,high}=opts;
 const nx=180,nz=44,xMin=-78,xMax=78,positions=[],colors=[],indices=[];
 const ridge=[];
 for(let i=0;i<=nx;i++){
  const u=i/nx,x=xMin+(xMax-xMin)*u;let h=0;
  for(let k=0;k<peaks;k++){
   const center=xMin+(k+.5+.16*Math.sin(k*2.13+phase))*(xMax-xMin)/peaks;
   const width=(xMax-xMin)/peaks*(.52+.16*Math.sin(k*1.71+phase));
   const d=(x-center)/width;
   const peakShape=Math.exp(-d*d*(1.15+.12*Math.sin(k+phase)));
   h+=peak*(.42+.24*Math.sin(k*1.91+phase))*peakShape;
  }
  h+=.35*Math.sin(x*.19+phase)+.2*Math.sin(x*.43+seedOffset);
  const edge=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.22);
  ridge.push(Math.max(1.2,h)*edge);
 }
 const lowC=new THREE.Color(0x4f8a6f),midC=new THREE.Color(low),highC=new THREE.Color(high);
 for(let j=0;j<=nz;j++){
  const v=j/nz;
  const depthShape=Math.pow(Math.max(0,Math.sin(Math.PI*v)),.82);
  for(let i=0;i<=nx;i++){
   const u=i/nx,x=xMin+(xMax-xMin)*u;
   const micro=(Math.sin(x*.27+v*8+phase)*.18+Math.sin(x*.61-v*5+seedOffset)*.09)*depthShape;
   const y=Math.max(0,(ridge[i]+micro)*depthShape);
   positions.push(x,y,z-v*depth);
   const altitude=Math.max(0,Math.min(1,y/Math.max(1,peak)));
   const faceShade=.9+.1*Math.sin(i*.16+j*.22+phase);
   const blend=Math.min(1,altitude*1.7);
   const c=lowC.clone().lerp(midC,blend*.58).lerp(highC,Math.pow(altitude,1.15)*.58).multiplyScalar(faceShade);
   colors.push(c.r,c.g,c.b);
  }
 }
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const a=j*(nx+1)+i,b=a+1,c=a+(nx+1),d=c+1;
  indices.push(a,c,b,b,c,d);
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
 mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh);
}
mountainRange({z:-22,depth:30,peak:12,peaks:13,phase:.4,seedOffset:2,low:0x56865f,high:0x91ad70});
mountainRange({z:-35,depth:36,peak:16,peaks:11,phase:1.7,seedOffset:5,low:0x527f60,high:0x88a875});
mountainRange({z:-50,depth:42,peak:19,peaks:10,phase:2.9,seedOffset:8,low:0x557b68,high:0x9caf8c});
const sunM=new THREE.Mesh(new THREE.SphereGeometry(4,16,12),new THREE.MeshBasicMaterial({color:0xfff0c8,fog:false}));sunM.position.set(-26,20,-75);scene.add(sunM);
function setSceneTheme(night){
 paintSky(night);
 scene.fog.color.setHex(night?0x253454:0xffcfa8);
 hemi.color.setHex(night?0xb7ccff:0xfff0dd);
 hemi.groundColor.setHex(night?0x19314d:0x3f6b5c);
 hemi.intensity=night?0.82:0.9;
 sun.color.setHex(night?0x9bbaff:0xffe0b8);
 sun.intensity=night?0.55:0.9;
 sunM.material.color.setHex(night?0xdce9ff:0xfff0c8);
 moteMat.color.setHex(night?0xbfd8ff:0xfff6c8);
 starField.visible=night;
 cm.color.setHex(night?0x9aa9c8:0xfff4e6);
}
const path=new THREE.Mesh(new THREE.PlaneGeometry(3.2,22),M(0xd9b98c));path.rotation.x=-Math.PI/2;path.position.set(0,.02,-3);path.receiveShadow=true;scene.add(path);
for(let i=0;i<14;i++){const x=(rnd()<.5?-1:1)*(3+rnd()*14),z=-14+rnd()*24,r=new THREE.Mesh(new THREE.DodecahedronGeometry(.25+rnd()*.35,0),M(0x8b8f9c));r.position.set(x,.15,z);r.rotation.set(rnd()*3,rnd()*3,0);r.castShadow=true;scene.add(r)}
for(let i=0;i<60;i++){const x=(rnd()-.5)*40,z=-16+rnd()*28;if(Math.abs(x)<2.6||Math.hypot(x,z)>21)continue;const f=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),new THREE.MeshBasicMaterial({color:[0xff6b57,0xffd166,0xfff4e6][i%3]}));f.position.set(x,.1,z);scene.add(f)}
// targets
function face(s){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),col='#'+s.color.toString(16).padStart(6,'0');
 [[128,'#1b2340'],[116,'#fff4e6'],[86,col],[58,'#fff4e6']].forEach(([r,f])=>{x.fillStyle=f;x.beginPath();x.arc(128,128,r,0,6.3);x.fill()});
 x.fillStyle='#1b2340';x.font='700 30px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s.name,128,128);return new THREE.CanvasTexture(c)}
STATIONS.forEach(s=>{const g=new THREE.Group();
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,TY),M(0x7a4e36));post.position.y=TY/2;post.castShadow=true;
 const fg=new THREE.Group();fg.position.set(0,TY,0);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1.7,40),new THREE.MeshBasicMaterial({map:face(s)}));disc.position.z=.2;
 const back=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.75,.2,40),M(0x1b2340));back.rotation.x=Math.PI/2;back.position.z=.05;
 const rimT=new THREE.Mesh(new THREE.TorusGeometry(1.8,.16,10,48),new THREE.MeshStandardMaterial({color:0x8a5a3b,roughness:.8}));rimT.position.z=.1;rimT.castShadow=true;fg.add(back,disc,rimT);const base=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,.3,8),M(0x6b7280));base.position.y=.15;base.receiveShadow=true;g.add(post,fg,base);g.position.z=TZ;scene.add(g);Object.assign(s,{g,fg,wob:0,r:1.7})});
function layout(){const a=innerWidth/innerHeight,spread=a<1?3.3:a<1.5?4.4:5.2,rad=a<1?1.35:a<1.5?1.5:1.7,half=spread*1.5+rad+.8,d=PLAY.z-TZ;
 cam.aspect=a;cam.fov=clamp(2*Math.atan(Math.tan(Math.atan(half/d))/a)*180/Math.PI,50,75);baseFov=cam.fov;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight);
 STATIONS.forEach(s=>{s.g.position.x=s.i*spread;s.fg.scale.setScalar(rad/1.7);s.r=rad+.1})}
// slingshot
const woodCanvas=document.createElement('canvas');woodCanvas.width=128;woodCanvas.height=256;
const woodCtx=woodCanvas.getContext('2d'),woodGradient=woodCtx.createLinearGradient(0,0,128,0);
woodGradient.addColorStop(0,'#704125');woodGradient.addColorStop(.24,'#aa6a3d');woodGradient.addColorStop(.5,'#85502f');woodGradient.addColorStop(.76,'#b87843');woodGradient.addColorStop(1,'#63381f');
woodCtx.fillStyle=woodGradient;woodCtx.fillRect(0,0,128,256);
for(let i=0;i<48;i++){const x=(i*37)%128;woodCtx.beginPath();woodCtx.moveTo(x,0);woodCtx.bezierCurveTo(x+8,68,x-7,174,x+4,256);woodCtx.strokeStyle=i%3?'rgba(53,26,13,.24)':'rgba(255,206,142,.28)';woodCtx.lineWidth=i%5===0?1.5:.65;woodCtx.stroke()}
woodCtx.save();woodCtx.translate(39,91);woodCtx.scale(.48,1.45);for(let r=5;r<19;r+=3){woodCtx.beginPath();woodCtx.ellipse(0,0,r,r*.62,0,0,Math.PI*2);woodCtx.strokeStyle='rgba(62,30,15,.28)';woodCtx.lineWidth=1.2;woodCtx.stroke()}woodCtx.restore();
const woodTexture=new THREE.CanvasTexture(woodCanvas);woodTexture.wrapS=woodTexture.wrapT=THREE.RepeatWrapping;woodTexture.anisotropy=ren.capabilities.getMaxAnisotropy();
const wood=new THREE.MeshPhysicalMaterial({map:woodTexture,bumpMap:woodTexture,bumpScale:.018,roughness:.3,metalness:0,clearcoat:.78,clearcoatRoughness:.2});
const leather=new THREE.MeshStandardMaterial({color:0x493024,roughness:.52});
const fork=new THREE.Group();fork.position.set(0,0,6);
function branch(points,base,tip){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),segments=36,sides=16,frames=curve.computeFrenetFrames(segments,false),vertices=[],uvs=[],indices=[];
 for(let i=0;i<=segments;i++){const t=i/segments,center=curve.getPointAt(t),radius=(tip+(base-tip)*Math.pow(1-t,.85))*(1+.05*Math.sin(t*Math.PI));
  for(let j=0;j<=sides;j++){const angle=j/sides*Math.PI*2,normal=frames.normals[i],binormal=frames.binormals[i];vertices.push(center.x+radius*(Math.cos(angle)*normal.x+Math.sin(angle)*binormal.x),center.y+radius*(Math.cos(angle)*normal.y+Math.sin(angle)*binormal.y),center.z+radius*(Math.cos(angle)*normal.z+Math.sin(angle)*binormal.z));uvs.push(j/sides,t)}
 }
 for(let i=0;i<segments;i++)for(let j=0;j<sides;j++){const a=i*(sides+1)+j,b=a+sides+1;indices.push(a,b,a+1,b,b+1,a+1)}
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();
 const mesh=new THREE.Mesh(geometry,wood);mesh.castShadow=true;mesh.receiveShadow=true;fork.add(mesh);
}
branch([[0,.06,0],[.015,.38,0],[-.02,.72,0],[0,1.03,0],[0,1.3,0]],.22,.15);
branch([[0,.96,0],[-.08,1.24,0],[-.28,1.48,0],[-.43,1.78,0],[-.5,2.3,0]],.17,.085);
branch([[0,.96,0],[.08,1.24,0],[.28,1.48,0],[.43,1.78,0],[.5,2.3,0]],.17,.085);
const joint=new THREE.Mesh(new THREE.SphereGeometry(.19,24,18),wood);joint.position.set(0,1.08,0);fork.add(joint);
const wrap=new THREE.Mesh(new THREE.CylinderGeometry(.19,.2,.46,24),leather);wrap.position.y=.53;fork.add(wrap);
for(const y of [.32,.74]){const seam=new THREE.Mesh(new THREE.TorusGeometry(.19,.012,8,24),leather);seam.rotation.x=Math.PI/2;seam.position.y=y;fork.add(seam)}
fork.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(fork);
const sg=new THREE.IcosahedronGeometry(.22,1),sp=sg.attributes.position;
for(let i=0;i<sp.count;i++){const x=sp.getX(i),y=sp.getY(i),z=sp.getZ(i),k=1+(Math.abs(Math.sin(x*91.3+y*47.7+z*13.1)*43758.5)%1)*.18;sp.setXYZ(i,x*k,y*k*.9,z*k)}
sg.computeVertexNormals();
const stone=new THREE.Mesh(sg,new THREE.MeshStandardMaterial({color:0x8d8d96,roughness:.95,flatShading:true}));stone.castShadow=true;scene.add(stone);
const bandMat=new THREE.MeshStandardMaterial({color:0x3a2b3f,roughness:.6}),bandL=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1,6),bandMat),bandR=bandL.clone();scene.add(bandL,bandR);
const UP=new THREE.Vector3(0,1,0);
function seg(m,a,b){m.position.copy(a).add(b).multiplyScalar(.5);m.scale.y=a.distanceTo(b);m.quaternion.setFromUnitVectors(UP,b.clone().sub(a).normalize())}
const dots=[];for(let i=0;i<16;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.09,6,6),new THREE.MeshBasicMaterial({color:0xfff4e6}));d.visible=false;scene.add(d);dots.push(d)}
// particles
const parts=[],pmat={},pgeo=new THREE.BoxGeometry(.14,.14,.14);
function burst(pos,col,n,sp){pmat[col]=pmat[col]||new THREE.MeshBasicMaterial({color:col});
 for(let i=0;i<n;i++){const m=new THREE.Mesh(pgeo,pmat[col]);m.position.copy(pos);scene.add(m);
  parts.push({m,v:new THREE.Vector3((Math.random()-.5)*sp,Math.random()*sp*.8,(Math.random()-.2)*sp),life:.9,max:.9})}}
// audio (synthesized, no files)
let AC=null,master=null,muted=false;
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.6;master.connect(AC.destination);
 const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AC.nb=b;
 const w=AC.createBufferSource();w.buffer=b;w.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=350;const g=AC.createGain();g.gain.value=.05;w.connect(f);f.connect(g);g.connect(master);w.start()}catch(e){AC=null}}
function tone(f0,f1,dur,type,vol,delay){if(!AC)return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';
 o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(f1,20),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur)}
function swish(dur,f0,f1,vol,type){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=AC.nb;const f=AC.createBiquadFilter();f.type=type||'bandpass';
 f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur)}
const sfx={click(){tone(700,450,.07,'square',.06)},tick(p){tone(160+p*260,120+p*200,.04,'square',.035)},
 twang(){tone(240,80,.4,'triangle',.4);tone(480,160,.3,'sine',.12)},whoosh(){swish(.6,500,2200,.2)},
 thunk(){tone(130,45,.2,'sine',.6);swish(.1,900,200,.25,'lowpass')},ding(i){const notes=[523,659,784,880],index=Number.isInteger(i)?i:0,base=notes[index]||523;[1,1.5,2].forEach((m,k)=>tone(base*m,base*m,.7,'sine',.16/(k+1),.05))},
 miss(){tone(90,40,.18,'sine',.4);swish(.15,600,150,.15,'lowpass')}};
const P=id=>document.getElementById(id);
const panel=P('panel');let closeT;let typeT;
function typer(){clearInterval(typeT);const st=[...P('b').querySelectorAll('[data-words]')].map(el=>({el,w:el.dataset.words.split('|'),i:0,n:0,ph:'t',h:0}));if(!st.length)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){st.forEach(o=>o.el.textContent=o.w[0]);return}
 typeT=setInterval(()=>st.forEach(o=>{const w=o.w[o.i];if(o.ph==='t'){o.n++;if(o.n>=w.length){o.ph='h';o.h=20}}else if(o.ph==='h'){if(--o.h<=0)o.ph='d'}else{o.n--;if(o.n<=0){o.ph='t';o.i=(o.i+1)%o.w.length}}o.el.textContent=w.slice(0,o.n)}),75)}
const keyOf=s=>s.name.split(' ')[0].toLowerCase();
function setActive(k){document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.pg===k))}
function showPage(s,x,y,effect='ripple'){const k=keyOf(s),alreadyOpen=panel.style.display==='flex';if(alreadyOpen&&panel.dataset.pg===k&&!panel.classList.contains('out'))return;
 clearTimeout(closeT);shot=false;zoom=null;drag=null;dots.forEach(d=>d.visible=false);open=true;s.visited=true;
 P('t').textContent=s.title;P('b').style.whiteSpace='normal';P('b').innerHTML=s.html;stagger();typer();
 panel.style.setProperty('--pg','#'+s.color.toString(16).padStart(6,'0'));panel.style.setProperty('--rx',x+'px');panel.style.setProperty('--ry',y+'px');
 panel.classList.toggle('smooth',effect==='smooth');panel.classList.remove('out');
 const card=P('card');card.classList.remove('page-switch');
 if(alreadyOpen&&effect==='smooth'){void card.offsetWidth;card.classList.add('page-switch')}
 if(!alreadyOpen){panel.style.display='none';void panel.offsetWidth;panel.style.display='flex'}
 panel.scrollTop=0;
 if(effect==='ripple')ripple(x,y);else{rip.classList.remove('go');rip.style.display='none'}panel.dataset.pg=k;setHash(k);setActive(k);document.body.classList.add('pg');}
document.querySelectorAll('[data-pg]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const section=STATIONS.find(x=>keyOf(x)===a.dataset.pg);if(!section)return;const r=a.getBoundingClientRect();showPage(section,r.left+r.width/2,r.top+r.height/2,'smooth')}));
P('nav').querySelector('[data-home]').addEventListener('click',e=>{e.preventDefault();goHome()});
// Mobile navigation menu and accessible theme switcher
const nav=P('nav'),menuToggle=P('menu-toggle');
menuToggle.addEventListener('click',()=>{const expanded=nav.classList.toggle('menu-open');menuToggle.setAttribute('aria-expanded',String(expanded));menuToggle.textContent=expanded?'✕':'☰';menuToggle.setAttribute('aria-label',expanded?'Close navigation menu':'Open navigation menu')});
nav.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('menu-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';menuToggle.setAttribute('aria-label','Open navigation menu')}));
const themeToggle=P('theme-toggle');
function applyTheme(theme){document.documentElement.dataset.theme=theme;const dark=theme==='dark';setSceneTheme(dark);themeToggle.setAttribute('aria-checked',String(dark));themeToggle.title=dark?'Switch to light mode':'Switch to dark mode'}
let savedTheme='light';try{savedTheme=localStorage.getItem('portfolio-theme')||'light'}catch(e){}applyTheme(savedTheme);
themeToggle.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('portfolio-theme',next)}catch(e){}});
addEventListener('hashchange',()=>{const t=STATIONS.find(x=>keyOf(x)===location.hash.slice(1));if(t)showPage(t,innerWidth/2,innerHeight/2,'smooth');else if(panel.style.display==='flex')closeP()});const rip=P('rip');function ripple(x,y){rip.style.setProperty('--rx',x+'px');rip.style.setProperty('--ry',y+'px');rip.style.display='block';rip.classList.remove('go');void rip.offsetWidth;rip.classList.add('go');setTimeout(()=>{rip.style.display='none'},1800)}const setHash=h=>{try{history.replaceState(null,'','#'+h)}catch(e){}},clearHash=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};function stagger(){P('b').querySelectorAll('.hero,.cx,.stat,.it,.sec>h3,.tile').forEach((el,i)=>{el.classList.add('rise');el.style.setProperty('--i',Math.min(i,16))})}P('mute').onclick=()=>{muted=!muted;if(master)master.gain.value=muted?0:.6;P('mute').textContent=muted?'🔇':'🔊'};
// game state
let started=false,open=false,shot=false,busy=false,drag=null,bounces=0,prevZ=0,shake=0,forkWob=0,lastTick=0,firstShot=false;
const vel=new THREE.Vector3(),pm=()=>clamp(Math.min(innerWidth,innerHeight)*.38,90,150);
function aim(dx,dy){dy=Math.max(0,dy);const k=pm(),m=Math.hypot(dx,dy);if(m>k){dx*=k/m;dy*=k/m}
 const p=Math.min(1,m/k),yaw=-dx/k*.5,pitch=.14+.12*p,sp=18+14*p;
 return{dx,dy,k,p,v:new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(sp)}}
function setBand(p){seg(bandL,LF,p);seg(bandR,RF,p)}
function resetShot(){shot=false;busy=false;stone.visible=true;stone.position.copy(REST);stone.rotation.set(0,0,0);setBand(REST)}
addEventListener('pointerdown',e=>{if(!started||open||busy||e.target.closest('button,a'))return;initAudio();drag={x:e.clientX,y:e.clientY,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const a=aim(e.clientX-drag.x,e.clientY-drag.y);
 const p=REST.clone().add(new THREE.Vector3(a.dx/a.k*.9,-a.dy/a.k*.8,a.dy/a.k*1.6));stone.position.copy(p);setBand(p);
 if(Math.abs(a.p-lastTick)>.08){lastTick=a.p;sfx.tick(a.p)}
 dots.forEach((d,i)=>{const t=(i+1)*.06,y=REST.y+a.v.y*t-.5*G*t*t;d.visible=a.p>.05&&y>0;d.position.set(REST.x+a.v.x*t,y,REST.z+a.v.z*t);d.scale.setScalar(1-i*.04)})});
function release(e,cancel){if(!drag||e.pointerId!==drag.id)return;const a=aim(e.clientX-drag.x,e.clientY-drag.y);drag=null;dots.forEach(d=>d.visible=false);
 if(cancel||a.p<.15){resetShot();return}
 busy=shot=true;bounces=0;vel.copy(a.v);stone.position.copy(REST);prevZ=REST.z;setBand(REST);forkWob=1;firstShot=true;P('tip').style.display='none';sfx.twang();sfx.whoosh()}
addEventListener('pointerup',e=>release(e,false));addEventListener('pointercancel',e=>release(e,true));
function hit(s,p){open=true;shot=false;s.wob=1;shake=.35;stone.position.set(p.x,p.y,TZ+.4);zoom={pos:new THREE.Vector3(s.g.position.x,TY+.1,TZ+2.6),look:new THREE.Vector3(s.g.position.x,TY,TZ)};panel.style.setProperty('--pg','#'+s.color.toString(16).padStart(6,'0'));
 sfx.thunk();sfx.ding(STATIONS.indexOf(s));burst(stone.position,s.color,26,7);burst(stone.position,0xfff4e6,14,5);
 setTimeout(()=>{const v=new THREE.Vector3(s.g.position.x,TY,TZ).project(cam);showPage(s,(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight)},900)}
function closeP(){if(panel.classList.contains('out'))return;sfx.click();zoom=null;panel.classList.add('out');closeT=setTimeout(()=>{panel.classList.remove('out');panel.style.display='none';open=false;resetShot();clearHash();clearInterval(typeT);document.body.classList.remove('pg');setActive('')},620)}
function goHome(){clearTimeout(closeT);panel.classList.remove('out');panel.style.display='none';open=false;zoom=null;drag=null;clearHash();setActive('');document.body.classList.remove('pg','play');P('hud').style.display='none';P('tip').style.display='none';started=false;resetShot()}
P('play-home').onclick=()=>goHome();addEventListener('keydown',e=>{if(e.key==='Escape'&&open)closeP()});
function begin(){initAudio();started=true;document.body.classList.add('play');P('hud').style.display='block'}
P('start').onclick=()=>{begin();sfx.click();setTimeout(()=>{if(!firstShot)P('tip').style.display='block'},900)};

// loop
resetShot();layout();
{const s0=STATIONS.find(x=>keyOf(x)===location.hash.slice(1));if(s0)showPage(s0,innerWidth/2,innerHeight/2,'smooth')}addEventListener('resize',layout);
const clock=new THREE.Clock();let t=0;
function tick(){requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.05)*(shot&&stone.position.y>.6&&stone.position.z<TZ+8&&stone.position.z>TZ?.4:1);t+=dt;
 if(shot){burst(stone.position,0xfff4e6,1,.3);vel.y-=G*dt;const p=stone.position;p.addScaledVector(vel,dt);stone.rotation.x+=dt*10;
  STATIONS.forEach(s=>{if(shot&&prevZ>TZ&&p.z<=TZ&&Math.hypot(p.x-s.g.position.x,p.y-TY)<s.r)hit(s,p)});
  prevZ=p.z;
  if(shot&&p.y<.12&&vel.y<0){p.y=.12;if(bounces<3&&Math.hypot(vel.x,vel.z)>3){vel.y*=-.3;vel.x*=.55;vel.z*=.55;bounces++;sfx.miss();burst(p,0xe9c9a0,6,2.5)}
   else{shot=false;sfx.miss();burst(p,0xe9c9a0,10,3);setTimeout(()=>{if(!open)resetShot()},900)}}
  if(shot&&p.z<-30){shot=false;setTimeout(()=>{if(!open)resetShot()},300)}}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=dt;q.v.y-=9*dt;q.m.position.addScaledVector(q.v,dt);q.m.scale.setScalar(Math.max(q.life/q.max,.01));if(q.life<=0){scene.remove(q.m);parts.splice(i,1)}}
 STATIONS.forEach((s,i)=>{s.wob=Math.max(0,s.wob-dt*1.2);s.g.rotation.z=Math.sin(t*30)*s.wob*.1;s.fg.rotation.y=Math.sin(t*1.1+i*2)*.07+s.wob*Math.sin(t*25)*.3});
 clouds.forEach(c=>{c.position.x+=c.userData.sp*dt;if(c.position.x>40)c.position.x=-40});
 sunM.scale.setScalar(1+Math.sin(t*.8)*.05);treeG.forEach((g,i)=>{g.rotation.z=Math.sin(t*1.1+i)*.025;g.rotation.x=Math.cos(t*.9+i)*.02});
 {const a=moteGeo.attributes.position;for(let i=0;i<MN;i++){let y=a.getY(i)+moteV[i]*dt;if(y>14)y=.2;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t+i)*.004)}a.needsUpdate=true}
 forkWob=Math.max(0,forkWob-dt*2.5);fork.rotation.z=Math.sin(t*45)*forkWob*.06;
 shake=Math.max(0,shake-dt*1.2);
 cam.fov+=(((shot||zoom)?baseFov+10:baseFov)-cam.fov)*Math.min(1,dt*3);cam.updateProjectionMatrix();
 if(started){if(shot){const v=vel.clone().normalize(),w=stone.position.clone().addScaledVector(v,-3.4);w.y+=1.1;cam.position.lerp(w,Math.min(1,dt*5));cam.lookAt(stone.position.clone().addScaledVector(v,5))}
  else if(zoom){cam.position.lerp(zoom.pos,Math.min(1,dt*3.5));cam.lookAt(zoom.look)}
  else{cam.position.lerp(PLAY,Math.min(1,dt*2.5));cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;cam.lookAt(0,2.4,-8)}}
 else{cam.position.set(Math.cos(t*.15)*26,12,Math.sin(t*.15)*26);cam.lookAt(0,1,0)}
 ren.render(scene,cam)}
tick();
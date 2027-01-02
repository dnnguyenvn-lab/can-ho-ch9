// Mô hình căn hộ CH9. Toạ độ x,z lấy theo điểm ảnh của mặt bằng (px) rồi nhân tỷ lệ S.
// Cùng một đoạn mã này chạy khi tính ánh sáng (bake) và khi hiển thị, nên thứ tự đỉnh phải giữ nguyên.
(function(root){
const out0={f:0};const S=0.0083, OX=800, OZ=640, H=2.6;
const X=p=>(p-OX)*S, Z=p=>(p-OZ)*S;
// tên: [ảnh, màu nhân, m/lần lặp, độ bóng, kim loại, độ nhoè phản chiếu, tuỳ chọn]
const M={
 paint:[0,'#ecebe3',1,.02,0,5], ceil:[0,'#ffffff',1,0,0,5,{gain:1.18}], trim:[0,'#f6f5f1',1,.08,0,4], cap:[0,'#5a5350',1,0,0,5],
 floor:['floor','#ffffff',1.6,.07,0,5], tilew:['tilew','#ffffff',[1.8,2.4],.06,0,5], wcfl:['wcfl','#ffffff',1.2,.05,0,5],
 deck:['deck','#ffffff',1.1,.05,0,4], ven:['veneer','#fff3ea',1.3,.14,0,3.5,{rot:1,gain:3.7}], ven2:['veneer','#ffe2cc',1.0,.16,0,3.5,{gain:4.6,rot:1}],
 trav:['trav','#ffffff',1.2,.16,0,3], fab:['fab','#f3fcf4',.9,.03,0,5,{gain:1.45}], fabl:['fab','#f3fbf2',.9,.05,0,5,{gain:2.1}], cala:['cala','#ffffff',1.9,.4,0,1.5], carn:['carn','#ffffff',2.1,.45,0,1.5],
 black:[0,'#0d0d0f',1,.5,0,.8], blackm:[0,'#17161a',1,.15,0,3], screen:[0,'#08090b',1,.6,0,.6], steel:[0,'#b9b9b8',1,.8,1,2], bronze:[0,'#ae8a68',1,.75,1,2.4], bronzen:[0,'#ae8a68',1,.75,1,2.4,{noocc:1}], alu:[0,'#3a3836',1,.4,1,3],
 white:[0,'#f2efea',1,.14,0,3], ceram:[0,'#f7f6f3',1,.4,0,1.5], blush:[0,'#e3c6bd',1,.05,0,4], blushv:['weave','#cfa99e',.35,.02,0,5], cream:['weave','#efe5d6',.35,.02,0,5], taupe:['weave','#a08f80',.35,.02,0,5], grey:['weave','#77716e',.3,.02,0,5], linen:['weave','#fbf7f0',.4,.02,0,5],
 rust:['weave','#8d5038',.3,.03,0,5], hound:['hound','#ffffff',.13,.02,0,5], drape:['weave','#8b8078',.3,.02,0,5], rugw:['rugw','#ffffff',1,0,0,5], ruga:['ruga','#ffffff',1,0,0,5], rugg:['rugg','#d9cfc6',1,0,0,5], art:['art','#ffffff',1,.05,0,4], art2:['ruga','#ffffff',1,.05,0,4],
 quartz:['cala','#ffffff',1.15,.4,0,1.5], chrome:[0,'#dfe2e4',1,.95,1,1], lth:[0,'#66574d',1,.1,0,4], suede:['weave','#8f7f71',.5,.03,0,5], brown:['weave','#85705f',.5,.05,0,5], cab:[0,'#94877c',1,.09,0,4], burg:['weave','#7c473d',.35,.02,0,5], quilt:['quilt','#fffdf9',.16,.02,0,5], rugm:['rugm','#ffffff',1,0,0,5], art3:['art3','#ffffff',1,.05,0,4], bglass:[0,'#141314',1,.8,0,.8], amber:[0,'#a8612c',1,.4,0,1.5,{alpha:.8,noocc:1,emit:.5,two:1}], plinth:[0,'#ffe2b4',1,0,0,5,{emit:.55,noocc:1}],
 gocua:['gocua','#ffffff',1.2,.14,0,3.5,{rot:1,gain:1.25}], dast:[0,'#232224',1,.5,0,1.6], tranh:['tranh','#ffffff',1,.05,0,4],
 kup:[0,'#c3bdb8',[.8,.94],.3,0,1.6,{rot:1}], klow:[0,'#625955',[.8,.94],.45,0,1.1,{rot:1}], kfg:[0,'#c3bdb8',[.8,.94],.3,0,1.6,{rot:1}], kgl:[0,'#c3bdb8',[1,.1],.3,0,1.6,{rot:1}], kgf:[0,'#a08a72',1,.12,0,4,{noocc:1}], kgr:[0,'#ae8a68',1,.75,1,2.4], kfr:[0,'#4d4643',1,.2,0,2.5], kst:['kst','#ffffff',[3.3,1.65],.4,0,1.6], wal:['wal','#ffffff',.75,.12,0,3.5], inox:[0,'#a9a6a3',1,.85,1,1.4], extg:[0,'#a9acad',1,.02,0,5], rail:[0,'#3f4346',1,.3,0,3,{noocc:1}],
 greyl:['weave','#b3aca6',.4,.02,0,5], leaf:[0,'#f1ebe0',1,0,0,5], green:[0,'#5d6b4a',1,.04,0,4], book:[0,'#e6e0d6',1,.03,0,4], bookd:[0,'#4d5560',1,.03,0,4],
 sheer:[0,'#fbfaf7',1,0,0,5,{alpha:.8,noocc:1,day:.95,two:1}], glass:[0,'#dfe8ea',1,.55,0,.4,{alpha:.1,noocc:1}], smoke:[0,'#4a3a30',1,.55,0,.4,{alpha:.2,noocc:1}], shade:[0,'#e9cda8',1,.03,0,5,{alpha:.82,noocc:1,emit:.45,two:1}], mirror:[0,'#eef0f0',1,1,1,0,{mirror:1}],
 lamp:[0,'#fff0d8',1,0,0,5,{emit:1,noocc:1}], led:[0,'#ffd9a0',1,0,0,5,{emit:.9,noocc:1}], globe:[0,'#c9a88a',1,.6,0,.4,{alpha:.3,noocc:1,emit:.12}],
};
const G={},order=[],lights=[],obst=[];let room='living',top=false,tag='',mx=[1,0,0,0,1,0,0,0,1,0,0,0];
function grp(m){const k=room+'|'+m+(top?'^':'')+tag;if(!G[k]){G[k]={room,mat:m,top,tag,pos:[],nrm:[],uv:[],smp:[],idx:[]};order.push(k)}return G[k]}
const tp=(x,y,z)=>[mx[0]*x+mx[1]*y+mx[2]*z+mx[9],mx[3]*x+mx[4]*y+mx[5]*z+mx[10],mx[6]*x+mx[7]*y+mx[8]*z+mx[11]];
const tn=(x,y,z)=>[mx[0]*x+mx[1]*y+mx[2]*z,mx[3]*x+mx[4]*y+mx[5]*z,mx[6]*x+mx[7]*y+mx[8]*z];
function at(x,y,z,ry,f,rx=0,rz=0){const o=mx,p=tp(x,y,z),c=Math.cos(ry),s=Math.sin(ry),a=Math.cos(rx),b=Math.sin(rx),e=Math.cos(rz),g=Math.sin(rz);
 const Y=[c,0,s,0,1,0,-s,0,c],Xr=[1,0,0,0,a,-b,0,b,a],Zr=[e,-g,0,g,e,0,0,0,1],mul=(A,B)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return r};
 mx=[...mul(o.slice(0,9),mul(Y,mul(Xr,Zr))),...p];f();mx=o}
function vert(g,p,n,u,v,s){const P=tp(...p),N=tn(...n),Q=s?tp(...s):[P[0]+N[0]*.003,P[1]+N[1]*.003,P[2]+N[2]*.003];g.pos.push(...P);g.nrm.push(...N);g.uv.push(u,v);g.smp.push(...Q);return g.pos.length/3-1}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]);
const OG={wc1:[X(64),Z(76)],wc2:[X(64),Z(512)],logia:[X(1406),Z(76)]}; // gốc chia gạch
// mặt phẳng o + s*u + t*v ; pháp tuyến = u x v
function quad(m,o,u,v,cell=.14,uvo){const g=grp(m),lu=len(u),lv=len(v);if(lu<1e-4||lv<1e-4)return;const nu=Math.max(1,Math.ceil(lu/cell-1e-6)),nv=Math.max(1,Math.ceil(lv/cell-1e-6));let n=cross(u,v);const l=len(n);n=n.map(a=>a/l);
 const def=M[m],sc=def[2],rot=def[6]&&def[6].rot,eu=Math.min(.014,lu*.2)/lu,ev=Math.min(.014,lv*.2)/lv,b=[];
 const ax=Math.abs(n[0])>.7?0:Math.abs(n[1])>.7?1:2;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,p=[0,1,2].map(k=>o[k]+u[k]*s+v[k]*t),s2=Math.min(1-eu,Math.max(eu,s)),t2=Math.min(1-ev,Math.max(ev,t)),q=[0,1,2].map(k=>o[k]+u[k]*s2+v[k]*t2+n[k]*.002);
  const og=(m=='tilew'||m=='wcfl')&&OG[room]||[0,0];let a,c;if(uvo){a=uvo[0]+(uvo[2]-uvo[0])*s;c=uvo[1]+(uvo[3]-uvo[1])*t}else{a=ax==0?p[2]-og[1]:p[0]-og[0];c=ax==1?p[2]-og[1]:p[1];if(rot){const w=a;a=c;c=w}a/=sc[0]||sc;c/=sc[1]||sc}b.push(vert(g,p,n,a,c,q))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b[j*(nu+1)+i],c=b[j*(nu+1)+i+1],d=b[(j+1)*(nu+1)+i],e=b[(j+1)*(nu+1)+i+1];g.idx.push(a,c,e,a,e,d)}}
// hộp theo mét; skip: các mặt bỏ qua trong 'xXyYzZ'
function box(m,x0,y0,z0,x1,y1,z1,skip='',cell=.14){const a=x1-x0,b=y1-y0,c=z1-z0;
 if(!skip.includes('X'))quad(m,[x1,y0,z1],[0,0,-c],[0,b,0],cell);if(!skip.includes('x'))quad(m,[x0,y0,z0],[0,0,c],[0,b,0],cell);
 if(!skip.includes('Y'))quad(m,[x0,y1,z1],[a,0,0],[0,0,-c],cell);if(!skip.includes('y'))quad(m,[x0,y0,z0],[a,0,0],[0,0,c],cell);
 if(!skip.includes('Z'))quad(m,[x0,y0,z1],[a,0,0],[0,b,0],cell);if(!skip.includes('z'))quad(m,[x1,y0,z0],[-a,0,0],[0,b,0],cell)}
const bp=(m,x0,z0,x1,z1,y0,y1,skip,cell)=>box(m,X(x0),y0,Z(z0),X(x1),y1,Z(z1),skip,cell); // hộp theo px
function rb(m,cx,cy,cz,w,h,d,r,K=3,cell=.16){const g=grp(m),sc=M[m][2],hf=[w/2,h/2,d/2];r=Math.min(r,...hf.map(a=>a*.999));
 const line=a=>{const L=[];for(let i=0;i<=K;i++)L.push(-a+r-r*Math.tan((1-i/K)*Math.PI/4));const n=Math.ceil((2*a-2*r)/cell);for(let i=1;i<n;i++)L.push(-a+r+(2*a-2*r)*i/n);for(let i=0;i<=K;i++)L.push(a-r+r*Math.tan(i/K*Math.PI/4));return L};
 for(let ax=0;ax<3;ax++)for(const sg of[-1,1]){const u=(ax+1)%3,v=(ax+2)%3,A=line(hf[u]),B=line(hf[v]),b=[];
  for(const q of B)for(const p of A){const c=[0,0,0];c[ax]=sg*hf[ax];c[u]=p;c[v]=q;const inn=c.map((k,i)=>Math.max(-hf[i]+r,Math.min(hf[i]-r,k)));let n=c.map((k,i)=>k-inn[i]);const l=len(n)||1;n=n.map(k=>k/l);const P=inn.map((k,i)=>k+n[i]*r);
   b.push(vert(g,[cx+P[0],cy+P[1],cz+P[2]],n,(ax==0?P[2]:P[0])/sc,(ax==1?P[2]:P[1])/sc))}
  const N=A.length;for(let j=0;j<B.length-1;j++)for(let i=0;i<N-1;i++){const a=b[j*N+i],c=b[j*N+i+1],d=b[(j+1)*N+i],e=b[(j+1)*N+i+1];sg>0?g.idx.push(a,c,e,a,e,d):g.idx.push(a,e,c,a,d,e)}}}
const rp=(m,x0,z0,x1,z1,y0,y1,r)=>rb(m,(X(x0)+X(x1))/2,(y0+y1)/2,(Z(z0)+Z(z1))/2,X(x1)-X(x0),y1-y0,Z(z1)-Z(z0),r);
// lưới tham số
function sheet(m,nu,nv,f,su=1,sv=1,flip=false){const g=grp(m),b=[],e=1e-3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,p=f(s,t),a=f(Math.min(1,s+e),t),a0=f(Math.max(0,s-e),t),c=f(s,Math.min(1,t+e)),c0=f(s,Math.max(0,t-e));let n=cross([0,1,2].map(k=>a[k]-a0[k]),[0,1,2].map(k=>c[k]-c0[k]));const l=len(n)||1;n=n.map(k=>(flip?-1:1)*k/l);b.push(vert(g,p,n,s*su,t*sv))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b[j*(nu+1)+i],c=b[j*(nu+1)+i+1],d=b[(j+1)*(nu+1)+i],h=b[(j+1)*(nu+1)+i+1];flip?g.idx.push(a,h,c,a,d,h):g.idx.push(a,c,h,a,h,d)}}
// khối tròn xoay, prof=[[r,y],...] từ dưới lên
function lathe(m,cx,cz,prof,seg=20,smooth=false,sx=1,sz=1){const g=grp(m),sc=M[m][2];const nr=prof.slice(1).map((p,i)=>{const dr=p[0]-prof[i][0],dy=p[1]-prof[i][1],l=Math.sqrt(dr*dr+dy*dy)||1;return[dy/l,-dr/l]});
 for(let k=0;k<prof.length-1;k++){const b=[];for(const e of[0,1]){const q=prof[k+e];let n=nr[k];if(smooth){const o=nr[k+(e?1:-1)];if(o){n=[n[0]+o[0],n[1]+o[1]];const l=Math.sqrt(n[0]*n[0]+n[1]*n[1])||1;n=[n[0]/l,n[1]/l]}}
   for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,c=Math.cos(a),s=Math.sin(a);b.push(vert(g,[cx+c*q[0]*sx,q[1],cz+s*q[0]*sz],[c*n[0],n[1],s*n[0]],Math.abs(n[1])>.8?c*q[0]/sc:a*Math.max(.05,q[0])/sc,Math.abs(n[1])>.8?s*q[0]/sc:q[1]/sc))}}
  for(let i=0;i<seg;i++){const a=b[i],c=b[i+1],d=b[seg+1+i],e=b[seg+2+i];g.idx.push(a,d,e,a,e,c)}}}
const cyl=(m,cx,cz,y0,y1,r,r1=r,seg=20)=>lathe(m,cx,cz,[[0,y0],[r,y0],[r1,y1],[0,y1]],seg);
const ball=(m,cx,cy,cz,r,seg=16)=>{const p=[];for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI;p.push([Math.max(0,r*Math.cos(a)),cy+r*Math.sin(a)])}lathe(m,cx,cz,p,seg,true)};
function rod(m,a,b,r,seg=8){const g=grp(m),d=[0,1,2].map(k=>b[k]-a[k]),l=len(d),w=d.map(k=>k/l),h=Math.abs(w[1])<.9?[0,1,0]:[1,0,0];let u=cross(h,w);const q=len(u);u=u.map(k=>k/q);const v=cross(w,u),B=[];
 for(const e of[a,b])for(let i=0;i<=seg;i++){const t=i/seg*Math.PI*2,n=[0,1,2].map(k=>u[k]*Math.cos(t)+v[k]*Math.sin(t));B.push(vert(g,e.map((k,j)=>k+n[j]*r),n,i/seg,0))}
 for(let i=0;i<seg;i++)g.idx.push(i+B[0],i+1+B[0],seg+2+i+B[0],i+B[0],seg+2+i+B[0],seg+1+i+B[0])}
function pillow(m,x,y,z,w,h,d,ry,rx){at(x,y,z,ry,()=>{for(const s of[1,-1])sheet(m,8,8,(a,b)=>{const p=a*2-1,q=b*2-1,k=Math.sqrt(Math.max(0,(1-p**4)*(1-q**4)));return[p*w/2*(1-.07*(1-q*q)),q*h/2*(1-.07*(1-p*p)),s*(d/2*k+.004)]},w/M[m][2],h/M[m][2],s<0)},rx)}
// rèm: từ (x0,z0) tới (x1,z1) px, hướng vào phòng
function drape(m,x0,z0,x1,z1,y0,y1,amp,wave){const a=[X(x0),Z(z0)],b=[X(x1),Z(z1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.sqrt(dx*dx+dz*dz),nx=-dz/L,nz=dx/L,k=Math.round(L/wave),f=(s,t)=>{const o=Math.sin(s*k*Math.PI*2)*amp*(.8+.2*Math.sin(s*37))*(1.08-.16*t);return[a[0]+dx*s+nx*o,y0+(y1-y0)*t,a[1]+dz*s+nz*o]};
 sheet(m,k*8,5,f,L/M[m][2],(y1-y0)/M[m][2],true);if(!(M[m][6]&&M[m][6].two))sheet(m,k*8,5,f,L/M[m][2],(y1-y0)/M[m][2],false)}
// khối đứng theo đa giác [x,z] (hình sao quanh tâm)
function prism(m,P0,y0,y1,skip='',cell=.12){const g=grp(m),sc=M[m][2],P=[];P0.forEach((p,i)=>{const q=P0[(i+1)%P0.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/cell-1e-6));for(let k=0;k<n;k++)P.push([p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])});
 let A=0,cx=0,cz=0;const N=P.length;for(let i=0;i<N;i++){const p=P[i],q=P[(i+1)%N],c=p[0]*q[1]-q[0]*p[1];A+=c;cx+=p[0];cz+=p[1]}cx/=N;cz/=N;const sg=A>0?1:-1;
 const en=P.map((p,i)=>{const q=P[(i+1)%N],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[sg*(q[1]-p[1])/l,-sg*(q[0]-p[0])/l]}),nv=Math.max(1,Math.ceil((y1-y0)/.16-1e-6));
 for(let i=0;i<N;i++){const b=[];for(const e of[0,1]){const k=(i+e)%N,o=en[(k+N-1)%N],w=en[k];let n=en[i];if(o[0]*w[0]+o[1]*w[1]>.75){n=[o[0]+w[0],o[1]+w[1]];const l=Math.hypot(...n);n=[n[0]/l,n[1]/l]}for(let j=0;j<=nv;j++){const y=y0+(y1-y0)*j/nv;b.push(vert(g,[P[k][0],y,P[k][1]],[n[0],0,n[1]],...(M[m][6]&&M[m][6].rot?[y/sc,(Math.abs(n[0])>.7?P[k][1]:P[k][0])/sc]:[(Math.abs(n[0])>.7?P[k][1]:P[k][0])/sc,y/sc])))}}
  for(let j=0;j<nv;j++){const a=b[j],c=b[j+1],d=b[nv+1+j],e=b[nv+2+j];g.idx.push(a,d,e,a,e,c)}}
 let R=0;P.forEach(p=>R=Math.max(R,Math.hypot(p[0]-cx,p[1]-cz)));const K=Math.max(1,Math.ceil(R/cell));
 for(const[y,n,c]of[[y1,1,'Y'],[y0,-1,'y']])if(!skip.includes(c)){let last=[vert(g,[cx,y,cz],[0,n,0],cx/sc,cz/sc)];for(let k=1;k<=K;k++){const f=k/K,b=P.map(p=>{const x=cx+(p[0]-cx)*f,z=cz+(p[1]-cz)*f;return vert(g,[x,y,z],[0,n,0],x/sc,z/sc)});for(let i=0;i<N;i++){const j=(i+1)%N;if(k==1)g.idx.push(last[0],b[i],b[j]);else g.idx.push(last[i],b[i],b[j],last[i],b[j],last[j])}last=b}}}
const rr=(w,d,q,x=0,z=0,n=5)=>{const P=[];for(const[a,b,s]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(s+i/n)*Math.PI/2;P.push([x+a*(w/2-q)+Math.cos(t)*q,z+b*(d/2-q)+Math.sin(t)*q])}return P};
const slab=(m,x0,z0,x1,z1,y0,y1,q,skip)=>prism(m,rr(X(x1)-X(x0),Z(z1)-Z(z0),q,(X(x0)+X(x1))/2,(Z(z0)+Z(z1))/2),y0,y1,skip);
// mặt nối giữa các vòng chữ nhật bo góc [rộng,sâu,bo,y,lệch z]
function loft(m,R,sm=true){const n=5,V=R.map(q=>rr(q[0],q[1],q[2],0,q[4]||0,n).map(p=>[p[0],q[3],p[1]])),L=V[0].length,K=V.length-1;sheet(m,L,K*3,(s,t0)=>{const k=Math.min(K-1,Math.floor(t0*K+1e-9)),t=t0*K-k;const i=s*L,a=Math.floor(i)%L,f=i-Math.floor(i),c=(a+1)%L;return[0,1,2].map(j=>{const u=V[k][a][j]*(1-f)+V[k][c][j]*f,v=V[k+1][a][j]*(1-f)+V[k+1][c][j]*f;return u+(v-u)*t})},1,1,true)}
// vải phủ ngang giường: từ mép trái, qua mặt nệm, xuống mép phải
function cloth(m,w,z0,z1,y,drop,amp=.006,seed=1){const L=w+2*drop,q=.05,nu=Math.ceil(L/.045),nv=Math.max(3,Math.ceil((z1-z0)/.045)),uv=M[m][2],f=(s,t)=>{let d=s*L-L/2,x,Y;const h=w/2,ad=Math.abs(d),sg=d<0?-1:1;if(ad<h-q){x=d;Y=y}else if(ad<h-q+q*1.57){const a=(ad-h+q)/q;x=sg*(h-q+q*Math.sin(a));Y=y-q+q*Math.cos(a)}else{const e=ad-(h-q+q*1.57);x=sg*(h+.012+.03*e+.012*Math.sin(t*19+seed)*e*4);Y=y-q-e}
  const n=Math.sin(d*9+t*7+seed)*Math.sin(t*23+d*3)*amp+Math.sin(t*41+d*5+seed*2)*amp*.5;return[x,Y+(ad<h?n+.004:0),z0+(z1-z0)*t+.012*Math.sin(d*6+seed)]};sheet(m,nu,nv,f,L/uv,(z1-z0)/uv,true);sheet(m,nu,nv,(s,t)=>{const p=f(s,t);return[p[0]*.994,p[1]-.006,p[2]]},L/uv,(z1-z0)/uv,false)}
const light=(x,y,z,i,cone=1,c=[1,.94,.86])=>lights.push([x,y,z,i*c[0],i*c[1],i*c[2],cone]);
function down(px,pz,i=1){const o=top;top=true;lathe('lamp',X(px),Z(pz),[[0,H-.004],[.036,H-.004]],14);lathe('trim',X(px),Z(pz),[[.036,H-.007],[.05,H-.007],[.052,H-.001]],14);top=o;light(X(px),H-.03,Z(pz),i)}
function spot(px,pz,i){const o=top;top=true;lathe('lamp',X(px),Z(pz),[[0,H-.003],[.022,H-.003]],14);lathe('blackm',X(px),Z(pz),[[.022,H-.004],[.03,H-.012],[.042,H-.01],[.045,H-.001]],16);top=o;light(X(px),H-.03,Z(pz),i,2,[1,.9,.76])}
function slot(x0,z0,x1,z1){const o=top;top=true;const f=H-.003;box('trim',X(x0),H-.008,Z(z0),X(x1),H,Z(z1),'Y');const w=(z1-z0)<(x1-x0);for(let i=0;i<3;i++){const e=.2+.24*i;w?box('blackm',X(x0)+.02,H-.011,Z(z0)+(Z(z1)-Z(z0))*e,X(x1)-.02,H-.008,Z(z0)+(Z(z1)-Z(z0))*(e+.12),'Y'):box('blackm',X(x0)+(X(x1)-X(x0))*e,H-.011,Z(z0)+.02,X(x0)+(X(x1)-X(x0))*(e+.12),H-.008,Z(z1)-.02,'Y')}top=o}
const strip=(ax,ay,az,bx,by,bz,n,i)=>{for(let k=0;k<n;k++){const t=(k+.5)/n;light(ax+(bx-ax)*t,ay+(by-ay)*t,az+(bz-az)*t,i/n,0)}};
const ob=(...r)=>obst.push(r);

// ---------- phòng, tường ----------
const RR=[['living',64,268,450,499],['living',450,63,1393,717],['wc1',64,76,436,255],['wc2',64,512,436,717],['master',64,730,588,1222],['bed2',601,730,1057,1222],['bed3',1070,730,1535,1222],['logia',1406,76,1542,717]];
const W=[[38,24,424,76],[424,50,1175,63],[1175,24,1561,76],[38,76,64,282],[38,422,64,927],[38,927,77,1210],[38,1210,232,1248],[232,1222,332,1248],[562,1222,827,1248],[1031,1222,1175,1248],[1175,1210,1561,1248],[1521,1094,1561,1210],[1535,974,1561,1094],[1535,717,1561,743],
 [1393,76,1406,165],[1393,563,1406,717],[64,717,328,730],[430,717,467,730],[570,717,935,730],[1038,717,1089,730],[1192,717,1535,730],[64,255,328,268],[428,255,450,268],[436,63,450,255],[424,63,436,76],[64,499,450,512],[436,512,450,717],[588,730,601,1222],[1057,730,1070,1222],[64,76,180,133],[64,512,180,564],[1406,76,1451,105]];
const wmat=(r,x,z)=>r=='wc1'||r=='wc2'?'tilew':r=='logia'?'extg':r=='ext'?'trim':'paint';
const inR=(q,x,z,o=0)=>x>q[o]&&x<q[o+2]&&z>q[o+1]&&z<q[o+3];
const where=(x,z)=>{for(const w of W)if(inR(w,x,z))return'#';for(const r of RR)if(inR(r,x,z,1))return r[0];if(x>38&&x<1561&&z>24&&z<1248)return'open';return'ext'};
function wall(w,y0,y1,near){const [x0,z0,x1,z1]=w,run=(n,fn,emit)=>{let s=0,c=fn(.5);for(let i=1;i<=n;i++){const k=i<n?fn(i+.5):null;if(k!==c){if(c&&c!='#|')emit(s,i,c);s=i;c=k}}};
 const cl=(x,z)=>{const r=where(x,z);if(r=='#')return'#|';if(r=='open')return(near||'living')+'|trim';return r+'|'+wmat(r,x,z)};
 const em=(c,o,u)=>{const[r,m]=c.split('|');room=r;quad(m,o,u,[0,y1-y0,0],r=='ext'?.6:.075)};
 run(x1-x0,i=>cl(x0+i,z1+1.5),(a,b,c)=>em(c,[X(x0+a),y0,Z(z1)],[(b-a)*S,0,0]));run(x1-x0,i=>cl(x0+i,z0-1.5),(a,b,c)=>em(c,[X(x0+b),y0,Z(z0)],[(a-b)*S,0,0]));
 run(z1-z0,i=>cl(x1+1.5,z0+i),(a,b,c)=>em(c,[X(x1),y0,Z(z0+b)],[0,0,(a-b)*S]));run(z1-z0,i=>cl(x0-1.5,z0+i),(a,b,c)=>em(c,[X(x0),y0,Z(z0+a)],[0,0,(b-a)*S]));
 if(y1>=H){room='ext';bp('cap',x0,z0,x1,z1,H-.01,H,'xXzZy',.6)}else{room=near;bp('trim',x0,z0,x1,z1,y0,y1,'xXzZy',.1)}if(y0>0){room=near;bp('trim',x0,z0,x1,z1,y0,y1,'xXzZY',.1)}}
W.forEach(w=>wall(w,0,H));
const DH=2.2;
// ô cửa đi: [rect, phòng]
const D=[[[328,255,428,268],'living'],[[328,717,430,730],'master'],[[467,717,570,730],'living'],[[935,717,1038,730],'living'],[[1089,717,1192,730],'living'],[[38,282,64,422],'living']];
D.forEach(([r,n],i)=>{wall(r,DH,H,n);room=n;i<2?bp('dast',r[0],r[1]-1,r[2],r[3]+1,0,.015,'xXy',.075):bp('floor',r[0],r[1],r[2],r[3],-.01,0,'xXzZy',.075)}); // hai cửa vệ sinh có bậu đá tối màu
wall([1393,165,1406,563],2.4,H,'living');room='living';bp('floor',1393,165,1406,563,-.01,0,'xXzZy',.075);
const WIN=[[332,1222,562,1248,'master'],[827,1222,1031,1248,'bed2'],[1535,743,1561,974,'bed3']];
WIN.forEach(([a,b,c,d,n])=>{wall([a,b,c,d],0,.6,n);wall([a,b,c,d],2.4,H,n);room=n;const v=c-a>d-b;
 if(v){const z=(b+d)/2;for(const x of[a,(a+c)/2-2,c-4])bp('alu',x,z-3,x+4,z+3,.6,2.4);bp('alu',a,z-3,c,z+3,.6,.65);bp('alu',a,z-3,c,z+3,2.35,2.4);bp('glass',a,z-.5,c,z+.5,.65,2.35,'xXyYZ',1)}
 else{const x=(a+c)/2;for(const z of[b,(b+d)/2-2,d-4])bp('alu',x-3,z,x+3,z+4,.6,2.4);bp('alu',x-3,b,x+3,d,.6,.65);bp('alu',x-3,b,x+3,d,2.35,2.4);bp('glass',x-.5,b,x+.5,d,.65,2.35,'XyYzZ',1)}});
const FM={living:'floor',wc1:'wcfl',wc2:'wcfl',master:'floor',bed2:'floor',bed3:'floor',logia:'wcfl'};
RR.forEach(([r,a,b,c,d])=>{room=r;bp(FM[r],a,b,c,d,-.01,0,'xXzZy',.075);top=true;bp('ceil',a,b,c,d,H,H+.01,'xXzZY',.09);top=false});
// len chân tường
RR.forEach(([r,a,b,c,d])=>{if(r!='living'&&!r.startsWith('bed')&&r!='master')return;room=r;const T=1.6,f=(x0,z0,x1,z1,h)=>{let s=null;const n=h?x1-x0:z1-z0;for(let i=0;i<=n;i++){const ok=i<n&&(h?where(x0+i+.5,z0<b+3?b-2:d+2)=='#':where(x0<a+3?a-2:c+2,z0+i+.5)=='#');if(ok&&s===null)s=i;if(!ok&&s!==null){h?bp('trim',x0+s,z0,x0+i,z1,0,.08,'y'):bp('trim',x0,z0+s,x1,z0+i,0,.08,'y');s=null}}};
 f(a,b,c,b+T,1);f(a,d-T,c,d,1);f(a,b,a+T,d,0);f(c-T,b,c,d,0)});

// ---------- cửa ----------
function handle(x,z,dx,dz,s){ // tay nắm: vị trí, hướng dọc cánh, phía
 for(const k of[-1,1]){const ox=dz?k*.05:0,oz=dx?k*.05:0;rod('blackm',[x,1.0,z],[x+ox,1.0,z+oz],.012);rod('blackm',[x+ox,1.0,z+oz],[x+ox+dx*.12,1.0,z+oz+dz*.12],.009)}}
function frame(x0,z0,x1,z1,alongX){const p=6,e=2;if(alongX){bp('gocua',x0-p,z0-e,x0+1.5,z1+e,0,DH+.05,'y');bp('gocua',x1-1.5,z0-e,x1+p,z1+e,0,DH+.05,'y');bp('gocua',x0+1.5,z0-e,x1-1.5,z1+e,DH-.01,DH+.05)}else{bp('gocua',x0-e,z0-p,x1+e,z0+1.5,0,DH+.05,'y');bp('gocua',x0-e,z1-1.5,x1+e,z1+p,0,DH+.05,'y');bp('gocua',x0-e,z0+1.5,x1+e,z1-1.5,DH-.01,DH+.05)}}
room='living';D.slice(0,5).forEach(([r])=>frame(r[0],r[1],r[2],r[3],true));frame(38,282,64,422,false);
const doors=[];
function leaf(rm,px,pz,w,dir,side,ry){ // bản lề px,pz; cánh dài w theo hướng dir; dày về phía side
 const i=doors.length,L=w*S,t=.042,off=i*.37;doors.push({x:X(px),z:Z(pz),ry,mx:X(px)+dir*L/2,room:rm});room=rm;
 for(const[g,a]of[['c',0],['o',ry]]){tag='~'+i+g;at(X(px),0,Z(pz),a,()=>at(-off,0,0,0,()=>{const a0=off+(dir<0?-L:0);box('gocua',a0,.018,side<0?-t:0,a0+L,DH-.014,side<0?0:t,'',.11);handle(off+dir*(L-.075),side*t/2,-dir,0,1)}))}tag=''}
leaf('wc1',426.2,255.4,96.4,-1,1,-Math.PI/2);leaf('wc2',428.2,717.4,98.4,-1,1,-Math.PI/2);leaf('master',568.2,729.6,99.4,-1,-1,Math.PI/2);leaf('bed2',1036.2,729.6,99.4,-1,-1,Math.PI/2);leaf('bed3',1090.8,729.6,99.4,1,-1,-Math.PI/2);
for(const o of[[420,160,429,254],[420,624,429,716],[562,731,570,832],[1030,731,1038,832],[1090,731,1097,832]])ob(...o);
room='living';bp('gocua',46,284,53,420,.005,DH-.01);bp('blackm',53,404,54.5,411,.9,1.25);rod('blackm',[X(56),1.0,Z(408)],[X(56),1.0,Z(395)],.011);ob(36,282,64,422);
// cửa trượt logia
room='living';for(const[a,b,o]of[[165,290,0],[438,563,5]]){const x=1396+o;for(const z of[a,b-5])bp('alu',x,z,x+4,z+5,.0,2.4);bp('alu',x,a+5,x+4,b-5,0,.06);bp('alu',x,a+5,x+4,b-5,2.34,2.4);bp('glass',x+1.5,a+5,x+2.5,b-5,.06,2.34,'xyYzZ',1);bp('glass',x+1.5,a+5,x+2.5,b-5,.06,2.34,'XyYzZ',1);ob(1391,a,1408,b)}

// ---------- khu sảnh vào: tủ giày ----------
{const z0=457,z1=499;bp('gocua',66,z0+1,330,z1,.08,H,'yZx');bp('blackm',66,z0+4,436,z1,0,.08,'yYZ');for(let i=0;i<4;i++){const a=66+61*i;bp('gocua',a+.5,z0-1.5,a+60.5,z0+1,.1,.86);bp('gocua',a+.5,z0-1.5,a+60.5,z0+1,1.06,H-.02)}
bp('trav',66,z0-2,436,z1,.87,1.05);bp('gocua',330,z0,436,z1,.45,.52);bp('mirror',330,z1-2,436,z1-1,1.05,H,'xXyYZ',.5);bp('gocua',330,z1-2,436,z1,.08,.87,'xXyYZ');slab('gocua',434,z0-6,450,z1,0,H,.055,'yY');slab('gocua',300,z0-1.5,334,z1,.08,.86,.12,'yY');slab('gocua',300,z0-1.5,334,z1,1.06,H,.12,'yY');
const vx=X(383),vz=Z(480);lathe('bookd',vx,vz,[[.05,1.05],[.095,1.1],[.105,1.2],[.06,1.3],[.05,1.33],[0,1.31]],18,true);for(let i=0;i<13;i++){const a=i*2.4,r=.07+.055*(i%3),y=1.45+.06*(i%4);rod('green',[vx,1.31,vz],[vx+Math.cos(a)*r,y,vz+Math.sin(a)*r*.7],.003,5);ball('leaf',vx+Math.cos(a)*r,y,vz+Math.sin(a)*r*.7,.03,7)}
for(const px of[362,404]){rod('blackm',[X(px),H,Z(478)],[X(px),1.95,Z(478)],.003,5);lathe('blackm',X(px),Z(478),[[.11,1.9],[.1,1.93],[.02,1.96],[0,1.96]],20);lathe('lamp',X(px),Z(478),[[0,1.902],[.1,1.902]],20);light(X(px),1.88,Z(478),.35)}strip(X(334),.84,Z(485),X(432),.84,Z(485),3,.25);ob(64,452,452,499)}

// ---------- bếp: bảng màu căn CH1 ----------
{const F=(x0,x1,z,y0,y1,m)=>bp(m,x0+.25,z,x1-.25,z+2.4,y0,y1),Fx=(z0,z1,x,y0,y1,m)=>bp(m,x,z0+.25,x+2.4,z1-.25,y0,y1);
bp('klow',450,63,835,131,0,.09,'xyYz');bp('klow',450,131,517,264,0,.09,'xyYz');bp('kfr',450,63,835,135.6,.09,.86,'xyYz');bp('kfr',450,135.6,521.6,268,.09,.86,'xyYz');
bp('klow',450,268,523.6,269.4,.0,.858,'xyz');bp('kgr',524,135.6,835,137.4,.832,.858,'z');bp('kgr',521.6,138,523.4,268,.832,.858,'x');
const yT=2.485; // mép trên cánh tủ trên, phía trên là nẹp kịch trần
F(526,543,136,.1,.826,'klow');F(543,617,136,.1,.225,'klow');for(let k=0;k<3;k++)F(617,682,136,.1+k*.242,.1+k*.242+.238,'klow');F(682,739.5,136,.1,.826,'klow');F(739.5,797,136,.1,.826,'klow');F(797,835,136,.1,.826,'klow');
for(let i=0;i<3;i++)Fx(140+i*42.67,140+(i+1)*42.67,522,.1,.826,'klow');
// lò nướng âm dưới bếp từ
bp('blackm',543.5,135.8,616.5,137.4,.225,.826,'z');bp('black',544.5,137.4,615.5,139,.235,.68,'z');bp('black',544.5,137.4,615.5,139,.688,.82,'z');rod('inox',[X(557),.645,Z(142.5)],[X(603),.645,Z(142.5)],.011);for(const x of[559,601])rod('inox',[X(x),.645,Z(139)],[X(x),.645,Z(142.5)],.007,6);for(const x of[561,599])at(X(x),.755,Z(139),0,()=>cyl('inox',0,0,0,.016,.017,.017,16),Math.PI/2);bp('lamp',576,139,584,139.3,.745,.765,'z');
bp('kst',450,63,835,140,.86,.9);bp('kst',450,140,526,270,.86,.9);bp('kst',450,63,835,65,.9,1.52,'zxXyY',.08);bp('kst',450,65,452,268,.9,1.52,'xyYz',.08);
bp('kfr',450,63,835,106,1.52,H,'xzY');bp('kfr',450,106,493,268,1.52,H,'xzY');
const xs=[493,543,580,617,671.5,726,780.5,835];for(let i=0;i<7;i++)F(xs[i],xs[i+1],106,i==1||i==2?1.6:1.525,yT,i==4||i==5?'kgl':'kup');for(const i of[4,5]){const a=xs[i]+.3,b=xs[i+1]-.3;for(const[c,d,e,f]of[[a,a+2.4,1.526,yT-.001],[b-2.4,b,1.526,yT-.001],[a+2.4,b-2.4,1.526,1.546],[a+2.4,b-2.4,yT-.021,yT-.001]])bp('kgf',c,108.3,d,108.9,e,f,'z')}
for(let i=0;i<3;i++)Fx(108+i*53.33,108+(i+1)*53.33,493,1.525,yT,'kup');bp('kup',450,268,495.4,269.5,1.52,H,'xzY');
bp('kup',495,106,833,107.8,yT+.005,H,'xXzY');bp('kup',493,107.8,494.8,268,yT+.005,H,'xzZY'); // nẹp kịch trần
bp('inox',543.5,65,616.5,110,1.525,1.592,'z');bp('blackm',573,110,587,110.4,1.545,1.572,'z');
// chậu rửa: mép phải cách khoang tủ lạnh 30 cm
bp('inox',686,80,797,130,.895,.906,'y');bp('blackm',692,85,738,125,.9,.908,'y');bp('blackm',744,85,791,125,.9,.908,'y');
rod('chrome',[X(741),.9,Z(76)],[X(741),1.2,Z(76)],.013);rod('chrome',[X(741),1.2,Z(76)],[X(741),1.24,Z(90)],.012);rod('chrome',[X(741),1.24,Z(90)],[X(741),1.13,Z(100)],.012);
bp('black',545,70,615,128,.9,.908,'y');for(const[a,b]of[[563,84],[597,84],[563,114],[597,114]])lathe('alu',X(a),Z(b),[[.075,.9085],[.07,.9087]],20);
{const px=X(564),pz=Z(88);lathe('inox',px,pz,[[0,.91],[.1,.91],[.105,.92],[.105,1.03],[.11,1.035],[.1,1.045],[.03,1.065],[0,1.066]],26);cyl('inox',px,pz,1.066,1.09,.014,.018,12);for(const e of[-1,1])rod('inox',[px+e*.125,1.01,pz-.03],[px+e*.125,1.01,pz+.03],.006,6)}
// khoang tủ lạnh cùng màu cánh tủ trên
bp('kfg',833,63,838,147,0,H,'yzY');bp('kfg',922,63,927,147,0,H,'yzY');bp('kfr',838,63,922,143,1.86,H,'xXzY');bp('blackm',838,63,922,140,1.83,1.86,'xXz');
for(const[a,b]of[[838.3,879.8],[880.2,921.7]])bp('kfg',a,143,b,145.4,1.87,yT);bp('kfg',838,143,922,144.8,yT+.005,H,'xXzY');
bp('blackm',841,66,919,140,.03,1.82,'z');bp('inox',841.5,140,879.4,145.5,.06,1.81);bp('inox',880.6,140,918.5,145.5,.06,1.81);
bp('blackm',846,145.5,868,146.2,.86,1.26,'z');bp('black',846,146.2,868,146.6,1.12,1.25,'z');bp('led',853,146.6,861,146.8,1.17,1.205,'z');for(const x of[852,858.5])bp('inox',x,146.2,x+4,147.2,1.0,1.09,'z');bp('blackm',872.5,145.5,879,146.6,.86,1.26,'z');bp('blackm',881,145.5,887.5,146.6,.86,1.26,'z');bp('kfr',889,145.5,914,145.75,.86,.863,'z');bp('kfr',889,145.5,914,145.75,1.257,1.26,'z');bp('kfr',913.7,145.5,914,145.75,.86,1.26,'z');
strip(X(530),1.49,Z(84),X(825),1.49,Z(84),7,1.5);strip(X(470),1.49,Z(110),X(470),1.49,Z(255),4,.8);bp('led',500,100,542,102,1.512,1.52);bp('led',618,100,833,102,1.512,1.52);light(X(580),1.5,Z(96),.3,0);
const vx=X(480),vz=Z(228);lathe('blackm',vx,vz,[[.04,.9],[.075,.96],[.06,1.08],[.03,1.14],[0,1.13]],16,true);for(let i=0;i<10;i++){const a=i*2.4,k=.05+.03*(i%3);ball('leaf',vx+Math.cos(a)*k,1.22+.03*(i%4),vz+Math.sin(a)*k,.022,6);rod('green',[vx,1.13,vz],[vx+Math.cos(a)*k,1.22+.03*(i%4),vz+Math.sin(a)*k],.0025,4)}
cyl('ceram',X(474),Z(176),.9,1.06,.045);cyl('bronze',X(474),Z(176),1.06,1.075,.047);bp('ven2',636,68,672,73,.9,1.19);
ob(450,63,927,149);ob(450,63,532,272)}

// ---------- vách tivi ----------
{const c=1167;bp('trav',1000,76,1334,88,0,H,'yz',.1);bp('cab',927,63,1000,78,0,H,'yYz');bp('cab',1334,76,1391,81,0,H,'yYz');
const fl=(a,b,z)=>{const n=Math.round((b-a)/7.3),w=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*w;prism(i%4==3?'bronze':'cab',i%4==3?[[X(x+w*.35),Z(z)],[X(x+w*.65),Z(z)],[X(x+w*.65),Z(z+3)],[X(x+w*.35),Z(z+3)]]:[[X(x+.5),Z(z)],[X(x+w-.5),Z(z)],[X(x+w-.8),Z(z+3.4)],[X(x+w*.75),Z(z+5)],[X(x+w*.25),Z(z+5)],[X(x+.8),Z(z+3.4)]],.32,H,'yY',.3)}bp('bronze',a,z+3,b,z+5.8,1.02,1.045,'z')};fl(927,1000,78);fl(1334,1391,81);
// tivi âm trong khung đồng, chân tủ ốp vân travertine
bp('bronze',c-106,87.5,c+106,89.5,.88,1.92,'z');bp('blackm',c-103,89.5,c+103,89.8,.9,1.9,'z');bp('screen',c-100,89.5,c+100,92.5,.93,1.87,'z');
bp('blackm',930,92,1389,118,0,.04,'yz');bp('trav',928,86,1391,124,.04,.33,'yz');for(let i=0;i<5;i++)bp('trav',929+i*92.4,124,929+(i+1)*92.4-1.2,126,.05,.3);bp('bronze',928,123.5,1391,125,.305,.318);
rp('bookd',952,98,990,114,.33,.36,.005);rp('book',955,99,987,112,.36,.385,.005);lathe('bronze',X(1364),Z(106),[[.05,.33],[.09,.37],[.1,.47],[.05,.59],[.035,.65],[0,.64]],18,true);lathe('ceram',X(1336),Z(106),[[.04,.33],[.06,.37],[.055,.43],[.02,.47],[0,.47]],16,true);
lathe('blackm',X(1010),Z(106),[[0,.33],[.06,.33],[.06,.35],[0,.35]],16);rod('blackm',[X(1010),.35,Z(106)],[X(1010),.5,Z(106)],.005);for(let i=0;i<12;i++){const a=i*.5236;rod('ceram',[X(1010)+Math.cos(a)*.05,.6+Math.sin(a)*.05,Z(106)],[X(1010)+Math.cos(a+.35)*.125,.6+Math.sin(a+.35)*.125,Z(106)],.012,6)}
ob(927,63,1393,128)}
// ---------- phòng khách ----------
quad('rugg',[X(950),.012,Z(488)],[X(1362)-X(950),0,0],[0,0,Z(205)-Z(488)],.08,[0,0,1,1]);bp('rugg',950,205,1362,488,0,.012,'yY');
{const x0=1005,x1=1329,m='cream';rp(m,x0,470,x1,560,.1,.34,.05);rp(m,x0,535,x1,566,.1,.78,.08);rp(m,x0,455,x0+30,562,.1,.6,.07);rp(m,x1-30,455,x1,562,.1,.6,.07);for(let i=0;i<3;i++)rp(m,x0+31+i*87.4,452,x0+31+(i+1)*87.4-1,540,.3,.47,.055);
for(let i=0;i<3;i++)at(X(x0+31+(i+.5)*87.4),.64,Z(528),0,()=>rb(m,0,0,0,.71,.4,.17,.075),.16);for(const[a,b]of[[1012,460],[1322,460],[1012,558],[1322,558]])cyl('bronze',X(a),Z(b),0,.11,.018,.022,10);
pillow('rust',X(1062),.65,Z(505),.46,.46,.17,Math.PI+.2,-.3);pillow('hound',X(1100),.63,Z(498),.42,.42,.16,Math.PI-.15,-.35);pillow('hound',X(1282),.64,Z(505),.46,.46,.17,Math.PI-.25,-.3);pillow('taupe',X(1244),.62,Z(498),.4,.4,.15,Math.PI+.1,-.35);ob(1003,450,1331,568)}
{const top=(m,a,b,c,d,y,q)=>{slab('bronze',a,b,c,d,y-.034,y-.012,q,'');slab(m,a+.6,b+.6,c-.6,d-.6,y-.012,y+.004,q-.005,'y')},base=(x,z,w,y)=>{const a=w/2,b=w*.27,c=w*.36,P=[[a,-b],[a,b],[c,c],[b,a],[-b,a],[-c,c],[-a,b],[-a,-b],[-c,-c],[-b,-a],[b,-a],[c,-c]].map(p=>[X(x)+p[0],Z(z)+p[1]]);prism('bronze',P,.012,y,'yY',.2)};
top('cala',1062,226,1172,336,.36,.13);base(1112,276,.42,.326);top('bglass',1140,296,1230,386,.42,.11);base(1190,346,.36,.386);top('bglass',1092,350,1152,410,.5,.08);base(1120,378,.22,.466);
at(X(1090),.364,Z(262),.3,()=>{box('book',-.15,0,-.11,.0,.014,.11);box('book',.0,0,-.11,.15,.014,.11);box('rust',-.13,.014,-.09,-.03,.016,.05,'y')});lathe('smoke',X(1142),Z(252),[[.03,.365],[.055,.39],[.06,.44],[.045,.48]],18,true);
rp('trav',1100,360,1144,400,.504,.52,.004);for(const[a,b,c,d]of[[1100,360,1144,362],[1100,398,1144,400],[1100,362,1102,398],[1142,362,1144,398]])bp('trav',a,b,c,d,.52,.545);lathe('blackm',X(1130),Z(374),[[.035,.52],[.04,.53],[.04,.62],[.015,.655],[.013,.7],[.018,.705],[0,.71]],18,true);cyl('bronze',X(1113),Z(384),.52,.6,.028);
lathe('bronze',X(1204),Z(330),[[.03,.424],[.07,.45],[.09,.5],[.08,.505],[0,.45]],18,true)}ob(1060,224,1232,412);
lathe('rust',X(980),Z(324),[[0,.2],[.35,.2],[.38,.23],[.385,.34],[.36,.4],[.2,.425],[0,.43]],30,true);cyl('bronze',X(980),Z(324),.165,.2,.37,.37,32);for(let i=0;i<4;i++)cyl('bronze',X(980)+Math.cos(i*1.571+.8)*.31,Z(324)+Math.sin(i*1.571+.8)*.345,0,.17,.012,.016,8);ob(938,282,1022,366);
// ghế đơn
at(X(1318),0,Z(322),-Math.PI/2-.12,()=>{const C=[[.37,.42],[.2,.365],[0,.335],[-.18,.36],[-.3,.5],[-.4,.76],[-.47,1.0]],cv=t=>{const u=t*(C.length-1),i=Math.min(C.length-2,Math.floor(u)),f=u-i,p=[C[Math.max(0,i-1)],C[i],C[i+1],C[Math.min(C.length-1,i+2)]];return[0,1].map(k=>.5*(2*p[1][k]+(p[2][k]-p[0][k])*f+(2*p[0][k]-5*p[1][k]+4*p[2][k]-p[3][k])*f*f+(3*p[1][k]-p[0][k]-3*p[2][k]+p[3][k])*f*f*f))},W=t=>.36*(1-.28*Math.max(0,(t-.6)/.4)**2-.08*Math.max(0,(.12-t)/.12)),f=o=>(s,t)=>{const p=s*2-1,[z,y]=cv(t),q=Math.abs(p)**3*.075,k=Math.min(1,Math.max(0,(t-.45)/.25));return[p*W(t),y+q*(1-k)-o*(1-k),z+q*k-o*k*.8]};
 sheet('rust',12,20,f(0),2,2.6,false);sheet('rust',12,20,f(.03),2,2.6,true);sheet('rust',1,20,(s,t)=>f(.03*s)(0,t),.1,2.6,false);sheet('rust',1,20,(s,t)=>f(.03*s)(1,t),.1,2.6,true);sheet('rust',12,1,(s,t)=>f(.03*t)(s,1),2,.1,false);
 at(0,.43,.1,0,()=>rb('hound',0,0,0,.6,.13,.56,.06),.12);at(0,.7,-.27,0,()=>rb('hound',0,0,0,.56,.58,.14,.065),-.33);
 for(const e of[-1,1]){rod('blackm',[e*.3,.38,.2],[e*.35,0,.36],.017);rod('blackm',[e*.3,.42,-.24],[e*.36,0,-.52],.017);rod('blackm',[e*.3,.38,.2],[e*.3,.4,-.24],.014)}});ob(1272,274,1370,372);
// ---------- bàn ăn ----------
{{const c=X(765),w=.84,y0=1.1,y1=2.22,z=Z(717);box('gocua',c-w-.03,y0-.03,z-.035,c+w+.03,y0,z,'Z');box('gocua',c-w-.03,y1,z-.035,c+w+.03,y1+.03,z,'Z');box('gocua',c-w-.03,y0,z-.035,c-w,y1,z,'Z');box('gocua',c+w,y0,z-.035,c+w+.03,y1,z,'Z');quad('tranh',[c+w,y0,z-.02],[-2*w,0,0],[0,y1-y0,0],.09,[0,0,1,1]);light(X(700),2.55,Z(655),.5);light(X(830),2.55,Z(655),.5)}
const tx=X(752),tz=Z(586),PT=k=>rr(.98*(2*k-1),1.92-(1-k)*.98*2,.07,tx,tz);prism('cala',PT(1),.727,.755,'y',.1);prism('cala',PT(.985),.712,.727,'Y',.1);
for(const e of[-.56,.56])prism('bronze',[[.27,-.16],[.19,0],[.27,.16],[.09,.16],[0,.05],[-.09,.16],[-.27,.16],[-.19,0],[-.27,-.16],[-.09,-.16],[0,-.05],[.09,-.16]].map(p=>[tx+p[0],tz+e+p[1]]),0,.712,'yY',.2);box('bronze',tx-.02,.54,tz-.42,tx+.02,.68,tz+.42,'zZ');ob(692,470,812,717);
const band=(m,R,q,y0,h,N)=>{const p=(k,o,a0,t)=>{const a=Math.PI*(-.03+1.06*a0),w=k+o*Math.abs(Math.sin(a0*N*Math.PI));return[Math.cos(a)*w,y0+(h(a0)-y0)*t,-Math.sin(a)*w]};sheet(m,N*4,3,(s,t)=>p(R,.005,s,t),2.4,1,false);sheet(m,N*4,3,(s,t)=>p(q,-.004,s,t),2.4,1,true);sheet(m,N*2,1,(s,t)=>p(q+(R-q)*t,0,s,1),2.4,.1,false);sheet(m,N*2,1,(s,t)=>p(q+(R-q)*t,0,s,0),2.4,.1,true);for(const e of[0,1])sheet(m,1,3,(s,t)=>p(q+(R-q)*s,0,e,t),.1,1,!!e)};
const ch=(px,pz,ry,m)=>{at(X(px),0,Z(pz),ry,()=>{lathe('cream',0,0,[[0,.395],[.2,.395],[.24,.415],[.25,.45],[.235,.485],[.15,.5],[0,.503]],26,true);band(m,.285,.25,.585,s=>.745+.055*Math.sin(Math.PI*s),13);
 for(const a of[.02,.98,.34,.66]){const c=Math.cos(a*Math.PI),d=-Math.sin(a*Math.PI),k=a<.1||a>.9;const p=y=>{const q=.268+(k?.03:.05)*(1-y/.6);return[c*q,y,d*q+(k?.1*(1-y/.6):0)]};rod('alu',p(.7),p(.09),.0135,8);rod('bronze',p(.09),p(0),.0125,8)}rod('alu',[-.2,.385,0],[.2,.385,0],.009)})};
[512,588,664].forEach((z,i)=>{ch(674,z,Math.PI/2,i==1?'rust':'grey');ch(830,z,-Math.PI/2,i==1?'rust':'grey')});ob(646,484,698,692);ob(806,484,858,692);
[512,588,664].forEach(z=>{for(const e of[-1,1]){const x=X(752+e*34),q=Z(z);box('trav',x-.15,.755,q-.2,x+.15,.758,q+.2,'y');lathe('ceram',x,q,[[0,.759],[.09,.76],[.13,.77],[.125,.772],[0,.764]],24);lathe('blackm',x,q,[[0,.771],[.07,.772],[.095,.782],[.09,.784],[0,.776]],22);rb('linen',x,.795,q,.07,.03,.1,.014);for(const k of[-.165,.165])rod('bronze',[x-.08,.761,q+k],[x+.08,.761,q+k],.0035,5);const gx=X(752+e*13),gz=Z(z-15);lathe('glass',gx,gz,[[.032,.757],[.004,.762],[.004,.85],[.03,.885],[.036,.93],[.03,.985]],14,true)}});
const vx=tx,vz=Z(552);lathe('amber',vx,vz,[[.05,.757],[.07,.79],[.068,.86],[.045,.91],[.055,.95]],18,true);for(let i=0;i<46;i++){const a=i*2.4,k=.04+.13*((i*7)%11)/11,y=1.05+.3*(1-k*3.2)+.04*(i%4);if(i%2)rod('leaf',[vx,.93,vz],[vx+Math.cos(a)*k,y,vz+Math.sin(a)*k],.002,4);ball('leaf',vx+Math.cos(a)*k,y,vz+Math.sin(a)*k,.017+.006*(i%3),6)}
// cụm đèn: đế đồng, ba ty, cầu kính khói
bp('bronze',747,510,757,662,H-.022,H-.002);[[530,1.82],[586,1.7],[642,1.86]].forEach(([z,y],i)=>{const x=X(752),q=Z(z);rod('bronze',[x,y+.12,q],[x,H-.02,q],.006,8);cyl('bronze',x,q,y+.045,y+.12,.022,.02,14);lathe('lamp',x,q,[[0,y+.04],[.05,y+.04]],16);cyl('bronze',x,q,y+.041,y+.05,.055,.055,18);ball('globe',x,y,q,.135,18);light(x,y+.02,q,.75);
 [[.15,-.1,.07,.08],[-.13,-.12,-.08,.085],[.05,.1,-.17,.075],[-.09,.08,.15,.07],[.02,-.19,.1,.065]].forEach((b,k)=>{const f=(i+k)%2?1:-1;ball('globe',x+b[0]*f,y+b[1],q+b[2]*f,b[3],14)})})}
// tranh treo tường
quad('art',[X(451.8),.95,Z(655)],[0,0,-.78],[0,1.02,0],.2,[0,0,1,1]);box('alu',X(450),.94,Z(655)-.79,X(451.6),1.98,Z(655)+.01,'x');light(X(490),2.5,Z(608),.25);
// rèm phòng khách
drape('sheer',1383,168,1383,560,.02,H-.01,.028,.13);
drape('drape',1377,132,1377,196,.02,H-.01,.04,.13);drape('drape',1377,540,1377,640,.02,H-.01,.04,.13);
// cây xanh góc phòng
{const x=X(1345),z=Z(672);lathe('ceram',x,z,[[0,0],[.13,0],[.17,.32],[.155,.33],[.14,.3],[0,.29]],22);rod('ven2',[x,.28,z],[x+.02,1.25,z],.014,7);for(let i=0;i<34;i++){const a=i*2.4,y=.75+(i%12)*.085,r=.13+.2*((i*7)%5)/5;at(x+Math.cos(a)*r*.75,y,z+Math.sin(a)*r*.75,-a,()=>{for(const s of[false,true])sheet('green',4,2,(u,t)=>{const w=Math.sin(Math.PI*Math.min(1,u*.9+.06))*.055;return[u*.24-.05,-.16*u*u+.04,(t*2-1)*w]},1,1,s)},0,.35)}ob(1318,645,1372,700)}
for(const[a,b]of[[150,340],[290,340],[400,400],[560,200],[690,200],[800,200],[600,340],[600,440],[960,180],[1100,180],[1240,180],[1340,240],[960,430],[1100,440],[1240,440],[1340,440],[960,640],[1100,640],[1240,640],[560,560],[560,660],[900,320],[880,560]])down(a,b,1);
slot(990,300,1160,316);slot(1180,300,1350,316);slot(560,420,700,436);

// ---------- phòng ngủ ----------
function garment(m,x,y,z,ry,h){at(x,y,z,ry,()=>prism(m,[[.045,0],[.17,.05],[.225,.42],[.165,.44],[.145,.2],[.155,h],[-.155,h],[-.145,.2],[-.165,.44],[-.225,.42],[-.17,.05],[-.045,0]],-.012,.012,'',.1),Math.PI/2);rod('bronze',[x,y,z],[x,y+.06,z],.003,5)}
function wardrobe(x0,x1,z0,z1,n){const e=8,w=(x1-e-x0)/n;bp('ven',x0,z0,x1,z0+2,0,H,'yYz');bp('ven',x0,z0,x0+2.5,z1-3,0,H,'yYx');slab('ven',x1-e,z0,x1,z1+2,0,H,.03,'yY');bp('ven',x0,z0,x1-e,z1-3,0,.07,'yz');bp('ven',x0,z0,x1-e,z1,2.48,H,'zY');
 for(let i=0;i<n;i++){const a=x0+i*w,b=a+w,c=(a+b)/2,zc=Z((z0+z1)/2-3);if(i)bp('ven2',a-1,z0+2,a+1,z1-4,.07,2.48,'yYz');bp('ven2',a+1,z0+2,b-1,z0+3,.07,2.48,'xXyYz');for(let k=0;k<2;k++){bp('ven2',a+1.5,z0+3,b-1.5,z1-9,.08+k*.23,.3+k*.23,'z');bp('bronze',a+w*.3,z1-9,b-w*.3,z1-8.4,.19+k*.23,.2+k*.23)}
  bp('ven2',a+1,z0+3,b-1,z1-8,2.02,2.045,'z');bp('led',a+3,z0+5,b-3,z0+6,2.008,2.018);bp('led',a+3,z0+5,b-3,z0+6,2.462,2.472);
  const W=(b-a)*S;if(i%3==1){for(const y of[.95,1.38,1.7])bp('ven2',a+1,z0+3,b-1,z1-10,y,y+.02,'z');for(let k=0;k<3;k++)rb(['cream','grey','linen'][k],X(c)-W*.2,.99+k*.055,zc,W*.36,.05,.34,.022);rb('rust',X(c)+W*.2,1.0,zc,W*.32,.06,.32,.025);rb('suede',X(c)+W*.16,.66,zc,.3,.22,.13,.03);for(let k=0;k<9;k++){const q=X(a+6)+k*.034;box(k%4==2?'bookd':'book',q,1.4,zc-.1,q+.028,1.62+.02*(k%3),zc+.1)}rb('hound',X(c)+W*.2,1.46,zc,W*.32,.1,.3,.04);rb('linen',X(c)-W*.15,1.76,zc,W*.4,.07,.32,.03);rb('hound',X(c)+W*.22,1.77,zc,W*.3,.09,.3,.035)}
  else{rod('bronze',[X(a+2),1.92,zc],[X(b-2),1.92,zc],.009);const G=['linen','cream','suede','grey','linen','taupe'],N=Math.round(W/.13);for(let k=0;k<N;k++)garment(G[(k*2+i)%6],X(a)+.09+k*(W-.18)/(N-1),1.85,zc,.72+.14*((k*3)%4),.72+.28*((k*5+i)%3)/2)}
  for(let k=0;k<2;k++)rb(k?'hound':'cream',X(c),2.1+k*.105,zc,W*.72,.1,.38,.045);rb('hound',X(c),2.31,zc,W*.7,.1,.36,.045);
  bp('alu',a+.3,z1-3,a+2.6,z1,.07,2.48);bp('alu',b-2.6,z1-3,b-.3,z1,.07,2.48);bp('alu',a+2.6,z1-3,b-2.6,z1,.07,.095);bp('alu',a+2.6,z1-3,b-2.6,z1,2.455,2.48);bp('smoke',a+2.6,z1-2,b-2.6,z1-1,.095,2.455,'xXyYz',1);bp('alu',i%2?a+4:b-5,z1,i%2?a+5:b-4,z1+1.4,1.0,1.35);
  light(X(c),1.99,Z(z0+14),.95,0);light(X(c),2.44,Z(z0+14),.5,0)}ob(x0,z0,x1,z1+2)}
// chăn ga: đầu giường ở z=0, chân giường về +z
function mattress(m,w,l,y0,y1){rb(m,0,(y0+y1)/2,l/2+.06,w,y1-y0,l-.12,.1,4,.12)}
const seam=(x,y0,y1,z)=>box('lth',x-.003,y0,z,x+.003,y1,z+.003,'z');
function bedM(){const w=1.86,l=2.05;for(const k of[-1,0,1])rb('suede',k*.62,.66,.055,.617,1.04,.11,.04);for(const e of[-1,1])at(e*.985,.66,.11,e*-.95,()=>rb('suede',0,0,0,.2,1.04,.08,.035));
 rb('suede',0,.2,l/2+.03,w+.08,.2,l+.02,.035);box('plinth',-w/2+.08,.015,.1,w/2-.08,.1,l-.06,'yY');seam(0,.11,.29,l+.04);mattress('quilt',w-.02,l,.28,.56);rb('linen',0,.565,.62,w-.03,.045,.36,.02);
 cloth('taupe',w-.02,.78,1.32,.566,.27,.004,3);cloth('hound',w-.01,.84,1.27,.576,.3,.007,1);
 for(const e of[-1,1]){pillow('linen',e*.5,.76,.2,.72,.46,.18,0,-.3);pillow('grey',e*.52,.75,.33,.6,.46,.17,0,-.38);pillow('hound',e*.24,.72,.44,.46,.44,.15,e*.12,-.45)}pillow('rust',-.14,.665,.56,.3,.28,.11,.05,-.5);pillow('linen',.16,.665,.56,.3,.28,.11,-.05,-.5)}
function bed2(){const w=1.66,l=2.04;for(const e of[-1,1]){rb('suede',e*.425,.55,.08,.84,.72,.16,.05);rb('brown',e*.425,.93,.075,.85,.06,.15,.028)}
 rb('brown',0,.155,l/2+.02,w+.1,.3,l+.04,.03);mattress('linen',w-.02,l,.28,.55);cloth('rust',w-.01,.84,1.4,.568,.26,.009,2);cloth('hound',w+.01,.72,1.16,.592,.2,.006,5);
 for(const e of[-1,1]){pillow('linen',e*.42,.74,.25,.74,.48,.18,0,-.34);pillow('hound',e*.42,.71,.39,.66,.4,.16,0,-.45)}pillow('rust',0,.665,.55,.56,.28,.13,0,-.5)}
function bed3(){const w=1.66,l=2.04;rb('blushv',0,.17,l/2+.02,w+.1,.33,l+.04,.045);seam(0,.03,.31,l+.04);mattress('linen',w-.04,l,.3,.54);rb('greyl',0,.45,l*.5+.2,w,.25,l*.8,.075,4,.1);cloth('greyl',w-.0,0.98,l-.14,.59,.17,.009,4);cloth('cream',w+.004,.62,1.0,.602,.12,.012,7);
 for(const e of[-1,1]){pillow('linen',e*.4,.78,.24,.66,.52,.18,0,-.28);pillow('burg',e*.27,.75,.38,.5,.46,.16,e*.08,-.38)}pillow('grey',-.12,.67,.53,.26,.3,.12,0,-.45);pillow('linen',.12,.67,.53,.26,.3,.12,0,-.45)}
function shell(m,R,r,y0,h){const p=(q,s,t)=>{const a=Math.PI*s;return[Math.cos(a)*q,y0+(h(s)-y0)*t,-Math.sin(a)*q]};sheet(m,18,3,(s,t)=>p(R,s,t),2.4,1,false);sheet(m,18,3,(s,t)=>p(r,s,t),2.4,1,true);sheet(m,18,1,(s,t)=>p(r+(R-r)*t,s,1),2.4,.1,false);sheet(m,18,1,(s,t)=>p(r+(R-r)*t,s,0),2.4,.1,true);for(const e of[0,1])sheet(m,1,3,(s,t)=>p(r+(R-r)*s,e,t),.1,1,!!e)}
function tlamp(x,y,z){lathe('bronze',x,z,[[0,y],[.095,y],[.095,y+.022],[.06,y+.028],[0,y+.03]],26);rod('bronze',[x,y+.02,z],[x,y+.3,z],.008);const P=(r0,y0,y1,n)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+.86)/n*Math.PI*2;sheet('amber',1,1,(s,t)=>{const c=a+(b-a)*s;return[x+Math.cos(c)*r0,y0+(y1-y0)*t,z+Math.sin(c)*r0]},1,1,true)}};P(.135,y+.3,y+.42,20);P(.115,y+.25,y+.33,17);P(.08,y+.22,y+.28,12);lathe('bronzen',x,z,[[.13,y+.418],[.139,y+.418],[.139,y+.435],[.13,y+.435]],28);lathe('lamp',x,z,[[.02,y+.29],[.028,y+.33],[.02,y+.38],[0,y+.39]],10,true);light(x,y+.34,z,.55,0,[1,.72,.42])}
// Master
room='master';bp('lth',77,884,81,1210,0,H,'xy',.09);bp('cala',77,808,83,884,0,H,'xy',.09);for(const z of[884,968,1010,1027,1069,1142])bp('bronze',81,z,82.6,z+1.6,0,H,'xyY',.3);
{at(X(83),0,Z(1015),Math.PI/2,bedM);ob(82,896,343,1134);
for(const[a,b]of[[826,888],[1142,1204]]){rp('ven2',84,a,138,b,.1,.48,.012);bp('bronze',138,a+2,139,b-2,.285,.295);tlamp(X(110),.48,Z((a+b)/2));ob(84,a,140,b)}
quad('rugm',[X(200),.012,Z(1175)],[X(425)-X(200),0,0],[0,0,Z(862)-Z(1175)],.08,[0,0,1,1.4]);bp('rugm',200,862,425,1175,0,.012,'yY');
wardrobe(66,310,730,804,3);bp('fab',585,836,588,1096,.08,H,'Xy',.09);bp('bronze',584,878,585,880,.08,H,'XyY',.3);bp('led',585.5,1095.6,588,1096.6,.08,H,'X');bp('screen',580.5,900,585,1070,1.0,1.8,'X');slab('cala',556,868,588,1094,.5,.54,.05);bp('mirror',586.4,1098,587.6,1196,.78,2.2,'XyYzZ',.5);
slab('cala',524,1097,588,1197,.75,.78,.06);slab('ven2',527,1100,588,1194,.61,.75,.055);lathe('cream',X(498),Z(1148),[[.205,.02],[.21,.05],[.18,.24]],28,true);cyl('bronze',X(498),Z(1148),0,.02,.205,.205,28);cyl('bronze',X(498),Z(1148),.24,.26,.182,.182,28);lathe('rust',X(498),Z(1148),[[.18,.26],[.205,.29],[.205,.42],[.18,.455],[0,.465]],28,true);
[[552,1112,.1],[560,1124,.13],[570,1114,.09],[566,1180,.12]].forEach(([a,b,h],i)=>cyl(i%2?'bronze':'amber',X(a),Z(b),.78,.78+h,.022,.018,12));ob(528,1096,588,1200);ob(470,1120,528,1178);ob(552,876,588,1094);
drape('sheer',560,1212,250,1212,.02,H-.01,.028,.13);drape('drape',300,1204,236,1204,.02,H-.01,.036,.13);drape('drape',586,1204,540,1204,.02,H-.01,.036,.13);
light(X(120),2.5,Z(855),.35);for(const[a,b]of[[210,860],[420,860],[210,1160],[420,1160],[430,1010],[515,790]])down(a,b,.9);slot(400,770,520,786)}
// Phòng ngủ 2
room='bed2';bp('fab',601,1156,604,1210,0,H,'xy',.09);for(const[a,b]of[[944,998],[999.5,1088],[1089.5,1102],[1103.5,1154]])bp('suede',601,a,606,b,0,H,'xy',.09);bp('lth',601,944,603,1154,0,H,'xy',.2);bp('bronze',601,940,606.5,944,0,H,'xy',.2);bp('bronze',601,1154,606.5,1155.5,0,H,'xy',.3);
{at(X(607),0,Z(1049),Math.PI/2,bed2);ob(605,944,866,1155);
wardrobe(603,903,730,804,5);slab('cala',601,812,654,938,.75,.78,.05);bp('mirror',601.5,816,602.5,936,.85,2.2,'xyYzZ',.5);slab('cab',601,814,651,936,.63,.75,.045);for(const[a,b,h,m]of[[614,832,.13,'amber'],[620,842,.17,'glass'],[616,900,.1,'bronze'],[624,912,.12,'glass'],[614,918,.09,'ceram']])cyl(m,X(a),Z(b),.78,.78+h,.022,.018,12);for(const[pa,pb]of[[676,854],[694,896]]){lathe('rust',X(pa),Z(pb),[[0,.03],[.165,.03],[.175,.06],[.175,.39],[.15,.42],[0,.428]],24,true);cyl('bronze',X(pa),Z(pb),0,.03,.17)}ob(601,810,654,940);ob(664,850,716,902);
slab('ven2',604,1158,652,1206,.02,.4,.06);slab('trav',603,1157,653,1207,.4,.43,.062);for(const k of[-.035,.035])rod('bronze',[X(632)+k,H-.05,Z(1183)],[X(632)+k,k<0?1.32:1.6,Z(1183)],.0035,6);cyl('bronze',X(632),Z(1183),H-.05,H-.002,.04);rod('bronze',[X(632)-.035,1.32,Z(1183)],[X(632),1.32,Z(1183)],.0035);lathe('bronze',X(632)+.035,Z(1183),[[0,1.55],[.03,1.56],[.03,1.6],[0,1.61]],14,true);ball('lamp',X(632),1.25,Z(1183),.065,16);light(X(632),1.25,Z(1183),.35,0);ob(604,1158,654,1208);
quad('rugw',[X(720),.012,Z(1206)],[X(945)-X(720),0,0],[0,0,Z(896)-Z(1206)],.08,[0,0,1,1.4]);bp('rugw',720,896,945,1206,0,.012,'yY');
// bàn học: vách phẳng, kệ gọn
bp('ven',1053,944,1057,1200,.0,H,'Xy',.12);bp('fabl',1018,940,1057,944,0,H,'Xy');bp('led',1050,944,1052.5,945.5,.08,H-.02,'X');bp('fabl',1018,940,1057,1200,2.36,H,'XY');strip(X(1040),.5,Z(950),X(1040),2.3,Z(950),4,.7);rp('fabl',988,944,1053,1202,.735,.77,.008);for(let i=0;i<3;i++)bp('fabl',992,948+i*84.3,1053,948+(i+1)*84.3-1,.6,.73);
for(const y of[1.33,1.69,2.05]){bp('fabl',1022,946,1053,1200,y,y+.028);bp('blackm',1021,946,1023,1200,y-.008,y+.004)}for(const[z,y]of[[1022,1.358],[1120,1.358],[1022,1.718],[1120,1.718]])bp('fabl',1024,z,1053,z+3,y,y+.332,'yY');strip(X(1038),1.31,Z(960),X(1038),1.31,Z(1190),4,.45);bp('led',1050,948,1052,1196,1.318,1.33);
[[985,1.358,7],[1027,1.358,4],[1126,1.358,7],[1000,1.718,4],[1127,1.718,8],[1040,1.718,3]].forEach(([z,y,n],k)=>{for(let i=0;i<n;i++)bp(['book','book','linen','bookd','book'][(i+k)%5],1030,z+i*5,1050,z+i*5+4.4,y,y+.2+.02*((i*3+k)%4))});for(const[z,y]of[[1075,1.358],[1090,2.078]])rb('cream',X(1038),y+.08,Z(z),.1,.16,.26,.02);lathe('bronze',X(1038),Z(1180),[[.03,1.718],[.06,1.77],[.05,1.87],[.02,1.91],[0,1.91]],14,true);lathe('ceram',X(1038),Z(965),[[.03,2.078],[.06,2.14],[.05,2.24],[.03,2.27],[0,2.26]],14,true);
{const vx=X(1030),vz=Z(960);lathe('grey',vx,vz,[[.05,.77],[.06,.8],[.055,.88],[.03,.92],[.033,.95],[0,.945]],16,true);for(let i=0;i<18;i++){const a=i*2.4,k=.02+.05*(i%4)/3;rod('leaf',[vx,.94,vz],[vx+Math.cos(a)*k,1.02+.013*i,vz+Math.sin(a)*k],.002,4);ball('leaf',vx+Math.cos(a)*k,1.02+.013*i,vz+Math.sin(a)*k,.011,5)}}
cyl('bronze',X(1036),Z(1180),.77,.785,.06);rod('bronze',[X(1036),.78,Z(1180)],[X(1036),1.15,Z(1180)],.007);rod('bronze',[X(1036),1.15,Z(1180)],[X(1018),1.2,Z(1160)],.006);at(X(1016),1.17,Z(1158),.7,()=>lathe('cream',0,0,[[.065,-.07],[.035,.06],[0,.06]],16),.5);light(X(1012),1.1,Z(1152),.3);bp('book',1002,1080,1024,1110,.77,.79);
at(X(972),0,Z(1105),Math.PI/2,()=>{rb('rust',0,.44,0,.5,.1,.5,.045);shell('rust',.29,.25,.46,s=>.66+.16*Math.sin(Math.PI*s));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])rod('alu',[a*.17,.4,b*.17],[a*.25,0,b*.25],.013)});ob(988,944,1057,1202);ob(942,1072,988,1140);
drape('sheer',1055,1212,660,1212,.02,H-.01,.028,.13);drape('drape',724,1205,660,1205,.02,H-.01,.034,.13);drape('drape',1052,1207,1006,1207,.02,H-.01,.03,.13);
quad('art3',[X(1055.6),1.15,Z(840)],[0,0,Z(906)-Z(840)],[0,0,0]);at(X(1056.5),1.2,Z(906),0,()=>{quad('art3',[-.012,0,-.52],[0,0,.5],[0,.7,0],.2,[1,0,0,1])});for(const[a,b]of[[720,860],[900,860],[720,1170],[900,1170],[900,1010],[985,790]])down(a,b,.9);slot(870,770,990,786)}
// Phòng ngủ 3
room='bed3';bp('fab',1150,1207,1519,1210,0,H,'Zy',.09);for(const x of[1228,1262])bp('blackm',x,1206.8,x+.8,1207.2,0,H,'Zy',.3);bp('bronze',1240,1206.4,1250,1207.2,0,H,'Zy',.3);bp('bronze',1440,1206.6,1441.6,1207.2,0,H,'Zy',.3);
rb('blushv',(X(1146)+X(1304))/2,.49,Z(1199),X(1304)-X(1146),.96,.12,.055);rb('blushv',(X(1304)+X(1466))/2,.49,Z(1199),X(1466)-X(1304),.96,.12,.055);
{at(X(1341),0,Z(1193),Math.PI,bed3);ob(1236,944,1446,1206);
// tủ áo trắng: cánh pano bo góc, tay nắm lượn sóng, nẹp hồng phía trên, hốc kệ có đèn
{const Fx=1141,wave=(h,w,n,k)=>{const P=[[k*.0,-h/2],[k*.0,h/2]];for(let i=0;i<=n*8;i++){const t=i/(n*8);P.push([k*(w-.012+.012*Math.cos(t*n*Math.PI*2)),h/2-h*t])}return P};
slab('white',1072,962,1140,1160,.05,2.33,.13,'yY');slab('blackm',1072,964,1137,1160,0,.05,.12,'yY');slab('blush',1072,962,1138,1212,2.33,H,.13,'y');for(let i=0;i<34;i++)bp('blushv',1138,980+i*6.8,1140.4,980+i*6.8+4.4,2.34,H,'xY',.3);bp('white',1072,1158,1140,1160,.05,2.33,'yY');bp('white',1072,1160,1076,1211,.05,2.33,'xyY');bp('white',1076,1207,1140,1211,.05,2.33,'yYZ');bp('white',1076,1160,1140,1207,.05,.95,'xzZy');bp('white',1076,1160,1140,1207,2.15,2.33,'xzZ');for(const y of[1.35,1.75])bp('white',1076,1160,1136,1207,y,y+.018,'xzZ');bp('led',1077,1162,1078.5,1163.5,.97,2.13);light(X(1112),2.1,Z(1184),.5,0);light(X(1112),1.3,Z(1184),.25,0);for(let i=0;i<5;i++)bp(['book','blush','bookd','book','burg'][i],1100,1172+i*4,1120,1175.4+i*4,1.368,1.55+.02*(i%3));ball('ceram',X(1112),1.02,Z(1184),.06,12);ball('blush',X(1112),1.82,Z(1182),.05,12);
[985,1046,1107].forEach((z,i)=>{at(X(1140),1.19,Z(z+25),Math.PI/2,()=>{prism('white',rr(.47,2.12,.1),0,.004,'y',.12);prism('white',rr(.4,2.0,.12),.004,.009,'y',.12)},Math.PI/2);if(i)bp('grey',1140,z-3.6,1140.3,z-3,.06,2.32,'x')});
for(const[z,k]of[[1043,1],[1043.8,-1]])at(X(1141.3),1.2,Z(z),Math.PI/2,()=>prism('blushv',wave(.62,.075,6,k),0,.03,'y',.05),Math.PI/2);at(X(1141.3),1.2,Z(1104.5),Math.PI/2,()=>prism('blushv',wave(.62,.075,6,1),0,.03,'y',.05),Math.PI/2);
// gương viền lượn sóng
at(X(1070.3),1.3,Z(898),Math.PI/2,()=>{const P=[],W=.24,L=.68,n=10;for(let i=0;i<=n*6;i++){const t=i/(n*6);P.push([W+.014*Math.cos(t*n*Math.PI*2),-L+2*L*t])}for(let i=0;i<=n*6;i++){const t=i/(n*6);P.push([-W-.014*Math.cos(t*n*Math.PI*2),L-2*L*t])}prism('blushv',P,0,.02,'y',.09);quad('mirror',[-.19,.022,.62],[.38,0,0],[0,0,-1.24],.5)},Math.PI/2)}ob(1070,960,1148,1212);
slab('white',1172,1140,1230,1192,.0,.44,.06);for(let i=0;i<10;i++)bp('white',1176+i*5.2,1137.4,1179.2+i*5.2,1140.5,.03,.41);slab('cala',1170,1137,1232,1194,.44,.465,.065);lathe('smoke',X(1200),Z(1166),[[.05,.466],[.06,.48],[.055,.52],[.05,.53]],16,true);for(let i=0;i<9;i++){const a=i*2.4;ball('burg',X(1200)+Math.cos(a)*.05,.57+.02*(i%3),Z(1166)+Math.sin(a)*.05,.02,7)}ob(1170,1136,1232,1206);
cyl('trav',X(1484),Z(1172),.44,.465,.23,.23,28);lathe('white',X(1484),Z(1172),[[.15,0],[.155,.02],[.09,.2],[.085,.3],[.13,.44]],24,true);lathe('ceram',X(1484),Z(1172),[[.055,.465],[.058,.5],[.05,.6],[.02,.64],[.015,.67]],20,true);lathe('white',X(1484),Z(1172),[[.13,.66],[.12,.685],[.05,.71],[0,.715]],24,true);lathe('lamp',X(1484),Z(1172),[[0,.661],[.125,.661]],20);light(X(1484),.64,Z(1172),.35);ob(1454,1142,1516,1204);
quad('ruga',[X(1180),.012,Z(1130)],[X(1502)-X(1180),0,0],[0,0,Z(850)-Z(1130)],.08,[0,0,1.2,1]);bp('ruga',1180,850,1502,1130,0,.012,'yY');
bp('bronze',1406,1205.4,1481,1206.8,1.24,2.08,'Z');quad('linen',[X(1480),1.25,Z(1205.2)],[X(1407)-X(1480),0,0],[0,.82,0],.2);quad('art2',[X(1470),1.4,Z(1204.9)],[X(1417)-X(1470),0,0],[0,.56,0],.2,[.05,.2,.6,.8]);
rp('cala',1236,731,1510,796,.735,.765,.012);for(let i=0;i<5;i++){const a=1238+[0,28,95,162,229][i],b=1238+[27,94,161,228,270][i],w=(b-a)*S,q=.055;at(X((a+b)/2),.655,Z(792),0,()=>{const P=[[-w/2,-.08],[w/2,-.08]];for(let k=0;k<=5;k++){const t=k/5*Math.PI/2;P.push([w/2-q+q*Math.cos(t),.08-q+q*Math.sin(t)])}for(let k=0;k<=5;k++){const t=Math.PI/2+k/5*Math.PI/2;P.push([-w/2+q+q*Math.cos(t),.08-q+q*Math.sin(t)])}prism('blush',P,0,.018,'y',.12)},Math.PI/2)}bp('blush',1240,732,1506,791,.6,.735,'zyY');bp('suede',1252,736,1266,786,0,.6,'y');bp('suede',1480,736,1494,786,0,.6,'y');
for(const[a,b,y]of[[1290,1430,1.3],[1290,1430,1.72]]){at(X((a+b)/2),y+.09,Z(730.4),0,()=>prism('blush',rr(1.2,.27,.134),0,.02,'y',.12),Math.PI/2);slab('white',a,731,b,757,y-.03,y,.05)}for(let i=0;i<7;i++)bp(['book','blush','bookd','book'][i%4],1310+i*6,738,1315+i*6,750,1.3,1.47+.03*(i%3));ball('greyl',X(1400),1.365,Z(745),.065,14);ball('greyl',X(1400),1.465,Z(745),.045,12);for(const e of[-1,1])rod('greyl',[X(1400)+e*.018,1.49,Z(745)],[X(1400)+e*.028,1.59,Z(745)],.013,8);lathe('ceram',X(1310),Z(743),[[.03,1.72],[.05,1.77],[.02,1.86],[0,1.86]],14,true);rb('blackm',X(1395),1.79,Z(745),.22,.13,.09,.02);rod('burg',[X(1395)-.09,1.86,Z(745)],[X(1395)+.09,1.86,Z(745)],.01,8);
lathe('bookd',X(1262),Z(752),[[.035,.765],[.055,.82],[.03,.93],[0,.92]],14,true);for(let i=0;i<9;i++){const a=i*2.4,r=.04+.03*(i%3);rod('green',[X(1262),.93,Z(752)],[X(1262)+Math.cos(a)*r,1.06+.03*(i%3),Z(752)+Math.sin(a)*r],.0025,4);ball('leaf',X(1262)+Math.cos(a)*r,1.06+.03*(i%3),Z(752)+Math.sin(a)*r,.02,6)}
at(X(1400),0,Z(822),Math.PI,()=>{rb('blushv',0,.44,0,.5,.1,.5,.045);shell('blushv',.29,.25,.46,s=>.66+.16*Math.sin(Math.PI*s));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])rod('alu',[a*.17,.4,b*.17],[a*.25,0,b*.25],.013)});cyl('bronze',X(1480),Z(764),.765,.78,.06);rod('blackm',[X(1480),.78,Z(764)],[X(1480),1.12,Z(764)],.007);rod('bronze',[X(1480),1.12,Z(764)],[X(1462),1.15,Z(768)],.006);at(X(1458),1.13,Z(769),-.4,()=>lathe('bronze',0,0,[[.06,-.08],[.035,.05],[0,.05]],18),.5);light(X(1456),1.06,Z(772),.3);ob(1236,730,1512,796);ob(1366,796,1434,858);
drape('sheer',1526,800,1526,1000,.02,H-.01,.02,.11);drape('drape',1521,735,1521,800,.02+.78,H-.01,.026,.12);drape('drape',1518,985,1518,1080,.02,H-.01,.03,.12);
for(const[a,b]of[[1200,900],[1400,900],[1200,1120],[1470,1120],[1290,790],[1130,860]])down(a,b,.9);slot(1130,760,1240,776)}
// ---------- phòng vệ sinh ----------
const LED=.35,SPOT=.95,FILL=.34;
function bath(rm,o){room=rm;const z=p=>p+o,e=rm=='wc2'?-7:0; // o: dời theo trục z
 const wz=z(76);
 bp('chrome',179,z(133),181,z(135),0,2.1);bp('glass',179.5,z(133),180.5,z(200),.01,2.1,'xyYzZ',1);bp('glass',179.5,z(133),180.5,z(200),.01,2.1,'XyYzZ',1);bp('chrome',179,z(133),181,rm=='wc2'?717:255,2.1,2.125);
  for(const[a,b,c]of[[[X(120),.95,Z(z(137))],[X(120),2.15,Z(z(137))],.011],[[X(120),2.15,Z(z(137))],[X(120),2.15,Z(z(172))],.011]])rod('chrome',a,b,c);lathe('chrome',X(120),Z(z(172)),[[0,2.12],[.12,2.12],[.12,2.135],[.02,2.145],[0,2.145]],28);rp('chrome',102,z(133),138,z(140),.98,1.03,.015);rod('chrome',[X(136),1.0,Z(z(141))],[X(136),1.62,Z(z(141))],.006);rod('chrome',[X(136),1.6,Z(z(141))],[X(136),1.68,Z(z(148))],.018);
 // bồn cầu
 const c=249;rp('ceram',c-22,wz+1,c+22,wz+24,.36,.8,.03);rp('ceram',c-23,wz,c+23,wz+25,.79,.83,.015);at(X(c),0,Z(wz+50),0,()=>{lathe('ceram',0,0,[[0,0],[.12,0],[.13,.1],[.17,.33],[.185,.38],[0,.385]],26,true,1,1.32);lathe('ceram',0,0,[[0,.385],[.185,.387],[.19,.4],[.18,.415],[0,.42]],26,true,1,1.32)});rp('ceram',c-14,wz+4,c+14,wz+45,.0,.37,.04);
 // bàn đá, chậu bán âm, không tủ
 // bàn đá trắng có diềm trước, chậu chữ nhật bán âm nhô ra mép
 const f=wz+50,bx=X(371),bz=Z(wz+34);for(const[a,b]of[[307,335.5],[406.5,436]])bp('kst',a,wz,b,f,.79,.81,'',.08);bp('kst',335.5,wz,406.5,wz+6,.79,.81,'xX',.08);for(const[a,b]of[[307,336.5],[405.5,436]])bp('kst',a,f-2.4,b,f,.555,.79,'Y',.07);bp('kst',336.5,f-2.4,405.5,f,.555,.64,'xX',.07);bp('kst',307,wz,309.4,f-2.4,.555,.79,'zZY',.08);
 at(bx,0,bz,0,()=>{loft('ceram',[[0.02,.02,.009,.625,.02],[.46,.38,.05,.625,.02],[.52,.44,.06,.65,.01],[.565,.485,.055,.8,0],[.57,.49,.05,.845,0],[.56,.48,.046,.855,0],[.5,.36,.045,.853,.04],[.475,.335,.05,.835,.04],[.4,.27,.06,.735,.03],[.3,.19,.06,.715,.03],[.02,.02,.009,.712,.03]]);
 lathe('chrome',0,.03,[[0,.716],[.022,.716],[.022,.719],[0,.72]],16);lathe('chrome',0,-.12,[[.012,.79],[.012,.8],[0,.8]],12);
 // vòi một tay gạt
 lathe('chrome',0,-.19,[[.03,.854],[.03,.862],[.024,.87],[.023,.965],[0,.97]],22);at(0,.925,-.19,0,()=>rb('chrome',0,0,.07,.034,.03,.14,.012),.18);rod('chrome',[0,.912,-.065],[0,.89,-.065],.011,12);at(0,.985,-.19,0,()=>rb('chrome',0,.004,.03,.036,.018,.1,.008),-.25)});
 bp('mirror',310,wz+1,434,wz+2,1.05,2.05,'xXyYz',.5);bp('alu',309.4,wz,434.6,wz+1,1.045,2.055,'z');strip(X(320),2.12,Z(wz+10),X(425),2.12,Z(wz+10),4,LED);bp('led',312,wz,432,wz+1.5,2.075,2.09,'z');
 lathe('blackm',X(420),Z(wz+20),[[.028,.81],[.03,.92],[.01,.94],[0,.94]],14);rod('chrome',[X(205),.98,Z(wz+3)],[X(205),1.05,Z(wz+7)],.008);cyl('ceram',X(208),Z(wz+8),.86,.96,.05,.05,16);rod('chrome',[X(292),.55,Z(wz+4)],[X(292),.8,Z(wz+5)],.007);rod('chrome',[X(292),.78,Z(wz+4)],[X(292),.84,Z(wz+11)],.015);
 bp('linen',181.5,z(160),184,z(186),.75,1.35);
 top=true;bp('trim',300,z(180),328,z(196),H-.012,H,'Y');top=false;for(const[a,b,i]of[[334,wz+25,1],[408,wz+25,1],[249,wz+24,.9],[120,z(160),.8],[205,z(226),.75],[300,z(228),.75]])spot(a,b,i*SPOT);down(300,z(150),FILL);
 ob(64,wz,436,wz+58);ob(222,wz,276,wz+82);ob(307,wz,436,wz+66);ob(176,z(133),184,z(200))}
bath('wc1',0);bath('wc2',436);
// ---------- logia ----------
room='logia';bp('wcfl',1542,76,1561,717,0,.18,'y',.09); // gờ bao ốp cùng gạch lát sàn
{const xa=X(1549),xb=X(1553),y0=.18,yt=1.4,zs=Z(76),ze=Z(563);box('rail',X(1546.5),yt-.045,zs,X(1555.5),yt,ze);box('rail',xa,.27,zs,xb,.305,ze);box('rail',xa,yt-.17,zs,xb,yt-.14,ze);
 const n=44,w=(ze-zs)/n;for(let i=0;i<=n;i++){const z=Math.min(ze-.02,Math.max(zs+.02,zs+i*w)),p=i%11==0,h=p?.02:.008;box('rail',p?X(1548):X(1551)-.008,p?y0:.305,z-h,p?X(1554):X(1551)+.008,p?yt-.045:yt-.17,z+h,'yY')}
 for(let i=0;i<4;i++)box('rail',X(1546.5),y0,zs+.02+i*(ze-zs-.04)/3-.05,X(1555.5),y0+.008,zs+.02+i*(ze-zs-.04)/3+.05,'y')}
for(let i=0;i<8;i++)bp('alu',1545,566+i*19.4,1558,573+i*19.4,.18,H);bp('extg',1542,76,1561,717,H-.25,H,'Y');ob(1542,60,1570,717);
rp('white',1410,636,1486,712,.02,.87,.02);cyl('alu',X(1448),Z(634.5),.4,.4,.2);at(X(1448),.45,Z(636),0,()=>{lathe('alu',0,0,[[.2,0],[.2,.02],[.15,.025],[0,.01]],28)},-Math.PI/2);bp('white',1408,632,1490,714,1.35,2.05);bp('white',1496,592,1540,714,0,2.05);ob(1406,590,1542,717);
rod('steel',[X(1440),2.35,Z(330)],[X(1440),2.35,Z(560)],.012);rod('steel',[X(1490),2.35,Z(330)],[X(1490),2.35,Z(560)],.012);for(const x of[1440,1490])for(const z of[350,540])rod('steel',[X(x),2.35,Z(z)],[X(x),H,Z(z)],.005,5);
lathe('blackm',X(1475),Z(150),[[0,0],[.15,0],[.19,.36],[.17,.36],[.15,.32],[0,.32]],20);for(let i=0;i<26;i++){const a=i*2.4;at(X(1475)+Math.cos(a)*.07,.42+(i%6)*.09,Z(150)+Math.sin(a)*.07,-a,()=>{for(const s of[false,true])sheet('green',4,2,(u,t)=>[u*.3,.12*u-.22*u*u,(t*2-1)*.04*Math.sin(Math.PI*Math.min(1,u*.9+.06))],1,1,s)})}ob(1450,125,1500,175);
for(const[a,b]of[[1474,250],[1474,480]])down(a,b,.7);
// sàn ngoài, chỉ để nhìn từ trên
room='ext';bp('cap',30,16,1569,1256,-.2,-.02,'y',1.2);

// thống nhất chiều mặt tam giác với pháp tuyến
for(const k of order){const g=G[k],P=g.pos,N=g.nrm,I=g.idx;for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]],n=cross(u,v);
 if(n[0]*(N[a]+N[b]+N[c])+n[1]*(N[a+1]+N[b+1]+N[c+1])+n[2]*(N[a+2]+N[b+2]+N[c+2])<-1e-12){const q=I[t+1];I[t+1]=I[t+2];I[t+2]=q;out0.f++}}}
const wallsObst=W.map(w=>w.slice());
const out={flips:out0.f,S,H,X,Z,OX,OZ,M,groups:order.map(k=>G[k]).filter(g=>g.pos.length),lights,obst,walls:wallsObst,doors,rooms:RR};
if(typeof module!='undefined')module.exports=out;else root.APT=out;
})(typeof window!='undefined'?window:globalThis);

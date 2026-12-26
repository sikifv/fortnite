// Les matières du sol vues du dessus, fabriquées élément par élément (brins, cailloux, dalles). Tout se répète sans couture.
// sorties : couleur (3 floats), normale (2) et hauteur (1). gcc -O3 -shared -fPIC
#include <math.h>
#include <stdlib.h>
#include <string.h>
#define N 1024
#define M (N-1)
typedef float F; static unsigned long long s=1; static F al(){s^=s<<13;s^=s>>7;s^=s<<17;return (F)((s>>11)*(1.0/9007199254740992.0));} static F en(F a,F b){return a+(b-a)*al();}
static F Z[N*N],C[N*N][3],NX[N*N],NY[N*N];
static F hs(int x,int y,int g){unsigned h=x*374761393u+y*668265263u+g*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static F br(F x,F y,int p,int g){F u=x*p/N,v=y*p/N;int i=floorf(u),j=floorf(v);F a=u-i,b=v-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);i=((i%p)+p)%p;j=((j%p)+p)%p;int i1=(i+1)%p,j1=(j+1)%p;return ((hs(i,j,g)*(1-a)+hs(i1,j,g)*a)*(1-b)+(hs(i,j1,g)*(1-a)+hs(i1,j1,g)*a)*b)*2-1;}
static F fbm(F x,F y,int p,int o,int g){F t=0,a=.5;for(int i=0;i<o;i++){t+=a*br(x,y,p,g+i);p*=2;a*=.5;}return t;}
static void met(int x,int y,F z,F r,F g,F b,F nx,F ny){int i=(y&M)*N+(x&M);if(z>Z[i]){Z[i]=z;C[i][0]=r;C[i][1]=g;C[i][2]=b;NX[i]=nx;NY[i]=ny;}}
static void pentes(F k){for(int y=0;y<N;y++)for(int x=0;x<N;x++){int i=y*N+x;NX[i]=(Z[y*N+((x-1)&M)]-Z[y*N+((x+1)&M)])*k;NY[i]=(Z[((y-1)&M)*N+x]-Z[((y+1)&M)*N+x])*k;}}
static void flou(F*A,int r){static F B[N*N];for(int p=0;p<2;p++){for(int y=0;y<N;y++){F t=0;for(int k=-r;k<=r;k++)t+=A[y*N+(k&M)];for(int x=0;x<N;x++){B[y*N+x]=t/(2*r+1);t+=A[y*N+((x+r+1)&M)]-A[y*N+((x-r)&M)];}}for(int x=0;x<N;x++){F t=0;for(int k=-r;k<=r;k++)t+=B[(k&M)*N+x];for(int y=0;y<N;y++){A[y*N+x]=t/(2*r+1);t+=B[((y+r+1)&M)*N+x]-B[((y-r)&M)*N+x];}}}}
static void ombre(F k,int r){static F H[N*N];memcpy(H,Z,sizeof H);flou(H,r);for(int i=0;i<N*N;i++){F o=1+k*(Z[i]-H[i]);o=o<.35f?.35f:o>1.35f?1.35f:o;for(int c=0;c<3;c++)C[i][c]*=o;}}
static void brin(F x,F y,F a,F L,F w,F z0,F z1,F r,F g,F b,F cour){F px=x,py=y;int n=L*1.6f;for(int i=0;i<n;i++){F t=(F)i/n;a+=cour/n;px+=cosf(a)*L/n;py+=sinf(a)*L/n;F ww=w*(t<.15f?.6f+t*2.7f:1-powf((t-.15f)/.85f,2.2f));F z=z0+(z1-z0)*sinf(t*1.9f);F cx=-sinf(a),cy=cosf(a);for(F u=-ww;u<=ww;u+=.55f){F q=ww>.1f?u/ww:0,l=.42f+.72f*t+.10f*(1-fabsf(q));if(fabsf(q)<.22f)l*=1.10f;met(floorf(px+cx*u),floorf(py+cy*u),z-.02f*fabsf(q),r*l,g*l,b*l,cx*q*.75f+cosf(a)*(.55f-t)*.5f,cy*q*.75f+sinf(a)*(.55f-t)*.5f);}}}
static void caillou(F x,F y,F r,F z0,F ht,F e,F rot,F cr,F cg,F cb){int R=r*1.4f+2;F co=cosf(rot),si=sinf(rot);F pa[5][3];for(int k=0;k<5;k++){F a=k*1.2566f+en(-.4f,.4f);pa[k][0]=cosf(a);pa[k][1]=sinf(a);pa[k][2]=en(.55f,.85f);}F tn=en(.8f,1.2f);for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){F u=(i*co+j*si)/r,v=(-i*si+j*co)/(r*e),d=u*u+v*v;if(d>=1)continue;F h=sqrtf(1-d);for(int k=0;k<5;k++){F m=1.35f*(1-(u*pa[k][0]+v*pa[k][1])/pa[k][2]*.72f);if(m<h)h=m;}if(h<0)continue;F l=tn*(.86f+.14f*h)*(1+.10f*br(x+i,y+j,128,91));met(floorf(x+i),floorf(y+j),z0+h*ht,cr*l,cg*l,cb*l,0,0);}}
static F vx[4000],vy[4000],va[4000],vb[4000],vt[4000];static void cel(int n){for(int i=0;i<n;i++){vx[i]=al()*N;vy[i]=al()*N;va[i]=en(-1,1);vb[i]=en(-1,1);vt[i]=en(-1,1);}}
static int voro(F x,F y,int n,F*d1,F*d2,F*ox,F*oy){F a=1e9,b=1e9;int q=0;for(int i=0;i<n;i++){F dx=x-vx[i],dy=y-vy[i];dx-=N*roundf(dx/N);dy-=N*roundf(dy/N);F d=dx*dx+dy*dy;if(d<a){b=a;a=d;q=i;*ox=dx;*oy=dy;}else if(d<b)b=d;}*d1=sqrtf(a);*d2=sqrtf(b);return q;}
void matiere(int k,F*col,F*nor){s=88172645463325252ULL+k*7919;for(int i=0;i<N*N;i++){Z[i]=-9;C[i][0]=C[i][1]=C[i][2]=0;NX[i]=NY[i]=0;}
 if(k==0){ // herbe : 5 m de côté
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){F t=.5f+.5f*fbm(x,y,16,4,3);met(x,y,-1,.13f+.05f*t,.15f+.06f*t,.05f,0,0);}
  for(int i=0;i<100000;i++){F x=al()*N,y=al()*N,m=fbm(x,y,5,3,11),e=fbm(x,y,14,2,31);F a=br(x,y,4,7)*2.6f+en(-1.5f,1.5f),L=en(20,46)*(1+.35f*m),t=en(-1,1);F r=.41f+.12f*t+.14f*m+.05f*e,g=.62f+.07f*t+.05f*m,b=.17f+.05f*t;if(al()<.035f){r=.72f;g=.66f;b=.34f;}F z=en(-.5f,.25f)+e*.25f;brin(x,y,a,L,en(1.1f,2.3f),z,z+en(.35f,.95f),r,g,b,en(-.9f,.9f));}
  for(int i=0;i<900;i++){F x=al()*N,y=al()*N;if(fbm(x,y,6,2,55)<.10f)continue;F a0=al()*6.28f,r=en(3.2f,5.6f),z=en(.5f,.95f),l=en(.75f,1.05f);for(int q=0;q<3;q++){F a=a0+q*2.094f,cx=x+cosf(a)*r*.95f,cy=y+sinf(a)*r*.95f;for(F j=-r;j<=r;j+=.7f)for(F u=-r;u<=r;u+=.7f){F d=(u*u+j*j)/(r*r);if(d>1)continue;F w=l*(d>.35f&&d<.55f?1.22f:.95f);met(floorf(cx+u),floorf(cy+j),z-d*.08f,.25f*w,.55f*w,.20f*w,u/r*.45f,j/r*.45f);}}}
  ombre(.55f,7);}
 if(k==1){ // neige : 8 m
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){F wx=x+26*fbm(x,y,4,3,5),wy=y+26*fbm(x,y,4,3,9);F v=br(wx,wy*1.f,7,21),h=fbm(wx,wy,3,4,2)*30+fbm(wx*1.f,wy,9,3,21)*9+0*v+fbm(x,y,24,4,33)*2.6f+fbm(x,y,170,2,44)*.8f;Z[y*N+x]=h;F q=1+.035f*fbm(x,y,6,4,61);C[y*N+x][0]=.90f*q;C[y*N+x][1]=.93f*q;C[y*N+x][2]=q;}
  for(int i=0;i<520;i++){F x=al()*N,y=al()*N,r=en(2,9);for(int j=-20;j<=20;j++)for(int u=-20;u<=20;u++){F d=(u*u+j*j)/(r*r);if(d>4)continue;Z[(((int)y+j)&M)*N+(((int)x+u)&M)]+=2.0f*expf(-d*1.6f)*(i&1?1:-.8f);}}
  pentes(.15f);for(int i=0;i<N*N;i++){F e=al();if(e>.9985f)for(int c=0;c<3;c++)C[i][c]*=1.35f;}ombre(.035f,12);}
 if(k==2){ // sable : 6 m
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){F w=fbm(x,y,3,3,5)*62+fbm(x,y,9,2,8)*16,p=((y+w)/N*26+x*2.f/N);p-=floorf(p);F on=p<.66f?p/.66f:1-(p-.66f)/.34f;on=on*on*(3-2*on);F am=.55f+.45f*fbm(x,y,5,2,14);F h=on*5.2f*am+fbm(x,y,6,4,20)*6+(hs(x,y,3)-.5f)*1.1f;Z[y*N+x]=h;F q=.93f+.07f*on+.05f*fbm(x,y,10,4,40)+(hs(x,y,9)-.5f)*.11f;C[y*N+x][0]=q;C[y*N+x][1]=q*.99f;C[y*N+x][2]=q*.97f;}
  for(int i=0;i<700;i++){F r=en(1.5f,5)*(al()<.06f?2.4f:1),l=en(.55f,.95f);int x=al()*N,y=al()*N;caillou(x,y,r,Z[y*N+x]-1,r*.9f+1.4f,en(.6f,1),al()*6,l,l*.96f,l*.9f);}
  pentes(.17f);ombre(.05f,9);}
 if(k==3||k==6){ // terre, et terre labourée : 5 m
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){F h=fbm(x+30*fbm(x,y,4,2,3),y,7,6,2)*13+fbm(x,y,64,3,70)*4;F q=.92f+.22f*fbm(x,y,5,5,17)+.12f*fbm(x,y,90,2,29);if(k==6){F p=(x+fbm(x,y,4,2,8)*18)/N*6;p-=floorf(p);F o=.5f-.5f*cosf(p*6.2832f);h=h*.8f+o*30;q*=.72f+.40f*o;}Z[y*N+x]=h;C[y*N+x][0]=q;C[y*N+x][1]=q*.97f;C[y*N+x][2]=q*.93f;}
  int n=k==6?1500:5200;for(int i=0;i<n;i++){F u=al(),r=1.6f+5.5f*powf(u,4)+(al()<.010f?en(8,17):0),l=en(.75f,1.35f);int x=al()*N,y=al()*N;if(fbm(x,y,6,3,88)<-.12f&&r<8)continue;F gr=al()<.55f?1:0;caillou(x,y,r,Z[y*N+x]-r*.25f,r*1.0f+1.5f,en(.62f,1),al()*6.28f,l*(gr?1.10f:.95f),l*(gr?1.12f:.90f),l*(gr?1.2f:.85f));}
  for(int i=0;i<(k==6?260:420);i++){F x=al()*N,y=al()*N;int ix=x,iy=y;F z=Z[(iy&M)*N+(ix&M)];brin(x,y,al()*6.28f,en(10,30),en(.8f,1.4f),z+1,z+en(3,7),1.05f,1.0f,.8f,en(-1,1));}
  pentes(.13f);ombre(.05f,8);}
 if(k==4){ // roche : de grands pans taillés, biseautés, avec du grain ; les fissures sont rares et fines
  static F H2[N*N];cel(15);for(int y=0;y<N;y++)for(int x=0;x<N;x++){F wx=x+46*fbm(x,y,4,3,4),wy=y+46*fbm(x,y,4,3,7),a,b,ox,oy;int q=voro(wx,wy,15,&a,&b,&ox,&oy);F e=b-a,bi=1-expf(-e*e/620.f);H2[y*N+x]=(ox*va[q]+oy*vb[q])*.34f+vt[q]*20-(1-bi)*11;F l=1+.07f*vt[q];C[y*N+x][0]=l;C[y*N+x][1]=l;C[y*N+x][2]=l;}
  cel(64);for(int y=0;y<N;y++)for(int x=0;x<N;x++){int i=y*N+x;F wx=x+26*fbm(x,y,7,3,14),wy=y+26*fbm(x,y,7,3,17),a,b,ox,oy;int q=voro(wx,wy,64,&a,&b,&ox,&oy);F e=b-a,bi=1-expf(-e*e/240.f),pre=fbm(x,y,3,2,91)>-.12f?1:.25f;F fi=fabsf(fbm(x+70*fbm(x,y,3,3,41),y+20*fbm(x,y,3,3,43),4,5,45));F h=H2[i]+((ox*va[q]+oy*vb[q])*.20f+vt[q]*5.f-(1-bi)*4.5f)*pre+fbm(x,y,14,6,50)*13+fbm(x,y,120,3,60)*2.6f-(fi<.012f?5*(1-fi/.012f):0);Z[i]=h;F l=1+.05f*vt[q]*pre+.17f*fbm(x,y,5,6,31)+.09f*fbm(x,y,170,2,37),li=fbm(x,y,4,4,83);C[i][0]*=l*(1+.05f*li);C[i][1]*=l;C[i][2]*=l*(1-.06f*li);}
  flou(Z,1);pentes(.095f);ombre(.012f,18);}
 if(k==5){ // dalles de béton : 10 m, 4 par 4
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){int c=256;F u=x%c,v=y%c;int a=x/c,b=y/c;F j=fminf(fminf(u,c-u),fminf(v,c-v))+2.2f*fbm(x,y,60,3,4);F jo=1-expf(-powf(fmaxf(j,0)/3.2f,2)),t=hs(a,b,5)-.5f;F fi=fabsf(fbm(x+40*fbm(x,y,5,2,70),y,4,5,71));F f=fi<.005f&&hs(a,b,9)>.55f?0:1;F h=jo*8+t*2+fbm(x,y,40,4,20)*1.6f-(1-f)*4+(hs(x,y,2)-.5f)*.7f;Z[y*N+x]=h;F q=(.97f+t*.10f+.10f*fbm(x,y,6,5,33)+(hs(x,y,7)-.5f)*.07f)*(.55f+.45f*jo)*(f?1:.6f);C[y*N+x][0]=q;C[y*N+x][1]=q;C[y*N+x][2]=q*.99f;}
  pentes(.12f);ombre(.03f,6);}
 if(k==7){ // bitume : 6 m
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){Z[y*N+x]=fbm(x,y,8,4,3)*2.5f;F q=.80f+.16f*fbm(x,y,4,5,13);C[y*N+x][0]=q;C[y*N+x][1]=q;C[y*N+x][2]=q;}
  for(int i=0;i<52000;i++){F r=en(1.3f,3.2f),l=en(.72f,1.30f)*(al()<.04f?1.5f:1);int x=al()*N,y=al()*N;caillou(x,y,r,Z[y*N+x]*.3f-1,r*.55f+.6f,en(.7f,1),al()*6,l,l*.985f,l*.97f);}
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){F f=fabsf(fbm(x+60*fbm(x,y,4,3,61),y+60*fbm(x,y,4,3,62),3,5,63));if(f<.0035f){int i=y*N+x;Z[i]-=4;for(int c=0;c<3;c++)C[i][c]*=.45f;}}
  pentes(.16f);ombre(.05f,5);}
 F lo=1e9,hi=-1e9;for(int i=0;i<N*N;i++){if(Z[i]<lo)lo=Z[i];if(Z[i]>hi)hi=Z[i];}
 for(int i=0;i<N*N;i++){for(int c=0;c<3;c++)col[i*3+c]=C[i][c];nor[i*3]=NX[i];nor[i*3+1]=NY[i];nor[i*3+2]=(Z[i]-lo)/(hi-lo);}}

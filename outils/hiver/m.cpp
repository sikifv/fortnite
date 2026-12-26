// Montagnes d'hiver : chaque sommet a sa propre forme, posée sur une grille de hauteurs, puis dessinée en quelques tons francs
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <functional>
using namespace std; typedef float f; const int S=2; // points par unité
static uint32_t hs(int x,int y,int s){uint32_t h=x*374761393u+y*668265263u+s*2147483647u;h=(h^(h>>13))*1274126177u;return h^(h>>16);} static f v(int x,int y,int s){return (hs(x,y,s)&0xffffff)/16777215.f;}
static f no(f x,f y,int s){int i=floorf(x),j=floorf(y);f a=x-i,b=y-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);return (v(i,j,s)*(1-a)+v(i+1,j,s)*a)*(1-b)+(v(i,j+1,s)*(1-a)+v(i+1,j+1,s)*a)*b;}
static f fb(f x,f y,int s,int o){f r=0,a=.5,t=0;for(int i=0;i<o;i++){r+=a*no(x,y,s+i);t+=a;a*=.5;f X=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=X;}return r/t;}
static f rg(f x,f y,int s,int o){f r=0,a=.5,t=0,w=1;for(int i=0;i<o;i++){f n=1-fabsf(2*no(x,y,s+i)-1);n*=n;r+=a*n*w;w=min(1.f,n*1.7f);t+=a;a*=.52f;f X=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=X;}return r/t;}
struct Pic{f x,z,H,Rx,Rz,p;int n;f ph,am,lean;int s;}; // sommet : place, hauteur, étendue, raideur, nombre d'arêtes, amplitude des arêtes, dévers
static f cone(const Pic&q,f x,f z){f wx=(fb(x*.011f,z*.011f,q.s,4)-.5f)*52,wz=(fb(x*.011f,z*.011f,q.s+9,4)-.5f)*52,dx=(x+wx-q.x),dz=(z+wz-q.z);dx/=q.Rx*(dx>0?1+q.lean:1-q.lean);dz/=q.Rz;f r=sqrtf(dx*dx+dz*dz),a=atan2f(dz,dx);f ar=fabsf(sinf((a+q.ph+(fb(x*.02f,z*.02f,q.s+3,3)-.5f)*1.3f)*q.n*.5f));r*=1+q.am*ar*min(1.f,r*2.2f);if(r>=1)return 0;return q.H*powf(1-r,q.p);}
static f lis(f a,f b,f x){x=min(1.f,max(0.f,(x-a)/(b-a)));return x*x*(3-2*x);} static f smax(f a,f b,f k){f h=max(k-fabsf(a-b),0.f)/k;return max(a,b)+h*h*k*.25f;}
struct Lay{vector<Pic> P;f base,k,ech,det;int s;f haze;function<f(f,f,f)> ex;};
int main(){const int W=1600*S,HH=460*S,Z=1700;vector<f> im(W*HH*4,0.f);
 vector<Lay> L;
 // au loin : une longue chaîne basse, dans la brume
 {Lay a;a.base=330;a.k=.05;a.ech=.010;a.det=30;a.s=100;a.haze=.62;uint32_t e=5;for(int i=0;i<17;i++){f u=v(i,1,7),w=v(i,2,7),t=v(i,3,7);a.P.push_back({-40+i*105.f+u*50,250+w*160,95+u*78,120+t*95,170,1.05f+w*.5f,3+int(t*3),u*6,.5,(w-.5f)*.7f,200+i*13});}L.push_back(a);}
 // le rang principal : une corne, un massif à trois têtes, un col, des aiguilles, un gros dôme fendu
 {Lay a;a.base=392;a.k=.07;a.ech=.0105;a.det=46;a.s=300;a.haze=.16;
  a.P.push_back({352,270,292,250,250,1.42,4,.55,.62,.26,410});a.P.push_back({250,240,150,190,200,1.1,5,1.4,.5,-.2,431});a.P.push_back({96,300,196,210,210,1.15,3,2.2,.55,.1,440});
  a.P.push_back({560,300,196,190,220,1.2,5,.3,.55,-.15,452});a.P.push_back({648,280,226,170,220,1.35,4,1.1,.6,.2,463});a.P.push_back({742,310,170,180,200,1.05,5,2.1,.45,.1,471});
  a.P.push_back({930,320,128,230,210,.95,4,.9,.4,-.1,482});a.P.push_back({1010,280,156,160,200,1.2,5,2.6,.5,.15,494});
  for(int i=0;i<7;i++){f u=v(i,5,3),t=v(i,6,3);a.P.push_back({1082+i*30.f+t*10,262+u*46,150+66*sinf(i*.5f+.1f)+u*44,122+t*34,130,1.30f+u*.3f,3+int(t*2.9f),u*6,.6,(t-.5f)*.7f,520+i*11});}a.P.push_back({1180,300,150,230,220,.95,5,.4,.45,0,515});
  a.P.push_back({1452,290,286,236,250,.86,5,1.9,.42,-.22,610});a.P.push_back({1368,250,176,150,190,1.2,4,.2,.55,-.2,623});a.P.push_back({1590,300,214,170,210,1.25,4,1.2,.55,.15,634});L.push_back(a);}
 // les contreforts
 {Lay a;a.base=424;a.k=.07;a.ech=.012;a.det=26;a.s=700;a.haze=.0;uint32_t e=3;for(int i=0;i<13;i++){f u=v(i,1,21),w=v(i,2,21),t=v(i,3,21);a.P.push_back({-30+i*138.f+u*70,230+w*120,48+u*62,150+t*90,170,.95f+w*.35f,3+int(t*3),u*6,.42,(w-.5f)*.6f,800+i*17});}L.push_back(a);}
 for(auto&l:L){vector<f> h(W*Z);
  #pragma omp parallel for
  for(int j=0;j<Z;j++)for(int i=0;i<W;i++){f x=i/(f)S,z=j*.3f,H=0;for(auto&q:l.P)if(fabsf(x-q.x)<q.Rx*1.6f+60)H=smax(H,cone(q,x,z),14);f r=rg(x*l.ech,z*l.ech,l.s,5),e=fb(x*.05f,z*.05f,l.s+40,3)-.5f;f am=min(1.f,H/110);H+=(r-.36f)*l.det*(.25f+am)+e*9*am;h[j*W+i]=H;}
  auto g=[&](int i,int j){return h[min(Z-1,max(0,j))*W+min(W-1,max(0,i))];};
  #pragma omp parallel for
  for(int i=0;i<W;i++){f ym=HH;for(int j=0;j<Z;j++){f x=i/(f)S,z=j*.3f,H=g(i,j),y=(l.base-z*l.k-H)*S;if(y>=ym)continue;
    f nx=(g(i-4,j)-g(i+4,j))/(8.f/S),nz=(g(i,j-9)-g(i,j+9))/(18*.3f),NN=1/sqrtf(nx*nx+nz*nz+1);nx*=NN;nz*=NN;f ny=NN;
    f lu=max(0.f,nx*-.70f+ny*.42f-nz*.58f); // le soleil couche derrière à gauche : faces gauches claires, faces droites bleues
    f pe=1-ny,alt=H/220;f nei=pe*1.05f-.34f*fb(x*.022f,z*.022f+H*.018f,l.s+70,3)-.14f*rg(x*.02f,H*.035f,l.s+77,3)-alt*.05f;nei-=.10f*lis(.62f,.80f,fb(x*.055f+H*.012f,H*.012f,l.s+81,3));f roc=lis(.375f,.40f,nei);roc*=1-.8f*lis(.60f,.66f,fb(x*.03f+z*.01f,H*.11f+x*.02f,l.s+85,3));
    f to=lu*1.05f+(fb(x*.02f,z*.03f,l.s+90,2)-.5f)*.16f;f n1=lis(.24f,.27f,to),n2=lis(.44f,.47f,to),n3=lis(.66f,.69f,to);
    f sh[4][3]={{.200f,.392f,.580f},{.376f,.592f,.769f},{.667f,.820f,.925f},{.914f,.965f,.992f}},ro[3][3]={{.105f,.243f,.392f},{.176f,.345f,.514f},{.318f,.506f,.667f}};f c[3];const f sw[4][3]={{.255f,.300f,.545f},{.520f,.430f,.690f},{.965f,.680f,.660f},{1.f,.870f,.740f}},rw[3][3]={{.150f,.190f,.375f},{.345f,.300f,.520f},{.625f,.440f,.565f}};f ch=.30f+.70f*lis(10,165,H+(fb(x*.012f,z*.012f,l.s+95,2)-.5f)*60); // le couchant : les hauteurs prennent la lumière rose et dorée, le bas reste bleu
    for(int k=0;k<3;k++){f A[4],B[3];for(int q=0;q<4;q++)A[q]=sh[q][k]+(sw[q][k]-sh[q][k])*ch;for(int q=0;q<3;q++)B[q]=ro[q][k]+(rw[q][k]-ro[q][k])*ch;f s=A[0]+(A[1]-A[0])*n1+(A[2]-A[1])*n2+(A[3]-A[2])*n3,r=B[0]+(B[1]-B[0])*n1+(B[2]-B[1])*n2;c[k]=s+(r-s)*roc;}
    f hz[3]={.470f,.430f,.640f};f ba=max(0.f,1-(H)/ (l.haze>.3f?120.f:70.f));f m=min(1.f,l.haze+ba*ba*(l.haze>.3f?.5f:.55f));for(int k=0;k<3;k++)c[k]+=(hz[k]-c[k])*m;
    int y0=max(0,(int)ceilf(y)),y1=min(HH-1,(int)ceilf(ym)-1);for(int q=y0;q<=y1;q++){f*p=&im[(q*W+i)*4];for(int k=0;k<3;k++)p[k]=c[k];p[3]=1;}
    int qa=(int)floorf(y);if(qa>=0&&qa<HH&&qa<y0){f co=1-(y-qa);f*p=&im[(qa*W+i)*4];f a0=p[3];for(int k=0;k<3;k++)p[k]=a0>0?p[k]*(1-co)+c[k]*co:c[k];p[3]=max(a0,co);}
    ym=y;}}
 }
 FILE*o=fopen("m.raw","wb");vector<uint8_t> b(W*HH*4);for(size_t i=0;i<im.size();i++)b[i]=(uint8_t)(min(1.f,max(0.f,im[i]))*255+.5f);fwrite(b.data(),1,b.size(),o);fclose(o);}

// Vallée de printemps : montagnes vertes au loin, collines, forêts arbre par arbre et prés fleuris, sur une grille de hauteurs
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdint>
using namespace std; typedef float f; const int S=2;
static uint32_t hs(int x,int y,int s){uint32_t h=x*374761393u+y*668265263u+s*2147483647u;h=(h^(h>>13))*1274126177u;return h^(h>>16);} static f v(int x,int y,int s){return (hs(x,y,s)&0xffffff)/16777215.f;}
static f no(f x,f y,int s){int i=floorf(x),j=floorf(y);f a=x-i,b=y-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);return (v(i,j,s)*(1-a)+v(i+1,j,s)*a)*(1-b)+(v(i,j+1,s)*(1-a)+v(i+1,j+1,s)*a)*b;}
static f fb(f x,f y,int s,int o){f r=0,a=.5,t=0;for(int i=0;i<o;i++){r+=a*no(x,y,s+i);t+=a;a*=.5;f X=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=X;}return r/t;}
static f rg(f x,f y,int s,int o){f r=0,a=.5,t=0,w=1;for(int i=0;i<o;i++){f n=1-fabsf(2*no(x,y,s+i)-1);n*=n;r+=a*n*w;w=min(1.f,n*1.7f);t+=a;a*=.52f;f X=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=X;}return r/t;}
static f lis(f a,f b,f x){x=min(1.f,max(0.f,(x-a)/(b-a)));return x*x*(3-2*x);} static f smax(f a,f b,f k){f h=max(k-fabsf(a-b),0.f)/k;return max(a,b)+h*h*k*.25f;}
struct Pic{f x,z,H,Rx,Rz,p;int n;f ph,am,lean;int s;};
static f cone(const Pic&q,f x,f z){f wx=(fb(x*.011f,z*.011f,q.s,4)-.5f)*60,wz=(fb(x*.011f,z*.011f,q.s+9,4)-.5f)*60,dx=(x+wx-q.x),dz=(z+wz-q.z);dx/=q.Rx*(dx>0?1+q.lean:1-q.lean);dz/=q.Rz;f r=sqrtf(dx*dx+dz*dz),a=atan2f(dz,dx);f ar=fabsf(sinf((a+q.ph+(fb(x*.02f,z*.02f,q.s+3,3)-.5f)*1.3f)*q.n*.5f));r*=1+q.am*ar*min(1.f,r*2.2f);if(r>=1)return 0;f k=1-r;return q.H*powf(k*k*(3-2*k),q.p);}
// un arbre par case : une petite boule, avec sa taille et sa teinte
static f arb(f x,f z,f e,int s,f&te,f dens){f b=0;te=0;int i=floorf(x/e),j=floorf(z/e);for(int q=-1;q<2;q++)for(int r=-1;r<2;r++){int a=i+q,c=j+r;if(v(a,c,s+2)>dens)continue;f cx=(a+.2f+.6f*v(a,c,s))*e,cz=(c+.2f+.6f*v(a,c,s+1))*e,R=e*(.52f+.34f*v(a,c,s+3)),d=((x-cx)*(x-cx)+(z-cz)*(z-cz))/(R*R);if(d<1){f h=R*1.75f*sqrtf(1-d);if(h>b){b=h;te=v(a,c,s+5);}}}return b;}
int main(){const int W=1600*S,HH=460*S,Z=1500;vector<f> im(W*HH*4,0.f);
 for(int l=0;l<3;l++){ f base[3]={306,372,474},k[3]={.05f,.085f,.24f},haze[3]={.60f,.20f,.0f}; vector<Pic> P; 
  if(l==0){for(int i=0;i<13;i++){f u=v(i,1,7),w=v(i,2,7),t=v(i,3,7);P.push_back({-40+i*138.f+u*70,230+w*170,92+u*112,150+t*110,190,.95f+w*.4f,3+int(t*3),u*6,.40f,(w-.5f)*.6f,200+i*13});}P.push_back({330,300,236,230,230,1.15f,4,.6f,.45f,.2f,390});P.push_back({1395,290,246,240,240,1.05f,5,1.6f,.42f,-.2f,398});P.push_back({905,330,176,230,230,1.f,4,2.6f,.4f,.1f,405});}
  if(l==1){f D[][3]={{40,250,120},{300,300,74},{520,240,62},{760,280,40},{1010,250,58},{1230,300,92},{1500,240,132},{1640,300,110}};for(int i=0;i<8;i++)P.push_back({D[i][0],D[i][1],D[i][2],300+60*v(i,3,31),300,1.0f,3,v(i,4,31)*6,.16f,0,500+i*17});}
  if(l==2){f D[][3]={{-20,150,70},{240,190,34},{470,120,22},{1120,130,24},{1360,190,40},{1620,150,78}};for(int i=0;i<6;i++)P.push_back({D[i][0],D[i][1],D[i][2],280,240,1.f,3,v(i,4,41)*6,.10f,0,600+i*17});}
  vector<f> h(W*Z),te(W*Z),fo(W*Z); f am=l==0?34:l==1?20:9, ec=l==0?.0095f:.0085f;
  #pragma omp parallel for
  for(int j=0;j<Z;j++)for(int i=0;i<W;i++){f x=i/(f)S,z=j*.3f,H=0;for(auto&q:P)if(fabsf(x-q.x)<q.Rx*1.6f+70)H=smax(H,cone(q,x,z),16);f r=l?fb(x*ec,z*ec,50+l,4):rg(x*ec,z*ec,50,5);H+=(r-.4f)*am*(.35f+min(1.f,H/90));
   f m=fb(x*.0125f+3,z*.0125f,71+l*7,4)+(l==0?.06f-H/900:l==1?-.035f:-.07f),d=lis(.47f,.55f,m),t=0; // bois et clairières
   if(l==1){f hz=min(fabsf(fmodf(x+z*.35f+40*fb(x*.006f,z*.006f,91,2)+2000,118)-59),fabsf(fmodf(z*1.0f-x*.12f+30*fb(x*.006f,z*.006f,95,2)+2000,92)-46));if(hz<2.6f)d=max(d,.82f);} // des haies entre les prés
   f b=arb(x,z,l==0?5.2f:l==1?7.6f:11.f,80+l*10,t,d*(l==2?.40f:.93f)); H+=b*(l==0?.75f:1.f); te[j*W+i]=t; fo[j*W+i]=b>.4f?1:0; h[j*W+i]=H;}
  auto g=[&](int i,int j){return h[min(Z-1,max(0,j))*W+min(W-1,max(0,i))];};
  #pragma omp parallel for
  for(int i=0;i<W;i++){f ym=HH;for(int j=0;j<Z;j++){f x=i/(f)S,z=j*.3f,H=g(i,j),y=(base[l]-z*k[l]-H)*S;if(y>=ym)continue; bool F=fo[j*W+i]>.5f;int e=F?2:4;
    f nx=(g(i-e,j)-g(i+e,j))/(2.f*e/S),nz=(g(i,j-e*2)-g(i,j+e*2))/(4*e*.3f),NN=1/sqrtf(nx*nx+nz*nz+1);nx*=NN;nz*=NN;f ny=NN,lu=max(0.f,nx*-.58f+ny*.66f-nz*.48f);
    f to=lu+(fb(x*.03f,z*.05f,l*9+140,2)-.5f)*.20f, n1=lis(.30f,.36f,to),n2=lis(.52f,.58f,to),n3=lis(.76f,.82f,to);
    f pr[4][3]={{.330f,.610f,.390f},{.465f,.730f,.425f},{.620f,.830f,.460f},{.775f,.905f,.540f}},bo[4][3]={{.115f,.345f,.275f},{.190f,.480f,.320f},{.330f,.625f,.350f},{.560f,.780f,.410f}},ce[4][3]={{.78f,.44f,.56f},{.92f,.58f,.69f},{.975f,.73f,.80f},{1.f,.87f,.90f}},ro[4][3]={{.40f,.50f,.55f},{.53f,.62f,.64f},{.68f,.75f,.74f},{.82f,.87f,.83f}};
    f c[3];f t=te[j*W+i];bool cer=F&&t>(l==0?2.f:l==1?.93f:.86f); f tn=F?(t-.5f)*.10f:0;f ch=l==1?floorf((x+z*.35f+40*fb(x*.006f,z*.006f,91,2)+2000)/118)*3+floorf((z-x*.12f+30*fb(x*.006f,z*.006f,95,2)+2000)/92):0;int q0=((int)ch%5+5)%5;f roc=(!F&&l==0)?lis(.66f,.78f,(1-ny)*1.3f+H/900-.10f*fb(x*.03f,z*.03f,160,3)):0;
    for(int a=0;a<3;a++){f A[4];for(int q=0;q<4;q++)A[q]=F?(cer?ce[q][a]:bo[q][a]+(a==1?tn:tn*.7f)):pr[q][a]+(ro[q][a]-pr[q][a])*roc;f s=A[0]+(A[1]-A[0])*n1+(A[2]-A[1])*n2+(A[3]-A[2])*n3;
      if(!F&&l==1){f R3[5][3]={{0,0,0},{.05f,.02f,-.06f},{-.05f,-.02f,.0f},{.13f,.04f,-.10f},{.02f,.05f,.02f}};s+=R3[q0][a];if(q0==3){f fl=v((int)(x*1.4f),(int)(z*.9f),170);if(fl>.60f)s=(a==0?1.f:a==1?.86f:.36f);} if(q0==1){f sil=sinf((x+z*.35f)*1.1f);s-=.030f*lis(.2f,.8f,sil);}}
      if(!F&&l==2){f fl=v((int)(x*1.1f),(int)(z*.7f),171);if(fl>.965f){f cf[4][3]={{1,1,1},{1.f,.80f,.32f},{.98f,.60f,.74f},{.74f,.62f,.95f}};s=cf[(int)(v((int)(x*1.1f),(int)(z*.7f),172)*3.99f)][a];}}
      c[a]=s;}
    f hc[3]={.680f,.845f,.860f};f ba=max(0.f,1-H/(l==0?110.f:60.f)),m=min(1.f,haze[l]+ba*ba*(l==0?.42f:l==1?.34f:.0f));for(int a=0;a<3;a++)c[a]+=(hc[a]-c[a])*m;
    int y0=max(0,(int)ceilf(y)),y1=min(HH-1,(int)ceilf(ym)-1);for(int q=y0;q<=y1;q++){f*p=&im[(q*W+i)*4];for(int a=0;a<3;a++)p[a]=c[a];p[3]=1;}
    int qa=(int)floorf(y);if(qa>=0&&qa<HH&&qa<y0){f co=1-(y-qa);f*p=&im[(qa*W+i)*4];f a0=p[3];for(int a=0;a<3;a++)p[a]=a0>0?p[a]*(1-co)+c[a]*co:c[a];p[3]=max(a0,co);}
    ym=y;}}
 }
 FILE*o=fopen("p.raw","wb");vector<uint8_t> b(W*HH*4);for(size_t i=0;i<im.size();i++)b[i]=(uint8_t)(min(1.f,max(0.f,im[i]))*255+.5f);fwrite(b.data(),1,b.size(),o);fclose(o);}

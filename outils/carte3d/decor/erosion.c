// pluie sur la montagne : chaque goutte descend, creuse, puis dépose. gcc -O3 -shared -fPIC -march=native
#include <math.h>
#include <stdlib.h>
static unsigned long long s=88172645463325252ULL; static float al(){s^=s<<13;s^=s>>7;s^=s<<17;return (float)((s>>11)*(1.0/9007199254740992.0));}
void pluie(float*H,const float*K,int N,int gouttes,float inertie,float cap,float ero,float dep,float evap,float pas){
  int R=2; float W[25];float t=0;int k=0;for(int y=-R;y<=R;y++)for(int x=-R;x<=R;x++){float w=fmaxf(0,R+.5f-sqrtf(x*x+y*y));W[k++]=w;t+=w;}for(k=0;k<25;k++)W[k]/=t;
  for(int g=0;g<gouttes;g++){float x=al()*(N-8)+4,y=al()*(N-8)+4;if(al()>K[(int)y*N+(int)x])continue;float dx=0,dy=0,v=1,e=1,sd=0;
    for(int i=0;i<70;i++){int X=x,Y=y;float u=x-X,w=y-Y;float*q=H+Y*N+X;float a=q[0],b=q[1],c=q[N],d=q[N+1];float gx=((b-a)*(1-w)+(d-c)*w)/pas,gy=((c-a)*(1-u)+(d-b)*u)/pas,h=a*(1-u)*(1-w)+b*u*(1-w)+c*(1-u)*w+d*u*w;
      dx=dx*inertie-gx*(1-inertie);dy=dy*inertie-gy*(1-inertie);float l=sqrtf(dx*dx+dy*dy);if(l<1e-5f)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<4||y<4||x>N-5||y>N-5)break;
      int X2=x,Y2=y;float u2=x-X2,w2=y-Y2;float*p=H+Y2*N+X2;float h2=p[0]*(1-u2)*(1-w2)+p[1]*u2*(1-w2)+p[N]*(1-u2)*w2+p[N+1]*u2*w2,dh=(h2-h)/pas;
      float C=fmaxf(-dh,.02f)*v*e*cap;float mk=K[Y*N+X];
      if(sd>C||dh>0){float z=dh>0?fminf(dh,sd):(sd-C)*dep;sd-=z;z*=pas*mk;q[0]+=z*(1-u)*(1-w);q[1]+=z*u*(1-w);q[N]+=z*(1-u)*w;q[N+1]+=z*u*w;}
      else{float z=fminf((C-sd)*ero,-dh);int kk=0;for(int j=-R;j<=R;j++)for(int o=-R;o<=R;o++)H[(Y+j)*N+X+o]-=z*pas*mk*W[kk++];sd+=z;}
      v=sqrtf(fmaxf(0,v*v-dh*4));if(v>5)v=5;e*=1-evap;if(mk<.02f)break;}}
}

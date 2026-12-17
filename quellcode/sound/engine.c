// Einzylinder-Simulation: Zylinder -> Auslass -> Auspuff als Wellenleiter -> abgestrahlter Schall
// engine <typ 0..2> <rpm> <last 0..1> <mindauer> <raw-out>   (float32, 32 kHz, exakt periodisch)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define FS 96000.0
#define OUT 32000
#define PI 3.14159265358979
static unsigned long long S=88172645463325252ULL; static double rnd(){S^=S<<13;S^=S>>7;S^=S<<17;return (S>>11)*(1.0/9007199254740992.0);} static double gs(){return sqrt(fabs(-2*log(rnd()*.999999+1e-9)))*cos(2*PI*rnd());}
typedef struct{double b0,b1,b2,a1,a2,x1,x2,y1,y2;}BQ; static double bq(BQ*f,double x){double y=f->b0*x+f->b1*f->x1+f->b2*f->x2-f->a1*f->y1-f->a2*f->y2;f->x2=f->x1;f->x1=x;f->y2=f->y1;f->y1=y;return y;}
static BQ mk(int t,double f,double q,double fs){double w=2*PI*f/fs,c=cos(w),a=sin(w)/(2*q),n=1+a;BQ r={0};if(t==0){r.b1=(1-c)/n;r.b0=r.b2=r.b1/2;}else if(t==1){r.b1=-(1+c)/n;r.b0=r.b2=-r.b1/2;}else{r.b0=a/n;r.b2=-a/n;}r.a1=-2*c/n;r.a2=(1-a)/n;return r;}
int main(int ac,char**av){
  int ty=atoi(av[1]);double rpm0=atof(av[2]),load=atof(av[3]),mind=atof(av[4]);int two=ty==1||ty>=4;S+=ty*7919+(int)rpm0*31+(int)(load*10)*977;for(int i=0;i<50;i++)rnd();
  // Hubraum, Hub, Verdichtung
  double Vd=(double[]){124e-6,293e-6,449e-6,511e-6,49e-6,69e-6,99e-6,124.8e-6}[ty],st=(double[]){.0546,.072,.0608,.072,.043,.043,.048,.0545}[ty],cr=(double[]){12,9.5,12.6,12.7,9,11.5,12.5,14}[ty],Ab=Vd/st,Vc=Vd/(cr-1),rod=st*1.95;
  double cyc=two?1:2;                                  // Umdrehungen je Arbeitstakt
  double per=60.0/rpm0*cyc;int K=ceil(mind/per/8)*8;if(two&&K<32)K=32;int no=(int)(K*per*OUT+.5);int N=no*3;double dph=(double)K*cyc*2*PI/N;   // genau periodisch
  double *fire=malloc(K*8),*nz=malloc(N*8),*nz2=malloc(N*8);double jit=two?(load>.5?.07:.34):(load>.5?.055:.16);if(two)jit=load>.5?(rpm0<5800?.26:.15):.48;if(ty==3)jit=load>.5?.085:.30;if(rpm0<2500)jit*=1.5;
  for(int k=0;k<K;k++){double a=1+jit*gs();if(two&&load<.5){a*=(k%2?.42:1.25);if(rnd()<.22)a*=.2;}if(two&&load>.5&&rpm0<5800&&rnd()<.12)a*=.5;if(!two&&load<.5&&rnd()<(ty==3?.22:.10))a*=ty==3?.35:.55;fire[k]=a<.15?.15:a>1.7?1.7:a;}
  for(int i=0;i<N;i++){nz[i]=gs();nz2[i]=gs();}
  // Rohrprofil (Radius in m je Stelle, 1 Abtastung = c/FS)
  double c=two?530:(load>.5?585:500),rho=two?.50:.44,dx=c/FS;int M=0;double R[900],L[900];
  #define SEG(len,r0,r1,los) {int n=(int)((len)/dx+.5);for(int i=0;i<n;i++){R[M]=(r0)+((r1)-(r0))*(i+.5)/n;L[M++]=los;}}
  if(ty==4){SEG(.50,.0110,.0115,.9994)SEG(.02,.0115,.0300,.998)SEG(.16,.0310,.0310,.990)SEG(.10,.0070,.0070,.998)SEG(.16,.0310,.0310,.989)SEG(.06,.0075,.0075,.998)}
  else if(ty>=5){double s=ty==5?.76:ty==7?.90:.88;SEG(.07,.0185*s,.0205*s,.9996)SEG(.17,.0205*s,.033*s,.9996)SEG(.14,.033*s,.061*s,.9995)SEG(.07,.061*s,.063*s,.9995)SEG(.15,.063*s,.0130*s,.9995)SEG(.13,.0130*s,.0130*s,.999)SEG(.15,.0175*s,.0175*s,.992)SEG(.03,.016*s,.015*s,.998)}
  else if(two){SEG(.085,.0195,.0215,.9996)SEG(.24,.0215,.034,.9996)SEG(.20,.034,.061,.9995)SEG(.09,.061,.064,.9995)SEG(.21,.064,.0130,.9995)SEG(.15,.0130,.0130,.999)SEG(.02,.0135,.0175,.998)SEG(.20,.0175,.0175,.991)SEG(.03,.015,.0135,.998)}
  else if(ty==3){SEG(.40,.0210,.0222,.9997)SEG(.10,.0222,.0335,.9995)SEG(.08,.0335,.0335,.9995)SEG(.05,.0335,.0235,.9995)SEG(.26,.0235,.0250,.9996)SEG(.36,.0262,.0268,.9962)SEG(.05,.0268,.0290,.9985)}  // offener Topf, gerade durch
  else{double s=ty?1:.72;SEG(.42,.0195*s,.0205*s,.9996)SEG(.38,.0205*s,.0225*s,.9995)SEG(.05,.0225*s,.034*s,.998)SEG(.30,.034*s,.034*s,.9905)SEG(.03,.030*s,.0185*s,.997)SEG(.05,.0185*s,.0185*s,.999)}
  double *f=calloc(M+2,8),*b=calloc(M+2,8),*g=calloc(M+2,8),*h=calloc(M+2,8),*k=calloc(M+2,8),*A=calloc(M+2,8);for(int i=0;i<M;i++)A[i]=PI*R[i]*R[i];for(int i=0;i+1<M;i++)k[i]=(A[i]-A[i+1])/(A[i]+A[i+1]);
  double lpf[900]={0},lpb[900]={0};double Z0=rho*c/A[0],Zm=rho*c/A[M-1];
  double P=1.2e5,m=0,gam=1.32,Rg=287,pa=1.013e5;double evo=two?(84*PI/180):(128*PI/180),evc=two?(276*PI/180):(384*PI/180);double Amax=two?PI*.0155*.0155*1.9*(ty==4?.28:ty==5?.46:ty==6?.66:ty==7?.92:1):(ty?2*PI*.0165*.0092*2*.9:2*PI*.0125*.0078*2*.8);
  // Momentenkurve: wie gut der Zylinder gefuellt ist
  double x=rpm0/(ty==4?5200:ty==5?8800:ty==6?9400:ty==7?9300:two?8200:ty==3?7200:ty?8000:9500),ve=two?(.48+.62/(1+exp(-(x-.72)*13)))*(x>1.08?1-(x-1.08)*1.8:1):1-.45*(x-.85)*(x-.85);double Pev=pa*(load>.5?(two?4.0:ty==3?8.2:5.2)*ve:(two?1.75:ty==3?1.9:1.55)),Tev=load>.5?1250:850;
  double *ev=malloc(K*8);for(int k=0;k<K;k++)ev[k]=two?gs()*(load>.5?.022:.05):0;  /* Verbrennung streut, der Auslassstoss kommt nie gleich */
  int W=N*2;while(W<FS*.8)W+=N;int tot=W+N;double *o=malloc(N*8);double*T[4];for(int i=0;i<4;i++)T[i]=calloc(N,8);double ref=0,outp=0,hold=0;int open=0;
  BQ box=mk(2,two?310:(ty?185:240),two?2.2:1.7,FS),box2=mk(2,two?640:430,2.5,FS),m1=mk(2,1750,5,FS),m2=mk(2,3300,7,FS),m3=mk(2,5400,6,FS),jn=mk(2,two?2600:1700,.55,FS),hp=mk(1,38,.7,FS),lp=mk(0,12500,.7,FS),lp2=mk(0,12500,.7,FS);
  double D[4096]={0};int dp=0;double E1=0,E2=0,E3=0,E4=0,warm=0,gj=ac>6?atof(av[6]):.2,gi=ac>7?atof(av[7]):.2,gm=ac>8?atof(av[8]):1;double Uo1=0,tick=0,tick2=0,slap=0;
  for(int n=0;n<tot;n++){
    int q=n%N;double ph=q*dph,cy=2*PI*cyc;int kc=(int)(ph/cy);if(kc>=K)kc=K-1;double th=ph-kc*cy;       // Kurbelwinkel nach ZOT
    double s_=sin(th),co=cos(th),r=st/2,xp=r*(1-co)+rod-sqrt(rod*rod-r*r*s_*s_),V=Vc+Ab*xp,w=rpm0*2*PI/60,dV=Ab*w*(r*s_+r*r*s_*co/sqrt(rod*rod-r*r*s_*s_));
    double U=0,eo=evo+ev[kc];if(th>=eo&&th<evc){
      if(!open){open=1;P=pa+(Pev-pa)*fire[kc];m=P*V/(Rg*Tev);}
      double u=(th-eo)/(evc-eo),lift=two?sin(PI*u):pow(sin(PI*u),1.35);if(two){lift=lift*1.5;if(lift>1)lift=1;}double Av=Amax*lift*.72;
      double pp=pa+2*b[0]+hold;                                                                         // Druck am Krümmeranfang
      double Tg=P*V/(m*Rg),hi=P>pp?P:pp,lo=P>pp?pp:P,pr=lo/hi,cr_=.542;if(pr<cr_)pr=cr_;double md=Av*hi*sqrt(2*gam/((gam-1)*Rg*Tg)*(pow(pr,2/gam)-pow(pr,(gam+1)/gam))+1e-12);if(P<pp)md=-md;
      P+=gam/V*(-P*dV-md*Rg*Tg)/FS;if(P<.4e5)P=.4e5;m-=md/FS;if(m<1e-6)m=1e-6;U=md/(rho*(1+b[0]/pa*.6));hold+=(Z0*U-hold)*.35;
    }else{open=0;hold*=.6;}
    double fin=b[0]*(open?.92:.97)+hold;if(fin>1.1e5)fin=1.1e5;if(fin<-.7e5)fin=-.7e5;
    // Leiter mit Querschnittsspruengen
    g[0]=fin;for(int i=0;i+1<M;i++){double a=f[i],d=b[i+1],w_=k[i]*(a-d);g[i+1]=(a+w_)*L[i+1];h[i]=(d+w_)*L[i];}
    double e=f[M-1];ref+=(e-ref)*.30;double back=-.93*ref;h[M-1]=back;double Uo=(e-back)/Zm;double*t=f;f=g;g=t;t=b;b=h;h=t;
    for(int i=12;i<M;i+=24){double al=L[i]<.995?.55:.90;lpf[i]+=(f[i]-lpf[i])*al;f[i]=lpf[i];lpb[i]+=(b[i]-lpb[i])*al;b[i]=lpb[i];}
    // Aufsteilung der Druckwelle: hoher Druck laeuft schneller
    D[dp&4095]=Uo;double dl=34-Uo*(two?900:ty==3?430:ty?260:480);if(dl<3)dl=3;if(dl>70)dl=70;int di=(int)dl;double fr=dl-di;double us=D[(dp-di)&4095]*(1-fr)+D[(dp-di-1)&4095]*fr;dp++;
    double rad=(us-Uo1)*FS;Uo1=us;double vel=fabs(us)/A[M-1];double jet=bq(&jn,nz[q])*pow(vel/60,1.8)*(two?42:38);
    // Ansaugen, Ventiltrieb, Kolben
    double in=0;if(two){double a=fmod(th+PI*.75,2*PI)/(PI*.9);if(a<1)in=sin(PI*a);}else if(th>2*PI*.97&&th<2*PI*1.62){double a=(th-2*PI*.97)/(2*PI*.65);in=sin(PI*a)*sin(PI*a);}in*=(.25+load)*Vd*w/PI*(1+.35*nz2[q]);double ib=bq(&box,in)*3+bq(&box2,in)*1.6;
    if(!two&&(fabs(th-3.55)<dph*.51||fabs(th-5.1)<dph*.51||fabs(th-7.6)<dph*.51||fabs(th-10.1)<dph*.51))tick=1;if(fabs(th-.35)<dph*.51)slap=fire[kc];tick*=.985;slap*=.990;
    double mn=nz2[q]*(tick*.8+slap*(two?1.5:1.0)+.05),mech=(bq(&m1,mn)+bq(&m2,mn)*.9+bq(&m3,mn)*.6)*(.5+rpm0/9000);double whine=sin(ph*(two?23:21)*1.0)*.05*(rpm0/8000);
    double c1=rad,c2=jet*12*gj,c3=ib*w*(two?.9:1.3)*60*gi,c4=(mech+whine)*(two?30:34)*gm;if(n>=W){E1+=c1*c1;E2+=c2*c2;E3+=c3*c3;E4+=c4*c4;}warm+=(c1-warm)*.032;c1=warm*(ty==3?3.1:2.6)+c1*(two?(load>.5?.95:.70):load>.5?(ty==3?.80:.42):(ty==3?.40:.28));if(n>=W){T[0][q]=c1;T[1][q]=c2;T[2][q]=c3;T[3][q]=c4;}
  }
  { // Anteile relativ zum Auspuff festlegen, dann periodisch filtern
    double rs[4]={0};for(int j=0;j<4;j++){for(int i=0;i<N;i++)rs[j]+=T[j][i]*T[j][i];rs[j]=sqrt(rs[j]/N)+1e-9;}double hi=rpm0/(two?9500:11000);
    double want[4]={1,load>.5?(two?.30:ty==3?.26:.20):(two?.20:ty==3?.17:.12),load>.5?(ty==3?.15:.22)+.16*hi:.10,two?.20-.10*hi:.13-.07*hi};for(int p=0;p<2;p++)for(int i=0;i<N;i++){double y=0;for(int j=0;j<4;j++)y+=T[j][i]/rs[j]*want[j];y=bq(&lp2,bq(&lp,bq(&hp,y)));if(p)o[i]=y;}
  }
  FILE*F=fopen(av[5],"wb");for(int i=0;i<no;i++){float v=o[i*3];fwrite(&v,4,1,F);}fclose(F);double e=0,pk=0;for(int i=0;i<N;i++){e+=o[i]*o[i];if(fabs(o[i])>pk)pk=fabs(o[i]);}printf("%d %d %.4f %.4f %d auspuff %.1f strom %.1f ansaug %.1f mech %.1f\n",no,K,sqrt(e/N),pk,M,sqrt(E1/N),sqrt(E2/N),sqrt(E3/N),sqrt(E4/N));return 0;}

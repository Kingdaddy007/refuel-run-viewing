/* RR-10 • Parametric burner. All surfaces, light and flame are drawn at runtime.
   The canvas is decorative. A native range, buttons and input own the value. */
(() => {
'use strict';
const vertex = `#version 300 es
out vec2 st;
void main(){
 vec2 corner=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=corner*2.-1.; gl_Position=vec4(st,0.,1.);
}`;
const pixel = `#version 300 es
precision highp float;
in vec2 st;
out vec4 frag;
uniform float t,heat,turn,boot,speed,px,day;
uniform vec2 gaze;
const float PI=3.14159265, TAU=6.2831853;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float soft(float x){return exp(-x*x);}
float h21(vec2 p){
 vec3 p3 = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
 p3 += dot(p3, p3.yzx + 33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);
}
float band(float d, float start,float end) {
 return smoothstep(start-px,start+px,d)*(1.-smoothstep(end-px,end+px,d));
}
float tick(float x,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(fract(x+.5)-.5));}
vec3 burner(vec2 p) {
 // Cast body, lamp environment and powder coat
 float r=length(p); vec2 n=p/max(.0001,r);
 float a=atan(p.x,p.y), q=a/TAU;
 float grit=h21(floor(p*425.))-.5;
 float sand=h21(floor(p*390.))-.5;
 float rough=noise(p*67.)-.5;
 float crown=dot(n,vec2(-.65,.76));
 float steel=.2+.6*pow(abs(cos(2.*a+.5)),4.)+.28*pow(abs(cos(3.*a-1.)),13.);
 vec3 dark=vec3(.034,.041,.054);
 vec3 col=dark+vec3(.017,.022,.032)*soft((r-.83)*8.)+vec3(.026*grit+.014*sand+.007*rough);
 float pilot=abs(fract(q+.5)-.5)*2.;
 float fire=smoothstep(0.,.26,boot*1.30-pilot);
 float impulse=(1.-smoothstep(.15,.6,boot*1.3-pilot))*fire;
 float shade=noise(p*7.+vec2(0,t*.45))*.24+.8;
 vec3 blue=vec3(.018,.24,1.);
 float porcelain=day*smoothstep(.69,.93,r);
 float energy=fire*(.86+heat*.14);
 col+=blue*(soft((r-.647)*6.2)*.34+soft((r-.63)*3.5)*.12)*shade*energy;
 col+=vec3(.14,.22,.52)*soft((r-.754)*12.)*energy*shade;
 col+=vec3(.16,.36,1.)*soft((r-.650)*21.)*.25*energy;
 col+=vec3(.126,.16,.2)*band(r,.908,.918)*steel*.24;
 col*=1.-.48*band(r,.918,.936);
 col+=blue*.2*energy*band(r,.935,.943)*steel;
 // Metal flame spreader and drilled ports
 if(r<.623){
  col=vec3(.04,.05,.08)+vec3(.068,.094,.14)*steel+grit*.057;
  col+=vec3(.34,.42,.48)*band(r,.602,.609)*steel;
  col*=1.-.8*band(r,.582,.595);
  col+=band(r,.57,.579)*vec3(.38,.44,.53)*steel;
  col+=energy*vec3(.094,.42,1.)*(.6+.3*sin(q*56.*TAU))*soft((r-.609)*55.);
  col*=1.-.7*tick(q*56.,.22,px*14.)*band(r,.589,.62);
 }
 // A jet at each port. Bright premix cone, transparent envelope and disturbed tip.
 if(r>.56 && r<1.04 && energy>0.){
  float count=56.;
  float j=q*count;
  float id=floor(j+.5);
  vec2 dir=vec2(sin(id*TAU/count),cos(id*TAU/count));
  float seed=h21(floor(dir*80.+.5));
  float size=.181+.076*heat+.042*speed+.064*impulse;
  float len=size*(.86+.26*seed+.07*sin(3.*t+seed*17.)+.045*sin(9.*t+seed*21.)+.14*(noise(3.*n+t*.34)-.5));
  float y=(r-.60)/len;
  float gust=noise(n*16.+vec2(0,t*1.47)-r*9.)-.5;
  float axis=j-id;
  float wav=y*(.18+.115*sin(4.*t+seed*15.-5.*y)) + (1.1*gust+.14*speed)*y*y;
  float x=axis-wav*.75;
  float tip=1.-smoothstep(.52,1.13,y);
  float on=smoothstep(-.07,.11,y);
  float tail=soft((x+.045)/max(.055,.36-.20*y))*tip*(1.-smoothstep(.292,.5,abs(axis)));
  float shell=soft((abs(x)-(.28-.41*y))/.096)*(1.-smoothstep(.29,.78,y));
  float jet=soft(x/max(.04,.19-.22*y))*(1.-smoothstep(.1,.61,y));
  float broad=soft((axis-.12)/.48)*soft((y-.30)*2.65);
  vec3 air=mix(vec3(.04,.28,1.),vec3(.24,.071,.96),smoothstep(.28,1.,y));
  vec3 flame=air*(.55*tail+.22*broad+.06*tip);
  flame+=vec3(.038,.36,1.)*shell;
  flame+=vec3(.10,.36,.78)*jet;
  flame+=vec3(.4,.78,.97)*soft(x/.12)*soft((y-.18)*9.)*.74;
  flame+=vec3(.21,.55,1.)*soft((y-.14)*14.)*(.42+.48*cos(axis*TAU));
  float spark=smoothstep(.73,.98,seed)*smoothstep(.13,.91,sin(4.*t+seed*50.));
  flame+=vec3(.92,.32,.087)*spark*tail*smoothstep(.39,.9,y);
  col+=flame*on*energy;
  col+=vec3(.4,.38,.08)*impulse*tail*on;
 }
 // Enamel meets the blue flame at the outer lip in daylight.
 if(day>.01&&r>.62){
  vec3 enamel=mix(vec3(.60,.70,.84),vec3(1.,.997,.995),.46+.36*crown+.09*steel);
  float glass=.91*porcelain+.06*day;
  vec3 fireDay=vec3(.031,.17,.61)+col*vec3(.5,.75,.72);
  float tipLight=smoothstep(.45,1.06,col.b);
  col=mix(col,fireDay,day*.50);
  col=mix(col,enamel+grit*.026+vec3(.13)*band(r,.908,.916),glass*(1.-.80*tipLight));
  col*=1.-day*.15*band(r,.92,.93);
 }
 // Four cast-iron supports. Each face catches a different portion of the flame.
 vec2 v=abs(p);
 float reach=dot(v,vec2(.707107));
 float transverse=dot(v,vec2(-.707107,.707107));
 float width=.051+.083*(reach-.74);
 vec2 box=vec2(abs(reach-.938)-.161,abs(transverse)-width+.012);
 float d=length(max(box,0.))+min(max(box.x,box.y),0.)-.012;
 float edge=1.-smoothstep(-px,px,d);
 float shadow=1.-smoothstep(-.01,.065,d);
 col*=1.-shadow*.42;
 vec3 iron=vec3(.036,.046,.061)+.007*rough+.022*grit+.013*sand;
 float rim=soft((d+.008)*200.);
 iron+=vec3(.23,.32,.43)*(rim*.45+.25*soft((d+.024)*170.))*(.6+.34*crown);
 iron+=energy*vec3(.1,.37,1.)*(.76*soft((reach-.773)*48.)+(.2+.64*rim)*soft((reach-.78)*9.));
 iron+=vec3(.12,.16,.21)*soft((transverse+.006)*19.)*sat(1.2-reach);
 iron+=day*(vec3(.34,.395,.489)*(.66+.27*crown)+vec3(.42,.49,.61)*rim+vec3(.11)*soft(transverse*20.));
 iron+=vec3(.08,.099,.14)*soft((reach-1.078)*53.)*(.2+day*.74);
 iron*=1.-.30*smoothstep(1.065,1.117,reach);
 col=mix(col,iron,edge);
 // Dial. Stacked steel chamfers, knurled wall, satin face and lenticular highlight
 if(r<.57){
  float reflection=steel*.78+.26*crown+.20*pow(abs(cos(6.*a+.6)),24.);
  vec3 spec=vec3(.79,.87,.96);
  float b=sin(a*156.-turn*156.);
  vec3 outer=vec3(.06,.071,.098)+spec*reflection*.31;
  outer+=energy*vec3(.025,.21,.77)*.79;
  outer*=.75+.23*b;
  outer+=vec3(.68,.84,1.)*band(r,.56,.567)*reflection;
  outer*=1.-.6*band(r,.546,.553);
  outer+=band(r,.533,.546)*spec*reflection*.84;
  outer+=.055*grit;
  outer+=day*vec3(.46,.48,.51)*(.78+.18*b);
  col=mix(col,outer,1.-smoothstep(.565,.569,r));
  if(r<.534){
   vec2 lens=(p - gaze*.06);
   float refl=smoothstep(.29,.39,lens.y-.35*lens.x+.25*lens.x*lens.x)*.025;
   float brush=noise(vec2(r*710.,0.))-.5;
   col=vec3(.058,.069,.093)+vec3(.095,.102,.115)*soft(length(p-vec2(-.20,.46))*2.4);
   col+=reflection*.029+grit*.017+brush*.024;
   col+=vec3(.026,.117,.36)*energy*pow(r/.534,8.);
   col+=refl;
   col+=band(r,.521,.529)*vec3(.17,.2,.28)*reflection;
   col*=1.-.74*band(r,.516,.522);
   col+=vec3(.19,.23,.3)*reflection*band(r,.51,.514);
   if(day>.01){
    vec3 alu=vec3(.722,.76,.827)+.113*crown+.095*reflection+.06*brush+.017*grit;
    alu-=vec3(.23,.22,.21)*band(r,.511,.523);
    alu+=.21*band(r,.52,.531);
    alu-=.18*soft((r-.406)*50.);
    col=mix(col,alu,day);
   }
   // calibrations and hand
   float major=tick(q*24.,.034,px*6.5);
   float minor=tick(q*120.,.093,px*34.);
   float marks=max(major*band(r,.433,.488)*.86,minor*band(r,.460,.488)*.39);
   col=mix(col,mix(vec3(.85,.89,.96),vec3(.047,.103,.225),day),marks);
   float at=length(n-vec2(sin(turn),cos(turn)));
   float line=soft(at*29.);
   col=mix(col,vec3(1.,.33,.014),smoothstep(.38,.93,line)*band(r,.417,.505));
   col+=vec3(.96,.175,.018)*soft(at*8.)*soft((r-.47)*18.)*.65;
   col*=1.-.56*band(r,.40,.412);
   col+=band(r,.394,.399)*spec*(.065+.27*reflection);
   if(r<.393){
    float z=sqrt(max(.0,1.-sq(r/.395)));
    float dusk=.55+.45*dot(n,vec2(-.43,.9));
    col=vec3(.047,.056,.072)+vec3(.052,.058,.068)*dusk*(r/.394);
    col+=spec*(.065+.19*dusk)*pow(1.-z,2.);
    col+=vec3(.16,.42,1.)*energy*pow(1.-z,6.);
    col+=vec3(.12,.175,.24)*soft(length(lens-vec2(-.115,.49))*3.8);
    col+=vec3(.036,.04,.052)*(1.-smoothstep(-.01,.01,.235-lens.y+.35*lens.x-.25*lens.x*lens.x));
    col+=.012*grit;
    if(day>.01){
     vec3 pearl=vec3(.94,.962,.994)+.025*grit;
     pearl+=.056*crown*pow(r/.394,1.2);
     pearl-=vec3(.21,.19,.14)*pow(1.-z,1.26);
     pearl+=vec3(.26,.28,.305)*pow(1.-z,5.);
     pearl+=.047*smoothstep(.15,.17,lens.y-.35*lens.x+.25*lens.x*lens.x);
     pearl-=vec3(.089,.056,.008)*pow(r/.394,5.);
     col=mix(col,pearl,day);
    }
   }
  }
 }
 return col;
}
void main(){
 vec2 p=st-gaze*.012;
 vec3 c=burner(p);
 float fade=1.-smoothstep(.881,.999,length(st));
 float reach=dot(abs(p),vec2(.707107));
 float w=.051+.083*(reach-.74);
 vec2 b=vec2(abs(reach-.938)-.161,abs(dot(abs(p),vec2(-.707107,.707107)))-w+.012);
 float edge=length(max(b,0.))+min(max(b.x,b.y),0.)-.012;
 float metal=1.-smoothstep(-px,px,edge);
 float shadow=.55*soft(max(0.,edge)*20.);
 fade=max(fade,max(metal,shadow));
 c=mix(c,vec3(.008,.016,.04),.59*shadow*(1.-metal));
 // Premultiply here so even fully transparent pixels carry no residual RGB.
 frag=vec4(clamp(c,0.,1.)*fade,fade);
}`;
const reduce=window.Room?.motion||matchMedia('(prefers-reduced-motion: reduce)');
let renderCap=1200,face=null,idle=0;
let canvas,gl,program,uniforms,raf=0,observer,seen=true,enabled=true,stopped=false;
let birth=0,prev=0,liveTo=0,phase=0,reveal=1,angle=0,aim=0,intensity=.33,heat=.33,speed=0,gx=0,gy=0,dx=0,dy=0;
function create(){
 gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power',depth:false,stencil:false});
 if(!gl)return;
 const gpu=gl.getExtension('WEBGL_debug_renderer_info');
 if(gpu&&/swiftshader|llvmpipe/i.test(gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL)))renderCap=540;
 const shader=(type,source)=>{
  const sh=gl.createShader(type); gl.shaderSource(sh,source); gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  return sh;
 };
 program=gl.createProgram();
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,pixel);
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
 gl.deleteShader(vs);gl.deleteShader(fs);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 uniforms=Object.fromEntries(['t','heat','turn','boot','speed','px','gaze','day'].map(k=>[k,gl.getUniformLocation(program,k)]));
}
function frame(now){
 raf=0;
 if(!seen||!gl||document.hidden||stopped||!enabled||!canvas?.isConnected)return;
 const dt=Math.min(.06,Math.max(.001,(now-prev)/1000));prev=now;
 const snap=reduce.matches;
 if(!snap)phase+=dt;
 const ease=snap?1:1-Math.exp(-dt*15);
 const delta=aim-angle;
 angle+=delta*ease; heat+=(intensity-heat)*ease;
 speed=snap?0:Math.max(Math.min(1,Math.abs(delta)*1.7),speed*Math.exp(-dt*4));
 gx+=(dx-gx)*ease;gy+=(dy-gy)*ease;
 if(birth===null)birth=now;
 reveal=snap?1:Math.min(1,(now-birth)/860);
 if(snap)birth=now-1000;
 const put=(k,v)=>gl.uniform1f(uniforms[k],v);
 put('t',phase);put('turn',angle);put('boot',reveal);put('speed',speed);
 put('day',document.documentElement.dataset.theme==='day'?1:0);put('heat',heat);put('px',1.55/canvas.width);gl.uniform2f(uniforms.gaze,gx,gy);
 gl.drawArrays(gl.TRIANGLES,0,3);
 canvas.style.opacity='1';face?.classList.add('liveLook');
 if(!snap&&(reveal<1||now<liveTo||Math.abs(delta)>.001))raf=requestAnimationFrame(frame);
 else if(!snap)idle=setTimeout(()=>{if(!raf&&enabled&&seen&&!document.hidden)raf=requestAnimationFrame(frame)},renderCap<600?65:26);
}
function wake(delay=1500){
 if(!gl||!enabled||stopped)return;
 clearTimeout(idle);liveTo=performance.now()+delay;
 if(!raf)raf=requestAnimationFrame(frame);
}
function fit(){
 if(!canvas?.isConnected)return;
 const w=Math.ceil(Math.min(renderCap,Math.max(320,canvas.clientWidth*Math.min(2.35,Math.max(1.5,devicePixelRatio)))));
 if(canvas.width!==w)canvas.width=canvas.height=w;
 if(gl)gl.viewport(0,0,w,w);
 wake(2400);
}
function init(){
 canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');canvas.style.opacity='0';
 try{create()}catch(e){gl=null;console.warn('Using static dial.',String(e))}
 if(!gl)return;
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stopped=true;canvas.style.opacity='0';face?.classList.remove('liveLook');});
 canvas.addEventListener('webglcontextrestored',()=>{stopped=false;create();fit()});
 observer=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake(2800)});
 observer.observe(canvas);
 new ResizeObserver(fit).observe(canvas);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
 reduce.addEventListener('change',()=>{birth=performance.now()-1500;wake()});
}
window.Hearth={
 mount(host,amount=.24,ignite=false){
  face=host;face.style.setProperty('--dial',amount+'turn');
  if(!canvas)init();
  if(!gl)return;
  host.prepend(canvas);enabled=true;
  birth=ignite&&!reduce.matches?null:performance.now()-1300;
  heat=intensity=Math.min(1,amount*1.5);aim=angle=amount*Math.PI*2;dx=dy=gx=gy=0;
  fit();wake(4600);
 },
 set(amount,x=0,y=0){face?.style.setProperty('--dial',amount+'turn');intensity=Math.min(1,amount*1.5);aim=amount*Math.PI*2;dx=x;dy=y;wake(2600)},
 refresh(){if(gl&&enabled&&canvas?.isConnected){cancelAnimationFrame(raf);clearTimeout(idle);frame(performance.now())}},
 live(){return !!gl&&!stopped&&!reduce.matches},
 replay(){birth=null;wake(4200)},
 pause(){enabled=false;clearTimeout(idle);cancelAnimationFrame(raf);raf=0}
};
})();

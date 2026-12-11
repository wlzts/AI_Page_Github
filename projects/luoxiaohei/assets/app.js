(()=>{var $c=0,Cs=1,Qc=2,Ps=1,eu=2,ri=3,ai=0,Ct=1,Pt=2,vi=0,ji=1,Ls=2,Us=3,Ns=4,tu=5,Ri=100,iu=101,ru=102,Is=103,Ds=104,au=200,nu=201,su=202,ou=203,un=204,hn=205,lu=206,cu=207,uu=208,hu=209,du=210,pu=211,fu=212,mu=213,gu=214,vu=0,_u=1,xu=2,ia=3,yu=4,Mu=5,Su=6,Eu=7,Os=0,Tu=1,bu=2,_i=0,wu=1,Au=2,Ru=3,Fs=4,Cu=5,Pu=6,Bs=300,Yi=301,Ji=302,dn=303,pn=304,ra=306,fn=1e3,qt=1001,mn=1002,Mt=1003,zs=1004,gn=1005,ht=1006,Lu=1007,Ki=1008,xi=1009,Uu=1010,Nu=1011,vn=1012,Gs=1013,yi=1014,Mi=1015,Cr=1016,Vs=1017,Hs=1018,Ci=1020,Iu=1021,jt=1023,Du=1024,Ou=1025,Pi=1026,Zi=1027,Fu=1028,ks=1029,Bu=1030,Ws=1031,Xs=1033,_n=33776,xn=33777,yn=33778,Mn=33779,qs=35840,js=35841,Ys=35842,Js=35843,Ks=36196,Zs=37492,$s=37496,Qs=37808,eo=37809,to=37810,io=37811,ro=37812,ao=37813,no=37814,so=37815,oo=37816,lo=37817,co=37818,uo=37819,ho=37820,po=37821,Sn=36492,fo=36494,mo=36495,zu=36283,go=36284,vo=36285,_o=36286,aa=2300,na=2301,En=2302,xo=2400,yo=2401,Mo=2402,So=3e3,Li=3001,Gu=3200,Vu=3201,Eo=0,Hu=1,Bt="",nt="srgb",ni="srgb-linear",Tn="display-p3",sa="display-p3-linear",oa="linear",tt="srgb",la="rec709",ca="p3",$i=7680,To=519,ku=512,Wu=513,Xu=514,bo=515,qu=516,ju=517,Yu=518,Ju=519,wo=35044,Ao="300 es",bn=1035,si=2e3,ua=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=1234567,er=Math.PI/180,Pr=180/Math.PI;function Ui(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+"-"+St[t&255]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[i&63|128]+St[i>>8&255]+"-"+St[i>>16&255]+St[i>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function dt(e,t,i){return Math.max(t,Math.min(i,e))}function wn(e,t){return(e%t+t)%t}function Ku(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Zu(e,t,i){return e!==t?(i-e)/(t-e):0}function Lr(e,t,i){return(1-i)*e+i*t}function $u(e,t,i,r){return Lr(e,t,1-Math.exp(-i*r))}function Qu(e,t=1){return t-Math.abs(wn(e,t*2)-t)}function eh(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function th(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function ih(e,t){return e+Math.floor(Math.random()*(t-e+1))}function rh(e,t){return e+Math.random()*(t-e)}function ah(e){return e*(.5-Math.random())}function nh(e){e!==void 0&&(Ro=e);let t=Ro+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sh(e){return e*er}function oh(e){return e*Pr}function An(e){return(e&e-1)===0&&e!==0}function lh(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ha(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ch(e,t,i,r,a){const n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),u=n((t+r)/2),c=s((t+r)/2),h=n((t-r)/2),d=s((t-r)/2),f=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*h,l*d,o*u);break;case"YZY":e.set(l*d,o*c,l*h,o*u);break;case"ZXZ":e.set(l*h,l*d,o*c,o*u);break;case"XZX":e.set(o*c,l*g,l*f,o*u);break;case"YXY":e.set(l*f,o*c,l*g,o*u);break;case"ZYZ":e.set(l*g,l*f,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function wt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var uh={DEG2RAD:er,RAD2DEG:Pr,generateUUID:Ui,clamp:dt,euclideanModulo:wn,mapLinear:Ku,inverseLerp:Zu,lerp:Lr,damp:$u,pingpong:Qu,smoothstep:eh,smootherstep:th,randInt:ih,randFloat:rh,randFloatSpread:ah,seededRandom:nh,degToRad:sh,radToDeg:oh,isPowerOfTwo:An,ceilPowerOfTwo:lh,floorPowerOfTwo:ha,setQuaternionFromProperEuler:ch,normalize:wt,denormalize:tr},te=class wc{constructor(t=0,i=0){wc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class Ac{constructor(t,i,r,a,n,s,o,l,u){Ac.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,u)}set(t,i,r,a,n,s,o,l,u){const c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],u=r[1],c=r[4],h=r[7],d=r[2],f=r[5],g=r[8],v=a[0],m=a[3],p=a[6],_=a[1],x=a[4],y=a[7],R=a[2],S=a[5],b=a[8];return n[0]=s*v+o*_+l*R,n[3]=s*m+o*x+l*S,n[6]=s*p+o*y+l*b,n[1]=u*v+c*_+h*R,n[4]=u*m+c*x+h*S,n[7]=u*p+c*y+h*b,n[2]=d*v+f*_+g*R,n[5]=d*m+f*x+g*S,n[8]=d*p+f*y+g*b,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return i*s*c-i*o*u-r*n*c+r*o*l+a*n*u-a*s*l}invert(){const t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],h=c*s-o*u,d=o*l-c*n,f=u*n-s*l,g=i*h+r*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(a*u-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=f*v,t[7]=(r*l-u*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){const l=Math.cos(n),u=Math.sin(n);return this.set(r*l,r*u,-r*(l*s+u*o)+s+t,-a*u,a*l,-a*(-u*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Rn.makeScale(t,i)),this}rotate(t){return this.premultiply(Rn.makeRotation(-t)),this}translate(t,i){return this.premultiply(Rn.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rn=new ke;function Co(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ur(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hh(){const e=Ur("canvas");return e.style.display="block",e}var Po={};function Nr(e){e in Po||(Po[e]=!0,console.warn(e))}var Lo=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uo=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),da={[ni]:{transfer:oa,primaries:la,toReference:e=>e,fromReference:e=>e},[nt]:{transfer:tt,primaries:la,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[sa]:{transfer:oa,primaries:ca,toReference:e=>e.applyMatrix3(Uo),fromReference:e=>e.applyMatrix3(Lo)},[Tn]:{transfer:tt,primaries:ca,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Uo),fromReference:e=>e.applyMatrix3(Lo).convertLinearToSRGB()}},dh=new Set([ni,sa]),Ye={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!dh.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;const r=da[t].toReference,a=da[i].fromReference;return a(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return da[e].primaries},getTransfer:function(e){return e===Bt?oa:da[e].transfer}};function ir(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Cn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var rr,No=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rr===void 0&&(rr=Ur("canvas")),rr.width=e.width,rr.height=e.height;const i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=ir(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ph=0,Io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Ui(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Pn(r[n].image)):a.push(Pn(r[n]))}else a=Pn(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Pn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?No.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fh=0,zt=class ln extends Qi{constructor(t=ln.DEFAULT_IMAGE,i=ln.DEFAULT_MAPPING,r=qt,a=qt,n=ht,s=Ki,o=jt,l=xi,u=ln.DEFAULT_ANISOTROPY,c=Bt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Ui(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Li?nt:Bt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case qt:t.x=t.x<0?0:1;break;case mn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case qt:t.y=t.y<0?0:1;break;case mn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nt?Li:So}set encoding(t){Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Li?nt:Bt}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=Bs,zt.DEFAULT_ANISOTROPY=1;var xt=class Rc{constructor(t=0,i=0,r=0,a=1){Rc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n;const s=t.elements,o=s[0],l=s[4],u=s[8],c=s[1],h=s[5],d=s[9],f=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(u-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const p=(o+1)/2,_=(h+1)/2,x=(v+1)/2,y=(l+c)/4,R=(u+f)/4,S=(d+g)/4;return p>_&&p>x?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=y/r,n=R/r):_>x?_<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(_),r=y/a,n=S/a):x<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),r=R/n,a=S/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-d)*(g-d)+(u-f)*(u-f)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(u-f)/m,this.z=(c-l)/m,this.w=Math.acos((o+h+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mh=class extends Qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(Nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Li?nt:Bt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Io(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends mh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Do=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gh=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],u=i[r+2],c=i[r+3];const h=a[n+0],d=a[n+1],f=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c;return}if(s===1){e[t+0]=h,e[t+1]=d,e[t+2]=f,e[t+3]=g;return}if(c!==g||o!==h||l!==d||u!==f){let v=1-s;const m=o*h+l*d+u*f+c*g,p=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const y=Math.sqrt(_),R=Math.atan2(y,m*p);v=Math.sin(v*R)/y,s=Math.sin(s*R)/y}const x=s*p;if(o=o*v+h*x,l=l*v+d*x,u=u*v+f*x,c=c*v+g*x,v===1-s){const y=1/Math.sqrt(o*o+l*l+u*u+c*c);o*=y,l*=y,u*=y,c*=y}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){const s=i[r],o=i[r+1],l=i[r+2],u=i[r+3],c=a[n],h=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+u*c+o*d-l*h,e[t+1]=o*f+u*h+l*c-s*d,e[t+2]=l*f+u*d+s*h-o*c,e[t+3]=u*f-s*c-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),u=s(r/2),c=s(a/2),h=o(i/2),d=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=h*u*c+l*d*f,this._y=l*d*c-h*u*f,this._z=l*u*f+h*d*c,this._w=l*u*c-h*d*f;break;case"YXZ":this._x=h*u*c+l*d*f,this._y=l*d*c-h*u*f,this._z=l*u*f-h*d*c,this._w=l*u*c+h*d*f;break;case"ZXY":this._x=h*u*c-l*d*f,this._y=l*d*c+h*u*f,this._z=l*u*f+h*d*c,this._w=l*u*c-h*d*f;break;case"ZYX":this._x=h*u*c-l*d*f,this._y=l*d*c+h*u*f,this._z=l*u*f-h*d*c,this._w=l*u*c+h*d*f;break;case"YZX":this._x=h*u*c+l*d*f,this._y=l*d*c+h*u*f,this._z=l*u*f-h*d*c,this._w=l*u*c-h*d*f;break;case"XZY":this._x=h*u*c-l*d*f,this._y=l*d*c-h*u*f,this._z=l*u*f+h*d*c,this._w=l*u*c+h*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10],h=i+s+c;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){const d=2*Math.sqrt(1+i-s-c);this._w=(u-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){const d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+u)/d}else{const d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+n*s+r*l-a*o,this._y=r*u+n*o+a*s-i*l,this._z=a*u+n*l+i*o-r*s,this._w=n*u-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,a=this._z,n=this._w;let s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;const o=1-s*s;if(o<=Number.EPSILON){const d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const l=Math.sqrt(o),u=Math.atan2(l,s),c=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=n*c+this._w*h,this._x=i*c+this._x*h,this._y=r*c+this._y*h,this._z=a*c+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class Cc{constructor(t=0,i=0,r=0){Cc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Oo.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Oo.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){const i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,u=2*(s*a-o*r),c=2*(o*i-n*a),h=2*(n*r-s*i);return this.x=i+l*u+s*h-o*c,this.y=r+l*c+o*u-n*h,this.z=a+l*h+n*c-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ln.copy(this).projectOnVector(t),this.sub(Ln)}reflect(t){return this.sub(Ln.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ln=new C,Oo=new Lt,$t=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Yt):Yt.fromBufferAttribute(a,n),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}const r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),fa.subVectors(this.max,Ir),ar.subVectors(e.a,Ir),nr.subVectors(e.b,Ir),sr.subVectors(e.c,Ir),Si.subVectors(nr,ar),Ei.subVectors(sr,nr),Ii.subVectors(ar,sr);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Ii.z,Ii.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Ii.z,0,-Ii.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Ii.y,Ii.x,0];return!Un(t,ar,nr,sr,fa)||(t=[1,0,0,0,1,0,0,0,1],!Un(t,ar,nr,sr,fa))?!1:(ma.crossVectors(Si,Ei),t=[ma.x,ma.y,ma.z],Un(t,ar,nr,sr,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new C,new C,new C,new C,new C,new C,new C,new C],Yt=new C,pa=new $t,ar=new C,nr=new C,sr=new C,Si=new C,Ei=new C,Ii=new C,Ir=new C,fa=new C,ma=new C,Di=new C;function Un(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Di.fromArray(e,n);const o=a.x*Math.abs(Di.x)+a.y*Math.abs(Di.y)+a.z*Math.abs(Di.z),l=t.dot(Di),u=i.dot(Di),c=r.dot(Di);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var vh=new $t,Dr=new C,Nn=new C,li=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vh.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const t=Dr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Dr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Nn)),this.expandByPoint(Dr.copy(e.center).sub(Nn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new C,In=new C,ga=new C,Ti=new C,Dn=new C,va=new C,On=new C,Or=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){In.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(In);const a=e.distanceTo(t)*.5,n=-this.direction.dot(ga),s=Ti.dot(this.direction),o=-Ti.dot(ga),l=Ti.lengthSq(),u=Math.abs(1-n*n);let c,h,d,f;if(u>0)if(c=n*o-s,h=n*s-o,f=a*u,c>=0)if(h>=-f)if(h<=f){const g=1/u;c*=g,h*=g,d=c*(c+n*h+2*s)+h*(n*c+h+2*o)+l}else h=a,c=Math.max(0,-(n*h+s)),d=-c*c+h*(h+2*o)+l;else h=-a,c=Math.max(0,-(n*h+s)),d=-c*c+h*(h+2*o)+l;else h<=-f?(c=Math.max(0,-(-n*a+s)),h=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+h*(h+2*o)+l):h<=f?(c=0,h=Math.min(Math.max(-a,-o),a),d=h*(h+2*o)+l):(c=Math.max(0,-(n*a+s)),h=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+h*(h+2*o)+l);else h=n>0?-a:a,c=Math.max(0,-(n*h+s)),d=-c*c+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(In).addScaledVector(ga,h),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,a=e.radius*e.radius;if(r>a)return null;const n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o;const l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(a=(e.min.y-h.y)*u,n=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,n=(e.min.y-h.y)*u),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-h.z)*c,o=(e.max.z-h.z)*c):(s=(e.max.z-h.z)*c,o=(e.min.z-h.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,a){Dn.subVectors(t,e),va.subVectors(i,e),On.crossVectors(Dn,va);let n=this.direction.dot(On),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Ti.subVectors(this.origin,e);const o=s*this.direction.dot(va.crossVectors(Ti,va));if(o<0)return null;const l=s*this.direction.dot(Dn.cross(Ti));if(l<0||o+l>n)return null;const u=-s*Ti.dot(On);return u<0?null:this.at(u/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class Rs{constructor(t,i,r,a,n,s,o,l,u,c,h,d,f,g,v,m){Rs.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,u,c,h,d,f,g,v,m)}set(t,i,r,a,n,s,o,l,u,c,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rs().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,a=1/or.setFromMatrixColumn(t,0).length(),n=1/or.setFromMatrixColumn(t,1).length(),s=1/or.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),u=Math.sin(a),c=Math.cos(n),h=Math.sin(n);if(t.order==="XYZ"){const d=s*c,f=s*h,g=o*c,v=o*h;i[0]=l*c,i[4]=-l*h,i[8]=u,i[1]=f+g*u,i[5]=d-v*u,i[9]=-o*l,i[2]=v-d*u,i[6]=g+f*u,i[10]=s*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,g=u*c,v=u*h;i[0]=d+v*o,i[4]=g*o-f,i[8]=s*u,i[1]=s*h,i[5]=s*c,i[9]=-o,i[2]=f*o-g,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,g=u*c,v=u*h;i[0]=d-v*o,i[4]=-s*h,i[8]=g+f*o,i[1]=f+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*u,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){const d=s*c,f=s*h,g=o*c,v=o*h;i[0]=l*c,i[4]=g*u-f,i[8]=d*u+v,i[1]=l*h,i[5]=v*u+d,i[9]=f*u-g,i[2]=-u,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){const d=s*l,f=s*u,g=o*l,v=o*u;i[0]=l*c,i[4]=v-d*h,i[8]=g*h+f,i[1]=h,i[5]=s*c,i[9]=-o*c,i[2]=-u*c,i[6]=f*h+g,i[10]=d-v*h}else if(t.order==="XZY"){const d=s*l,f=s*u,g=o*l,v=o*u;i[0]=l*c,i[4]=-h,i[8]=u*c,i[1]=d*h+v,i[5]=s*c,i[9]=f*h-g,i[2]=g*h-f,i[6]=o*c,i[10]=v*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_h,t,xh)}lookAt(t,i,r){const a=this.elements;return Nt.subVectors(t,i),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),bi.crossVectors(r,Nt),bi.lengthSq()===0&&(Math.abs(r.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),bi.crossVectors(r,Nt)),bi.normalize(),_a.crossVectors(Nt,bi),a[0]=bi.x,a[4]=_a.x,a[8]=Nt.x,a[1]=bi.y,a[5]=_a.y,a[9]=Nt.y,a[2]=bi.z,a[6]=_a.z,a[10]=Nt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],u=r[12],c=r[1],h=r[5],d=r[9],f=r[13],g=r[2],v=r[6],m=r[10],p=r[14],_=r[3],x=r[7],y=r[11],R=r[15],S=a[0],b=a[4],P=a[8],T=a[12],E=a[1],I=a[5],B=a[9],Y=a[13],U=a[2],F=a[6],X=a[10],q=a[14],z=a[3],H=a[7],j=a[11],K=a[15];return n[0]=s*S+o*E+l*U+u*z,n[4]=s*b+o*I+l*F+u*H,n[8]=s*P+o*B+l*X+u*j,n[12]=s*T+o*Y+l*q+u*K,n[1]=c*S+h*E+d*U+f*z,n[5]=c*b+h*I+d*F+f*H,n[9]=c*P+h*B+d*X+f*j,n[13]=c*T+h*Y+d*q+f*K,n[2]=g*S+v*E+m*U+p*z,n[6]=g*b+v*I+m*F+p*H,n[10]=g*P+v*B+m*X+p*j,n[14]=g*T+v*Y+m*q+p*K,n[3]=_*S+x*E+y*U+R*z,n[7]=_*b+x*I+y*F+R*H,n[11]=_*P+x*B+y*X+R*j,n[15]=_*T+x*Y+y*q+R*K,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+n*l*h-a*u*h-n*o*d+r*u*d+a*o*f-r*l*f)+v*(+i*l*f-i*u*d+n*s*d-a*s*f+a*u*c-n*l*c)+m*(+i*u*h-i*o*f-n*s*h+r*s*f+n*o*c-r*u*c)+p*(-a*o*c-i*l*h+i*o*d+a*s*h-r*s*d+r*l*c)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=h*m*u-v*d*u+v*l*f-o*m*f-h*l*p+o*d*p,x=g*d*u-c*m*u-g*l*f+s*m*f+c*l*p-s*d*p,y=c*v*u-g*h*u+g*o*f-s*v*f-c*o*p+s*h*p,R=g*h*l-c*v*l-g*o*d+s*v*d+c*o*m-s*h*m,S=i*_+r*x+a*y+n*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return t[0]=_*b,t[1]=(v*d*n-h*m*n-v*a*f+r*m*f+h*a*p-r*d*p)*b,t[2]=(o*m*n-v*l*n+v*a*u-r*m*u-o*a*p+r*l*p)*b,t[3]=(h*l*n-o*d*n-h*a*u+r*d*u+o*a*f-r*l*f)*b,t[4]=x*b,t[5]=(c*m*n-g*d*n+g*a*f-i*m*f-c*a*p+i*d*p)*b,t[6]=(g*l*n-s*m*n-g*a*u+i*m*u+s*a*p-i*l*p)*b,t[7]=(s*d*n-c*l*n+c*a*u-i*d*u-s*a*f+i*l*f)*b,t[8]=y*b,t[9]=(g*h*n-c*v*n-g*r*f+i*v*f+c*r*p-i*h*p)*b,t[10]=(s*v*n-g*o*n+g*r*u-i*v*u-s*r*p+i*o*p)*b,t[11]=(c*o*n-s*h*n-c*r*u+i*h*u+s*r*f-i*o*f)*b,t[12]=R*b,t[13]=(c*v*a-g*h*a+g*r*d-i*v*d-c*r*m+i*h*m)*b,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*b,t[15]=(s*h*a-c*o*a+c*r*l-i*h*l-s*r*d+i*o*d)*b,this}scale(t){const i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,u=n*s,c=n*o;return this.set(u*s+r,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+r,c*l-a*s,0,u*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){const a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,u=n+n,c=s+s,h=o+o,d=n*u,f=n*c,g=n*h,v=s*c,m=s*h,p=o*h,_=l*u,x=l*c,y=l*h,R=r.x,S=r.y,b=r.z;return a[0]=(1-(v+p))*R,a[1]=(f+y)*R,a[2]=(g-x)*R,a[3]=0,a[4]=(f-y)*S,a[5]=(1-(d+p))*S,a[6]=(m+_)*S,a[7]=0,a[8]=(g+x)*b,a[9]=(m-_)*b,a[10]=(1-(d+v))*b,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){const a=this.elements;let n=or.set(a[0],a[1],a[2]).length();const s=or.set(a[4],a[5],a[6]).length(),o=or.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Jt.copy(this);const l=1/n,u=1/s,c=1/o;return Jt.elements[0]*=l,Jt.elements[1]*=l,Jt.elements[2]*=l,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=c,Jt.elements[9]*=c,Jt.elements[10]*=c,i.setFromRotationMatrix(Jt),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=si){const l=this.elements,u=2*n/(i-t),c=2*n/(r-a),h=(i+t)/(i-t),d=(r+a)/(r-a);let f,g;if(o===si)f=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===ua)f=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=si){const l=this.elements,u=1/(i-t),c=1/(r-a),h=1/(s-n),d=(i+t)*u,f=(r+a)*c;let g,v;if(o===si)g=(s+n)*h,v=-2*h;else if(o===ua)g=n*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},or=new C,Jt=new ze,_h=new C(0,0,0),xh=new C(1,1,1),bi=new C,_a=new C,Nt=new C,Fo=new ze,Bo=new Lt,xa=class Pc{constructor(t=0,i=0,r=0,a=Pc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],u=a[5],c=a[9],h=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,n),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Fo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fo,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Bo.setFromEuler(this),this.setFromQuaternion(Bo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xa.DEFAULT_ORDER="XYZ";var Fn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yh=0,zo=new C,lr=new Lt,ui=new ze,ya=new C,Fr=new C,Mh=new C,Sh=new Lt,Go=new C(1,0,0),Vo=new C(0,1,0),Ho=new C(0,0,1),Eh={type:"added"},Th={type:"removed"},It=class cn extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new C,i=new xa,r=new Lt,a=new C(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ze},normalMatrix:{value:new ke}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return lr.setFromAxisAngle(t,i),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,i){return lr.setFromAxisAngle(t,i),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Go,t)}rotateY(t){return this.rotateOnAxis(Vo,t)}rotateZ(t){return this.rotateOnAxis(Ho,t)}translateOnAxis(t,i){return zo.copy(t).applyQuaternion(this.quaternion),this.position.add(zo.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Go,t)}translateY(t){return this.translateOnAxis(Vo,t)}translateZ(t){return this.translateOnAxis(Ho,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ya.copy(t):ya.set(t,i,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Fr,ya,this.up):ui.lookAt(ya,Fr,this.up),this.quaternion.setFromRotationMatrix(ui),a&&(ui.extractRotation(a.matrixWorld),lr.setFromRotationMatrix(ui),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Eh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Th)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){const n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,a=i.length;r<a;r++){const n=i[r];(n.matrixWorldAutoUpdate===!0||t===!0)&&n.updateMatrixWorld(t)}}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const a=this.children;for(let n=0,s=a.length;n<s;n++){const o=a[n];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];n(t.shapes,h)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){const o=s(t.geometries),l=s(t.materials),u=s(t.textures),c=s(t.images),h=s(t.shapes),d=s(t.skeletons),f=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),c.length>0&&(r.images=c),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const a=t.children[r];this.add(a.clone())}return this}};It.DEFAULT_UP=new C(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=new C,hi=new C,Bn=new C,di=new C,cr=new C,ur=new C,ko=new C,zn=new C,Gn=new C,Vn=new C,Ma=!1,Br=class qi{constructor(t=new C,i=new C,r=new C){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Kt.subVectors(t,i),a.cross(Kt);const n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Kt.subVectors(a,i),hi.subVectors(r,i),Bn.subVectors(t,i);const s=Kt.dot(Kt),o=Kt.dot(hi),l=Kt.dot(Bn),u=hi.dot(hi),c=hi.dot(Bn),h=s*u-o*o;if(h===0)return n.set(0,0,0),null;const d=1/h,f=(u*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-f-g,g,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getUV(t,i,r,a,n,s,o,l){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),this.getInterpolation(t,i,r,a,n,s,o,l)}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,di.x),l.addScaledVector(s,di.y),l.addScaledVector(o,di.z),l)}static isFrontFacing(t,i,r,a){return Kt.subVectors(r,i),hi.subVectors(t,i),Kt.cross(hi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kt.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Kt.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return qi.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,a,n){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),qi.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}getInterpolation(t,i,r,a,n){return qi.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,a=this.b,n=this.c;let s,o;cr.subVectors(a,r),ur.subVectors(n,r),zn.subVectors(t,r);const l=cr.dot(zn),u=ur.dot(zn);if(l<=0&&u<=0)return i.copy(r);Gn.subVectors(t,a);const c=cr.dot(Gn),h=ur.dot(Gn);if(c>=0&&h<=c)return i.copy(a);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(cr,s);Vn.subVectors(t,n);const f=cr.dot(Vn),g=ur.dot(Vn);if(g>=0&&f<=g)return i.copy(n);const v=f*u-l*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),i.copy(r).addScaledVector(ur,o);const m=c*g-f*h;if(m<=0&&h-c>=0&&f-g>=0)return ko.subVectors(n,a),o=(h-c)/(h-c+(f-g)),i.copy(a).addScaledVector(ko,o);const p=1/(m+v+d);return s=v*p,o=d*p,i.copy(r).addScaledVector(cr,s).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Hn(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=wn(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Hn(n,a,e+1/3),this.g=Hn(n,a,e),this.b=Hn(n,a,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=nt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){const i=Wo[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return Ye.fromWorkingColorSpace(Et.copy(this),e),Math.round(dt(Et.r*255,0,255))*65536+Math.round(dt(Et.g*255,0,255))*256+Math.round(dt(Et.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Et.copy(this),t);const i=Et.r,r=Et.g,a=Et.b,n=Math.max(i,r,a),s=Math.min(i,r,a);let o,l;const u=(s+n)/2;if(s===n)o=0,l=0;else{const c=n-s;switch(l=u<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=nt){Ye.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,i=Et.g,r=Et.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Sa);const i=Lr(wi.h,Sa.h,t),r=Lr(wi.s,Sa.s,t),a=Lr(wi.l,Sa.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Ce;Ce.NAMES=Wo;var bh=0,zr=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=ji,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=un,this.blendDst=hn,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=To,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==un&&(i.blendSrc=this.blendSrc),this.blendDst!==hn&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ia&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==To&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const n=[];for(const s in a){const o=a[s];delete o.metadata,n.push(o)}return n}if(t){const a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Os,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},N0=wh();function wh(){const e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const u=l-127;u<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):u<-14?(r[l]=1024>>-u-14,r[l|256]=1024>>-u-14|32768,a[l]=-u-1,a[l|256]=-u-1):u<=15?(r[l]=u+15<<10,r[l|256]=u+15<<10|32768,a[l]=13,a[l|256]=13):u<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}const n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,c=0;for(;!(u&8388608);)u<<=1,c-=8388608;u&=-8388609,c+=947912704,n[l]=u|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var ct=new C,Ea=new te,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),r=wt(r,this.array),a=wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wo&&(e.usage=this.usage),e}},Xo=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},qo=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ne=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ah=0,Vt=new ze,kn=new It,hr=new C,Dt=new $t,Gr=new $t,yt=new C,pt=class Lc extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Co(t)?qo:Xo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const n=new ke().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vt.makeRotationFromQuaternion(t),this.applyMatrix4(Vt),this}rotateX(t){return Vt.makeRotationX(t),this.applyMatrix4(Vt),this}rotateY(t){return Vt.makeRotationY(t),this.applyMatrix4(Vt),this}rotateZ(t){return Vt.makeRotationZ(t),this.applyMatrix4(Vt),this}translate(t,i,r){return Vt.makeTranslation(t,i,r),this.applyMatrix4(Vt),this}scale(t,i,r){return Vt.makeScale(t,i,r),this.applyMatrix4(Vt),this}lookAt(t){return kn.lookAt(t),kn.updateMatrix(),this.applyMatrix4(kn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){const i=[];for(let r=0,a=t.length;r<a;r++){const n=t[r];i.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new Ne(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){const n=i[r];Dt.setFromBufferAttribute(n),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){const r=this.boundingSphere.center;if(Dt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){const o=i[n];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Dt.min,Gr.min),Dt.expandByPoint(yt),yt.addVectors(Dt.max,Gr.max),Dt.expandByPoint(yt)):(Dt.expandByPoint(Gr.min),Dt.expandByPoint(Gr.max))}Dt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)yt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(yt));if(i)for(let n=0,s=i.length;n<s;n++){const o=i[n],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)yt.fromBufferAttribute(o,u),l&&(hr.fromBufferAttribute(t,u),yt.add(hr)),a=Math.max(a,r.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.array,a=i.position.array,n=i.normal.array,s=i.uv.array,o=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,u=[],c=[];for(let E=0;E<o;E++)u[E]=new C,c[E]=new C;const h=new C,d=new C,f=new C,g=new te,v=new te,m=new te,p=new C,_=new C;function x(E,I,B){h.fromArray(a,E*3),d.fromArray(a,I*3),f.fromArray(a,B*3),g.fromArray(s,E*2),v.fromArray(s,I*2),m.fromArray(s,B*2),d.sub(h),f.sub(h),v.sub(g),m.sub(g);const Y=1/(v.x*m.y-m.x*v.y);isFinite(Y)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(Y),_.copy(f).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(Y),u[E].add(p),u[I].add(p),u[B].add(p),c[E].add(_),c[I].add(_),c[B].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:r.length}]);for(let E=0,I=y.length;E<I;++E){const B=y[E],Y=B.start,U=B.count;for(let F=Y,X=Y+U;F<X;F+=3)x(r[F+0],r[F+1],r[F+2])}const R=new C,S=new C,b=new C,P=new C;function T(E){b.fromArray(n,E*3),P.copy(b);const I=u[E];R.copy(I),R.sub(b.multiplyScalar(b.dot(I))).normalize(),S.crossVectors(P,I);const B=S.dot(c[E])<0?-1:1;l[E*4]=R.x,l[E*4+1]=R.y,l[E*4+2]=R.z,l[E*4+3]=B}for(let E=0,I=y.length;E<I;++E){const B=y[E],Y=B.start,U=B.count;for(let F=Y,X=Y+U;F<X;F+=3)T(r[F+0]),T(r[F+1]),T(r[F+2])}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Gt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);const a=new C,n=new C,s=new C,o=new C,l=new C,u=new C,c=new C,h=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),c.subVectors(s,n),h.subVectors(a,n),c.cross(h),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),u.fromBufferAttribute(r,m),o.add(c),l.add(c),u.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),h.subVectors(a,n),c.cross(h),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)yt.fromBufferAttribute(t,i),yt.normalize(),t.setXYZ(i,yt.x,yt.y,yt.z)}toNonIndexed(){function t(o,l){const u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=u[f++]}return new Gt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Lc,r=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=t(l,r);i.setAttribute(o,u)}const n=this.morphAttributes;for(const o in n){const l=[],u=n[o];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const u=s[o];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const l in r){const u=r[l];t.data.attributes[l]=u.toJSON(t.data)}const a={};let n=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const a=t.attributes;for(const u in a){const c=a[u];this.setAttribute(u,c.clone(i))}const n=t.morphAttributes;for(const u in n){const c=[],h=n[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let u=0,c=s.length;u<c;u++){const h=s[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=new ze,Oi=new Or,Ta=new li,Yo=new C,dr=new C,pr=new C,fr=new C,Wn=new C,ba=new C,wa=new te,Aa=new te,Ra=new te,Jo=new C,Ko=new C,Zo=new C,Ca=new C,Pa=new C,Je=class extends It{constructor(e=new pt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(a&&s){ba.set(0,0,0);for(let o=0,l=a.length;o<l;o++){const u=s[o],c=a[o];u!==0&&(Wn.fromBufferAttribute(c,e),n?ba.addScaledVector(Wn,u):ba.addScaledVector(Wn.sub(t),u))}t.add(ba)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(a),Oi.copy(e.ray).recast(e.near),!(Ta.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ta,Yo)===null||Oi.origin.distanceToSquared(Yo)>(e.far-e.near)**2))&&(jo.copy(a).invert(),Oi.copy(e.ray).applyMatrix4(jo),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,i){let r;const a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,h=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,g=h.length;f<g;f++){const v=h[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,y=_;x<y;x+=3){const R=s.getX(x),S=s.getX(x+1),b=s.getX(x+2);r=La(this,m,e,i,l,u,c,R,S,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const f=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){const p=s.getX(v),_=s.getX(v+1),x=s.getX(v+2);r=La(this,n,e,i,l,u,c,p,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,g=h.length;f<g;f++){const v=h[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,y=_;x<y;x+=3){const R=x,S=x+1,b=x+2;r=La(this,m,e,i,l,u,c,R,S,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){const p=v,_=v+1,x=v+2;r=La(this,n,e,i,l,u,c,p,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Rh(e,t,i,r,a,n,s,o){let l;if(t.side===Ct?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ai,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(e.matrixWorld);const u=i.ray.origin.distanceTo(Pa);return u<i.near||u>i.far?null:{distance:u,point:Pa.clone(),object:e}}function La(e,t,i,r,a,n,s,o,l,u){e.getVertexPosition(o,dr),e.getVertexPosition(l,pr),e.getVertexPosition(u,fr);const c=Rh(e,t,i,r,dr,pr,fr,Ca);if(c){a&&(wa.fromBufferAttribute(a,o),Aa.fromBufferAttribute(a,l),Ra.fromBufferAttribute(a,u),c.uv=Br.getInterpolation(Ca,dr,pr,fr,wa,Aa,Ra,new te)),n&&(wa.fromBufferAttribute(n,o),Aa.fromBufferAttribute(n,l),Ra.fromBufferAttribute(n,u),c.uv1=Br.getInterpolation(Ca,dr,pr,fr,wa,Aa,Ra,new te),c.uv2=c.uv1),s&&(Jo.fromBufferAttribute(s,o),Ko.fromBufferAttribute(s,l),Zo.fromBufferAttribute(s,u),c.normal=Br.getInterpolation(Ca,dr,pr,fr,Jo,Ko,Zo,new C),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:l,c:u,normal:new C,materialIndex:0};Br.getNormal(dr,pr,fr,h.normal),c.face=h}return c}var mr=class Uc extends pt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};const o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);const l=[],u=[],c=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2));function g(v,m,p,_,x,y,R,S,b,P,T){const E=y/b,I=R/P,B=y/2,Y=R/2,U=S/2,F=b+1,X=P+1;let q=0,z=0;const H=new C;for(let j=0;j<X;j++){const K=j*I-Y;for(let O=0;O<F;O++){const J=O*E-B;H[v]=J*_,H[m]=K*x,H[p]=U,u.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=S>0?1:-1,c.push(H.x,H.y,H.z),h.push(O/b),h.push(1-j/P),q+=1}}for(let j=0;j<P;j++)for(let K=0;K<b;K++){const O=d+K+F*j,J=d+K+F*(j+1),he=d+(K+1)+F*(j+1),ge=d+(K+1)+F*j;l.push(O,J,ge),l.push(J,he,ge),z+=6}o.addGroup(f,z,T),f+=z,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(e){const t={};for(const i in e){t[i]={};for(const r in e[i]){const a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function At(e){const t={};for(let i=0;i<e.length;i++){const r=gr(e[i]);for(const a in r)t[a]=r[a]}return t}function Ch(e){const t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function $o(e){return e.getRenderTarget()===null?e.outputColorSpace:Ye.workingColorSpace}var Ph={clone:gr,merge:At},Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xn=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ot=class extends Xn{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const n=this.view;if(this.view!==null&&this.view.enabled){const o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,_r=1,Nh=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(vr,_r,e,t);r.layers=this.layers,this.add(r);const a=new Ot(vr,_r,e,t);a.layers=this.layers,this.add(a);const n=new Ot(vr,_r,e,t);n.layers=this.layers,this.add(n);const s=new Ot(vr,_r,e,t);s.layers=this.layers,this.add(s);const o=new Ot(vr,_r,e,t);o.layers=this.layers,this.add(o);const l=new Ot(vr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(const l of t)this.remove(l);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,n,s,o,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(c,h,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Qo=class extends zt{constructor(e,t,i,r,a,n,s,o,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,i,r,a,n,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ih=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Li?nt:Bt),this.texture=new Qo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mr(5,5,5),a=new Ai({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:vi});a.uniforms.tEquirect.value=t;const n=new Je(r,a),s=t.minFilter;return t.minFilter===Ki&&(t.minFilter=ht),new Nh(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){const a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},qn=new C,Dh=new C,Oh=new ke,Fi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qn.subVectors(i,t).cross(Dh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(qn),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Oh.getNormalMatrix(e),r=this.coplanarPoint(qn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new li,Ua=new C,Na=class{constructor(e=new Fi,t=new Fi,i=new Fi,r=new Fi,a=new Fi,n=new Fi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si){const i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],u=r[5],c=r[6],h=r[7],d=r[8],f=r[9],g=r[10],v=r[11],m=r[12],p=r[13],_=r[14],x=r[15];if(i[0].setComponents(o-a,h-l,v-d,x-m).normalize(),i[1].setComponents(o+a,h+l,v+d,x+m).normalize(),i[2].setComponents(o+n,h+u,v+f,x+p).normalize(),i[3].setComponents(o-n,h-u,v-f,x-p).normalize(),i[4].setComponents(o-s,h-c,v-g,x-_).normalize(),t===si)i[5].setComponents(o+s,h+c,v+g,x+_).normalize();else if(t===ua)i[5].setComponents(s,c,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ua.x=r.normal.x>0?e.max.x:e.min.x,Ua.y=r.normal.y>0?e.max.y:e.min.y,Ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function el(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Fh(e,t){const i=t.isWebGL2,r=new WeakMap;function a(u,c){const h=u.array,d=u.usage,f=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,d),u.onUploadCallback();let v;if(h instanceof Float32Array)v=e.FLOAT;else if(h instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(i)v=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=e.SHORT;else if(h instanceof Uint32Array)v=e.UNSIGNED_INT;else if(h instanceof Int32Array)v=e.INT;else if(h instanceof Int8Array)v=e.BYTE;else if(h instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:f}}function n(u,c,h){const d=c.array,f=c._updateRange,g=c.updateRanges;if(e.bindBuffer(h,u),f.count===-1&&g.length===0&&e.bufferSubData(h,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){const p=g[v];i?e.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):e.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}f.count!==-1&&(i?e.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):e.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),r.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const c=r.get(u);c&&(e.deleteBuffer(c.buffer),r.delete(u))}function l(u,c){if(u.isGLBufferAttribute){const d=r.get(u);(!d||d.version<u.version)&&r.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const h=r.get(u);if(h===void 0)r.set(u,a(u,c));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,u,c),h.version=u.version}}return{get:s,remove:o,update:l}}var Ht=class Nc extends pt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};const n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),u=o+1,c=l+1,h=t/o,d=i/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const _=p*d-s;for(let x=0;x<u;x++){const y=x*h-n;g.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const x=_+u*p,y=_+u*(p+1),R=_+1+u*(p+1),S=_+1+u*p;f.push(x,y,S),f.push(y,R,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.width,t.height,t.widthSegments,t.heightSegments)}},Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$h=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,od=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",md=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ld=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Up=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$p=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,af=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,of=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,df=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ff=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:Bh,alphahash_pars_fragment:zh,alphamap_fragment:Gh,alphamap_pars_fragment:Vh,alphatest_fragment:Hh,alphatest_pars_fragment:kh,aomap_fragment:Wh,aomap_pars_fragment:Xh,batching_pars_vertex:qh,batching_vertex:jh,begin_vertex:Yh,beginnormal_vertex:Jh,bsdfs:Kh,iridescence_fragment:Zh,bumpmap_pars_fragment:$h,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:td,clipping_planes_vertex:id,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:nd,color_vertex:sd,common:od,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:ud,displacementmap_vertex:hd,emissivemap_fragment:dd,emissivemap_pars_fragment:pd,colorspace_fragment:fd,colorspace_pars_fragment:md,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:_d,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Ld,envmap_vertex:yd,fog_vertex:Md,fog_pars_vertex:Sd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:bd,lightmap_fragment:wd,lightmap_pars_fragment:Ad,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Pd,lights_toon_fragment:Ud,lights_toon_pars_fragment:Nd,lights_phong_fragment:Id,lights_phong_pars_fragment:Dd,lights_physical_fragment:Od,lights_physical_pars_fragment:Fd,lights_fragment_begin:Bd,lights_fragment_maps:zd,lights_fragment_end:Gd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:qd,map_particle_fragment:jd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:Kd,morphcolor_vertex:Zd,morphnormal_vertex:$d,morphtarget_pars_vertex:Qd,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:ip,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:np,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:up,opaque_fragment:hp,packing:dp,premultiplied_alpha_fragment:pp,project_vertex:fp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:Ep,skinning_pars_vertex:Tp,skinning_vertex:bp,skinnormal_vertex:wp,specularmap_fragment:Ap,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Pp,transmission_fragment:Lp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Ip,uv_vertex:Dp,worldpos_vertex:Op,background_vert:Fp,background_frag:Bp,backgroundCube_vert:zp,backgroundCube_frag:Gp,cube_vert:Vp,cube_frag:Hp,depth_vert:kp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:jp,equirect_frag:Yp,linedashed_vert:Jp,linedashed_frag:Kp,meshbasic_vert:Zp,meshbasic_frag:$p,meshlambert_vert:Qp,meshlambert_frag:ef,meshmatcap_vert:tf,meshmatcap_frag:rf,meshnormal_vert:af,meshnormal_frag:nf,meshphong_vert:sf,meshphong_frag:of,meshphysical_vert:lf,meshphysical_frag:cf,meshtoon_vert:uf,meshtoon_frag:hf,points_vert:df,points_frag:pf,shadow_vert:ff,shadow_frag:mf,sprite_vert:gf,sprite_frag:vf},se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Qt={basic:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:At([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:At([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:At([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:At([se.points,se.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:At([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:At([se.common,se.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:At([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:At([se.sprite,se.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:At([se.common,se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:At([se.lights,se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Qt.physical={uniforms:At([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Ia={r:0,b:0,g:0};function _f(e,t,i,r,a,n,s){const o=new Ce(0);let l=n===!0?0:1,u,c,h=null,d=0,f=null;function g(m,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?i:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);const y=e.xr.getEnvironmentBlendMode();y==="additive"?r.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ra)?(c===void 0&&(c=new Je(new mr(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:gr(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==tt,(h!==x||d!==x.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Je(new Ht(2,2),new Ai({name:"BackgroundMaterial",uniforms:gr(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(x.colorSpace)!==tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==e.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null))}function v(m,p){m.getRGB(Ia,$o(e)),r.buffers.color.setClear(Ia.r,Ia.g,Ia.b,p,s)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(o,l)},render:g}}function xf(e,t,i,r){const a=e.getParameter(e.MAX_VERTEX_ATTRIBS),n=r.isWebGL2?null:t.get("OES_vertex_array_object"),s=r.isWebGL2||n!==null,o={},l=m(null);let u=l,c=!1;function h(U,F,X,q,z){let H=!1;if(s){const j=v(q,X,F);u!==j&&(u=j,f(u.object)),H=p(U,q,X,z),H&&_(U,q,X,z)}else{const j=F.wireframe===!0;(u.geometry!==q.id||u.program!==X.id||u.wireframe!==j)&&(u.geometry=q.id,u.program=X.id,u.wireframe=j,H=!0)}z!==null&&i.update(z,e.ELEMENT_ARRAY_BUFFER),(H||c)&&(c=!1,P(U,F,X,q),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(z).buffer))}function d(){return r.isWebGL2?e.createVertexArray():n.createVertexArrayOES()}function f(U){return r.isWebGL2?e.bindVertexArray(U):n.bindVertexArrayOES(U)}function g(U){return r.isWebGL2?e.deleteVertexArray(U):n.deleteVertexArrayOES(U)}function v(U,F,X){const q=X.wireframe===!0;let z=o[U.id];z===void 0&&(z={},o[U.id]=z);let H=z[F.id];H===void 0&&(H={},z[F.id]=H);let j=H[q];return j===void 0&&(j=m(d()),H[q]=j),j}function m(U){const F=[],X=[],q=[];for(let z=0;z<a;z++)F[z]=0,X[z]=0,q[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:q,object:U,attributes:{},index:null}}function p(U,F,X,q){const z=u.attributes,H=F.attributes;let j=0;const K=X.getAttributes();for(const O in K)if(K[O].location>=0){const J=z[O];let he=H[O];if(he===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(he=U.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;j++}return u.attributesNum!==j||u.index!==q}function _(U,F,X,q){const z={},H=F.attributes;let j=0;const K=X.getAttributes();for(const O in K)if(K[O].location>=0){let J=H[O];J===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));const he={};he.attribute=J,J&&J.data&&(he.data=J.data),z[O]=he,j++}u.attributes=z,u.attributesNum=j,u.index=q}function x(){const U=u.newAttributes;for(let F=0,X=U.length;F<X;F++)U[F]=0}function y(U){R(U,0)}function R(U,F){const X=u.newAttributes,q=u.enabledAttributes,z=u.attributeDivisors;X[U]=1,q[U]===0&&(e.enableVertexAttribArray(U),q[U]=1),z[U]!==F&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),z[U]=F)}function S(){const U=u.newAttributes,F=u.enabledAttributes;for(let X=0,q=F.length;X<q;X++)F[X]!==U[X]&&(e.disableVertexAttribArray(X),F[X]=0)}function b(U,F,X,q,z,H,j){j===!0?e.vertexAttribIPointer(U,F,X,z,H):e.vertexAttribPointer(U,F,X,q,z,H)}function P(U,F,X,q){if(r.isWebGL2===!1&&(U.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const z=q.attributes,H=X.getAttributes(),j=F.defaultAttributeValues;for(const K in H){const O=H[K];if(O.location>=0){let J=z[K];if(J===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){const he=J.normalized,ge=J.itemSize,ye=i.get(J);if(ye===void 0)continue;const be=ye.buffer,Oe=ye.type,Se=ye.bytesPerElement,De=r.isWebGL2===!0&&(Oe===e.INT||Oe===e.UNSIGNED_INT||J.gpuType===Gs);if(J.isInterleavedBufferAttribute){const L=J.data,ne=L.stride,Q=J.offset;if(L.isInstancedInterleavedBuffer){for(let ee=0;ee<O.locationSize;ee++)R(O.location+ee,L.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ee=0;ee<O.locationSize;ee++)y(O.location+ee);e.bindBuffer(e.ARRAY_BUFFER,be);for(let ee=0;ee<O.locationSize;ee++)b(O.location+ee,ge/O.locationSize,Oe,he,ne*Se,(Q+ge/O.locationSize*ee)*Se,De)}else{if(J.isInstancedBufferAttribute){for(let L=0;L<O.locationSize;L++)R(O.location+L,J.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let L=0;L<O.locationSize;L++)y(O.location+L);e.bindBuffer(e.ARRAY_BUFFER,be);for(let L=0;L<O.locationSize;L++)b(O.location+L,ge/O.locationSize,Oe,he,ge*Se,ge/O.locationSize*L*Se,De)}}else if(j!==void 0){const he=j[K];if(he!==void 0)switch(he.length){case 2:e.vertexAttrib2fv(O.location,he);break;case 3:e.vertexAttrib3fv(O.location,he);break;case 4:e.vertexAttrib4fv(O.location,he);break;default:e.vertexAttrib1fv(O.location,he)}}}}S()}function T(){B();for(const U in o){const F=o[U];for(const X in F){const q=F[X];for(const z in q)g(q[z].object),delete q[z];delete F[X]}delete o[U]}}function E(U){if(o[U.id]===void 0)return;const F=o[U.id];for(const X in F){const q=F[X];for(const z in q)g(q[z].object),delete q[z];delete F[X]}delete o[U.id]}function I(U){for(const F in o){const X=o[F];if(X[U.id]===void 0)continue;const q=X[U.id];for(const z in q)g(q[z].object),delete q[z];delete X[U.id]}}function B(){Y(),c=!0,u!==l&&(u=l,f(u.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:Y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:y,disableUnusedAttributes:S}}function yf(e,t,i,r){const a=r.isWebGL2;let n;function s(c){n=c}function o(c,h){e.drawArrays(n,c,h),i.update(h,n,1)}function l(c,h,d){if(d===0)return;let f,g;if(a)f=e,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](n,c,h,d),i.update(h,n,d)}function u(c,h,d){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(c[g],h[g]);else{f.multiDrawArraysWEBGL(n,c,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];i.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Mf(e,t,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const s=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext";let o=i.precision!==void 0?i.precision:"highp";const l=n(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const u=s||t.has("WEBGL_draw_buffers"),c=i.logarithmicDepthBuffer===!0,h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=s||t.has("OES_texture_float"),R=x&&y,S=s?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:u,getMaxAnisotropy:a,getMaxPrecision:n,precision:o,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:R,maxSamples:S}}function Sf(e){const t=this;let i=null,r=0,a=!1,n=!1;const s=new Fi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||r!==0||a;return a=d,r=h.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(h,d){i=c(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=e.get(h);if(!a||g===null||g.length===0||n&&!m)n?c(null):u();else{const _=n?0:r,x=_*4;let y=p.clippingState||null;l.value=y,y=c(g,d,x,f);for(let R=0;R!==x;++R)y[R]=i[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)s.copy(h[x]).applyMatrix4(_,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ef(e){let t=new WeakMap;function i(s,o){return o===dn?s.mapping=Yi:o===pn&&(s.mapping=Ji),s}function r(s){if(s&&s.isTexture){const o=s.mapping;if(o===dn||o===pn)if(t.has(s)){const l=t.get(s).texture;return i(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const u=new Ih(l.height/2);return u.fromEquirectangularTexture(e,s),t.set(s,u),s.addEventListener("dispose",a),i(u.texture,s.mapping)}else return null}}return s}function a(s){const o=s.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var jn=class extends Xn{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xr=4,tl=[.125,.215,.35,.446,.526,.582],zi=20,Yn=new jn,il=new Ce,Jn=null,Kn=0,Zn=0,Gi=(1+Math.sqrt(5))/2,yr=1/Gi,rl=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Gi,yr),new C(0,Gi,-yr),new C(yr,0,Gi),new C(-yr,0,Gi),new C(Gi,yr,0),new C(-Gi,yr,0)],al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Jn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel(),this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jn,Kn,Zn),e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:Cr,format:jt,colorSpace:ni,depthBuffer:!1},r=nl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tf(a)),this._blurMaterial=bf(a,e,t)}return r}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Yn)}_sceneToCubeUV(e,t,i,r){const a=new Ot(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,u=o.toneMapping;o.getClearColor(il),o.toneMapping=_i,o.autoClear=!1;const c=new je({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),h=new Je(new mr,c);let d=!1;const f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,d=!0):(c.color.copy(il),d=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));const m=this._cubeSize;Da(r,v*m,g>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(h,a),o.render(e,a)}h.geometry.dispose(),h.material.dispose(),o.toneMapping=u,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Yi||e.mapping===Ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sl());const a=r?this._cubemapMaterial:this._equirectMaterial,n=new Je(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;const o=this._cubeSize;Da(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Yn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),n=rl[(r-1)%rl.length];this._blur(e,r-1,r,a,n)}t.autoClear=i}_blur(e,t,i,r,a){const n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){const o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,c=new Je(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*zi-1),g=a/f,v=isFinite(a)?1+Math.floor(u*g):zi;v>zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${zi}`);const m=[];let p=0;for(let S=0;S<zi;++S){const b=S/g,P=Math.exp(-b*b/2);m.push(P),S===0?p+=P:S<v&&(p+=2*P)}for(let S=0;S<m.length;S++)m[S]=m[S]/p;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=m,h.latitudinal.value=n==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:_}=this;h.dTheta.value=f,h.mipInt.value=_-i;const x=this._sizeLods[r],y=3*x*(r>_-xr?r-_+xr:0),R=4*(this._cubeSize-x);Da(t,y,R,3*x,2*x),o.setRenderTarget(t),o.render(c,Yn)}};function Tf(e){const t=[],i=[],r=[];let a=e;const n=e-xr+1+tl.length;for(let s=0;s<n;s++){const o=Math.pow(2,a);i.push(o);let l=1/o;s>e-xr?l=tl[s-e+xr-1]:s===0&&(l=0),r.push(l);const u=1/(o-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){const b=S%3*2/3-1,P=S>2?0:-1,T=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];_.set(T,v*g*S),x.set(d,m*g*S);const E=[S,S,S,S,S,S];y.set(E,p*g*S)}const R=new pt;R.setAttribute("position",new Gt(_,v)),R.setAttribute("uv",new Gt(x,m)),R.setAttribute("faceIndex",new Gt(y,p)),t.push(R),a>xr&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function nl(e,t,i){const r=new Ni(e,t,i);return r.texture.mapping=ra,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Da(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function bf(e,t,i){const r=new Float32Array(zi),a=new C(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function sl(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ol(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function $n(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wf(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){const l=o.mapping,u=l===dn||l===pn,c=l===Yi||l===Ji;if(u||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=t.get(o);return i===null&&(i=new al(e)),h=u?i.fromEquirectangular(o,h):i.fromCubemap(o,h),t.set(o,h),h.texture}else{if(t.has(o))return t.get(o).texture;{const h=o.image;if(u&&h&&h.height>0||c&&h&&a(h)){i===null&&(i=new al(e));const d=u?i.fromEquirectangular(o):i.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",n),d.texture}else return null}}}return o}function a(o){let l=0;const u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function n(o){const l=o.target;l.removeEventListener("dispose",n);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Af(e){const t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){const a=i(r);return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Rf(e,t,i,r){const a={},n=new WeakMap;function s(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",s),delete a[d.id];const f=n.get(d);f&&(t.remove(f),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],e.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],e.ARRAY_BUFFER)}}function u(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){const R=_[x+0],S=_[x+1],b=_[x+2];d.push(R,S,S,b,b,R)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const R=x+0,S=x+1,b=x+2;d.push(R,S,S,b,b,R)}}else return;const m=new(Co(d)?qo:Xo)(d,1);m.version=v;const p=n.get(h);p&&t.remove(p),n.set(h,m)}function c(h){const d=n.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return n.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function Cf(e,t,i,r){const a=r.isWebGL2;let n;function s(f){n=f}let o,l;function u(f){o=f.type,l=f.bytesPerElement}function c(f,g){e.drawElements(n,g,o,f*l),i.update(g,n,1)}function h(f,g,v){if(v===0)return;let m,p;if(a)m=e,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](n,g,o,f*l,v),i.update(g,n,v)}function d(f,g,v){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(n,g,0,o,f,0,v);let p=0;for(let _=0;_<v;_++)p+=g[_];i.update(p,n,1)}}this.setMode=s,this.setIndex=u,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Pf(e){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Lf(e,t){return e[0]-t[0]}function Uf(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Nf(e,t,i){const r={},a=new Float32Array(8),n=new WeakMap,s=new xt,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function l(u,c,h){const d=u.morphTargetInfluences;if(t.isWebGL2===!0){const f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0;let v=n.get(c);if(v===void 0||v.count!==g){let _=function(){Y.dispose(),n.delete(c),c.removeEventListener("dispose",_)};v!==void 0&&v.texture.dispose();const x=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let T=0;x===!0&&(T=1),y===!0&&(T=2),R===!0&&(T=3);let E=c.attributes.position.count*T,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const B=new Float32Array(E*I*4*g),Y=new Do(B,E,I,g);Y.type=Mi,Y.needsUpdate=!0;const U=T*4;for(let F=0;F<g;F++){const X=S[F],q=b[F],z=P[F],H=E*I*4*F;for(let j=0;j<X.count;j++){const K=j*U;x===!0&&(s.fromBufferAttribute(X,j),B[H+K+0]=s.x,B[H+K+1]=s.y,B[H+K+2]=s.z,B[H+K+3]=0),y===!0&&(s.fromBufferAttribute(q,j),B[H+K+4]=s.x,B[H+K+5]=s.y,B[H+K+6]=s.z,B[H+K+7]=0),R===!0&&(s.fromBufferAttribute(z,j),B[H+K+8]=s.x,B[H+K+9]=s.y,B[H+K+10]=s.z,B[H+K+11]=z.itemSize===4?s.w:1)}}v={count:g,texture:Y,size:new te(E,I)},n.set(c,v),c.addEventListener("dispose",_)}let m=0;for(let _=0;_<d.length;_++)m+=d[_];const p=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(e,"morphTargetBaseInfluence",p),h.getUniforms().setValue(e,"morphTargetInfluences",d),h.getUniforms().setValue(e,"morphTargetsTexture",v.texture,i),h.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}else{const f=d===void 0?0:d.length;let g=r[c.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];r[c.id]=g}for(let x=0;x<f;x++){const y=g[x];y[0]=x,y[1]=d[x]}g.sort(Uf);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Lf);const v=c.morphAttributes.position,m=c.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const y=o[x],R=y[0],S=y[1];R!==Number.MAX_SAFE_INTEGER&&S?(v&&c.getAttribute("morphTarget"+x)!==v[R]&&c.setAttribute("morphTarget"+x,v[R]),m&&c.getAttribute("morphNormal"+x)!==m[R]&&c.setAttribute("morphNormal"+x,m[R]),a[x]=S,p+=S):(v&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),m&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),a[x]=0)}const _=c.morphTargetsRelative?1:1-p;h.getUniforms().setValue(e,"morphTargetBaseInfluence",_),h.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function If(e,t,i,r){let a=new WeakMap;function n(l){const u=r.render.frame,c=l.geometry,h=t.get(l,c);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==u&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return h}function s(){a=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:n,dispose:s}}var ll=class extends zt{constructor(e,t,i,r,a,n,s,o,l,u){if(u=u!==void 0?u:Pi,u!==Pi&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Pi&&(i=yi),i===void 0&&u===Zi&&(i=Ci),super(null,r,a,n,s,o,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Mt,this.minFilter=o!==void 0?o:Mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cl=new zt,ul=new ll(1,1);ul.compareFunction=bo;var hl=new Do,dl=new gh,pl=new Qo,fl=[],ml=[],gl=new Float32Array(16),vl=new Float32Array(9),_l=new Float32Array(4);function Mr(e,t,i){const r=e[0];if(r<=0||r>0)return e;const a=t*i;let n=fl[a];if(n===void 0&&(n=new Float32Array(a),fl[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function ft(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function mt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Oa(e,t){let i=ml[t];i===void 0&&(i=new Int32Array(t),ml[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Df(e,t){const i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Of(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2fv(this.addr,t),mt(i,t)}}function Ff(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ft(i,t))return;e.uniform3fv(this.addr,t),mt(i,t)}}function Bf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4fv(this.addr,t),mt(i,t)}}function zf(e,t){const i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),mt(i,t)}else{if(ft(i,r))return;_l.set(r),e.uniformMatrix2fv(this.addr,!1,_l),mt(i,r)}}function Gf(e,t){const i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),mt(i,t)}else{if(ft(i,r))return;vl.set(r),e.uniformMatrix3fv(this.addr,!1,vl),mt(i,r)}}function Vf(e,t){const i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),mt(i,t)}else{if(ft(i,r))return;gl.set(r),e.uniformMatrix4fv(this.addr,!1,gl),mt(i,r)}}function Hf(e,t){const i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function kf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2iv(this.addr,t),mt(i,t)}}function Wf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ft(i,t))return;e.uniform3iv(this.addr,t),mt(i,t)}}function Xf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4iv(this.addr,t),mt(i,t)}}function qf(e,t){const i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function jf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2uiv(this.addr,t),mt(i,t)}}function Yf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ft(i,t))return;e.uniform3uiv(this.addr,t),mt(i,t)}}function Jf(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4uiv(this.addr,t),mt(i,t)}}function Kf(e,t,i){const r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);const n=this.type===e.SAMPLER_2D_SHADOW?ul:cl;i.setTexture2D(t||n,a)}function Zf(e,t,i){const r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||dl,a)}function $f(e,t,i){const r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||pl,a)}function Qf(e,t,i){const r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||hl,a)}function em(e){switch(e){case 5126:return Df;case 35664:return Of;case 35665:return Ff;case 35666:return Bf;case 35674:return zf;case 35675:return Gf;case 35676:return Vf;case 5124:case 35670:return Hf;case 35667:case 35671:return kf;case 35668:case 35672:return Wf;case 35669:case 35673:return Xf;case 5125:return qf;case 36294:return jf;case 36295:return Yf;case 36296:return Jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return Qf}}function tm(e,t){e.uniform1fv(this.addr,t)}function im(e,t){const i=Mr(t,this.size,2);e.uniform2fv(this.addr,i)}function rm(e,t){const i=Mr(t,this.size,3);e.uniform3fv(this.addr,i)}function am(e,t){const i=Mr(t,this.size,4);e.uniform4fv(this.addr,i)}function nm(e,t){const i=Mr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function sm(e,t){const i=Mr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function om(e,t){const i=Mr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function lm(e,t){e.uniform1iv(this.addr,t)}function cm(e,t){e.uniform2iv(this.addr,t)}function um(e,t){e.uniform3iv(this.addr,t)}function hm(e,t){e.uniform4iv(this.addr,t)}function dm(e,t){e.uniform1uiv(this.addr,t)}function pm(e,t){e.uniform2uiv(this.addr,t)}function fm(e,t){e.uniform3uiv(this.addr,t)}function mm(e,t){e.uniform4uiv(this.addr,t)}function gm(e,t,i){const r=this.cache,a=t.length,n=Oa(i,a);ft(r,n)||(e.uniform1iv(this.addr,n),mt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||cl,n[s])}function vm(e,t,i){const r=this.cache,a=t.length,n=Oa(i,a);ft(r,n)||(e.uniform1iv(this.addr,n),mt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||dl,n[s])}function _m(e,t,i){const r=this.cache,a=t.length,n=Oa(i,a);ft(r,n)||(e.uniform1iv(this.addr,n),mt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||pl,n[s])}function xm(e,t,i){const r=this.cache,a=t.length,n=Oa(i,a);ft(r,n)||(e.uniform1iv(this.addr,n),mt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||hl,n[s])}function ym(e){switch(e){case 5126:return tm;case 35664:return im;case 35665:return rm;case 35666:return am;case 35674:return nm;case 35675:return sm;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return um;case 35669:case 35673:return hm;case 5125:return dm;case 36294:return pm;case 36295:return fm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}var Mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=em(t.type)}},Sm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}},Em=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,n=r.length;a!==n;++a){const s=r[a];s.setValue(e,t[s.id],i)}}},Qn=/(\w+)(\])?(\[|\.)?/g;function xl(e,t){e.seq.push(t),e.map[t.id]=t}function Tm(e,t,i){const r=e.name,a=r.length;for(Qn.lastIndex=0;;){const n=Qn.exec(r),s=Qn.lastIndex;let o=n[1];const l=n[2]==="]",u=n[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){xl(i,u===void 0?new Mm(o,e,t):new Sm(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Em(o),xl(i,c)),i=c}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Tm(a,n,this)}}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){const s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const n=e[r];n.id in t&&i.push(n)}return i}};function yl(e,t,i){const r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var bm=37297,wm=0;function Am(e,t){const i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){const o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function Rm(e){const t=Ye.getPrimaries(Ye.workingColorSpace),i=Ye.getPrimaries(e);let r;switch(t===i?r="":t===ca&&i===la?r="LinearDisplayP3ToLinearSRGB":t===la&&i===ca&&(r="LinearSRGBToLinearDisplayP3"),e){case ni:case sa:return[r,"LinearTransferOETF"];case nt:case Tn:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function Ml(e,t,i){const r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";const n=/ERROR: 0:(\d+)/.exec(a);if(n){const s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Am(e.getShaderSource(t),s)}else return a}function Cm(e,t){const i=Rm(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function Pm(e,t){let i;switch(t){case wu:i="Linear";break;case Au:i="Reinhard";break;case Ru:i="OptimizedCineon";break;case Fs:i="ACESFilmic";break;case Pu:i="AgX";break;case Cu:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function Lm(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Sr).join(`
`)}function Um(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Sr).join(`
`)}function Nm(e){const t=[];for(const i in e){const r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Im(e,t){const i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const n=e.getActiveAttrib(t,a),s=n.name;let o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Sr(e){return e!==""}function Sl(e,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function El(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function es(e){return e.replace(Dm,Fm)}var Om=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Fm(e,t){let i=Ie[t];if(i===void 0){const r=Om.get(t);if(r!==void 0)i=Ie[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return es(i)}var Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(e){return e.replace(Bm,zm)}function zm(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function bl(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gm(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ps?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function Vm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Yi:case Ji:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hm(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Ji&&(t="ENVMAP_MODE_REFRACTION"),t}function km(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Os:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case bu:t="ENVMAP_BLENDING_ADD";break}return t}function Wm(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Xm(e,t,i,r){const a=e.getContext(),n=i.defines;let s=i.vertexShader,o=i.fragmentShader;const l=Gm(i),u=Vm(i),c=Hm(i),h=km(i),d=Wm(i),f=i.isWebGL2?"":Lm(i),g=Um(i),v=Nm(n),m=a.createProgram();let p,_,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Sr).join(`
`),p.length>0&&(p+=`
`),_=[f,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Sr).join(`
`),_.length>0&&(_+=`
`)):(p=[bl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),_=[f,bl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_i?"#define TONE_MAPPING":"",i.toneMapping!==_i?Ie.tonemapping_pars_fragment:"",i.toneMapping!==_i?Pm("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Cm("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sr).join(`
`)),s=es(s),s=Sl(s,i),s=El(s,i),o=es(o),o=Sl(o,i),o=El(o,i),s=Tl(s),o=Tl(o),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=x+p+s,R=x+_+o,S=yl(a,a.VERTEX_SHADER,y),b=yl(a,a.FRAGMENT_SHADER,R);a.attachShader(m,S),a.attachShader(m,b),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function P(B){if(e.debug.checkShaderErrors){const Y=a.getProgramInfoLog(m).trim(),U=a.getShaderInfoLog(S).trim(),F=a.getShaderInfoLog(b).trim();let X=!0,q=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,S,b);else{const z=Ml(a,S,"vertex"),H=Ml(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+z+`
`+H)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(U===""||F==="")&&(q=!1);q&&(B.diagnostics={runnable:X,programLog:Y,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:_}})}a.deleteShader(S),a.deleteShader(b),T=new Fa(a,m),E=Im(a,m)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(m,bm)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=wm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var qm=0,jm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ym(e),t.set(e,i)),i}},Ym=class{constructor(e){this.id=qm++,this.code=e,this.usedTimes=0}};function Jm(e,t,i,r,a,n,s){const o=new Fn,l=new jm,u=[],c=a.isWebGL2,h=a.logarithmicDepthBuffer,d=a.vertexTextures;let f=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return T===0?"uv":`uv${T}`}function m(T,E,I,B,Y){const U=B.fog,F=Y.geometry,X=T.isMeshStandardMaterial?B.environment:null,q=(T.isMeshStandardMaterial?i:t).get(T.envMap||X),z=q&&q.mapping===ra?q.image.height:null,H=g[T.type];T.precision!==null&&(f=a.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=j!==void 0?j.length:0;let O=0;F.morphAttributes.position!==void 0&&(O=1),F.morphAttributes.normal!==void 0&&(O=2),F.morphAttributes.color!==void 0&&(O=3);let J,he,ge,ye;if(H){const ot=Qt[H];J=ot.vertexShader,he=ot.fragmentShader}else J=T.vertexShader,he=T.fragmentShader,l.update(T),ge=l.getVertexShaderID(T),ye=l.getFragmentShaderID(T);const be=e.getRenderTarget(),Oe=Y.isInstancedMesh===!0,Se=Y.isBatchedMesh===!0,De=!!T.map,L=!!T.matcap,ne=!!q,Q=!!T.aoMap,ee=!!T.lightMap,Z=!!T.bumpMap,de=!!T.normalMap,fe=!!T.displacementMap,ve=!!T.emissiveMap,A=!!T.metalnessMap,M=!!T.roughnessMap,G=T.anisotropy>0,ae=T.clearcoat>0,$=T.iridescence>0,ie=T.sheen>0,Ee=T.transmission>0,ue=G&&!!T.anisotropyMap,me=ae&&!!T.clearcoatMap,Me=ae&&!!T.clearcoatNormalMap,Pe=ae&&!!T.clearcoatRoughnessMap,re=$&&!!T.iridescenceMap,ut=$&&!!T.iridescenceThicknessMap,Ve=ie&&!!T.sheenColorMap,Le=ie&&!!T.sheenRoughnessMap,_e=!!T.specularMap,xe=!!T.specularColorMap,He=!!T.specularIntensityMap,Ze=Ee&&!!T.transmissionMap,Xe=Ee&&!!T.thicknessMap,$e=!!T.gradientMap,oe=!!T.alphaMap,N=T.alphaTest>0,le=!!T.alphaHash,pe=!!T.extensions,Ue=!!F.attributes.uv1,we=!!F.attributes.uv2,Qe=!!F.attributes.uv3;let it=_i;return T.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(it=e.toneMapping),{isWebGL2:c,shaderID:H,shaderType:T.type,shaderName:T.name,vertexShader:J,fragmentShader:he,defines:T.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Se,instancing:Oe,instancingColor:Oe&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ni,map:De,matcap:L,envMap:ne,envMapMode:ne&&q.mapping,envMapCubeUVHeight:z,aoMap:Q,lightMap:ee,bumpMap:Z,normalMap:de,displacementMap:d&&fe,emissiveMap:ve,normalMapObjectSpace:de&&T.normalMapType===Hu,normalMapTangentSpace:de&&T.normalMapType===Eo,metalnessMap:A,roughnessMap:M,anisotropy:G,anisotropyMap:ue,clearcoat:ae,clearcoatMap:me,clearcoatNormalMap:Me,clearcoatRoughnessMap:Pe,iridescence:$,iridescenceMap:re,iridescenceThicknessMap:ut,sheen:ie,sheenColorMap:Ve,sheenRoughnessMap:Le,specularMap:_e,specularColorMap:xe,specularIntensityMap:He,transmission:Ee,transmissionMap:Ze,thicknessMap:Xe,gradientMap:$e,opaque:T.transparent===!1&&T.blending===ji,alphaMap:oe,alphaTest:N,alphaHash:le,combine:T.combine,mapUv:De&&v(T.map.channel),aoMapUv:Q&&v(T.aoMap.channel),lightMapUv:ee&&v(T.lightMap.channel),bumpMapUv:Z&&v(T.bumpMap.channel),normalMapUv:de&&v(T.normalMap.channel),displacementMapUv:fe&&v(T.displacementMap.channel),emissiveMapUv:ve&&v(T.emissiveMap.channel),metalnessMapUv:A&&v(T.metalnessMap.channel),roughnessMapUv:M&&v(T.roughnessMap.channel),anisotropyMapUv:ue&&v(T.anisotropyMap.channel),clearcoatMapUv:me&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(T.sheenRoughnessMap.channel),specularMapUv:_e&&v(T.specularMap.channel),specularColorMapUv:xe&&v(T.specularColorMap.channel),specularIntensityMapUv:He&&v(T.specularIntensityMap.channel),transmissionMapUv:Ze&&v(T.transmissionMap.channel),thicknessMapUv:Xe&&v(T.thicknessMap.channel),alphaMapUv:oe&&v(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(de||G),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:we,vertexUv3s:Qe,pointsUvs:Y.isPoints===!0&&!!F.attributes.uv&&(De||oe),fog:!!U,useFog:T.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:Y.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:O,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,useLegacyLights:e._useLegacyLights,decodeVideoTexture:De&&T.map.isVideoTexture===!0&&Ye.getTransfer(T.map.colorSpace)===tt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pt,flipSided:T.side===Ct,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:pe&&T.extensions.derivatives===!0,extensionFragDepth:pe&&T.extensions.fragDepth===!0,extensionDrawBuffers:pe&&T.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&T.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&T.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()}}function p(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)E.push(I),E.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(_(E,T),x(E,T),E.push(e.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function _(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function x(T,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),T.push(o.mask)}function y(T){const E=g[T.type];let I;if(E){const B=Qt[E];I=Ph.clone(B.uniforms)}else I=T.uniforms;return I}function R(T,E){let I;for(let B=0,Y=u.length;B<Y;B++){const U=u[B];if(U.cacheKey===E){I=U,++I.usedTimes;break}}return I===void 0&&(I=new Xm(e,E,T,n),u.push(I)),I}function S(T){if(--T.usedTimes===0){const E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function b(T){l.remove(T)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:P}}function Km(){let e=new WeakMap;function t(n){let s=e.get(n);return s===void 0&&(s={},e.set(n,s)),s}function i(n){e.delete(n)}function r(n,s,o){e.get(n)[s]=o}function a(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:a}}function Zm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function wl(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Al(){const e=[];let t=0;const i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(h,d,f,g,v,m){let p=e[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},e[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,d,f,g,v,m){const p=s(h,d,f,g,v,m);f.transmission>0?r.push(p):f.transparent===!0?a.push(p):i.push(p)}function l(h,d,f,g,v,m){const p=s(h,d,f,g,v,m);f.transmission>0?r.unshift(p):f.transparent===!0?a.unshift(p):i.unshift(p)}function u(h,d){i.length>1&&i.sort(h||Zm),r.length>1&&r.sort(d||wl),a.length>1&&a.sort(d||wl)}function c(){for(let h=t,d=e.length;h<d;h++){const f=e[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:u}}function $m(){let e=new WeakMap;function t(r,a){const n=e.get(r);let s;return n===void 0?(s=new Al,e.set(r,[s])):a>=n.length?(s=new Al,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Qm(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new C,color:new Ce};break;case"SpotLight":i={position:new C,direction:new C,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=i,i}}}function eg(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var tg=0;function ig(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function rg(e,t){const i=new Qm,r=eg(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new C);const n=new C,s=new ze,o=new ze;function l(c,h){let d=0,f=0,g=0;for(let B=0;B<9;B++)a.probe[B].set(0,0,0);let v=0,m=0,p=0,_=0,x=0,y=0,R=0,S=0,b=0,P=0,T=0;c.sort(ig);const E=h===!0?Math.PI:1;for(let B=0,Y=c.length;B<Y;B++){const U=c[B],F=U.color,X=U.intensity,q=U.distance,z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*X*E,f+=F.g*X*E,g+=F.b*X*E;else if(U.isLightProbe){for(let H=0;H<9;H++)a.probe[H].addScaledVector(U.sh.coefficients[H],X);T++}else if(U.isDirectionalLight){const H=i.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*E),U.castShadow){const j=U.shadow,K=r.get(U);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,a.directionalShadow[v]=K,a.directionalShadowMap[v]=z,a.directionalShadowMatrix[v]=U.shadow.matrix,y++}a.directional[v]=H,v++}else if(U.isSpotLight){const H=i.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(F).multiplyScalar(X*E),H.distance=q,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,a.spot[p]=H;const j=U.shadow;if(U.map&&(a.spotLightMap[b]=U.map,b++,j.updateMatrices(U),U.castShadow&&P++),a.spotLightMatrix[p]=j.matrix,U.castShadow){const K=r.get(U);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,a.spotShadow[p]=K,a.spotShadowMap[p]=z,S++}p++}else if(U.isRectAreaLight){const H=i.get(U);H.color.copy(F).multiplyScalar(X),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),a.rectArea[_]=H,_++}else if(U.isPointLight){const H=i.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*E),H.distance=U.distance,H.decay=U.decay,U.castShadow){const j=U.shadow,K=r.get(U);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,a.pointShadow[m]=K,a.pointShadowMap[m]=z,a.pointShadowMatrix[m]=U.shadow.matrix,R++}a.point[m]=H,m++}else if(U.isHemisphereLight){const H=i.get(U);H.skyColor.copy(U.color).multiplyScalar(X*E),H.groundColor.copy(U.groundColor).multiplyScalar(X*E),a.hemi[x]=H,x++}}_>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=se.LTC_FLOAT_1,a.rectAreaLTC2=se.LTC_FLOAT_2):(a.rectAreaLTC1=se.LTC_HALF_1,a.rectAreaLTC2=se.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=se.LTC_FLOAT_1,a.rectAreaLTC2=se.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=se.LTC_HALF_1,a.rectAreaLTC2=se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=f,a.ambient[2]=g;const I=a.hash;(I.directionalLength!==v||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==_||I.hemiLength!==x||I.numDirectionalShadows!==y||I.numPointShadows!==R||I.numSpotShadows!==S||I.numSpotMaps!==b||I.numLightProbes!==T)&&(a.directional.length=v,a.spot.length=p,a.rectArea.length=_,a.point.length=m,a.hemi.length=x,a.directionalShadow.length=y,a.directionalShadowMap.length=y,a.pointShadow.length=R,a.pointShadowMap.length=R,a.spotShadow.length=S,a.spotShadowMap.length=S,a.directionalShadowMatrix.length=y,a.pointShadowMatrix.length=R,a.spotLightMatrix.length=S+b-P,a.spotLightMap.length=b,a.numSpotLightShadowsWithMaps=P,a.numLightProbes=T,I.directionalLength=v,I.pointLength=m,I.spotLength=p,I.rectAreaLength=_,I.hemiLength=x,I.numDirectionalShadows=y,I.numPointShadows=R,I.numSpotShadows=S,I.numSpotMaps=b,I.numLightProbes=T,a.version=tg++)}function u(c,h){let d=0,f=0,g=0,v=0,m=0;const p=h.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){const y=c[_];if(y.isDirectionalLight){const R=a.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(p),d++}else if(y.isSpotLight){const R=a.spot[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const R=a.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const R=a.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const R=a.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:u,state:a}}function Rl(e,t){const i=new rg(e,t),r=[],a=[];function n(){r.length=0,a.length=0}function s(c){r.push(c)}function o(c){a.push(c)}function l(c){i.setup(r,c)}function u(c){i.setupView(r,c)}return{init:n,state:{lightsArray:r,shadowsArray:a,lights:i},setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function ag(e,t){let i=new WeakMap;function r(n,s=0){const o=i.get(n);let l;return o===void 0?(l=new Rl(e,t),i.set(n,[l])):s>=o.length?(l=new Rl(e,t),o.push(l)):l=o[s],l}function a(){i=new WeakMap}return{get:r,dispose:a}}var ng=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sg=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cg(e,t,i){let r=new Na;const a=new te,n=new te,s=new xt,o=new ng({depthPacking:Vu}),l=new sg,u={},c=i.maxTextureSize,h={[ai]:Ct,[Ct]:ai,[Pt]:Pt},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:og,fragmentShader:lg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let p=this.type;this.render=function(S,b,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const T=e.getRenderTarget(),E=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),B=e.state;B.setBlending(vi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=p!==ri&&this.type===ri,U=p===ri&&this.type!==ri;for(let F=0,X=S.length;F<X;F++){const q=S[F],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);const H=z.getFrameExtents();if(a.multiply(H),n.copy(z.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/H.x),a.x=n.x*H.x,z.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/H.y),a.y=n.y*H.y,z.mapSize.y=n.y)),z.map===null||Y===!0||U===!0){const K=this.type!==ri?{minFilter:Mt,magFilter:Mt}:{};z.map!==null&&z.map.dispose(),z.map=new Ni(a.x,a.y,K),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const j=z.getViewportCount();for(let K=0;K<j;K++){const O=z.getViewport(K);s.set(n.x*O.x,n.y*O.y,n.x*O.z,n.y*O.w),B.viewport(s),z.updateMatrices(q,K),r=z.getFrustum(),y(b,P,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===ri&&_(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(T,E,I)};function _(S,b){const P=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ni(a.x,a.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(b,null,P,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(b,null,P,f,v,null)}function x(S,b,P,T){let E=null;const I=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=P.isPointLight===!0?l:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const B=E.uuid,Y=b.uuid;let U=u[B];U===void 0&&(U={},u[B]=U);let F=U[Y];F===void 0&&(F=E.clone(),U[Y]=F,b.addEventListener("dispose",R)),E=F}if(E.visible=b.visible,E.wireframe=b.wireframe,T===ri?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:h[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const B=e.properties.get(E);B.light=P}return E}function y(S,b,P,T,E){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===ri)&&(!S.frustumCulled||r.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const B=t.update(S),Y=S.material;if(Array.isArray(Y)){const U=B.groups;for(let F=0,X=U.length;F<X;F++){const q=U[F],z=Y[q.materialIndex];if(z&&z.visible){const H=x(S,z,T,E);S.onBeforeShadow(e,S,b,P,B,H,q),e.renderBufferDirect(P,null,B,H,S,q),S.onAfterShadow(e,S,b,P,B,H,q)}}}else if(Y.visible){const U=x(S,Y,T,E);S.onBeforeShadow(e,S,b,P,B,U,null),e.renderBufferDirect(P,null,B,U,S,null),S.onAfterShadow(e,S,b,P,B,U,null)}}const I=S.children;for(let B=0,Y=I.length;B<Y;B++)y(I[B],b,P,T,E)}function R(S){S.target.removeEventListener("dispose",R);for(const b in u){const P=u[b],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function ug(e,t,i){const r=i.isWebGL2;function a(){let N=!1;const le=new xt;let pe=null;const Ue=new xt(0,0,0,0);return{setMask:function(we){pe!==we&&!N&&(e.colorMask(we,we,we,we),pe=we)},setLocked:function(we){N=we},setClear:function(we,Qe,it,ot,kt){kt===!0&&(we*=ot,Qe*=ot,it*=ot),le.set(we,Qe,it,ot),Ue.equals(le)===!1&&(e.clearColor(we,Qe,it,ot),Ue.copy(le))},reset:function(){N=!1,pe=null,Ue.set(-1,0,0,0)}}}function n(){let N=!1,le=null,pe=null,Ue=null;return{setTest:function(we){we?Se(e.DEPTH_TEST):De(e.DEPTH_TEST)},setMask:function(we){le!==we&&!N&&(e.depthMask(we),le=we)},setFunc:function(we){if(pe!==we){switch(we){case vu:e.depthFunc(e.NEVER);break;case _u:e.depthFunc(e.ALWAYS);break;case xu:e.depthFunc(e.LESS);break;case ia:e.depthFunc(e.LEQUAL);break;case yu:e.depthFunc(e.EQUAL);break;case Mu:e.depthFunc(e.GEQUAL);break;case Su:e.depthFunc(e.GREATER);break;case Eu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=we}},setLocked:function(we){N=we},setClear:function(we){Ue!==we&&(e.clearDepth(we),Ue=we)},reset:function(){N=!1,le=null,pe=null,Ue=null}}}function s(){let N=!1,le=null,pe=null,Ue=null,we=null,Qe=null,it=null,ot=null,kt=null;return{setTest:function(qe){N||(qe?Se(e.STENCIL_TEST):De(e.STENCIL_TEST))},setMask:function(qe){le!==qe&&!N&&(e.stencilMask(qe),le=qe)},setFunc:function(qe,ti,ii){(pe!==qe||Ue!==ti||we!==ii)&&(e.stencilFunc(qe,ti,ii),pe=qe,Ue=ti,we=ii)},setOp:function(qe,ti,ii){(Qe!==qe||it!==ti||ot!==ii)&&(e.stencilOp(qe,ti,ii),Qe=qe,it=ti,ot=ii)},setLocked:function(qe){N=qe},setClear:function(qe){kt!==qe&&(e.clearStencil(qe),kt=qe)},reset:function(){N=!1,le=null,pe=null,Ue=null,we=null,Qe=null,it=null,ot=null,kt=null}}}const o=new a,l=new n,u=new s,c=new WeakMap,h=new WeakMap;let d={},f={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,y=null,R=null,S=null,b=null,P=null,T=new Ce(0,0,0),E=0,I=!1,B=null,Y=null,U=null,F=null,X=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=H>=2);let K=null,O={};const J=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),ge=new xt().fromArray(J),ye=new xt().fromArray(he);function be(N,le,pe,Ue){const we=new Uint8Array(4),Qe=e.createTexture();e.bindTexture(N,Qe),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let it=0;it<pe;it++)r&&(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)?e.texImage3D(le,0,e.RGBA,1,1,Ue,0,e.RGBA,e.UNSIGNED_BYTE,we):e.texImage2D(le+it,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return Qe}const Oe={};Oe[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Oe[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),Se(e.DEPTH_TEST),l.setFunc(ia),ve(!1),A(Cs),Se(e.CULL_FACE),de(vi);function Se(N){d[N]!==!0&&(e.enable(N),d[N]=!0)}function De(N){d[N]!==!1&&(e.disable(N),d[N]=!1)}function L(N,le){return f[N]!==le?(e.bindFramebuffer(N,le),f[N]=le,r&&(N===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=le),N===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=le)),!0):!1}function ne(N,le){let pe=v,Ue=!1;if(N)if(pe=g.get(le),pe===void 0&&(pe=[],g.set(le,pe)),N.isWebGLMultipleRenderTargets){const we=N.texture;if(pe.length!==we.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let Qe=0,it=we.length;Qe<it;Qe++)pe[Qe]=e.COLOR_ATTACHMENT0+Qe;pe.length=we.length,Ue=!0}}else pe[0]!==e.COLOR_ATTACHMENT0&&(pe[0]=e.COLOR_ATTACHMENT0,Ue=!0);else pe[0]!==e.BACK&&(pe[0]=e.BACK,Ue=!0);Ue&&(i.isWebGL2?e.drawBuffers(pe):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Q(N){return m!==N?(e.useProgram(N),m=N,!0):!1}const ee={[Ri]:e.FUNC_ADD,[iu]:e.FUNC_SUBTRACT,[ru]:e.FUNC_REVERSE_SUBTRACT};if(r)ee[Is]=e.MIN,ee[Ds]=e.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(ee[Is]=N.MIN_EXT,ee[Ds]=N.MAX_EXT)}const Z={[au]:e.ZERO,[nu]:e.ONE,[su]:e.SRC_COLOR,[un]:e.SRC_ALPHA,[du]:e.SRC_ALPHA_SATURATE,[uu]:e.DST_COLOR,[lu]:e.DST_ALPHA,[ou]:e.ONE_MINUS_SRC_COLOR,[hn]:e.ONE_MINUS_SRC_ALPHA,[hu]:e.ONE_MINUS_DST_COLOR,[cu]:e.ONE_MINUS_DST_ALPHA,[pu]:e.CONSTANT_COLOR,[fu]:e.ONE_MINUS_CONSTANT_COLOR,[mu]:e.CONSTANT_ALPHA,[gu]:e.ONE_MINUS_CONSTANT_ALPHA};function de(N,le,pe,Ue,we,Qe,it,ot,kt,qe){if(N===vi){p===!0&&(De(e.BLEND),p=!1);return}if(p===!1&&(Se(e.BLEND),p=!0),N!==tu){if(N!==_||qe!==I){if((x!==Ri||S!==Ri)&&(e.blendEquation(e.FUNC_ADD),x=Ri,S=Ri),qe)switch(N){case ji:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ls:e.blendFunc(e.ONE,e.ONE);break;case Us:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ns:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ls:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Us:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ns:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,R=null,b=null,P=null,T.set(0,0,0),E=0,_=N,I=qe}return}we=we||le,Qe=Qe||pe,it=it||Ue,(le!==x||we!==S)&&(e.blendEquationSeparate(ee[le],ee[we]),x=le,S=we),(pe!==y||Ue!==R||Qe!==b||it!==P)&&(e.blendFuncSeparate(Z[pe],Z[Ue],Z[Qe],Z[it]),y=pe,R=Ue,b=Qe,P=it),(ot.equals(T)===!1||kt!==E)&&(e.blendColor(ot.r,ot.g,ot.b,kt),T.copy(ot),E=kt),_=N,I=!1}function fe(N,le){N.side===Pt?De(e.CULL_FACE):Se(e.CULL_FACE);let pe=N.side===Ct;le&&(pe=!pe),ve(pe),N.blending===ji&&N.transparent===!1?de(vi):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);const Ue=N.stencilWrite;u.setTest(Ue),Ue&&(u.setMask(N.stencilWriteMask),u.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),u.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),G(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):De(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(N){B!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),B=N)}function A(N){N!==$c?(Se(e.CULL_FACE),N!==Y&&(N===Cs?e.cullFace(e.BACK):N===Qc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):De(e.CULL_FACE),Y=N}function M(N){N!==U&&(z&&e.lineWidth(N),U=N)}function G(N,le,pe){N?(Se(e.POLYGON_OFFSET_FILL),(F!==le||X!==pe)&&(e.polygonOffset(le,pe),F=le,X=pe)):De(e.POLYGON_OFFSET_FILL)}function ae(N){N?Se(e.SCISSOR_TEST):De(e.SCISSOR_TEST)}function $(N){N===void 0&&(N=e.TEXTURE0+q-1),K!==N&&(e.activeTexture(N),K=N)}function ie(N,le,pe){pe===void 0&&(K===null?pe=e.TEXTURE0+q-1:pe=K);let Ue=O[pe];Ue===void 0&&(Ue={type:void 0,texture:void 0},O[pe]=Ue),(Ue.type!==N||Ue.texture!==le)&&(K!==pe&&(e.activeTexture(pe),K=pe),e.bindTexture(N,le||Oe[N]),Ue.type=N,Ue.texture=le)}function Ee(){const N=O[K];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{e.compressedTexImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{e.compressedTexImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{e.texSubImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{e.texSubImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(){try{e.texStorage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{e.texStorage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{e.texImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{e.texImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(N){ge.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),ge.copy(N))}function Ze(N){ye.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),ye.copy(N))}function Xe(N,le){let pe=h.get(le);pe===void 0&&(pe=new WeakMap,h.set(le,pe));let Ue=pe.get(N);Ue===void 0&&(Ue=e.getUniformBlockIndex(le,N.name),pe.set(N,Ue))}function $e(N,le){const pe=h.get(le).get(N);c.get(le)!==pe&&(e.uniformBlockBinding(le,pe,N.__bindingPointIndex),c.set(le,pe))}function oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},K=null,O={},f={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,y=null,R=null,S=null,b=null,P=null,T=new Ce(0,0,0),E=0,I=!1,B=null,Y=null,U=null,F=null,X=null,ge.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:Se,disable:De,bindFramebuffer:L,drawBuffers:ne,useProgram:Q,setBlending:de,setMaterial:fe,setFlipSided:ve,setCullFace:A,setLineWidth:M,setPolygonOffset:G,setScissorTest:ae,activeTexture:$,bindTexture:ie,unbindTexture:Ee,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:_e,texImage3D:xe,updateUBOMapping:Xe,uniformBlockBinding:$e,texStorage2D:Ve,texStorage3D:Le,texSubImage2D:Me,texSubImage3D:Pe,compressedTexSubImage2D:re,compressedTexSubImage3D:ut,scissor:He,viewport:Ze,reset:oe}}function hg(e,t,i,r,a,n,s){const o=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Ur("canvas")}function v(A,M,G,ae){let $=1;if((A.width>ae||A.height>ae)&&($=ae/Math.max(A.width,A.height)),$<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const ie=M?ha:Math.floor,Ee=ie($*A.width),ue=ie($*A.height);h===void 0&&(h=g(Ee,ue));const me=G?g(Ee,ue):h;return me.width=Ee,me.height=ue,me.getContext("2d").drawImage(A,0,0,Ee,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ee+"x"+ue+")."),me}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return An(A.width)&&An(A.height)}function p(A){return o?!1:A.wrapS!==qt||A.wrapT!==qt||A.minFilter!==Mt&&A.minFilter!==ht}function _(A,M){return A.generateMipmaps&&M&&A.minFilter!==Mt&&A.minFilter!==ht}function x(A){e.generateMipmap(A)}function y(A,M,G,ae,$=!1){if(o===!1)return M;if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie=M;if(M===e.RED&&(G===e.FLOAT&&(ie=e.R32F),G===e.HALF_FLOAT&&(ie=e.R16F),G===e.UNSIGNED_BYTE&&(ie=e.R8)),M===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(ie=e.R8UI),G===e.UNSIGNED_SHORT&&(ie=e.R16UI),G===e.UNSIGNED_INT&&(ie=e.R32UI),G===e.BYTE&&(ie=e.R8I),G===e.SHORT&&(ie=e.R16I),G===e.INT&&(ie=e.R32I)),M===e.RG&&(G===e.FLOAT&&(ie=e.RG32F),G===e.HALF_FLOAT&&(ie=e.RG16F),G===e.UNSIGNED_BYTE&&(ie=e.RG8)),M===e.RGBA){const Ee=$?oa:Ye.getTransfer(ae);G===e.FLOAT&&(ie=e.RGBA32F),G===e.HALF_FLOAT&&(ie=e.RGBA16F),G===e.UNSIGNED_BYTE&&(ie=Ee===tt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(ie=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(ie=e.RGB5_A1)}return(ie===e.R16F||ie===e.R32F||ie===e.RG16F||ie===e.RG32F||ie===e.RGBA16F||ie===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ie}function R(A,M,G){return _(A,G)===!0||A.isFramebufferTexture&&A.minFilter!==Mt&&A.minFilter!==ht?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function S(A){return A===Mt||A===zs||A===gn?e.NEAREST:e.LINEAR}function b(A){const M=A.target;M.removeEventListener("dispose",b),T(M),M.isVideoTexture&&c.delete(M)}function P(A){const M=A.target;M.removeEventListener("dispose",P),I(M)}function T(A){const M=r.get(A);if(M.__webglInit===void 0)return;const G=A.source,ae=d.get(G);if(ae){const $=ae[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(A),Object.keys(ae).length===0&&d.delete(G)}r.remove(A)}function E(A){const M=r.get(A);e.deleteTexture(M.__webglTexture);const G=A.source,ae=d.get(G);delete ae[M.__cacheKey],s.memory.textures--}function I(A){const M=A.texture,G=r.get(A),ae=r.get(M);if(ae.__webglTexture!==void 0&&(e.deleteTexture(ae.__webglTexture),s.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(G.__webglFramebuffer[$]))for(let ie=0;ie<G.__webglFramebuffer[$].length;ie++)e.deleteFramebuffer(G.__webglFramebuffer[$][ie]);else e.deleteFramebuffer(G.__webglFramebuffer[$]);G.__webglDepthbuffer&&e.deleteRenderbuffer(G.__webglDepthbuffer[$])}else{if(Array.isArray(G.__webglFramebuffer))for(let $=0;$<G.__webglFramebuffer.length;$++)e.deleteFramebuffer(G.__webglFramebuffer[$]);else e.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&e.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&e.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let $=0;$<G.__webglColorRenderbuffer.length;$++)G.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(G.__webglColorRenderbuffer[$]);G.__webglDepthRenderbuffer&&e.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let $=0,ie=M.length;$<ie;$++){const Ee=r.get(M[$]);Ee.__webglTexture&&(e.deleteTexture(Ee.__webglTexture),s.memory.textures--),r.remove(M[$])}r.remove(M),r.remove(A)}let B=0;function Y(){B=0}function U(){const A=B;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),B+=1,A}function F(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function X(A,M){const G=r.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const ae=A.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(G,A,M);return}}i.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+M)}function q(A,M){const G=r.get(A);if(A.version>0&&G.__version!==A.version){ge(G,A,M);return}i.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+M)}function z(A,M){const G=r.get(A);if(A.version>0&&G.__version!==A.version){ge(G,A,M);return}i.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+M)}function H(A,M){const G=r.get(A);if(A.version>0&&G.__version!==A.version){ye(G,A,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+M)}const j={[fn]:e.REPEAT,[qt]:e.CLAMP_TO_EDGE,[mn]:e.MIRRORED_REPEAT},K={[Mt]:e.NEAREST,[zs]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[ht]:e.LINEAR,[Lu]:e.LINEAR_MIPMAP_NEAREST,[Ki]:e.LINEAR_MIPMAP_LINEAR},O={[ku]:e.NEVER,[Ju]:e.ALWAYS,[Wu]:e.LESS,[bo]:e.LEQUAL,[Xu]:e.EQUAL,[Yu]:e.GEQUAL,[qu]:e.GREATER,[ju]:e.NOTEQUAL};function J(A,M,G){if(G?(e.texParameteri(A,e.TEXTURE_WRAP_S,j[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,j[M.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,j[M.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,K[M.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,K[M.minFilter])):(e.texParameteri(A,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(A,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(M.wrapS!==qt||M.wrapT!==qt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(A,e.TEXTURE_MAG_FILTER,S(M.magFilter)),e.texParameteri(A,e.TEXTURE_MIN_FILTER,S(M.minFilter)),M.minFilter!==Mt&&M.minFilter!==ht&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,O[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ae=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Mt||M.minFilter!==gn&&M.minFilter!==Ki||M.type===Mi&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===Cr&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||r.get(M).__currentAnisotropy)&&(e.texParameterf(A,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy)}}function he(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",b));const ae=M.source;let $=d.get(ae);$===void 0&&($={},d.set(ae,$));const ie=F(M);if(ie!==A.__cacheKey){$[ie]===void 0&&($[ie]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,G=!0),$[ie].usedTimes++;const Ee=$[A.__cacheKey];Ee!==void 0&&($[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(M)),A.__cacheKey=ie,A.__webglTexture=$[ie].texture}return G}function ge(A,M,G){let ae=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=e.TEXTURE_3D);const $=he(A,M),ie=M.source;i.bindTexture(ae,A.__webglTexture,e.TEXTURE0+G);const Ee=r.get(ie);if(ie.version!==Ee.__version||$===!0){i.activeTexture(e.TEXTURE0+G);const ue=Ye.getPrimaries(Ye.workingColorSpace),me=M.colorSpace===Bt?null:Ye.getPrimaries(M.colorSpace),Me=M.colorSpace===Bt||ue===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Pe=p(M)&&m(M.image)===!1;let re=v(M.image,Pe,!1,a.maxTextureSize);re=ve(M,re);const ut=m(re)||o,Ve=n.convert(M.format,M.colorSpace);let Le=n.convert(M.type),_e=y(M.internalFormat,Ve,Le,M.colorSpace,M.isVideoTexture);J(ae,M,ut);let xe;const He=M.mipmaps,Ze=o&&M.isVideoTexture!==!0&&_e!==Ks,Xe=Ee.__version===void 0||$===!0,$e=R(M,re,ut);if(M.isDepthTexture)_e=e.DEPTH_COMPONENT,o?M.type===Mi?_e=e.DEPTH_COMPONENT32F:M.type===yi?_e=e.DEPTH_COMPONENT24:M.type===Ci?_e=e.DEPTH24_STENCIL8:_e=e.DEPTH_COMPONENT16:M.type===Mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Pi&&_e===e.DEPTH_COMPONENT&&M.type!==vn&&M.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=yi,Le=n.convert(M.type)),M.format===Zi&&_e===e.DEPTH_COMPONENT&&(_e=e.DEPTH_STENCIL,M.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ci,Le=n.convert(M.type))),Xe&&(Ze?i.texStorage2D(e.TEXTURE_2D,1,_e,re.width,re.height):i.texImage2D(e.TEXTURE_2D,0,_e,re.width,re.height,0,Ve,Le,null));else if(M.isDataTexture)if(He.length>0&&ut){Ze&&Xe&&i.texStorage2D(e.TEXTURE_2D,$e,_e,He[0].width,He[0].height);for(let oe=0,N=He.length;oe<N;oe++)xe=He[oe],Ze?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ve,Le,xe.data):i.texImage2D(e.TEXTURE_2D,oe,_e,xe.width,xe.height,0,Ve,Le,xe.data);M.generateMipmaps=!1}else Ze?(Xe&&i.texStorage2D(e.TEXTURE_2D,$e,_e,re.width,re.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,re.width,re.height,Ve,Le,re.data)):i.texImage2D(e.TEXTURE_2D,0,_e,re.width,re.height,0,Ve,Le,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ze&&Xe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,_e,He[0].width,He[0].height,re.depth);for(let oe=0,N=He.length;oe<N;oe++)xe=He[oe],M.format!==jt?Ve!==null?Ze?i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,re.depth,Ve,xe.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,_e,xe.width,xe.height,re.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?i.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,re.depth,Ve,Le,xe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,oe,_e,xe.width,xe.height,re.depth,0,Ve,Le,xe.data)}else{Ze&&Xe&&i.texStorage2D(e.TEXTURE_2D,$e,_e,He[0].width,He[0].height);for(let oe=0,N=He.length;oe<N;oe++)xe=He[oe],M.format!==jt?Ve!==null?Ze?i.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ve,xe.data):i.compressedTexImage2D(e.TEXTURE_2D,oe,_e,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ve,Le,xe.data):i.texImage2D(e.TEXTURE_2D,oe,_e,xe.width,xe.height,0,Ve,Le,xe.data)}else if(M.isDataArrayTexture)Ze?(Xe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,_e,re.width,re.height,re.depth),i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ve,Le,re.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,re.width,re.height,re.depth,0,Ve,Le,re.data);else if(M.isData3DTexture)Ze?(Xe&&i.texStorage3D(e.TEXTURE_3D,$e,_e,re.width,re.height,re.depth),i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ve,Le,re.data)):i.texImage3D(e.TEXTURE_3D,0,_e,re.width,re.height,re.depth,0,Ve,Le,re.data);else if(M.isFramebufferTexture){if(Xe)if(Ze)i.texStorage2D(e.TEXTURE_2D,$e,_e,re.width,re.height);else{let oe=re.width,N=re.height;for(let le=0;le<$e;le++)i.texImage2D(e.TEXTURE_2D,le,_e,oe,N,0,Ve,Le,null),oe>>=1,N>>=1}}else if(He.length>0&&ut){Ze&&Xe&&i.texStorage2D(e.TEXTURE_2D,$e,_e,He[0].width,He[0].height);for(let oe=0,N=He.length;oe<N;oe++)xe=He[oe],Ze?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,Ve,Le,xe):i.texImage2D(e.TEXTURE_2D,oe,_e,Ve,Le,xe);M.generateMipmaps=!1}else Ze?(Xe&&i.texStorage2D(e.TEXTURE_2D,$e,_e,re.width,re.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ve,Le,re)):i.texImage2D(e.TEXTURE_2D,0,_e,Ve,Le,re);_(M,ut)&&x(ae),Ee.__version=ie.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ye(A,M,G){if(M.image.length!==6)return;const ae=he(A,M),$=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+G);const ie=r.get($);if($.version!==ie.__version||ae===!0){i.activeTexture(e.TEXTURE0+G);const Ee=Ye.getPrimaries(Ye.workingColorSpace),ue=M.colorSpace===Bt?null:Ye.getPrimaries(M.colorSpace),me=M.colorSpace===Bt||Ee===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Me=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,re=[];for(let oe=0;oe<6;oe++)!Me&&!Pe?re[oe]=v(M.image[oe],!1,!0,a.maxCubemapSize):re[oe]=Pe?M.image[oe].image:M.image[oe],re[oe]=ve(M,re[oe]);const ut=re[0],Ve=m(ut)||o,Le=n.convert(M.format,M.colorSpace),_e=n.convert(M.type),xe=y(M.internalFormat,Le,_e,M.colorSpace),He=o&&M.isVideoTexture!==!0,Ze=ie.__version===void 0||ae===!0;let Xe=R(M,ut,Ve);J(e.TEXTURE_CUBE_MAP,M,Ve);let $e;if(Me){He&&Ze&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,xe,ut.width,ut.height);for(let oe=0;oe<6;oe++){$e=re[oe].mipmaps;for(let N=0;N<$e.length;N++){const le=$e[N];M.format!==jt?Le!==null?He?i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N,0,0,le.width,le.height,Le,le.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N,xe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N,0,0,le.width,le.height,Le,_e,le.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N,xe,le.width,le.height,0,Le,_e,le.data)}}}else{$e=M.mipmaps,He&&Ze&&($e.length>0&&Xe++,i.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,xe,re[0].width,re[0].height));for(let oe=0;oe<6;oe++)if(Pe){He?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,re[oe].width,re[oe].height,Le,_e,re[oe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,re[oe].width,re[oe].height,0,Le,_e,re[oe].data);for(let N=0;N<$e.length;N++){const le=$e[N].image[oe].image;He?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N+1,0,0,le.width,le.height,Le,_e,le.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N+1,xe,le.width,le.height,0,Le,_e,le.data)}}else{He?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le,_e,re[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,Le,_e,re[oe]);for(let N=0;N<$e.length;N++){const le=$e[N];He?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N+1,0,0,Le,_e,le.image[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,N+1,xe,Le,_e,le.image[oe])}}}_(M,Ve)&&x(e.TEXTURE_CUBE_MAP),ie.__version=$.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function be(A,M,G,ae,$,ie){const Ee=n.convert(G.format,G.colorSpace),ue=n.convert(G.type),me=y(G.internalFormat,Ee,ue,G.colorSpace);if(!r.get(M).__hasExternalTextures){const Me=Math.max(1,M.width>>ie),Pe=Math.max(1,M.height>>ie);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?i.texImage3D($,ie,me,Me,Pe,M.depth,0,Ee,ue,null):i.texImage2D($,ie,me,Me,Pe,0,Ee,ue,null)}i.bindFramebuffer(e.FRAMEBUFFER,A),de(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,$,r.get(G).__webglTexture,0,Z(M)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,$,r.get(G).__webglTexture,ie),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(A,M,G){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let ae=o===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(G||de(M)){const $=M.depthTexture;$&&$.isDepthTexture&&($.type===Mi?ae=e.DEPTH_COMPONENT32F:$.type===yi&&(ae=e.DEPTH_COMPONENT24));const ie=Z(M);de(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,ae,M.width,M.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,ae,M.width,M.height)}else e.renderbufferStorage(e.RENDERBUFFER,ae,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){const ae=Z(M);G&&de(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,e.DEPTH24_STENCIL8,M.width,M.height):de(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,e.DEPTH24_STENCIL8,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,A)}else{const ae=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let $=0;$<ae.length;$++){const ie=ae[$],Ee=n.convert(ie.format,ie.colorSpace),ue=n.convert(ie.type),me=y(ie.internalFormat,Ee,ue,ie.colorSpace),Me=Z(M);G&&de(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,me,M.width,M.height):de(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,me,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,me,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const G=r.get(M.depthTexture).__webglTexture,ae=Z(M);if(M.depthTexture.format===Pi)de(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0,ae):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0);else if(M.depthTexture.format===Zi)de(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0,ae):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function De(A){const M=r.get(A),G=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Se(M.__webglFramebuffer,A)}else if(G){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]=e.createRenderbuffer(),Oe(M.__webglDepthbuffer[ae],A,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=e.createRenderbuffer(),Oe(M.__webglDepthbuffer,A,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function L(A,M,G){const ae=r.get(A);M!==void 0&&be(ae.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&De(A)}function ne(A){const M=A.texture,G=r.get(A),ae=r.get(M);A.addEventListener("dispose",P),A.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=M.version,s.memory.textures++);const $=A.isWebGLCubeRenderTarget===!0,ie=A.isWebGLMultipleRenderTargets===!0,Ee=m(A)||o;if($){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let me=0;me<M.mipmaps.length;me++)G.__webglFramebuffer[ue][me]=e.createFramebuffer()}else G.__webglFramebuffer[ue]=e.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)G.__webglFramebuffer[ue]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(ie)if(a.drawBuffers){const ue=A.texture;for(let me=0,Me=ue.length;me<Me;me++){const Pe=r.get(ue[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=e.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&de(A)===!1){const ue=ie?M:[M];G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<ue.length;me++){const Me=ue[me];G.__webglColorRenderbuffer[me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[me]);const Pe=n.convert(Me.format,Me.colorSpace),re=n.convert(Me.type),ut=y(Me.internalFormat,Pe,re,Me.colorSpace,A.isXRRenderTarget===!0),Ve=Z(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ve,ut,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,G.__webglColorRenderbuffer[me])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(G.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){i.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),J(e.TEXTURE_CUBE_MAP,M,Ee);for(let ue=0;ue<6;ue++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)be(G.__webglFramebuffer[ue][me],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else be(G.__webglFramebuffer[ue],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(M,Ee)&&x(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ie){const ue=A.texture;for(let me=0,Me=ue.length;me<Me;me++){const Pe=ue[me],re=r.get(Pe);i.bindTexture(e.TEXTURE_2D,re.__webglTexture),J(e.TEXTURE_2D,Pe,Ee),be(G.__webglFramebuffer,A,Pe,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,0),_(Pe,Ee)&&x(e.TEXTURE_2D)}i.unbindTexture()}else{let ue=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?ue=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(ue,ae.__webglTexture),J(ue,M,Ee),o&&M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)be(G.__webglFramebuffer[me],A,M,e.COLOR_ATTACHMENT0,ue,me);else be(G.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,ue,0);_(M,Ee)&&x(ue),i.unbindTexture()}A.depthBuffer&&De(A)}function Q(A){const M=m(A)||o,G=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ae=0,$=G.length;ae<$;ae++){const ie=G[ae];if(_(ie,M)){const Ee=A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,ue=r.get(ie).__webglTexture;i.bindTexture(Ee,ue),x(Ee),i.unbindTexture()}}}function ee(A){if(o&&A.samples>0&&de(A)===!1){const M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],G=A.width,ae=A.height;let $=e.COLOR_BUFFER_BIT;const ie=[],Ee=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=r.get(A),me=A.isWebGLMultipleRenderTargets===!0;if(me)for(let Me=0;Me<M.length;Me++)i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){ie.push(e.COLOR_ATTACHMENT0+Me),A.depthBuffer&&ie.push(Ee);const Pe=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Pe===!1&&(A.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),me&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Me]),Pe===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Ee]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Ee])),me){const re=r.get(M[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}e.blitFramebuffer(0,0,G,ae,0,0,G,ae,$,e.NEAREST),u&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<M.length;Me++){i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Me]);const Pe=r.get(M[Me]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,Pe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function Z(A){return Math.min(a.maxSamples,A.samples)}function de(A){const M=r.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function fe(A){const M=s.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function ve(A,M){const G=A.colorSpace,ae=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===bn||G!==ni&&G!==Bt&&(Ye.getTransfer(G)===tt?o===!1?t.has("EXT_sRGB")===!0&&ae===jt?(A.format=bn,A.minFilter=ht,A.generateMipmaps=!1):M=No.sRGBToLinear(M):(ae!==jt||$!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}this.allocateTextureUnit=U,this.resetTextureUnits=Y,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=z,this.setTextureCube=H,this.rebindTextures=L,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=be,this.useMultisampledRTT=de}function dg(e,t,i){const r=i.isWebGL2;function a(n,s=Bt){let o;const l=Ye.getTransfer(s);if(n===xi)return e.UNSIGNED_BYTE;if(n===Vs)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Hs)return e.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return e.BYTE;if(n===Nu)return e.SHORT;if(n===vn)return e.UNSIGNED_SHORT;if(n===Gs)return e.INT;if(n===yi)return e.UNSIGNED_INT;if(n===Mi)return e.FLOAT;if(n===Cr)return r?e.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(n===Iu)return e.ALPHA;if(n===jt)return e.RGBA;if(n===Du)return e.LUMINANCE;if(n===Ou)return e.LUMINANCE_ALPHA;if(n===Pi)return e.DEPTH_COMPONENT;if(n===Zi)return e.DEPTH_STENCIL;if(n===bn)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(n===Fu)return e.RED;if(n===ks)return e.RED_INTEGER;if(n===Bu)return e.RG;if(n===Ws)return e.RG_INTEGER;if(n===Xs)return e.RGBA_INTEGER;if(n===_n||n===xn||n===yn||n===Mn)if(l===tt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===_n)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===_n)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qs||n===js||n===Ys||n===Js)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===qs)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===js)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ys)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Js)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ks)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Zs||n===$s)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Zs)return l===tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===$s)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qs||n===eo||n===to||n===io||n===ro||n===ao||n===no||n===so||n===oo||n===lo||n===co||n===uo||n===ho||n===po)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Qs)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sn||n===fo||n===mo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Sn)return l===tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===go||n===vo||n===_o)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sn)return o.COMPRESSED_RED_RGTC1_EXT;if(n===go)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?r?e.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):e[n]!==void 0?e[n]:null}return{convert:a}}var pg=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null;const s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(const g of e.hand.values()){const v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),d=.02,f=.005;l.inputState.pinching&&h>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mg=class extends Qi{constructor(e,t){super();const i=this;let r=null,a=1,n=null,s="local-floor",o=1,l=null,u=null,c=null,h=null,d=null,f=null;const g=t.getContextAttributes();let v=null,m=null;const p=[],_=[],x=new te;let y=null;const R=new Ot;R.layers.enable(1),R.viewport=new xt;const S=new Ot;S.layers.enable(2),S.viewport=new xt;const b=[R,S],P=new pg;P.layers.enable(1),P.layers.enable(2);let T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=p[O];return J===void 0&&(J=new ts,p[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=p[O];return J===void 0&&(J=new ts,p[O]=J),J.getGripSpace()},this.getHand=function(O){let J=p[O];return J===void 0&&(J=new ts,p[O]=J),J.getHandSpace()};function I(O){const J=_.indexOf(O.inputSource);if(J===-1)return;const he=p[J];he!==void 0&&(he.update(O.inputSource,O.frame,l||n),he.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let O=0;O<p.length;O++){const J=_[O];J!==null&&(_[O]=null,p[O].disconnect(J))}T=null,E=null,e.setRenderTarget(v),d=null,h=null,c=null,r=null,m=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:r.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ni(d.framebufferWidth,d.framebufferHeight,{format:jt,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,he=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=g.stencil?Zi:Pi,he=g.stencil?Ci:yi);const ye={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};c=new XRWebGLBinding(r,t),h=c.createProjectionLayer(ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),m=new Ni(h.textureWidth,h.textureHeight,{format:jt,type:xi,depthTexture:new ll(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});const be=e.properties.get(m);be.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),K.setContext(r),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function Y(O){for(let J=0;J<O.removed.length;J++){const he=O.removed[J],ge=_.indexOf(he);ge>=0&&(_[ge]=null,p[ge].disconnect(he))}for(let J=0;J<O.added.length;J++){const he=O.added[J];let ge=_.indexOf(he);if(ge===-1){for(let be=0;be<p.length;be++)if(be>=_.length){_.push(he),ge=be;break}else if(_[be]===null){_[be]=he,ge=be;break}if(ge===-1)break}const ye=p[ge];ye&&ye.connect(he)}}const U=new C,F=new C;function X(O,J,he){U.setFromMatrixPosition(J.matrixWorld),F.setFromMatrixPosition(he.matrixWorld);const ge=U.distanceTo(F),ye=J.projectionMatrix.elements,be=he.projectionMatrix.elements,Oe=ye[14]/(ye[10]-1),Se=ye[14]/(ye[10]+1),De=(ye[9]+1)/ye[5],L=(ye[9]-1)/ye[5],ne=(ye[8]-1)/ye[0],Q=(be[8]+1)/be[0],ee=Oe*ne,Z=Oe*Q,de=ge/(-ne+Q),fe=de*-ne;J.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(fe),O.translateZ(de),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const ve=Oe+de,A=Se+de,M=ee-fe,G=Z+(ge-fe),ae=De*Se/A*ve,$=L*Se/A*ve;O.projectionMatrix.makePerspective(M,G,ae,$,ve,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function q(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;P.near=S.near=R.near=O.near,P.far=S.far=R.far=O.far,(T!==P.near||E!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),T=P.near,E=P.far);const J=O.parent,he=P.cameras;q(P,J);for(let ge=0;ge<he.length;ge++)q(he[ge],J);he.length===2?X(P,R,S):P.projectionMatrix.copy(R.projectionMatrix),z(O,P,J)};function z(O,J,he){he===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(he.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Pr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(O){o=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)};let H=null;function j(O,J){if(u=J.getViewerPose(l||n),f=J,u!==null){const he=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;he.length!==P.cameras.length&&(P.cameras.length=0,ge=!0);for(let ye=0;ye<he.length;ye++){const be=he[ye];let Oe=null;if(d!==null)Oe=d.getViewport(be);else{const De=c.getViewSubImage(h,be);Oe=De.viewport,ye===0&&(e.setRenderTargetTextures(m,De.colorTexture,h.ignoreDepthValues?void 0:De.depthStencilTexture),e.setRenderTarget(m))}let Se=b[ye];Se===void 0&&(Se=new Ot,Se.layers.enable(ye),Se.viewport=new xt,b[ye]=Se),Se.matrix.fromArray(be.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(be.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ye===0&&(P.matrix.copy(Se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ge===!0&&P.cameras.push(Se)}}for(let he=0;he<p.length;he++){const ge=_[he],ye=p[he];ge!==null&&ye!==void 0&&ye.update(ge,J,l||n)}H&&H(O,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),f=null}const K=new el;K.setAnimationLoop(j),this.setAnimationLoop=function(O){H=O},this.dispose=function(){}}};function gg(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,$o(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),h(m,p)):p.isMeshPhongMaterial?(n(m,p),c(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(n(m,p),g(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),v(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,x):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ct&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ct&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=e._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,i(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ct&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function vg(e,t,i,r){let a={},n={},s=[];const o=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){const y=x.program;r.uniformBlockBinding(_,y)}function u(_,x){let y=a[_.id];y===void 0&&(g(_),y=c(_),a[_.id]=y,_.addEventListener("dispose",m));const R=x.program;r.updateUBOMapping(_,R);const S=t.render.frame;n[_.id]!==S&&(d(_),n[_.id]=S)}function c(_){const x=h();_.__bindingPointIndex=x;const y=e.createBuffer(),R=_.__size,S=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,R,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=a[_.id],y=_.uniforms,R=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let S=0,b=y.length;S<b;S++){const P=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,E=P.length;T<E;T++){const I=P[T];if(f(I,S,T,R)===!0){const B=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value];let U=0;for(let F=0;F<Y.length;F++){const X=Y[F],q=v(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,B+U,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(_,x,y,R){const S=_.value,b=x+"_"+y;if(R[b]===void 0)return typeof S=="number"||typeof S=="boolean"?R[b]=S:R[b]=S.clone(),!0;{const P=R[b];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return R[b]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(_){const x=_.uniforms;let y=0;const R=16;for(let b=0,P=x.length;b<P;b++){const T=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,I=T.length;E<I;E++){const B=T[E],Y=Array.isArray(B.value)?B.value:[B.value];for(let U=0,F=Y.length;U<F;U++){const X=Y[U],q=v(X),z=y%R;z!==0&&R-z<q.boundary&&(y+=R-z),B.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=q.storage}}}const S=y%R;return S>0&&(y+=R-S),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const y=s.indexOf(x.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete n[x.id]}function p(){for(const _ in a)e.deleteBuffer(a[_]);s=[],a={},n={}}return{bind:l,update:u,dispose:p}}var Cl=class{constructor(e={}){const{canvas:t=hh(),context:i=null,depth:r=!0,stencil:a=!0,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=n;const d=new Uint32Array(4),f=new Int32Array(4);let g=null,v=null;const m=[],p=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nt,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;const _=this;let x=!1,y=0,R=0,S=null,b=-1,P=null;const T=new xt,E=new xt;let I=null;const B=new Ce(0);let Y=0,U=t.width,F=t.height,X=1,q=null,z=null;const H=new xt(0,0,U,F),j=new xt(0,0,U,F);let K=!1;const O=new Na;let J=!1,he=!1,ge=null;const ye=new ze,be=new te,Oe=new C,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function De(){return S===null?X:1}let L=i;function ne(w,D){for(let k=0;k<w.length;k++){const W=w[k],V=t.getContext(W,D);if(V!==null)return V}return null}try{const w={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",N,!1),L===null){const D=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&D.shift(),L=ne(D,w),L===null)throw ne(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,ee,Z,de,fe,ve,A,M,G,ae,$,ie,Ee,ue,me,Me,Pe,re,ut,Ve,Le,_e,xe,He;function Ze(){Q=new Af(L),ee=new Mf(L,Q,e),Q.init(ee),_e=new dg(L,Q,ee),Z=new ug(L,Q,ee),de=new Pf(L),fe=new Km,ve=new hg(L,Q,Z,fe,ee,_e,de),A=new Ef(_),M=new wf(_),G=new Fh(L,ee),xe=new xf(L,Q,G,ee),ae=new Rf(L,G,de,xe),$=new If(L,ae,G,de),ut=new Nf(L,ee,ve),Me=new Sf(fe),ie=new Jm(_,A,M,Q,ee,xe,Me),Ee=new gg(_,fe),ue=new $m,me=new ag(Q,ee),re=new _f(_,A,M,Z,$,h,o),Pe=new cg(_,$,ee),He=new vg(L,de,ee,Z),Ve=new yf(L,Q,de,ee),Le=new Cf(L,Q,de,ee),de.programs=ie.programs,_.capabilities=ee,_.extensions=Q,_.properties=fe,_.renderLists=ue,_.shadowMap=Pe,_.state=Z,_.info=de}Ze();const Xe=new mg(_,L);this.xr=Xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(U,F,!1))},this.getSize=function(w){return w.set(U,F)},this.setSize=function(w,D,k=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,F=D,t.width=Math.floor(w*X),t.height=Math.floor(D*X),k===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(U*X,F*X).floor()},this.setDrawingBufferSize=function(w,D,k){U=w,F=D,X=k,t.width=Math.floor(w*k),t.height=Math.floor(D*k),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(H)},this.setViewport=function(w,D,k,W){w.isVector4?H.set(w.x,w.y,w.z,w.w):H.set(w,D,k,W),Z.viewport(T.copy(H).multiplyScalar(X).floor())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,D,k,W){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,D,k,W),Z.scissor(E.copy(j).multiplyScalar(X).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){Z.setScissorTest(K=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){z=w},this.getClearColor=function(w){return w.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(w=!0,D=!0,k=!0){let W=0;if(w){let V=!1;if(S!==null){const ce=S.texture.format;V=ce===Xs||ce===Ws||ce===ks}if(V){const ce=S.texture.type,Te=ce===xi||ce===yi||ce===vn||ce===Ci||ce===Vs||ce===Hs,Ae=re.getClearColor(),Re=re.getClearAlpha(),We=Ae.r,Fe=Ae.g,Be=Ae.b;Te?(d[0]=We,d[1]=Fe,d[2]=Be,d[3]=Re,L.clearBufferuiv(L.COLOR,0,d)):(f[0]=We,f[1]=Fe,f[2]=Be,f[3]=Re,L.clearBufferiv(L.COLOR,0,f))}else W|=L.COLOR_BUFFER_BIT}D&&(W|=L.DEPTH_BUFFER_BIT),k&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",N,!1),ue.dispose(),me.dispose(),fe.dispose(),A.dispose(),M.dispose(),$.dispose(),xe.dispose(),He.dispose(),ie.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",ot),Xe.removeEventListener("sessionend",kt),ge&&(ge.dispose(),ge=null),qe.stop()};function $e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const w=de.autoReset,D=Pe.enabled,k=Pe.autoUpdate,W=Pe.needsUpdate,V=Pe.type;Ze(),de.autoReset=w,Pe.enabled=D,Pe.autoUpdate=k,Pe.needsUpdate=W,Pe.type=V}function N(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){const D=w.target;D.removeEventListener("dispose",le),pe(D)}function pe(w){Ue(w),fe.remove(w)}function Ue(w){const D=fe.get(w).programs;D!==void 0&&(D.forEach(function(k){ie.releaseProgram(k)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,k,W,V,ce){D===null&&(D=Se);const Te=V.isMesh&&V.matrixWorld.determinant()<0,Ae=C0(w,D,k,W,V);Z.setMaterial(W,Te);let Re=k.index,We=1;if(W.wireframe===!0){if(Re=ae.getWireframeAttribute(k),Re===void 0)return;We=2}const Fe=k.drawRange,Be=k.attributes.position;let Tt=Fe.start*We,_t=(Fe.start+Fe.count)*We;ce!==null&&(Tt=Math.max(Tt,ce.start*We),_t=Math.min(_t,(ce.start+ce.count)*We)),Re!==null?(Tt=Math.max(Tt,0),_t=Math.min(_t,Re.count)):Be!=null&&(Tt=Math.max(Tt,0),_t=Math.min(_t,Be.count));const Wt=_t-Tt;if(Wt<0||Wt===1/0)return;xe.setup(V,W,Ae,k,Re);let gi,lt=Ve;if(Re!==null&&(gi=G.get(Re),lt=Le,lt.setIndex(gi)),V.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*De()),lt.setMode(L.LINES)):lt.setMode(L.TRIANGLES);else if(V.isLine){let Ge=W.linewidth;Ge===void 0&&(Ge=1),Z.setLineWidth(Ge*De()),V.isLineSegments?lt.setMode(L.LINES):V.isLineLoop?lt.setMode(L.LINE_LOOP):lt.setMode(L.LINE_STRIP)}else V.isPoints?lt.setMode(L.POINTS):V.isSprite&&lt.setMode(L.TRIANGLES);if(V.isBatchedMesh)lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)lt.renderInstances(Tt,Wt,V.count);else if(k.isInstancedBufferGeometry){const Ge=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Es=Math.min(k.instanceCount,Ge);lt.renderInstances(Tt,Wt,Es)}else lt.render(Tt,Wt)};function we(w,D,k){w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=Ct,w.needsUpdate=!0,on(w,D,k),w.side=ai,w.needsUpdate=!0,on(w,D,k),w.side=Pt):on(w,D,k)}this.compile=function(w,D,k=null){k===null&&(k=w),v=me.get(k),v.init(),p.push(v),k.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),w!==k&&w.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights(_._useLegacyLights);const W=new Set;return w.traverse(function(V){const ce=V.material;if(ce)if(Array.isArray(ce))for(let Te=0;Te<ce.length;Te++){const Ae=ce[Te];we(Ae,k,V),W.add(Ae)}else we(ce,k,V),W.add(ce)}),p.pop(),v=null,W},this.compileAsync=function(w,D,k=null){const W=this.compile(w,D,k);return new Promise(V=>{function ce(){if(W.forEach(function(Te){fe.get(Te).currentProgram.isReady()&&W.delete(Te)}),W.size===0){V(w);return}setTimeout(ce,10)}Q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Qe=null;function it(w){Qe&&Qe(w)}function ot(){qe.stop()}function kt(){qe.start()}const qe=new el;qe.setAnimationLoop(it),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(w){Qe=w,Xe.setAnimationLoop(w),w===null?qe.stop():qe.start()},Xe.addEventListener("sessionstart",ot),Xe.addEventListener("sessionend",kt),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(D),D=Xe.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,D,S),v=me.get(w,p.length),v.init(),p.push(v),ye.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),O.setFromProjectionMatrix(ye),he=this.localClippingEnabled,J=Me.init(this.clippingPlanes,he),g=ue.get(w,m.length),g.init(),m.push(g),ti(w,D,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(q,z),this.info.render.frame++,J===!0&&Me.beginShadows();const k=v.state.shadowsArray;if(Pe.render(k,w,D),J===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(g,w),v.setupLights(_._useLegacyLights),D.isArrayCamera){const W=D.cameras;for(let V=0,ce=W.length;V<ce;V++){const Te=W[V];ii(g,w,Te,Te.viewport)}}else ii(g,w,D);S!==null&&(ve.updateMultisampleRenderTarget(S),ve.updateRenderTargetMipmap(S)),w.isScene===!0&&w.onAfterRender(_,w,D),xe.resetDefaultState(),b=-1,P=null,p.pop(),p.length>0?v=p[p.length-1]:v=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function ti(w,D,k,W){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||O.intersectsSprite(w)){W&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);const ce=$.update(w),Te=w.material;Te.visible&&g.push(w,ce,Te,k,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||O.intersectsObject(w))){const ce=$.update(w),Te=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Oe.copy(ce.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Te)){const Ae=ce.groups;for(let Re=0,We=Ae.length;Re<We;Re++){const Fe=Ae[Re],Be=Te[Fe.materialIndex];Be&&Be.visible&&g.push(w,ce,Be,k,Oe.z,Fe)}}else Te.visible&&g.push(w,ce,Te,k,Oe.z,null)}}const V=w.children;for(let ce=0,Te=V.length;ce<Te;ce++)ti(V[ce],D,k,W)}function ii(w,D,k,W){const V=w.opaque,ce=w.transmissive,Te=w.transparent;v.setupLightsView(k),J===!0&&Me.setGlobalState(_.clippingPlanes,k),ce.length>0&&R0(V,ce,D,k),W&&Z.viewport(T.copy(W)),V.length>0&&sn(V,D,k),ce.length>0&&sn(ce,D,k),Te.length>0&&sn(Te,D,k),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function R0(w,D,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;const V=ee.isWebGL2;ge===null&&(ge=new Ni(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Cr:xi,minFilter:Ki,samples:V?4:0})),_.getDrawingBufferSize(be),V?ge.setSize(be.x,be.y):ge.setSize(ha(be.x),ha(be.y));const ce=_.getRenderTarget();_.setRenderTarget(ge),_.getClearColor(B),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear();const Te=_.toneMapping;_.toneMapping=_i,sn(w,k,W),ve.updateMultisampleRenderTarget(ge),ve.updateRenderTargetMipmap(ge);let Ae=!1;for(let Re=0,We=D.length;Re<We;Re++){const Fe=D[Re],Be=Fe.object,Tt=Fe.geometry,_t=Fe.material,Wt=Fe.group;if(_t.side===Pt&&Be.layers.test(W.layers)){const gi=_t.side;_t.side=Ct,_t.needsUpdate=!0,Mc(Be,k,W,Tt,_t,Wt),_t.side=gi,_t.needsUpdate=!0,Ae=!0}}Ae===!0&&(ve.updateMultisampleRenderTarget(ge),ve.updateRenderTargetMipmap(ge)),_.setRenderTarget(ce),_.setClearColor(B,Y),_.toneMapping=Te}function sn(w,D,k){const W=D.isScene===!0?D.overrideMaterial:null;for(let V=0,ce=w.length;V<ce;V++){const Te=w[V],Ae=Te.object,Re=Te.geometry,We=W===null?Te.material:W,Fe=Te.group;Ae.layers.test(k.layers)&&Mc(Ae,D,k,Re,We,Fe)}}function Mc(w,D,k,W,V,ce){w.onBeforeRender(_,D,k,W,V,ce),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(_,D,k,W,w,ce),V.transparent===!0&&V.side===Pt&&V.forceSinglePass===!1?(V.side=Ct,V.needsUpdate=!0,_.renderBufferDirect(k,D,W,V,w,ce),V.side=ai,V.needsUpdate=!0,_.renderBufferDirect(k,D,W,V,w,ce),V.side=Pt):_.renderBufferDirect(k,D,W,V,w,ce),w.onAfterRender(_,D,k,W,V,ce)}function on(w,D,k){D.isScene!==!0&&(D=Se);const W=fe.get(w),V=v.state.lights,ce=v.state.shadowsArray,Te=V.state.version,Ae=ie.getParameters(w,V.state,ce,D,k),Re=ie.getProgramCacheKey(Ae);let We=W.programs;W.environment=w.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(w.isMeshStandardMaterial?M:A).get(w.envMap||W.environment),We===void 0&&(w.addEventListener("dispose",le),We=new Map,W.programs=We);let Fe=We.get(Re);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===Te)return Ec(w,Ae),Fe}else Ae.uniforms=ie.getUniforms(w),w.onBuild(k,Ae,_),w.onBeforeCompile(Ae,_),Fe=ie.acquireProgram(Ae,Re),We.set(Re,Fe),W.uniforms=Ae.uniforms;const Be=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=Me.uniform),Ec(w,Ae),W.needsLights=L0(w),W.lightsStateVersion=Te,W.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function Sc(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=Fa.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Ec(w,D){const k=fe.get(w);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function C0(w,D,k,W,V){D.isScene!==!0&&(D=Se),ve.resetTextureUnits();const ce=D.fog,Te=W.isMeshStandardMaterial?D.environment:null,Ae=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ni,Re=(W.isMeshStandardMaterial?M:A).get(W.envMap||Te),We=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Fe=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!k.morphAttributes.position,Tt=!!k.morphAttributes.normal,_t=!!k.morphAttributes.color;let Wt=_i;W.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Wt=_.toneMapping);const gi=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=gi!==void 0?gi.length:0,Ge=fe.get(W),Es=v.state.lights;if(J===!0&&(he===!0||w!==P)){const Xt=w===P&&W.id===b;Me.setState(W,w,Xt)}let Ts=!1;W.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Es.state.version||Ge.outputColorSpace!==Ae||V.isBatchedMesh&&Ge.batching===!1||!V.isBatchedMesh&&Ge.batching===!0||V.isInstancedMesh&&Ge.instancing===!1||!V.isInstancedMesh&&Ge.instancing===!0||V.isSkinnedMesh&&Ge.skinning===!1||!V.isSkinnedMesh&&Ge.skinning===!0||V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null||Ge.envMap!==Re||W.fog===!0&&Ge.fog!==ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Me.numPlanes||Ge.numIntersection!==Me.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Fe||Ge.morphTargets!==Be||Ge.morphNormals!==Tt||Ge.morphColors!==_t||Ge.toneMapping!==Wt||ee.isWebGL2===!0&&Ge.morphTargetsCount!==lt)&&(Ts=!0):(Ts=!0,Ge.__version=W.version);let Wi=Ge.currentProgram;Ts===!0&&(Wi=on(W,D,V));let Tc=!1,ta=!1,bs=!1;const bt=Wi.getUniforms(),Xi=Ge.uniforms;if(Z.useProgram(Wi.program)&&(Tc=!0,ta=!0,bs=!0),W.id!==b&&(b=W.id,ta=!0),Tc||P!==w){bt.setValue(L,"projectionMatrix",w.projectionMatrix),bt.setValue(L,"viewMatrix",w.matrixWorldInverse);const Xt=bt.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,Oe.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),P!==w&&(P=w,ta=!0,bs=!0)}if(V.isSkinnedMesh){bt.setOptional(L,V,"bindMatrix"),bt.setOptional(L,V,"bindMatrixInverse");const Xt=V.skeleton;Xt&&(ee.floatVertexTextures?(Xt.boneTexture===null&&Xt.computeBoneTexture(),bt.setValue(L,"boneTexture",Xt.boneTexture,ve)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(bt.setOptional(L,V,"batchingTexture"),bt.setValue(L,"batchingTexture",V._matricesTexture,ve));const ws=k.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0&&ee.isWebGL2===!0)&&ut.update(V,k,Wi),(ta||Ge.receiveShadow!==V.receiveShadow)&&(Ge.receiveShadow=V.receiveShadow,bt.setValue(L,"receiveShadow",V.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Xi.envMap.value=Re,Xi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ta&&(bt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&P0(Xi,bs),ce&&W.fog===!0&&Ee.refreshFogUniforms(Xi,ce),Ee.refreshMaterialUniforms(Xi,W,X,F,ge),Fa.upload(L,Sc(Ge),Xi,ve)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fa.upload(L,Sc(Ge),Xi,ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(L,"center",V.center),bt.setValue(L,"modelViewMatrix",V.modelViewMatrix),bt.setValue(L,"normalMatrix",V.normalMatrix),bt.setValue(L,"modelMatrix",V.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Xt=W.uniformsGroups;for(let As=0,U0=Xt.length;As<U0;As++)if(ee.isWebGL2){const bc=Xt[As];He.update(bc,Wi),He.bind(bc,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function P0(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function L0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(w,D,k){fe.get(w.texture).__webglTexture=D,fe.get(w.depthTexture).__webglTexture=k;const W=fe.get(w);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,D){const k=fe.get(w);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,k=0){S=w,y=D,R=k;let W=!0,V=null,ce=!1,Te=!1;if(w){const Ae=fe.get(w);Ae.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(L.FRAMEBUFFER,null),W=!1):Ae.__webglFramebuffer===void 0?ve.setupRenderTarget(w):Ae.__hasExternalTextures&&ve.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);const Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Te=!0);const We=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[D])?V=We[D][k]:V=We[D],ce=!0):ee.isWebGL2&&w.samples>0&&ve.useMultisampledRTT(w)===!1?V=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[k]:V=We,T.copy(w.viewport),E.copy(w.scissor),I=w.scissorTest}else T.copy(H).multiplyScalar(X).floor(),E.copy(j).multiplyScalar(X).floor(),I=K;if(Z.bindFramebuffer(L.FRAMEBUFFER,V)&&ee.drawBuffers&&W&&Z.drawBuffers(w,V),Z.viewport(T),Z.scissor(E),Z.setScissorTest(I),ce){const Ae=fe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ae.__webglTexture,k)}else if(Te){const Ae=fe.get(w.texture),Re=D||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,k||0,Re)}b=-1},this.readRenderTargetPixels=function(w,D,k,W,V,ce,Te){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){Z.bindFramebuffer(L.FRAMEBUFFER,Ae);try{const Re=w.texture,We=Re.format,Fe=Re.type;if(We!==jt&&_e.convert(We)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Be=Fe===Cr&&(Q.has("EXT_color_buffer_half_float")||ee.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Fe!==xi&&_e.convert(Fe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===Mi&&(ee.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-W&&k>=0&&k<=w.height-V&&L.readPixels(D,k,W,V,_e.convert(We),_e.convert(Fe),ce)}finally{const Re=S!==null?fe.get(S).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(w,D,k=0){const W=Math.pow(2,-k),V=Math.floor(D.image.width*W),ce=Math.floor(D.image.height*W);ve.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,w.x,w.y,V,ce),Z.unbindTexture()},this.copyTextureToTexture=function(w,D,k,W=0){const V=D.image.width,ce=D.image.height,Te=_e.convert(k.format),Ae=_e.convert(k.type);ve.setTexture2D(k,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment),D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,W,w.x,w.y,V,ce,Te,Ae,D.image.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,W,w.x,w.y,D.mipmaps[0].width,D.mipmaps[0].height,Te,D.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,W,w.x,w.y,Te,Ae,D.image),W===0&&k.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(w,D,k,W,V=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ce=w.max.x-w.min.x+1,Te=w.max.y-w.min.y+1,Ae=w.max.z-w.min.z+1,Re=_e.convert(W.format),We=_e.convert(W.type);let Fe;if(W.isData3DTexture)ve.setTexture3D(W,0),Fe=L.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)ve.setTexture2DArray(W,0),Fe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const Be=L.getParameter(L.UNPACK_ROW_LENGTH),Tt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_t=L.getParameter(L.UNPACK_SKIP_PIXELS),Wt=L.getParameter(L.UNPACK_SKIP_ROWS),gi=L.getParameter(L.UNPACK_SKIP_IMAGES),lt=k.isCompressedTexture?k.mipmaps[V]:k.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,w.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,w.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,w.min.z),k.isDataTexture||k.isData3DTexture?L.texSubImage3D(Fe,V,D.x,D.y,D.z,ce,Te,Ae,Re,We,lt.data):k.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Fe,V,D.x,D.y,D.z,ce,Te,Ae,Re,lt.data)):L.texSubImage3D(Fe,V,D.x,D.y,D.z,ce,Te,Ae,Re,We,lt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Be),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,gi),V===0&&W.generateMipmaps&&L.generateMipmap(Fe),Z.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?ve.setTextureCube(w,0):w.isData3DTexture?ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ve.setTexture2DArray(w,0):ve.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){y=0,R=0,S=null,Z.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Tn?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===sa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nt?Li:So}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Li?nt:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},_g=class extends Cl{};_g.prototype.isWebGL1Renderer=!0;var Pl=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},I0=new C,D0=new C,O0=new C,F0=new C,B0=new te,z0=new te,G0=new ze,V0=new C,H0=new C,k0=new C,W0=new te,X0=new te,q0=new te,j0=new C,Y0=new C,J0=new C,K0=new xt,Z0=new xt,$0=new C,Q0=new ze,e_=new C,t_=new li,i_=new ze,r_=new Or,a_=new ze,n_=new ze,Ll=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new ze,Ul=new ze,Ba=[],Nl=new $t,xg=new ze,Vr=new Je,Hr=new li,Il=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Nl.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Nl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Hr.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Er),Ul.multiplyMatrices(i,Er),Vr.matrixWorld=Ul,Vr.raycast(e,Ba);for(let n=0,s=Ba.length;n<s;n++){const o=Ba[n];o.instanceId=a,o.object=this,t.push(o)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},yg=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){const i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});const a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}},s_=new ze,o_=new ze,l_=new ze,c_=new ze,u_=new Na,h_=new $t,d_=new li,p_=new C,f_=new yg,m_=new Je,g_=new C,v_=new C,__=new ze,x_=new Or,y_=new li,M_=new C,S_=new C,E_=new ze,T_=new Or,b_=new li,w_=new C,Mg=class extends zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Mt,this.minFilter=Mt,this.generateMipmaps=!1,this.needsUpdate=!0}},Sg=class extends zt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const a=i.length;let n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);const u=i[r],c=i[r+1]-u,h=(n-u)/c;return(r+h)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new te:new C);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new C,r=[],a=[],n=[],s=new C,o=new ze;for(let d=0;d<=e;d++){const f=d/e;r[d]=this.getTangentAt(f,new C)}a[0]=new C,n[0]=new C;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),c=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),h<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();const f=Math.acos(dt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(dt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},is=class extends ei{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t){const i=t||new te,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);const s=this.aStartAngle+e*a;let o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*u-d*c+this.aX,l=h*c+d*u+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eg=class extends is{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function rs(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,u){a(s,o,u*(o-n),u*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,u,c,h){let d=(s-n)/u-(o-n)/(u+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+h)+(l-o)/h;d*=c,f*=c,a(s,o,d,f)},calc:function(n){const s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var za=new C,as=new rs,ns=new rs,ss=new rs,Dl=class extends ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){const i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e;let s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,u;this.closed||s>0?l=r[(s-1)%a]:(za.subVectors(r[0],r[1]).add(r[0]),l=za);const c=r[s%a],h=r[(s+1)%a];if(this.closed||s+2<a?u=r[(s+2)%a]:(za.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=za),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let f=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);g<1e-4&&(g=1),f<1e-4&&(f=g),v<1e-4&&(v=g),as.initNonuniformCatmullRom(l.x,c.x,h.x,u.x,f,g,v),ns.initNonuniformCatmullRom(l.y,c.y,h.y,u.y,f,g,v),ss.initNonuniformCatmullRom(l.z,c.z,h.z,u.z,f,g,v)}else this.curveType==="catmullrom"&&(as.initCatmullRom(l.x,c.x,h.x,u.x,this.tension),ns.initCatmullRom(l.y,c.y,h.y,u.y,this.tension),ss.initCatmullRom(l.z,c.z,h.z,u.z,this.tension));return i.set(as.calc(o),ns.calc(o),ss.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ol(e,t,i,r,a){const n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Tg(e,t){const i=1-e;return i*i*t}function bg(e,t){return 2*(1-e)*e*t}function wg(e,t){return e*e*t}function kr(e,t,i,r){return Tg(e,t)+bg(e,i)+wg(e,r)}function Ag(e,t){const i=1-e;return i*i*i*t}function Rg(e,t){const i=1-e;return 3*i*i*e*t}function Cg(e,t){return 3*(1-e)*e*e*t}function Pg(e,t){return e*e*e*t}function Wr(e,t,i,r,a){return Ag(e,t)+Rg(e,i)+Cg(e,r)+Pg(e,a)}var Fl=class extends ei{constructor(e=new te,t=new te,i=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new te){const i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Wr(e,r.x,a.x,n.x,s.x),Wr(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lg=class extends ei{constructor(e=new C,t=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){const i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Wr(e,r.x,a.x,n.x,s.x),Wr(e,r.y,a.y,n.y,s.y),Wr(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bl=class extends ei{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ug=class extends ei{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ei{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){const i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(kr(e,r.x,a.x,n.x),kr(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends ei{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){const i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(kr(e,r.x,a.x,n.x),kr(e,r.y,a.y,n.y),kr(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],u=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Ol(s,o.x,l.x,u.x,c.x),Ol(s,o.y,l.y,u.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new te().fromArray(r))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:Eg,CatmullRomCurve3:Dl,CubicBezierCurve:Fl,CubicBezierCurve3:Lg,EllipseCurve:is,LineCurve:Bl,LineCurve3:Ug,QuadraticBezierCurve:zl,QuadraticBezierCurve3:Gl,SplineCurve:Vl}),Ng=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){const u=o[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ga[r.type]().fromJSON(r))}return this}},os=class extends Ng{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Bl(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const a=new zl(this.currentPoint.clone(),new te(e,t),new te(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){const s=new Fl(this.currentPoint.clone(),new te(e,t),new te(i,r),new te(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Vl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){const s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){const l=new is(e,t,i,r,a,n,s,o);if(this.curves.length>0){const c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hl=class Ic extends pt{constructor(t=[new te(0,-.5),new te(.5,0),new te(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=dt(a,0,Math.PI*2);const n=[],s=[],o=[],l=[],u=[],c=1/i,h=new C,d=new te,f=new C,g=new C,v=new C;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=i;_++){const x=r+_*c*a,y=Math.sin(x),R=Math.cos(x);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*y,h.y=t[S].y,h.z=t[S].x*R,s.push(h.x,h.y,h.z),d.x=_/i,d.y=S/(t.length-1),o.push(d.x,d.y);const b=l[3*S+0]*y,P=l[3*S+1],T=l[3*S+0]*R;u.push(b,P,T)}}for(let _=0;_<i;_++)for(let x=0;x<t.length-1;x++){const y=x+_*t.length,R=y,S=y+t.length,b=y+t.length+1,P=y+1;n.push(R,S,P),n.push(b,P,S)}this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.points,t.segments,t.phiStart,t.phiLength)}},Ig=class Dc extends Hl{constructor(t=1,i=1,r=4,a=8){const n=new os;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new Dc(t.radius,t.length,t.capSegments,t.radialSegments)}},Dg=class Oc extends pt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);const n=[],s=[],o=[],l=[],u=new C,c=new te;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=i;h++,d+=3){const f=r+h/i*a;u.x=t*Math.cos(f),u.y=t*Math.sin(f),s.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=i;h++)n.push(h,h+1,0);this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kl=class Fc extends pt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};const u=this;a=Math.floor(a),n=Math.floor(n);const c=[],h=[],d=[],f=[];let g=0;const v=[],m=r/2;let p=0;_(),s===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function _(){const y=new C,R=new C;let S=0;const b=(i-t)/r;for(let P=0;P<=n;P++){const T=[],E=P/n,I=E*(i-t)+t;for(let B=0;B<=a;B++){const Y=B/a,U=Y*l+o,F=Math.sin(U),X=Math.cos(U);R.x=I*F,R.y=-E*r+m,R.z=I*X,h.push(R.x,R.y,R.z),y.set(F,b,X).normalize(),d.push(y.x,y.y,y.z),f.push(Y,1-E),T.push(g++)}v.push(T)}for(let P=0;P<a;P++)for(let T=0;T<n;T++){const E=v[T][P],I=v[T+1][P],B=v[T+1][P+1],Y=v[T][P+1];c.push(E,I,Y),c.push(I,B,Y),S+=6}u.addGroup(p,S,0),p+=S}function x(y){const R=g,S=new te,b=new C;let P=0;const T=y===!0?t:i,E=y===!0?1:-1;for(let B=1;B<=a;B++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const I=g;for(let B=0;B<=a;B++){const Y=B/a*l+o,U=Math.cos(Y),F=Math.sin(Y);b.x=T*F,b.y=m*E,b.z=T*U,h.push(b.x,b.y,b.z),d.push(0,E,0),S.x=U*.5+.5,S.y=F*.5*E+.5,f.push(S.x,S.y),g++}for(let B=0;B<a;B++){const Y=R+B,U=I+B;y===!0?c.push(U,U+1,Y):c.push(U+1,U,Y),P+=3}u.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Og=class Bc extends kl{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Bc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class zc extends pt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};const n=[],s=[];o(a),u(r),c(),this.setAttribute("position",new Ne(n,3)),this.setAttribute("normal",new Ne(n.slice(),3)),this.setAttribute("uv",new Ne(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new C,y=new C,R=new C;for(let S=0;S<i.length;S+=3)f(i[S+0],x),f(i[S+1],y),f(i[S+2],R),l(x,y,R,_)}function l(_,x,y,R){const S=R+1,b=[];for(let P=0;P<=S;P++){b[P]=[];const T=_.clone().lerp(y,P/S),E=x.clone().lerp(y,P/S),I=S-P;for(let B=0;B<=I;B++)B===0&&P===S?b[P][B]=T:b[P][B]=T.clone().lerp(E,B/I)}for(let P=0;P<S;P++)for(let T=0;T<2*(S-P)-1;T++){const E=Math.floor(T/2);T%2===0?(d(b[P][E+1]),d(b[P+1][E]),d(b[P][E])):(d(b[P][E+1]),d(b[P+1][E+1]),d(b[P+1][E]))}}function u(_){const x=new C;for(let y=0;y<n.length;y+=3)x.x=n[y+0],x.y=n[y+1],x.z=n[y+2],x.normalize().multiplyScalar(_),n[y+0]=x.x,n[y+1]=x.y,n[y+2]=x.z}function c(){const _=new C;for(let x=0;x<n.length;x+=3){_.x=n[x+0],_.y=n[x+1],_.z=n[x+2];const y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;s.push(y,1-R)}g(),h()}function h(){for(let _=0;_<s.length;_+=6){const x=s[_+0],y=s[_+2],R=s[_+4],S=Math.max(x,y,R),b=Math.min(x,y,R);S>.9&&b<.1&&(x<.2&&(s[_+0]+=1),y<.2&&(s[_+2]+=1),R<.2&&(s[_+4]+=1))}}function d(_){n.push(_.x,_.y,_.z)}function f(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const _=new C,x=new C,y=new C,R=new C,S=new te,b=new te,P=new te;for(let T=0,E=0;T<n.length;T+=9,E+=6){_.set(n[T+0],n[T+1],n[T+2]),x.set(n[T+3],n[T+4],n[T+5]),y.set(n[T+6],n[T+7],n[T+8]),S.set(s[E+0],s[E+1]),b.set(s[E+2],s[E+3]),P.set(s[E+4],s[E+5]),R.copy(_).add(x).add(y).divideScalar(3);const I=m(R);v(S,E+0,_,I),v(b,E+2,x,I),v(P,E+4,y,I)}}function v(_,x,y,R){R<0&&_.x===1&&(s[x]=_.x-1),y.x===0&&y.z===0&&(s[x]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.vertices,t.indices,t.radius,t.details)}},Fg=class Gc extends Xr{constructor(t=1,i=0){const r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Gc(t.radius,t.detail)}},Va=new C,Ha=new C,ls=new C,ka=new Br,Bg=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(er*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],u=new Array(3),c={},h=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);const{a:f,b:g,c:v}=ka;if(f.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),ka.getNormal(ls),u[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let m=0;m<3;m++){const p=(m+1)%3,_=u[m],x=u[p],y=ka[l[m]],R=ka[l[p]],S=`${_}_${x}`,b=`${x}_${_}`;b in c&&c[b]?(ls.dot(c[b].normal)<=r&&(h.push(y.x,y.y,y.z),h.push(R.x,R.y,R.z)),c[b]=null):S in c||(c[S]={index0:o[m],index1:o[p],normal:ls.clone()})}}for(const d in c)if(c[d]){const{index0:f,index1:g}=c[d];Va.fromBufferAttribute(n,f),Ha.fromBufferAttribute(n,g),h.push(Va.x,Va.y,Va.z),h.push(Ha.x,Ha.y,Ha.z)}this.setAttribute("position",new Ne(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wa=class extends os{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new os().fromJSON(r))}return this}},zg={triangulate:function(e,t,i=2){const r=t&&t.length,a=r?t[0]*i:e.length;let n=Wl(e,0,a,i,!0);const s=[];if(!n||n.next===n.prev)return s;let o,l,u,c,h,d,f;if(r&&(n=Wg(e,t,n,i)),e.length>80*i){o=u=e[0],l=c=e[1];for(let g=i;g<a;g+=i)h=e[g],d=e[g+1],h<o&&(o=h),d<l&&(l=d),h>u&&(u=h),d>c&&(c=d);f=Math.max(u-o,c-l),f=f!==0?32767/f:0}return qr(n,s,i,o,l,f,0),s}};function Wl(e,t,i,r,a){let n,s;if(a===tv(e,t,i,r)>0)for(n=t;n<i;n+=r)s=jl(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=jl(n,e[n],e[n+1],s);return s&&Xa(s,s.next)&&(Yr(s),s=s.next),s}function Vi(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Xa(i,i.next)||rt(i.prev,i,i.next)===0)){if(Yr(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function qr(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Jg(e,r,a,n);let o=e,l,u;for(;e.prev!==e.next;){if(l=e.prev,u=e.next,n?Vg(e,r,a,n):Gg(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(u.i/i|0),Yr(e),e=u.next,o=u.next;continue}if(e=u,e===o){s?s===1?(e=Hg(Vi(e),t,i),qr(e,t,i,r,a,n,2)):s===2&&kg(e,t,i,r,a,n):qr(Vi(e),t,i,r,a,n,1);break}}}function Gg(e){const t=e.prev,i=e,r=e.next;if(rt(t,i,r)>=0)return!1;const a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,u=r.y,c=a<n?a<s?a:s:n<s?n:s,h=o<l?o<u?o:u:l<u?l:u,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>u?o:u:l>u?l:u;let g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=h&&g.y<=f&&Tr(a,o,n,l,s,u,g.x,g.y)&&rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(e,t,i,r){const a=e.prev,n=e,s=e.next;if(rt(a,n,s)>=0)return!1;const o=a.x,l=n.x,u=s.x,c=a.y,h=n.y,d=s.y,f=o<l?o<u?o:u:l<u?l:u,g=c<h?c<d?c:d:h<d?h:d,v=o>l?o>u?o:u:l>u?l:u,m=c>h?c>d?c:d:h>d?h:d,p=cs(f,g,t,i,r),_=cs(v,m,t,i,r);let x=e.prevZ,y=e.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Tr(o,c,l,h,u,d,x.x,x.y)&&rt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Tr(o,c,l,h,u,d,y.x,y.y)&&rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Tr(o,c,l,h,u,d,x.x,x.y)&&rt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Tr(o,c,l,h,u,d,y.x,y.y)&&rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hg(e,t,i){let r=e;do{const a=r.prev,n=r.next.next;!Xa(a,n)&&Xl(a,r,r.next,n)&&jr(a,n)&&jr(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),Yr(r),Yr(r.next),r=e=n),r=r.next}while(r!==e);return Vi(r)}function kg(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&$g(s,o)){let l=ql(s,o);s=Vi(s,s.next),l=Vi(l,l.next),qr(s,t,i,r,a,n,0),qr(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Wg(e,t,i,r){const a=[];let n,s,o,l,u;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,u=Wl(e,o,l,r,!1),u===u.next&&(u.steiner=!0),a.push(Zg(u));for(a.sort(Xg),n=0;n<a.length;n++)i=qg(a[n],i);return i}function Xg(e,t){return e.x-t.x}function qg(e,t){const i=jg(e,t);if(!i)return t;const r=ql(i,e);return Vi(r,r.next),Vi(i,i.next)}function jg(e,t){let i=t,r=-1/0,a;const n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){const d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;const o=a,l=a.x,u=a.y;let c=1/0,h;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&Tr(s<u?n:r,s,l,u,s<u?r:n,s,i.x,i.y)&&(h=Math.abs(s-i.y)/(n-i.x),jr(i,e)&&(h<c||h===c&&(i.x>a.x||i.x===a.x&&Yg(a,i)))&&(a=i,c=h)),i=i.next;while(i!==o);return a}function Yg(e,t){return rt(e.prev,e,t.prev)<0&&rt(t.next,e,e.next)<0}function Jg(e,t,i,r){let a=e;do a.z===0&&(a.z=cs(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Kg(a)}function Kg(e){let t,i,r,a,n,s,o,l,u=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<u&&(o++,r=r.nextZ,!!r);t++);for(l=u;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,u*=2}while(s>1);return e}function cs(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Zg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Tr(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function $g(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Qg(e,t)&&(jr(e,t)&&jr(t,e)&&ev(e,t)&&(rt(e.prev,e,t.prev)||rt(e,t.prev,t))||Xa(e,t)&&rt(e.prev,e,e.next)>0&&rt(t.prev,t,t.next)>0)}function rt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Xa(e,t){return e.x===t.x&&e.y===t.y}function Xl(e,t,i,r){const a=ja(rt(e,t,i)),n=ja(rt(e,t,r)),s=ja(rt(i,r,e)),o=ja(rt(i,r,t));return!!(a!==n&&s!==o||a===0&&qa(e,i,t)||n===0&&qa(e,r,t)||s===0&&qa(i,e,r)||o===0&&qa(i,t,r))}function qa(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function ja(e){return e>0?1:e<0?-1:0}function Qg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Xl(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function jr(e,t){return rt(e.prev,e,e.next)<0?rt(e,t,e.next)>=0&&rt(e,e.prev,t)>=0:rt(e,t,e.prev)<0||rt(e,e.next,t)<0}function ev(e,t){let i=e,r=!1;const a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function ql(e,t){const i=new us(e.i,e.x,e.y),r=new us(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function jl(e,t,i,r){const a=new us(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Yr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function us(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var br=class Vc{static area(t){const i=t.length;let r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Vc.area(t)<0}static triangulateShape(t,i){const r=[],a=[],n=[];Yl(t),Jl(r,t);let s=t.length;i.forEach(Yl);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Jl(r,i[l]);const o=zg.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Yl(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Jl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Kl=class Hc extends pt{constructor(t=new Wa([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];const r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){const u=t[o];s(u)}this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(n,2)),this.computeVertexNormals();function s(o){const l=[],u=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,h=i.depth!==void 0?i.depth:1;let d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:f-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3;const p=i.extrudePath,_=i.UVGenerator!==void 0?i.UVGenerator:iv;let x,y=!1,R,S,b,P;p&&(x=p.getSpacedPoints(c),y=!0,d=!1,R=p.computeFrenetFrames(c,!1),S=new C,b=new C,P=new C),d||(m=0,f=0,g=0,v=0);const T=o.extractPoints(u);let E=T.shape;const I=T.holes;if(!br.isClockWise(E)){E=E.reverse();for(let L=0,ne=I.length;L<ne;L++){const Q=I[L];br.isClockWise(Q)&&(I[L]=Q.reverse())}}const B=br.triangulateShape(E,I),Y=E;for(let L=0,ne=I.length;L<ne;L++){const Q=I[L];E=E.concat(Q)}function U(L,ne,Q){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ne,Q)}const F=E.length,X=B.length;function q(L,ne,Q){let ee,Z,de;const fe=L.x-ne.x,ve=L.y-ne.y,A=Q.x-L.x,M=Q.y-L.y,G=fe*fe+ve*ve,ae=fe*M-ve*A;if(Math.abs(ae)>Number.EPSILON){const $=Math.sqrt(G),ie=Math.sqrt(A*A+M*M),Ee=ne.x-ve/$,ue=ne.y+fe/$,me=Q.x-M/ie,Me=Q.y+A/ie,Pe=((me-Ee)*M-(Me-ue)*A)/(fe*M-ve*A);ee=Ee+fe*Pe-L.x,Z=ue+ve*Pe-L.y;const re=ee*ee+Z*Z;if(re<=2)return new te(ee,Z);de=Math.sqrt(re/2)}else{let $=!1;fe>Number.EPSILON?A>Number.EPSILON&&($=!0):fe<-Number.EPSILON?A<-Number.EPSILON&&($=!0):Math.sign(ve)===Math.sign(M)&&($=!0),$?(ee=-ve,Z=fe,de=Math.sqrt(G)):(ee=fe,Z=ve,de=Math.sqrt(G/2))}return new te(ee/de,Z/de)}const z=[];for(let L=0,ne=Y.length,Q=ne-1,ee=L+1;L<ne;L++,Q++,ee++)Q===ne&&(Q=0),ee===ne&&(ee=0),z[L]=q(Y[L],Y[Q],Y[ee]);const H=[];let j,K=z.concat();for(let L=0,ne=I.length;L<ne;L++){const Q=I[L];j=[];for(let ee=0,Z=Q.length,de=Z-1,fe=ee+1;ee<Z;ee++,de++,fe++)de===Z&&(de=0),fe===Z&&(fe=0),j[ee]=q(Q[ee],Q[de],Q[fe]);H.push(j),K=K.concat(j)}for(let L=0;L<m;L++){const ne=L/m,Q=f*Math.cos(ne*Math.PI/2),ee=g*Math.sin(ne*Math.PI/2)+v;for(let Z=0,de=Y.length;Z<de;Z++){const fe=U(Y[Z],z[Z],ee);ye(fe.x,fe.y,-Q)}for(let Z=0,de=I.length;Z<de;Z++){const fe=I[Z];j=H[Z];for(let ve=0,A=fe.length;ve<A;ve++){const M=U(fe[ve],j[ve],ee);ye(M.x,M.y,-Q)}}}const O=g+v;for(let L=0;L<F;L++){const ne=d?U(E[L],K[L],O):E[L];y?(b.copy(R.normals[0]).multiplyScalar(ne.x),S.copy(R.binormals[0]).multiplyScalar(ne.y),P.copy(x[0]).add(b).add(S),ye(P.x,P.y,P.z)):ye(ne.x,ne.y,0)}for(let L=1;L<=c;L++)for(let ne=0;ne<F;ne++){const Q=d?U(E[ne],K[ne],O):E[ne];y?(b.copy(R.normals[L]).multiplyScalar(Q.x),S.copy(R.binormals[L]).multiplyScalar(Q.y),P.copy(x[L]).add(b).add(S),ye(P.x,P.y,P.z)):ye(Q.x,Q.y,h/c*L)}for(let L=m-1;L>=0;L--){const ne=L/m,Q=f*Math.cos(ne*Math.PI/2),ee=g*Math.sin(ne*Math.PI/2)+v;for(let Z=0,de=Y.length;Z<de;Z++){const fe=U(Y[Z],z[Z],ee);ye(fe.x,fe.y,h+Q)}for(let Z=0,de=I.length;Z<de;Z++){const fe=I[Z];j=H[Z];for(let ve=0,A=fe.length;ve<A;ve++){const M=U(fe[ve],j[ve],ee);y?ye(M.x,M.y+x[c-1].y,x[c-1].x+Q):ye(M.x,M.y,h+Q)}}}J(),he();function J(){const L=a.length/3;if(d){let ne=0,Q=F*ne;for(let ee=0;ee<X;ee++){const Z=B[ee];be(Z[2]+Q,Z[1]+Q,Z[0]+Q)}ne=c+m*2,Q=F*ne;for(let ee=0;ee<X;ee++){const Z=B[ee];be(Z[0]+Q,Z[1]+Q,Z[2]+Q)}}else{for(let ne=0;ne<X;ne++){const Q=B[ne];be(Q[2],Q[1],Q[0])}for(let ne=0;ne<X;ne++){const Q=B[ne];be(Q[0]+F*c,Q[1]+F*c,Q[2]+F*c)}}r.addGroup(L,a.length/3-L,0)}function he(){const L=a.length/3;let ne=0;ge(Y,ne),ne+=Y.length;for(let Q=0,ee=I.length;Q<ee;Q++){const Z=I[Q];ge(Z,ne),ne+=Z.length}r.addGroup(L,a.length/3-L,1)}function ge(L,ne){let Q=L.length;for(;--Q>=0;){const ee=Q;let Z=Q-1;Z<0&&(Z=L.length-1);for(let de=0,fe=c+m*2;de<fe;de++){const ve=F*de,A=F*(de+1),M=ne+ee+ve,G=ne+Z+ve,ae=ne+Z+A,$=ne+ee+A;Oe(M,G,ae,$)}}}function ye(L,ne,Q){l.push(L),l.push(ne),l.push(Q)}function be(L,ne,Q){Se(L),Se(ne),Se(Q);const ee=a.length/3,Z=_.generateTopUV(r,a,ee-3,ee-2,ee-1);De(Z[0]),De(Z[1]),De(Z[2])}function Oe(L,ne,Q,ee){Se(L),Se(ne),Se(ee),Se(ne),Se(Q),Se(ee);const Z=a.length/3,de=_.generateSideWallUV(r,a,Z-6,Z-3,Z-2,Z-1);De(de[0]),De(de[1]),De(de[3]),De(de[1]),De(de[2]),De(de[3])}function Se(L){a.push(l[L*3+0]),a.push(l[L*3+1]),a.push(l[L*3+2])}function De(L){n.push(L.x),n.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return rv(i,r,t)}static fromJSON(t,i){const r=[];for(let n=0,s=t.shapes.length;n<s;n++){const o=i[t.shapes[n]];r.push(o)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Ga[a.type]().fromJSON(a)),new Hc(r,t.options)}},iv={generateTopUV:function(e,t,i,r,a){const n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],u=t[a*3],c=t[a*3+1];return[new te(n,s),new te(o,l),new te(u,c)]},generateSideWallUV:function(e,t,i,r,a,n){const s=t[i*3],o=t[i*3+1],l=t[i*3+2],u=t[r*3],c=t[r*3+1],h=t[r*3+2],d=t[a*3],f=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(o-c)<Math.abs(s-u)?[new te(s,1-l),new te(u,1-h),new te(d,1-g),new te(v,1-p)]:[new te(o,1-l),new te(c,1-h),new te(f,1-g),new te(m,1-p)]}};function rv(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){const n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var av=class kc extends Xr{constructor(t=1,i=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new kc(t.radius,t.detail)}},nv=class Wc extends Xr{constructor(t=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Wc(t.radius,t.detail)}},sv=class Xc extends pt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);const o=[],l=[],u=[],c=[];let h=t;const d=(i-t)/a,f=new C,g=new te;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){const p=n+m/r*s;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),u.push(0,0,1),g.x=(f.x/i+1)/2,g.y=(f.y/i+1)/2,c.push(g.x,g.y)}h+=d}for(let v=0;v<a;v++){const m=v*(r+1);for(let p=0;p<r;p++){const _=p+m,x=_,y=_+r+1,R=_+r+2,S=_+1;o.push(x,y,S),o.push(y,R,S)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ov=class qc extends pt{constructor(t=new Wa([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};const r=[],a=[],n=[],s=[];let o=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let c=0;c<t.length;c++)u(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(n,3)),this.setAttribute("uv",new Ne(s,2));function u(c){const h=a.length/3,d=c.extractPoints(i);let f=d.shape;const g=d.holes;br.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];br.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=br.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){const _=f[m];a.push(_.x,_.y,0),n.push(0,0,1),s.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){const _=v[m],x=_[0]+h,y=_[1]+h,R=_[2]+h;r.push(x,y,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),i=this.parameters.shapes;return lv(i,t)}static fromJSON(t,i){const r=[];for(let a=0,n=t.shapes.length;a<n;a++){const s=i[t.shapes[a]];r.push(s)}return new qc(r,t.curveSegments)}};function lv(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){const a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Zl=class jc extends pt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const l=Math.min(s+o,Math.PI);let u=0;const c=[],h=new C,d=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=r;p++){const _=[],x=p/r;let y=0;p===0&&s===0?y=.5/i:p===r&&l===Math.PI&&(y=-.5/i);for(let R=0;R<=i;R++){const S=R/i;h.x=-t*Math.cos(a+S*n)*Math.sin(s+x*o),h.y=t*Math.cos(s+x*o),h.z=t*Math.sin(a+S*n)*Math.sin(s+x*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-x),_.push(u++)}c.push(_)}for(let p=0;p<r;p++)for(let _=0;_<i;_++){const x=c[p][_+1],y=c[p][_],R=c[p+1][_],S=c[p+1][_+1];(p!==0||s>0)&&f.push(x,y,S),(p!==r-1||l<Math.PI)&&f.push(y,R,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cv=class Yc extends Xr{constructor(t=1,i=0){const r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Yc(t.radius,t.detail)}},$l=class Jc extends pt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);const s=[],o=[],l=[],u=[],c=new C,h=new C,d=new C;for(let f=0;f<=r;f++)for(let g=0;g<=a;g++){const v=g/a*n,m=f/r*Math.PI*2;h.x=(t+i*Math.cos(m))*Math.cos(v),h.y=(t+i*Math.cos(m))*Math.sin(v),h.z=i*Math.sin(m),o.push(h.x,h.y,h.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(h,c).normalize(),l.push(d.x,d.y,d.z),u.push(g/a),u.push(f/r)}for(let f=1;f<=r;f++)for(let g=1;g<=a;g++){const v=(a+1)*f+g-1,m=(a+1)*(f-1)+g-1,p=(a+1)*(f-1)+g,_=(a+1)*f+g;s.push(v,m,_),s.push(m,p,_)}this.setIndex(s),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},uv=class Kc extends pt{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);const o=[],l=[],u=[],c=[],h=new C,d=new C,f=new C,g=new C,v=new C,m=new C,p=new C;for(let x=0;x<=r;++x){const y=x/r*n*Math.PI*2;_(y,n,s,t,f),_(y+.01,n,s,t,g),m.subVectors(g,f),p.addVectors(g,f),v.crossVectors(m,p),p.crossVectors(v,m),v.normalize(),p.normalize();for(let R=0;R<=a;++R){const S=R/a*Math.PI*2,b=-i*Math.cos(S),P=i*Math.sin(S);h.x=f.x+(b*p.x+P*v.x),h.y=f.y+(b*p.y+P*v.y),h.z=f.z+(b*p.z+P*v.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),u.push(d.x,d.y,d.z),c.push(x/r),c.push(R/a)}}for(let x=1;x<=r;x++)for(let y=1;y<=a;y++){const R=(a+1)*(x-1)+(y-1),S=(a+1)*x+(y-1),b=(a+1)*x+y,P=(a+1)*(x-1)+y;o.push(R,S,P),o.push(S,b,P)}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(c,2));function _(x,y,R,S,b){const P=Math.cos(x),T=Math.sin(x),E=R/y*x,I=Math.cos(E);b.x=S*(2+I)*.5*P,b.y=S*(2+I)*T*.5,b.z=S*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ql=class Zc extends pt{constructor(t=new Gl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};const s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new C,l=new C,u=new te;let c=new C;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function v(){for(let x=0;x<i;x++)m(x);m(n===!1?i:0),_(),p()}function m(x){c=t.getPointAt(x/i,c);const y=s.normals[x],R=s.binormals[x];for(let S=0;S<=a;S++){const b=S/a*Math.PI*2,P=Math.sin(b),T=-Math.cos(b);l.x=T*y.x+P*R.x,l.y=T*y.y+P*R.y,l.z=T*y.z+P*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=i;x++)for(let y=1;y<=a;y++){const R=(a+1)*(x-1)+(y-1),S=(a+1)*x+(y-1),b=(a+1)*x+y,P=(a+1)*(x-1)+y;g.push(R,S,P),g.push(S,b,P)}}function _(){for(let x=0;x<=i;x++)for(let y=0;y<=a;y++)u.x=x/i,u.y=y/a,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zc(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},hv=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,r=new C,a=new C;if(e.index!==null){const n=e.attributes.position,s=e.index;let o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,u=o.length;l<u;++l){const c=o[l],h=c.start,d=c.count;for(let f=h,g=h+d;f<g;f+=3)for(let v=0;v<3;v++){const m=s.getX(f+v),p=s.getX(f+(v+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,p),ec(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{const n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){const u=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,u),a.fromBufferAttribute(n,c),ec(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ec(e,t,i){const r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var A_=Object.freeze({__proto__:null,BoxGeometry:mr,CapsuleGeometry:Ig,CircleGeometry:Dg,ConeGeometry:Og,CylinderGeometry:kl,DodecahedronGeometry:Fg,EdgesGeometry:Bg,ExtrudeGeometry:Kl,IcosahedronGeometry:av,LatheGeometry:Hl,OctahedronGeometry:nv,PlaneGeometry:Ht,PolyhedronGeometry:Xr,RingGeometry:sv,ShapeGeometry:ov,SphereGeometry:Zl,TetrahedronGeometry:cv,TorusGeometry:$l,TorusKnotGeometry:uv,TubeGeometry:Ql,WireframeGeometry:hv}),wr=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jr=class extends wr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ya(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function dv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ja=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){const s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){const s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pv=class extends Ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xo,endingEnd:xo}}intervalChanged_(e,t,i){const r=this.parameterPositions;let a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case yo:a=e,s=2*t-i;break;case Mo:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case yo:n=e,o=2*i-t;break;case Mo:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*u,this._offsetNext=n*u}interpolate_(e,t,i,r){const a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),g=f*f,v=g*f,m=-h*v+2*h*g-h*f,p=(1+h)*v+(-1.5-2*h)*g+(-.5+h)*f+1,_=(-1-d)*v+(1.5+d)*g+.5*f,x=d*v-d*g;for(let y=0;y!==s;++y)a[y]=m*n[u+y]+p*n[l+y]+_*n[o+y]+x*n[c+y];return a}},fv=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=(i-t)/(r-t),c=1-u;for(let h=0;h!==s;++h)a[h]=n[l+h]*c+n[o+h]*u;return a}},mv=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case En:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return En}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);const s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){const o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&dv(r))for(let s=0,o=r.length;s!==o;++s){const l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===En,a=e.length-1;let n=1;for(let s=1;s<a;++s){let o=!1;const l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(r)o=!0;else{const c=s*i,h=c-i,d=c+i;for(let f=0;f!==i;++f){const g=t[c+f];if(g!==t[h+f]||g!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];const c=s*i,h=n*i;for(let d=0;d!==i;++d)t[h+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.TimeBufferType=Float32Array,pi.prototype.ValueBufferType=Float32Array,pi.prototype.DefaultInterpolation=na;var Kr=class extends pi{};Kr.prototype.ValueTypeName="bool",Kr.prototype.ValueBufferType=Array,Kr.prototype.DefaultInterpolation=aa,Kr.prototype.InterpolantFactoryMethodLinear=void 0,Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var gv=class extends pi{};gv.prototype.ValueTypeName="color";var vv=class extends pi{};vv.prototype.ValueTypeName="number";var _v=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t);let l=e*s;for(let u=l+s;l!==u;l+=4)Lt.slerpFlat(a,0,n,l-s,n,l,o);return a}},hs=class extends pi{InterpolantFactoryMethodLinear(e){return new _v(this.times,this.values,this.getValueSize(),e)}};hs.prototype.ValueTypeName="quaternion",hs.prototype.DefaultInterpolation=na,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends pi{};Zr.prototype.ValueTypeName="string",Zr.prototype.ValueBufferType=Array,Zr.prototype.DefaultInterpolation=aa,Zr.prototype.InterpolantFactoryMethodLinear=void 0,Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var xv=class extends pi{};xv.prototype.ValueTypeName="vector";var tc={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},yv=class{constructor(e,t,i){const r=this;let a=!1,n=0,s=0,o;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){s++,a===!1&&r.onStart!==void 0&&r.onStart(u,n,s),a=!0},this.itemEnd=function(u){n++,r.onProgress!==void 0&&r.onProgress(u,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,c){return l.push(u,c),this},this.removeHandler=function(u){const c=l.indexOf(u);return c!==-1&&l.splice(c,2),this},this.getHandler=function(u){for(let c=0,h=l.length;c<h;c+=2){const d=l[c],f=l[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null}}},Mv=new yv,ds=class{constructor(e){this.manager=e!==void 0?e:Mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sv=class extends ds{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,n=tc.get(e);if(n!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n;const s=Ur("img");function o(){u(),tc.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(c){u(),r&&r(c),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(e),s.src=e,s}},ps=class extends ds{constructor(e){super(e)}load(e,t,i,r){const a=new zt,n=new Sv(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},ic=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ev=class extends ic{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fs=new ze,rc=new C,ac=new C,Tv=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ac),t.updateMatrixWorld(),fs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},R_=new ze,C_=new C,P_=new C,bv=class extends Tv{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new bv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},L_=new ze,U_=new ze,N_=new ze,I_=new C,D_=new Lt,O_=new C,F_=new C,B_=new C,z_=new Lt,G_=new C,V_=new C,ms="\\[\\]\\.:\\/",wv=new RegExp("["+ms+"]","g"),gs="[^"+ms+"]",Av="[^"+ms.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",gs),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gs),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gs),Uv=new RegExp("^"+Rv+Cv+Pv+Lv+"$"),Nv=["material","materials","bones","map"],Iv=class{constructor(e,t,i){const r=i||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},st=class Rr{constructor(t,i,r){this.path=i,this.parsedPath=r||Rr.parseTrackName(i),this.node=Rr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Rr.Composite(t,i,r):new Rr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wv,"")}static parseTrackName(t){const i=Uv.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const n=r.nodeName.substring(a+1);Nv.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){const r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){const r=function(n){for(let s=0;s<n.length;s++){const o=n[s];if(o.name===i||o.uuid===i)return o;const l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){const r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){const r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){const r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){const r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node;const i=this.parsedPath,r=i.objectName,a=i.propertyName;let n=i.propertyIndex;if(t||(t=Rr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}const s=t[a];if(s===void 0){const u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Iv,st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1),sc=class{constructor(e,t,i=0,r=1/0){this.ray=new Or(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return vs(e,this,i,t),i.sort(oc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)vs(e[r],this,i,t);return i.sort(oc),i}};function oc(e,t){return e.distance-t.distance}function vs(e,t,i,r){if(e.layers.test(t.layers)&&e.raycast(t,i),r===!0){const a=e.children;for(let n=0,s=a.length;n<s;n++)vs(a[n],t,i,!0)}}var k_=new te,W_=new C,X_=new C,q_=new C,j_=new C,Y_=new ze,J_=new ze,K_=new C,Z_=new Ce,$_=new Ce,Q_=new C,ex=new C,tx=new C,ix=new C,rx=new Xn,ax=new $t,nx=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ar={ink:"#2260d9",paper:"#ffffff",orange:"#ffffff",storageKey:"luoxiaohei-bg-v1",presets:["#2260d9","#ff7a2e","#0a0a0a","#1c1712","#000000","#333333","#666666","#b3b3b3","#ffffff"]},Ke={cardBase:855051,cardPlastic:1842204,cardBorder:"#4a4a4a",cardBorderInner:"#1e1e1e",stackBack:3026478,stackLines:1446927,inkText:"#f2f2f2",accent:"#ffffff",muted:"#a0a0a0",footerStroke:"#9a9a9a",btnBody:854020,btnIvory:16777215,capsuleOutline:11184810,capsuleOff:1315860,capsuleDim:7829367,playRing:14474460,playTri:15592941,lateBody:1315599,lateIvory:15395562,dialRing:11644835,chatOutline:8025965,glassTintSwitch:15071215,glassTintChat:15134709,glassEdge:16774374,iridescentTube:15070703,waveBars:16777215,asciiIvory:16747571,asciiOrange:14239514,runBtnFace:16777215,runBtnSide:3815994,runBtnText:"#281608",leafGreen:7655766,hemiSky:16777215,hemiGround:1315860,dirKey:16777215,dirFill:8421504,roadA:16249577,roadB:16249577,roadRail:16774890,roadRail2:16774890,roadDash:16747571,roadEdge:16774890},lc={left:70.33*Math.PI/180,right:-70*Math.PI/180},Dv={Context_Stack:{position:[5.6,4.9,12],rotation:[0,70.33,0],scale:[.9,.9,.9]},Create_Pixels:{position:[5.6,4.5,15.6],rotation:[0,70.33,0],scale:[.9,.9,.9]},Flow_Nodes:{position:[-8.712973331636235,4.574179499570203,12.09970147500083],rotation:[14.078944620803599,-64.62264794544443,12.347312887527556],scale:[1.5,1.5,1.5]},Flow_Glyph_Pad:{position:[-4.403598107486049,3.3642633629646794,12.1],rotation:[5.512460736823407,-68.48177999088571,4.501950190887588],scale:[.7,.7,.7]},Voice_Waveform:{position:[-7.7328361560086,2.1702282801242223,18.662475968854505],rotation:[13.276841165207859,-69.71107840233705,12.121877618225938],scale:[.9,.9,.9]},Iridescent_Switch:{position:[-5.642809732191281,.8295987318260057,5.418596575118163],rotation:[0,-70.00000000000003,0],scale:[.45,.45,.45]},Layered_Glass_Chat:{position:[-9.251297198933756,4.001533021747026,7.1772126160222935],rotation:[0,-70.00000000000003,0],scale:[1.1,1.1,1.1]},Ember_Level_Dial:{position:[-6.897231610135207,5.079875676021088,6.209507975195339],rotation:[0,-70.00000000000003,0],scale:[.45,.45,.45]},Ember_Chat_Bubbles:{position:[-9.613213297546048,9.791725511159763,22.077949641550113],rotation:[5.4506959706506795,-76.79037270520907,8.399869882618438],scale:[1.05,1.05,1.05]},Energy_Capsule:{position:[-6.841568896645102,4.43709651095166,2.917112770976164],rotation:[15.571367798957162,-68.55204559381384,14.72961904580446],scale:[.7499999999999999,.7499999999999999,.7499999999999999]},Glass_Play_Button:{position:[-4.753778049614156,4.130457347350418,16.265616273581884],rotation:[0,-70.04292139201903,0],scale:[1.1,1.1,1.1]},Segmented_Selector:{position:[12.938257021169095,.6664282137019435,28.224672780244127],rotation:[-12.7182840002061,72.8501234268735,1.684127438653477],scale:[1,1,1]},destination:{position:[-.18366654443182515,4.85484578356351,27.015287653663975],rotation:[0,0,0],scale:[1.85,1.85,1.85]}},et={baseFov:54.95352,pullFov:34,nearStart:.001,nearEnd:.04,followPos:[[.41402,.03014,.18967],[.78,.03014,-.82]],followEulerA:[26.62905,127.86019,-8.83502],followEulerB:[30,150,-8.83502],pullStart:.12,pullEnd:.28,turnStart:.77,turnEnd:.85,viewShift:.6},Hi={dampingPer60:.95,entranceStart:.13,entranceSpan:.16,autoCompleteAt:.98,hudFadeStart:.88,coverFadeEnd:.09,roadFadeEnd:.12},cc=[.15,3.25,18.3],Ka='"Helvetica Neue",Helvetica,Arial,"Noto Sans SC","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',Ut=(e,t,i)=>Math.min(i,Math.max(t,e)),$r=(e,t,i)=>e+(t-e)*i,Ft=(e,t,i)=>{const r=Ut((e-t)/(i-t),0,1);return r*r*(3-2*r)},Za=(e,t,i)=>{const r=Ut((e-t)/(i-t),0,1);return r*r*r*(r*(r*6-15)+10)},Ov=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Fv=(e,t)=>1-Math.pow(t,e*60);function uc(e,t,i){const r=-e/2,a=-t/2,n=new Wa;return n.moveTo(r+i,a),n.lineTo(r+e-i,a),n.quadraticCurveTo(r+e,a,r+e,a+i),n.lineTo(r+e,a+t-i),n.quadraticCurveTo(r+e,a+t,r+e-i,a+t),n.lineTo(r+i,a+t),n.quadraticCurveTo(r,a+t,r,a+t-i),n.lineTo(r,a+i),n.quadraticCurveTo(r,a,r+i,a),n}function Bv(e){e.computeBoundingBox();const t=e.boundingBox,i=e.attributes.position,r=e.attributes.uv,a=t.max.x-t.min.x,n=t.max.y-t.min.y;for(let s=0;s<r.count;s++)r.setXY(s,(i.getX(s)-t.min.x)/a,(i.getY(s)-t.min.y)/n);return r.needsUpdate=!0,e}function $a(e,t,i,r=2,a=16,n=!1){const s=new Kl(e,{depth:t,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:r,curveSegments:a,steps:1});return n?Bv(s):s}function fi(e,t){const i=document.createElement("canvas");return i.width=e,i.height=t,[i,i.getContext("2d")]}function ki(e,t=8){const i=new Sg(e);return i.colorSpace=nt,i.anisotropy=t,i}function zv(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Qa={};function en(e){if(Qa[e])return Qa[e];const[t,i]=fi(512,512);i.fillStyle=e==="dark"?"#161616":e==="ivory"?"#ededed":e==="orange"?"#ff7a2e":"#ffffff",i.fillRect(0,0,512,512);const r=e==="ivory"?11:10;for(let a=0;a<512;a+=r)for(let n=0;n<512;n+=r){const s=.5+.5*Math.sin(n*.007+a*.009-1.1),o=Ft(s,.24,.83);if(e==="dark"){i.fillStyle="#4a4a4a";const l=.55+o*3.9;i.beginPath(),i.arc(n+r/2,a+r/2,l,0,Math.PI*2),i.fill(),i.strokeStyle="#ffffff14",i.lineWidth=.65,i.strokeRect(n+.7,a+.7,r-1.4,r-1.4)}else if(e==="ivory"){if(i.strokeStyle="#ffffff70",i.lineWidth=.85,i.strokeRect(n+.6,a+.6,r-1.2,r-1.2),s>.66){i.fillStyle="#ffffffd9";const l=1.2+(1-o)*3;i.fillRect(n+l,a+l,r-2*l,r-2*l)}}else{i.fillStyle="#e0e0e0";const l=.55+o*3.9;i.beginPath(),i.arc(n+r/2,a+r/2,l,0,Math.PI*2),i.fill(),i.strokeStyle="#5555552b",i.lineWidth=.65,i.strokeRect(n+.7,a+.7,r-1.4,r-1.4)}}return Qa[e]=ki(t),Qa[e]}function Gv(e,t,i,r="#f2f2f2"){const[a,n]=fi(768,128);n.fillStyle=r,n.font=`300 60px ${Ka}`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,384,64);const s=new Je(new Ht(t,i),new je({map:ki(a),transparent:!0,depthWrite:!1,toneMapped:!1}));return s.rotation.y=Math.PI,s.layers.set(2),s.renderOrder=30,s}function Vv(e,t,i,r){const a=new Je(new Ht(e,t),new je);return a.rotation.y=Math.PI,a.position.z=i,a.layers.set(3),a.userData.action=r,a}function Qr(e,t){const i=new Je(e,t);return i.layers.set(1),i}var _s={};function Hv(){return _s.plastic||(_s={plastic:new wr({color:Ke.cardPlastic,roughness:.45,metalness:.45}),body:new Jr({color:Ke.btnBody,roughness:.14,metalness:.32,clearcoat:1}),lateBody:new wr({color:Ke.lateBody,metalness:.25,roughness:.32}),ivory:new je({color:Ke.btnIvory,toneMapped:!1}),ivoryStd:new je({color:Ke.lateIvory,toneMapped:!1}),dim:new je({color:Ke.capsuleDim,toneMapped:!1}),off:new je({color:Ke.capsuleOff,toneMapped:!1}),orangeDot:new je({map:en("orange"),toneMapped:!1}),darkDot:new je({map:en("dark"),toneMapped:!1}),orangeStd:new wr({map:en("orange"),roughness:.34,metalness:.12}),ivoryDot:new je({map:en("ivory"),toneMapped:!1}),outline:new je({color:Ke.capsuleOutline,toneMapped:!1})}),_s}function hc(e,t,i=.012,r=128){const a=e.getPoints(100).map(s=>new C(s.x,s.y,t));a.push(a[0].clone());const n=new Dl(a,!0);return new Ql(n,r,i,8,!0)}function kv(){const e={progress:0,target:0,max:1,snap:null,completed:!1,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches},t=()=>{e.snap=null};function i(){e.max=Math.max(1,document.documentElement.scrollHeight-innerHeight)}function r(){e.target=Ut(scrollY/e.max,0,1)}function a(o,l=1500){if(e.reduce){scrollTo(0,o==="max"?e.max:o);return}e.snap={start:performance.now(),from:scrollY,to:o==="max"?e.max:o,duration:l}}function n(o,l){if(e.snap){const c=Ut((l-e.snap.start)/e.snap.duration,0,1);scrollTo(0,e.snap.from+(e.snap.to-e.snap.from)*Ov(c)),c===1&&(e.snap=null)}const u=e.reduce?1:Fv(o,Hi.dampingPer60);return e.progress+=(e.target-e.progress)*u,Math.abs(e.progress-e.target)<5e-5&&(e.progress=e.target),e.target>=Hi.autoCompleteAt&&!e.completed&&!e.snap&&(e.completed=!0,a("max",2200)),e.target<Hi.autoCompleteAt&&!e.snap&&(e.completed=!1),e.progress}function s(){e.progress=e.target=0,e.snap=null,e.completed=!1,scrollTo({left:0,top:0,behavior:"instant"})}return i(),r(),addEventListener("scroll",r,{passive:!0}),addEventListener("resize",i),addEventListener("wheel",t,{passive:!0}),addEventListener("touchstart",t,{passive:!0}),addEventListener("keydown",t),addEventListener("pageshow",s),{state:e,measure:i,snapTo:a,cancelSnap:t,update:n,reset:s}}var mi=Math.PI/180;function Wv(){const e=new Ot(et.baseFov,innerWidth/innerHeight,et.nearStart,1e3);e.userData.baseFov=et.baseFov;const t=new Lt().setFromEuler(new xa(et.followEulerA[0]*mi,et.followEulerA[1]*mi,et.followEulerA[2]*mi,"YXZ")),i=new Lt().setFromEuler(new xa(et.followEulerB[0]*mi,et.followEulerB[1]*mi,et.followEulerB[2]*mi,"YXZ")),r=new C,a=new Lt,n=new Ot,s=new C,o=new Lt,l=new C,u=new C,c=new Lt,h=new C,d={x:0,y:0,tx:0,ty:0},f=(m,p)=>Math.max(-1,Math.min(1,m/p*2-1));addEventListener("pointermove",m=>{d.tx=f(m.clientX,innerWidth),d.ty=f(m.clientY,innerHeight)},{passive:!0});const g=()=>{d.tx=d.ty=0};document.addEventListener("mouseleave",g),addEventListener("blur",g);const v={camera:e,phase:"rear-low-follow",update(m,p,_,x=1/60,y=!1){const R=Za(m,et.pullStart,et.pullEnd),S=Za(m,et.turnStart,et.turnEnd);r.set($r(et.followPos[0][0],et.followPos[1][0],R),et.followPos[0][1],p+$r(et.followPos[0][2],et.followPos[1][2],R)),a.copy(t).slerp(i,R);let b=$r($r(et.baseFov,et.pullFov,R),et.baseFov,S);const P=Math.max(1,16/9/e.aspect),T=e.aspect<1?Math.min(2.1,Math.pow(P,.65)):P;if(b=Math.min(100,2*Math.atan(Math.tan(b*mi/2)*T)/mi),Math.abs(e.fov-b)>1e-7&&(e.fov=b,e.updateProjectionMatrix()),_){_.updateWorldMatrix(!0,!1),_.getWorldScale(u),_.getWorldQuaternion(c),l.set(0,.32,-.08).applyMatrix4(_.matrixWorld);const Y=Math.tan(e.fov*mi/2),U=Math.max(5.6*u.x/(2*Y*e.aspect*.82),2.4*u.y/(2*Y*.62));h.set(.1*u.x,.16*u.y,-U).applyQuaternion(c),s.copy(l).add(h),n.position.copy(s),n.up.set(0,1,0).applyQuaternion(c),n.lookAt(l),o.copy(n.quaternion)}else s.copy(r),o.copy(a);const E=(e.aspect<1?.08:et.viewShift)*R*(1-S);E>1e-9?e.setViewOffset(e.aspect*1e3,1e3,0,E*1e3,e.aspect*1e3,1e3):e.view&&e.view.enabled&&e.clearViewOffset(),e.position.copy(r).lerp(s,S),e.quaternion.copy(a).slerp(o,S);const I=y||innerWidth<768?0:(.35+.65*Za(m,0,.3))*(1-Za(m,.74,.82));if(I<1e-6)d.x=d.y=0;else{const Y=1-Math.pow(.94,x*60);d.x+=(d.tx*I-d.x)*Y,d.y+=(d.ty*I-d.y)*Y}e.position.x+=d.x*.12,e.position.y+=d.y*.06,e.rotateY(-d.x*.012),e.rotateX(-d.y*.006);const B=$r(et.nearStart,et.nearEnd,Ft(m,.1,.14));return e.near!==B&&(e.near=B,e.updateProjectionMatrix()),v.phase=m<et.turnStart?"rear-low-follow":m<et.turnEnd?"fly-to-kimi":"kimi",v.phase},resize(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()}};return v}var tn=[-.681,-.56,-.439,-.318,-.197,-.076,.045,.166,.287,.408,.529,.65,.771,.892,1.013,1.134,1.255,1.376,1.497,1.618,1.739,1.86,1.981,2.102,2.223,2.344,2.465,2.586,2.707,2.828,2.949,3.07,3.191,3.312,3.433,3.554,3.675,3.796,3.917,4.038,4.159,4.28,4.401,4.522,4.643,4.764,4.885,5.006,5.127,5.248,5.369,5.49,5.611,5.732,5.853,5.974,6.095,6.216,6.337,6.458,6.579,6.7,6.821,6.942,7.063,7.184,7.305,7.426,7.547,7.668,7.789,7.91,8.031,8.152,8.273,8.394,8.515,8.636,8.757,8.878,8.999,9.12,9.241,9.362,9.483,9.604,9.725,9.846,9.967,10.088,10.209,10.33,10.451,10.572,10.693,10.814,10.935,11.056,11.177,11.298,11.419,11.54,11.661,11.782,11.903],Xv="./assets/cat-sprite.webp",qv="./assets/cat-intro.webp",dc=4.333333492279053,jv=-.02,Yv=.41955,Jv=.36,rn=4,xs=3,pc=12;function Kv(e){const t=new gt;t.name="luoxiaohei-original-animation",t.scale.setScalar(Jv),e.add(t);const i=new ps().load(Xv);i.colorSpace=nt,i.magFilter=ht,i.minFilter=ht,i.generateMipmaps=!1,i.anisotropy=8,i.repeat.set(1/rn,1/xs),i.offset.set(0,1-1/xs);const r=new je({map:i,transparent:!0,alphaTest:.015,depthWrite:!1,side:Pt,toneMapped:!1}),a=new Ht(1.05,1.05),n=new Je(a,r);n.position.set(0,.54,0),n.frustumCulled=!1,t.add(n);const s=new ps().load(qv);s.colorSpace=nt,s.magFilter=ht,s.minFilter=ht,s.generateMipmaps=!1,s.anisotropy=8;const o=new je({map:s,transparent:!0,depthWrite:!1,side:Pt,toneMapped:!1}),l=new Je(a,o);l.position.set(0,.54,.002),l.frustumCulled=!1,t.add(l);function u(d){let f=0;for(;f<tn.length-2&&(f+1)/24<d;)f++;const g=Math.min(1,Math.max(0,(d-f/24)*24));return tn[f]+(tn[f+1]-tn[f])*g}let c=-1;const h={root:t,fov:54.95352,frameCount:pc,rootZ:0,update(d){const f=Math.min(d*dc,dc-1e-5);h.rootZ=u(f),t.position.set(0,jv,h.rootZ+Yv);const g=Math.floor(performance.now()/100)%pc;if(g!==c){c=g;const m=g%rn,p=Math.floor(g/rn);i.offset.set(m/rn,1-(p+1)/xs)}const v=Ft(d,.018,.06);return r.opacity=v,o.opacity=1-v,n.visible=v>.001,l.visible=v<.999,Ft(d,0,Hi.roadFadeEnd)},face(d){n.quaternion.copy(d.quaternion),l.quaternion.copy(d.quaternion)},get group(){return t}};return h}function Zv(e){const t=new gt;t.name="WEB_Road_ThreeJS";const i={a:new je({color:Ke.roadA,transparent:!0}),b:new je({color:Ke.roadB,transparent:!0}),rail:new je({color:Ke.roadRail,transparent:!0}),rail2:new je({color:Ke.roadRail2,transparent:!0}),dash:new je({color:Ke.roadDash,transparent:!0,opacity:.88}),edge:new je({color:Ke.roadEdge,transparent:!0,opacity:.55})},r=[[i.a,.17],[i.b,.11],[i.rail,.34],[i.rail2,.22],[i.dash,.88],[i.edge,.3]],a=-26,n=8,s=5.2,o=5,l=(c,h,d)=>new mr(c,h,d),u=(c,h,d,f,g,v)=>{const m=new Je(c,h);return m.position.set(d,f,g),v&&(m.renderOrder=v),t.add(m),m};for(let c=0;c<7;c++){const h=a+c*o,d=Math.min(h+o+.02,n);u(l(s,d-h,.052),c%2?i.b:i.a,0,(h+d)*.5,.026,1)}for(const c of[-1,1]){const h=c*(s*.5+.32);u(l(.34,n-a,.036),i.rail,h,(a+n)*.5,.018),u(l(.16,n-a,.12),i.rail2,h+c*.25,(a+n)*.5,.075)}for(let c=0;c<18;c++)u(l(.115,.82,.003),i.dash,0,a+c*1.9+.25,.0535,3);for(const c of[-1,1]){u(l(.055,n-a,.003),i.edge,c*(s*.5-.12),(a+n)*.5,.0535,3);for(let h=0;h<17;h++)u(l(.16,.11,.003),i.dash,c*(s*.5+.22),a+h*2+.35,.0535,3)}return t.rotation.x=-Math.PI/2,t.position.y=-.094,e.add(t),{group:t,update(c){if(t.visible=c>.001,!!t.visible)for(const[h,d]of r)h.opacity=d*c}}}var fc=4.5,$v=.238,Qv=-.11,e0=.27;async function t0(e){await Promise.all([document.fonts.load('900 100px "Noto Sans SC"').catch(()=>null),document.fonts.load("300 48px PlexMono").catch(()=>null)]);const t=["\u7F57\u5C0F","\u9ED1"],[i,r]=fi(1,1);r.font='900 768px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';const a=t.map(S=>r.measureText(S)),n=Math.max(...a.map(S=>S.actualBoundingBoxAscent)),s=Math.max(...a.map(S=>S.actualBoundingBoxDescent)),o=16-Math.max(...a.map(S=>S.actualBoundingBoxLeft)),l=Math.ceil(n*1.08),u=Math.ceil(a[0].width*e0),c=Math.ceil(Math.max(...a.map(S=>S.actualBoundingBoxRight))),h="\u5996\u7CBE\u4E4B\u5730 \xB7 \u4F1A\u9986\u6863\u6848",d=48,f=Math.ceil(n*.14),g=Math.ceil(d*1.4);i.width=o+c+u+32,i.height=g+f+l*2-44+96;const v=g+f;r.font='900 768px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif',r.fillStyle="#fff",t.forEach((S,b)=>r.fillText(S,o+(b===1?u:0),16+n+v+l*b));const[m,p]=fi(i.width,i.height);p.drawImage(i,0,0),p.globalCompositeOperation="source-in",p.fillStyle="#ffffff",p.fillRect(0,0,m.width,m.height),p.globalCompositeOperation="source-atop",p.fillStyle="#8a8a8a";const _=24;for(let S=12,b=0;S<m.height;S+=_,b++)if(!(S<v-_))for(let P=12+b%2*_*.5;P<m.width;P+=_){const T=Ut(((S-v)%l/l-.16)/.84+Math.sin(P/m.width*8)*.06,0,1),E=_*(.065+.41*Ft(T,0,1));p.beginPath(),p.arc(P,S,E,0,Math.PI*2),p.fill()}p.globalCompositeOperation="source-over",p.font=`500 ${d}px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`;try{p.letterSpacing=`${Math.round(d*.16)}px`}catch{}p.fillStyle="#ffffff",p.fillText(h,o,g*.78);const x=ki(m),y=new Je(new Ht(1,1),new je({map:x,transparent:!0,depthWrite:!1,toneMapped:!1}));y.name="Cheetah_Cover_Title",y.frustumCulled=!1,e.add(y);const R=new C;return{mesh:y,update(S,b){const P=y.material;if(P.opacity=1-Ut(S/.09,0,1),y.visible=P.opacity>0,!y.visible)return;const T=2*fc*Math.tan(uh.degToRad(b.fov)/2),E=T*b.aspect,I=Ut(20,innerWidth*.022,44),B=Ut(innerWidth*$v,320,820)*(m.width/c),Y=E*B/innerWidth,U=Y*m.height/m.width;R.set(-E*.5+E*I/innerWidth+Y*.5+b.projectionMatrix.elements[8]*E*.5,T*Qv,-fc).applyQuaternion(b.quaternion),y.position.copy(b.position).add(R),y.quaternion.copy(b.quaternion),y.scale.set(Y,U,1)}}}var i0=`
varying vec3 vNormalV;
varying vec3 vViewDir;
varying vec3 vPosLocal;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormalV = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  vPosLocal = position;
  gl_Position = projectionMatrix * mv;
}`,r0=`
uniform sampler2D uFrame;
uniform vec2 uSize;
uniform vec3 uTint;
uniform float uFrost;
uniform float uPhase;
varying vec3 vNormalV;
varying vec3 vViewDir;
varying vec3 vPosLocal;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec3 N = normalize(vNormalV);
  vec3 V = normalize(vViewDir);
  float facing = abs(dot(N, V));
  float rim = pow(1.0 - facing, 2.2);

  vec2 screenUV = gl_FragCoord.xy / uSize;
  vec2 gUV = vPosLocal.xy * 160.0;
  vec2 cell = floor(gUV);
  vec2 fr = fract(gUV);
  fr = fr * fr * (3.0 - 2.0 * fr);
  float grain = mix(
    mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), fr.x),
    mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + vec2(1.0, 1.0)), fr.x),
    fr.y);
  float footprint = max(length(dFdx(gUV)), length(dFdy(gUV)));
  grain = mix(grain, 0.5, smoothstep(0.5, 2.0, footprint));

  vec2 bend = N.xy * (0.006 + 0.004 * rim);
  vec2 q = clamp(screenUV + bend + vec2(grain - 0.5) * uFrost * 0.001, vec2(0.003), vec2(0.997));
  vec2 blur = vec2(1.6 + uFrost * 3.5) / uSize;

  vec3 behind = texture2D(uFrame, q).rgb * 0.36;
  behind += (texture2D(uFrame, q + vec2(blur.x, 0.0)).rgb
           + texture2D(uFrame, q - vec2(blur.x, 0.0)).rgb
           + texture2D(uFrame, q + vec2(0.0, blur.y)).rgb
           + texture2D(uFrame, q - vec2(0.0, blur.y)).rgb) * 0.16;

  vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (N.x * 0.32 + N.y * 0.48 + uPhase * 0.025 + vec3(0.0, 0.33, 0.67)));
  float gleam = pow(max(dot(reflect(-normalize(vec3(-0.45, 0.8, 1.0)), N), V), 0.0), 36.0);
  float edge = pow(1.0 - facing, 6.0);

  vec3 col = mix(behind, uTint, 0.08 + uFrost * 0.50)
           + rainbow * rim * 0.48
           + vec3(gleam * 0.5 + edge * 0.55)
           + vec3((grain - 0.5) * uFrost * 0.035);
  float alpha = clamp(0.15 + uFrost * 0.44 + rim * 0.75 + gleam * 0.22, 0.12, 0.95);
  gl_FragColor = vec4(col, alpha);
}`;function mc(){const e=new Wa;return e.moveTo(-.95,-.64),e.lineTo(.05,-.64),e.lineTo(.3,-.94),e.quadraticCurveTo(.36,-.99,.43,-.88),e.lineTo(.6,-.64),e.lineTo(.95,-.64),e.quadraticCurveTo(1.3,-.64,1.3,-.32),e.lineTo(1.3,.35),e.quadraticCurveTo(1.3,.68,.96,.68),e.lineTo(-.96,.68),e.quadraticCurveTo(-1.3,.68,-1.3,.35),e.lineTo(-1.3,-.32),e.quadraticCurveTo(-1.3,-.64,-.95,-.64),e}function a0(e,t){const i=new gt;i.name="Glass_UI_Collection",e.add(i);const r=Hv(),a=[],n=[],s=new te;let o=null;function l(x,y){const R=new Ai({uniforms:{uFrame:{value:null},uSize:{value:s},uTint:{value:new Ce(y)},uFrost:{value:x},uPhase:{value:0}},vertexShader:i0,fragmentShader:r0,transparent:!0,depthWrite:!1,side:ai});return n.push(R),R}function u(){if(t.getDrawingBufferSize(s),!(o&&o.image.width===s.x&&o.image.height===s.y)){o?.dispose(),o=new Mg(s.x,s.y),o.minFilter=ht,o.magFilter=ht;for(const x of n)x.uniforms.uFrame.value=o}}u();const c=new gt;c.name="Iridescent_Switch",c.rotation.y=lc.right;let h=!0,d;{const x=uc(3.12,1.45,.7),y=new Je($a(x,.15,.06,4,36,!0),l(.04,Ke.glassTintSwitch));y.layers.set(2),y.position.z=-.05,c.add(y),c.add(Qr(hc(x,-.08,.035,128),new Jr({color:Ke.glassEdge,roughness:.26,metalness:.4,clearcoat:1})));const[R,S]=fi(512,512),b=S.createLinearGradient(0,0,512,512);b.addColorStop(0,"#ffffff"),b.addColorStop(.5,"#d8d8d8"),b.addColorStop(1,"#8a8a8a"),S.fillStyle=b,S.fillRect(0,0,512,512);const P=zv(1862);for(let I=0;I<2600;I++)S.fillStyle=I%4?"#55555548":"#ffffff94",S.beginPath(),S.arc(P()*512,P()*512,.8+P()*2.5,0,7),S.fill();S.strokeStyle="#ffffff80",S.lineWidth=.8;for(let I=0;I<=512;I+=12)S.beginPath(),S.moveTo(I,0),S.lineTo(I,512),S.moveTo(0,I),S.lineTo(512,I),S.stroke();d=Qr(new $l(.37,.17,24,72),new Jr({map:ki(R),roughness:.4,clearcoat:.6,metalness:.05})),d.position.set(-.82,0,-.2),c.add(d);const T=Gv("\u52A8 / \u9759",1.5,.17,"#f2f2f2");T.position.set(0,-.99,-.16),c.add(T);const E=Vv(3.24,1.6,-.6,"toggle");c.add(E),a.push(E)}const f=new gt;f.name="Layered_Glass_Chat",f.rotation.y=lc.right;let g=0,v,m;const p=[];{const x=mc(),y=Qr($a(x,.22,.09,4,36,!0),[r.orangeStd,new Jr({color:Ke.glassEdge,roughness:.26,metalness:.4,clearcoat:1})]);y.position.set(0,-.27,.18),f.add(y),v=new Je($a(x,.09,.055,4,36,!0),l(.4,Ke.glassTintChat)),v.layers.set(2),v.position.set(0,.2,-.24),f.add(v);const R=mc(),S=hc(R,0,.023,128);S.translate(0,.2,-.29),m=Qr(S,new Jr({color:Ke.iridescentTube,roughness:.17,metalness:.18,clearcoat:1,iridescence:1,iridescenceIOR:1.4})),f.add(m);for(let b=0;b<3;b++){const P=Qr(new Zl(.105,20,12),r.orangeStd);P.position.set((b-1)*.4,.26,-.38),f.add(P),p.push(P)}}let _=0;return{root:i,hitAreas:a,resize:u,capture(){t.copyFramebufferToTexture(new te(0,0),o)},update(x,y,R){const S=Math.min(.1,(y-_)/1e3||0);_=y,c.scale.setScalar(1.05),f.scale.setScalar(1.05);const b=h?-.82:.82;d.position.x+=(b-d.position.x)*(1-Math.exp(-S*12)),g=Math.max(0,g-S*3),v.position.z=-.24+g*.18,m.position.z=g*.18,p.forEach((P,T)=>{const E=R?0:Math.max(0,Math.sin(y*.0038-T*.65))*.05;P.position.y=.26+E-g*.04,P.position.z=-.38+g*.18});for(const P of n)P.uniforms.uPhase.value=x*8},interact(x){const y=x.object.userData.action;return y==="toggle"?h=!h:y==="chat"&&(g=1),y},get state(){return{switchOn:h}}}}function n0(e,t=!1){const i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new pt;let u=0;for(let c=0;c<e.length;++c){const h=e[c];let d=0;if(i!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(h.attributes[f]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.morphAttributes[f])}if(t){let f;if(i)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,c),u+=f}}if(i){let c=0;const h=[];for(let d=0;d<e.length;++d){const f=e[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+c);c+=e[d].attributes.position.count}l.setIndex(h)}for(const c in n){const h=gc(n[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in s){const h=s[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<s[c].length;++v)f.push(s[c][v][d]);const g=gc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function gc(e){let t,i,r,a=-1,n=0;for(let u=0;u<e.length;++u){const c=e[u];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.array.length}const s=new t(n);let o=0;for(let u=0;u<e.length;++u)s.set(e[u].array,o),o+=e[u].array.length;const l=new Gt(s,i,r);return a!==void 0&&(l.gpuType=a),l}var vc=212,_c=72,s0=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];function o0(e){const t=[],i=(u,c,h=0,d=0,f=0)=>{const g=new mr(u,c,.18);f&&g.rotateZ(f),g.translate(h,d,0),t.push(g)};e==="#"?(i(.27,.96,-.22),i(.27,.96,.22),i(.96,.24,0,-.21),i(.96,.24,0,.21)):e==="+"?(i(.32,.96),i(.96,.32)):e==="X"&&(i(.26,1.13,0,0,Math.PI/4),i(.26,1.13,0,0,-Math.PI/4));const r=n0(t);t.forEach(u=>u.dispose());const a=r.attributes.normal,n=r.index,s=[],o=[];for(let u=0;u<n.count;u+=3){const c=n.getX(u);(a.getZ(c)<-.5?s:o).push(n.getX(u),n.getX(u+1),n.getX(u+2))}const l=r.clone();return l.setIndex(s),r.setIndex(o),{front:l,side:r}}function l0(){const[i,r]=fi(2332,792),[a,n]=fi(2332,792),s=["\u7F57","\u5C0F","\u9ED1","\u6218","\u8BB0"],o=[-.062,.042,-.036,.055,-.05],l=[10,-16,4,-11,12],u=[1,.95,1.05,.97,1.02];s.forEach((d,f)=>{[r,n].forEach((g,v)=>{g.save(),g.translate(232+f*449,414+l[f]),g.rotate(o[f]),g.scale(u[f],u[f]),g.font=`900 432px ${Ka}`,g.textAlign="center",g.textBaseline="middle",v===0&&(g.lineJoin="round",g.lineWidth=46,g.strokeStyle="#1b1512",g.strokeText(d,0,0)),g.fillStyle="#ffffff",g.fillText(d,0,0),g.restore()})});const c=n.getImageData(0,0,2332,792).data,h=[[],[],[]];for(let d=0;d<_c;d++)for(let f=0;f<vc;f++){const g=((d*11+5)*2332+f*11+5)*4;if(c[g+3]>80){const v=c[g],m=c[g+1],p=c[g+2];h[(f*7+d*3)%3].push({x:(105.5-f)*.0275,y:1.44-d*.0335,row:d,col:f,leaf:m-p>30&&v<m+20?1:0})}}return{cells:h,canvas:i}}function c0(){const e=new gt;e.name="Sculptural_ASCII_ORANGE";const t=["#","+","X"].map(o0),i=l0(),r=i.cells,a=i.canvas,n=new je({color:16777215,toneMapped:!1}),s=new wr({color:"#efe1c6",roughness:.5,metalness:.04}),o=["Hash","Plus","X"],l=r.map((q,z)=>{const H=new Il(t[z].front,n,q.length),j=new Il(t[z].side,s,q.length);return H.name="ASCII_"+o[z],j.name=H.name+"_Depth",H.frustumCulled=j.frustumCulled=!1,e.add(H,j),{front:H,side:j,cellList:q,index:z}}),u=new gt,c=[];{const q=new Je($a(uc(2.86,.52,.26),.13,.025,3,28),[new je({color:Ke.runBtnFace,toneMapped:!1}),new wr({color:Ke.runBtnSide,roughness:.35,metalness:.25})]);q.position.set(0,-1.45,-.12),u.add(q);const[z,H]=fi(960,128);H.fillStyle=Ke.runBtnText,H.font=`300 57px ${Ka}`,H.fillText("\u7F57\u5C0F\u9ED1\u6218\u8BB0",32,87),H.font=`300 80px ${Ka}`,H.fillText("\u2197",862,91);const j=new Je(new Ht(2.55,.29),new je({map:ki(z),transparent:!0,depthWrite:!1,toneMapped:!1}));j.rotation.y=Math.PI,j.position.set(0,-1.45,-.18),u.add(j),u.traverse(K=>{if(K.isMesh)for(const O of Array.isArray(K.material)?K.material:[K.material])O.transparent=!0,c.push(O)})}const h=new Je(new Ht(vc*.0275,_c*.0335),new je({map:ki(a),transparent:!0,depthWrite:!1,toneMapped:!1,side:Pt}));h.name="Wordmark_Fill",h.frustumCulled=!1,h.rotation.y=Math.PI,h.position.set(0,.234,.02),e.add(h);const[d,f]=fi(2048,192);f.clearRect(0,0,2048,192),f.fillStyle="#fdf6e6",f.textAlign="left",f.textBaseline="middle",f.font='500 58px "Times New Roman",Georgia,"Songti SC",serif';const g="THE LEGEND OF LUOXIAOHEI",v=[...g].map(q=>f.measureText(q).width+13);let p=(2048-(v.reduce((q,z)=>q+z,0)-13))/2;[...g].forEach((q,z)=>{f.fillText(q,p,102),p+=v[z]});const _=new Je(new Ht(4.95,.47),new je({map:ki(d),transparent:!0,depthWrite:!1,toneMapped:!1,side:Pt}));_.name="Wordmark_Subtitle",_.frustumCulled=!1,_.rotation.y=Math.PI,_.position.set(0,-.95,-.22),e.add(_);const x=new Je(new Ht(6,4.2),new je({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));x.name="ASCII_Interaction",x.position.z=-.4,x.rotation.y=Math.PI,e.add(x);const y=new Ce("#fffaf1"),R=new Ce("#f4e6cb"),S=new Ce(Ke.leafGreen),b=new Ce,P=new ze,T=new C,E=new C(.0272,.033,1),I=new Lt;let B=0,Y=null,U=-1,F=!0;function X(q){for(const z of l){const H=t[(z.index+B)%3];z.front.geometry=H.front,z.side.geometry=H.side,z.cellList.forEach((j,K)=>{const O=Y?Math.max(0,1-Math.hypot(j.x-Y.x,j.y-Y.y)/.8):0;T.set(j.x,j.y,-.08-O*.14),P.compose(T,I,E),z.front.setMatrixAt(K,P),z.side.setMatrixAt(K,P);const J=1-Ft(j.row/35*.75+j.col/105*.3+B*.04,.42,.72)*.9,he=(s0[j.row%4][j.col%4]+.5)/16;b.copy(j.leaf?S:J>he?y:R).lerp(j.leaf?S:y,O*.65),z.front.setColorAt(K,b),z.side.setColorAt(K,b)}),z.front.instanceMatrix.needsUpdate=!0,z.side.instanceMatrix.needsUpdate=!0,z.front.instanceColor&&(z.front.instanceColor.needsUpdate=!0),z.side.instanceColor&&(z.side.instanceColor.needsUpdate=!0)}}return{group:e,surface:x,update(q){const z=1-Ft(q,.93,.985);u.visible=z>0;for(const K of c)K.opacity=z;const H=Ft(q,.7,.8);e.scale.setScalar(.93+.07*H);for(const K of l)K.front.visible=K.side.visible=H>.002;_.visible=H>.002,h.visible=H>.002;const j=Math.round(q*160);(j!==U||F)&&(U=j,F=!1,X(q))},hit(q){if(!q)return null;const z=(q.x-.5)*6,H=(q.y-.5)*4.2;return z>-1.48&&z<1.48&&H>-1.74&&H<-1.16&&u.visible?"enter":z>-2.96&&z<2.96&&H>-.94&&H<1.55?"cycle":null},interact(){B=(B+1)%3,F=!0},setPointer(q){const z=q?{x:(.5-q.x)*6,y:(q.y-.5)*4.2}:null;(z===null!=(Y===null)||z&&Y&&Math.hypot(z.x-Y.x,z.y-Y.y)>.025)&&(Y=z,F=!0)},get state(){return{mode:B,glyphs:l.reduce((q,z)=>q+z.cellList.length,0)}}}}function u0(e){const t=new gt;t.name="ASCII_Destination",t.position.set(...cc);const i=c0();t.add(i.group),t.traverse(l=>{l.isMesh&&l.layers.set(1),l.isInstancedMesh&&l.layers.enable(5)}),t.traverse(l=>{(l.name==="Wordmark_Subtitle"||l.name==="Wordmark_Fill")&&l.layers.enable(5)});const r=new gt;r.name="UI_Lighting";const a=new C(...cc),n=new Ev(Ke.hemiSky,Ke.hemiGround,2.1);n.layers.set(1),r.add(n);const s=new nc(Ke.dirKey,3.1);s.position.set(-4,9,10),s.target.position.copy(a),s.layers.set(1),r.add(s,s.target);const o=new nc(Ke.dirFill,1.8);return o.position.set(5,7,22),o.target.position.copy(a),o.layers.set(1),r.add(o,o.target),r.traverse(l=>{l.isLight&&l.layers.enable(5)}),e.add(t,r),{root:t,lights:r,control:i,group:i.group,update(l){i.update(l)}}}function ys(e,t,i){const r=i*t,a=r*(1-Math.abs(e/60%2-1)),n=i-r,[s,o,l]=e<60?[r,a,0]:e<120?[a,r,0]:e<180?[0,r,a]:e<240?[0,a,r]:e<300?[a,0,r]:[r,0,a];return[s+n,o+n,l+n].map(u=>Math.round(u*255))}var h0=(e,t,i)=>"#"+[e,t,i].map(r=>r.toString(16).padStart(2,"0")).join("");function d0(e){const t=parseInt(e.slice(1),16),i=(t>>16&255)/255,r=(t>>8&255)/255,a=(t&255)/255,n=Math.max(i,r,a),s=Math.min(i,r,a),o=n-s;let l=0;return o&&(n===i?l=60*((r-a)/o%6):n===r?l=60*((a-i)/o+2):l=60*((i-r)/o+4)),l<0&&(l+=360),{h:l,s:n?o/n:0,v:n}}function p0(e){const t=document.createElement("div");t.id="bg-editor",t.innerHTML=`
    <button class="bg-toggle">\u80CC\u666F\u8272</button>
    <div class="bg-panel">
      <canvas class="sv" width="182" height="132"></canvas>
      <canvas class="hue" width="182" height="12"></canvas>
      <div class="row"><span class="chip"></span><input class="hex" spellcheck="false" maxlength="7"></div>
      <div class="dots"></div>
      <button class="reset">\u91CD\u7F6E</button>
    </div>`,document.body.appendChild(t);const i=t.querySelector(".bg-panel"),r=t.querySelector(".sv"),a=r.getContext("2d"),n=t.querySelector(".hue"),s=n.getContext("2d"),o=t.querySelector(".chip"),l=t.querySelector(".hex"),u=t.querySelector(".dots"),c={h:18,s:1,v:1},h=()=>{const p=s.createLinearGradient(0,0,n.width,0);for(let _=0;_<=6;_++){const[x,y,R]=ys(_*60,1,1);p.addColorStop(_/6,`rgb(${x},${y},${R})`)}s.fillStyle=p,s.fillRect(0,0,n.width,n.height),s.fillStyle="#fff",s.fillRect(Math.round(c.h/360*(n.width-3)),0,3,n.height)},d=()=>{const[p,_,x]=ys(c.h,1,1);a.fillStyle=`rgb(${p},${_},${x})`,a.fillRect(0,0,r.width,r.height);let y=a.createLinearGradient(0,0,r.width,0);y.addColorStop(0,"#fff"),y.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=y,a.fillRect(0,0,r.width,r.height),y=a.createLinearGradient(0,0,0,r.height),y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"#000"),a.fillStyle=y,a.fillRect(0,0,r.width,r.height),a.strokeStyle="#fff",a.lineWidth=2,a.beginPath(),a.arc(c.s*r.width,(1-c.v)*r.height,5,0,7),a.stroke()},f=(p=!0)=>{const[_,x,y]=ys(c.h,c.s,c.v),R=h0(_,x,y);if(document.documentElement.style.setProperty("--ink",R),e(R),o.style.background=R,document.activeElement!==l&&(l.value=R),p)try{localStorage.setItem(Ar.storageKey,R)}catch{}},g=(p,_=!0)=>{Object.assign(c,d0(p)),h(),d(),f(_)},v=(p,_)=>{const x=y=>{const R=p.getBoundingClientRect();_((y.clientX-R.left)/R.width,(y.clientY-R.top)/R.height)};p.addEventListener("pointerdown",y=>{p.setPointerCapture(y.pointerId),x(y)}),p.addEventListener("pointermove",y=>{y.buttons&&x(y)})};v(r,(p,_)=>{c.s=Ut(p,0,1),c.v=1-Ut(_,0,1),d(),f()}),v(n,p=>{c.h=Ut(p*360,0,359.9),h(),d(),f()}),l.addEventListener("change",()=>{const p=l.value.trim();/^#[0-9a-f]{6}$/i.test(p)&&g(p)});for(const p of Ar.presets){const _=document.createElement("button");_.className="dot",_.style.background=p,_.title=p,_.addEventListener("click",()=>g(p)),u.appendChild(_)}t.querySelector(".reset").addEventListener("click",()=>{try{localStorage.removeItem(Ar.storageKey)}catch{}g(Ar.ink,!1)}),t.querySelector(".bg-toggle").addEventListener("click",()=>t.classList.toggle("open"));const m=getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();g(/^#[0-9a-f]{6}$/i.test(m)?m:Ar.ink,!1)}function f0({onColor:e,onScrollCue:t,onInfo:i,onRestart:r}){const a=document.querySelector(".hud"),n=document.querySelector(".intro");return p0(e),document.querySelector("#journey-next").addEventListener("click",t),document.querySelector("#info-link").addEventListener("click",i),document.querySelector("#restart-link").addEventListener("click",r),{update(s){const o=Ft(s,.94,1);a.style.opacity=String(1-o),a.setAttribute("aria-hidden",String(o===1)),a.inert=o===1,n.style.opacity=String(1-Ut(s/.09,0,1)),document.documentElement.style.setProperty("--cover-progress",String(Ut(s,0,1))),document.documentElement.dataset.phase=s>=.999?"title":s>.82?"approach":"journey"}}}var m0=[{key:"wuxian",name:"\u65E0\u9650",aspect:.80041152,url:"./assets/wuxian.webp"},{key:"xiaobai",name:"\u7F57\u5C0F\u767D",aspect:.69545455,url:"./assets/xiaobai.webp"},{key:"fengxi",name:"\u98CE\u606F",aspect:.53590568,url:"./assets/fengxi.webp"},{key:"agen",name:"\u963F\u6839",aspect:.44364162,url:"./assets/agen.webp"},{key:"xuanli",name:"\u7384\u79BB",aspect:.65402844,url:"./assets/xuanli.webp"},{key:"huangshou",name:"\u7687\u53D7",aspect:1.46938776,url:"./assets/huangshou.webp"},{key:"heixiu",name:"\u9ED1\u54BB",aspect:1.59322034,url:"./assets/heixiu.webp"},{key:"daji",name:"\u5927\u5409",aspect:.78991597,url:"./assets/daji.webp"}],g0={wuxian:{x:3.45,y:.12,depth:8.5,height:4.2,start:.055,end:.44,order:0,phase:.2},xiaobai:{x:-3,y:-.3,depth:7.5,height:3.4,start:.075,end:.43,order:1,phase:1.4},huangshou:{x:-2.1,y:-1.42,depth:5.8,height:1.4,start:.12,end:.45,order:2,phase:2.4,float:!0},fengxi:{x:3.65,y:.15,depth:9,height:5,start:.36,end:.7,order:0,phase:2.1},agen:{x:-2.8,y:-.46,depth:7,height:3.7,start:.36,end:.68,order:1,phase:3},daji:{x:2.65,y:-1.22,depth:5.8,height:2.2,start:.38,end:.72,order:2,phase:4},xuanli:{x:3.5,y:-.42,depth:8.5,height:4.3,start:.65,end:.84,order:0,phase:3.8},heixiu:{x:-1.65,y:-1.35,depth:5.5,height:1.35,start:.58,end:.85,order:2,phase:5.1,float:!0}};function v0(e){const t=new gt;t.name="Luoxiaohei_Character_Gallery",e.add(t);const i=new ps,r=new C,a=m0.map(n=>{const s=g0[n.key],o=i.load(n.url);o.colorSpace=nt,o.anisotropy=8,o.minFilter=Ki,o.magFilter=ht;const l=new je({map:o,transparent:!0,opacity:0,alphaTest:.025,depthTest:!1,depthWrite:!1,side:Pt,toneMapped:!1}),u=new Ht(s.height*n.aspect,s.height),c=new Je(u,l);return c.name="Character_"+n.name,c.renderOrder=-20+s.order,c.frustumCulled=!1,t.add(c),{mesh:c,material:l,config:s}});return{root:t,update(n,s,o){const l=1-Ft(n,.82,.875);if(t.visible=l>.001&&n>.045,!t.visible)return;const u=Math.min(1,Math.max(.62,s.aspect/1.5)),c=Math.min(1,Math.max(.5,s.aspect/1.4)),h=Math.tan(s.fov*Math.PI/360)/Math.tan(54.95352*Math.PI/360);for(const{mesh:d,material:f,config:g}of a){const v=Ft(n,g.start,g.start+.055),m=1-Ft(n,g.end-.065,g.end),p=v*m*l;if(d.visible=p>.002,!d.visible)continue;f.opacity=p;const _=(n-g.start)/(g.end-g.start),x=(_-.5)*(10-g.depth)*.18,y=g.float?Math.sin(o*2+g.phase)*.045:0,R=s.projectionMatrix.elements[9]/s.projectionMatrix.elements[5]*g.depth;r.set((g.x+x)*u*h*c,(g.y+y+Math.sin(_*Math.PI)*.06)*h*c+R,-g.depth),s.localToWorld(r),d.position.copy(r),d.quaternion.copy(s.quaternion),d.scale.setScalar(h*c)}}}}var _0=6800;function x0(e,t){const i=document.createElement("button");i.id="autoplay",i.type="button",i.setAttribute("aria-label","\u81EA\u52A8\u64AD\u653E"),i.innerHTML='<svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path class="ap-play" d="M4.4 2.3v9.4l6.8-4.7z"/><path class="ap-pause" d="M4.7 2.6v8.8M9.3 2.6v8.8"/></svg><span>\u81EA\u52A8\u64AD\u653E</span>',(t||document.body).appendChild(i);let r=!1,a=null,n=0;const s=()=>{i.classList.toggle("on",r),i.querySelector("span").textContent=r?"\u6682\u505C":"\u81EA\u52A8\u64AD\u653E",i.setAttribute("aria-label",r?"\u6682\u505C\u81EA\u52A8\u64AD\u653E":"\u81EA\u52A8\u64AD\u653E")},o=()=>{r&&(r=!1,a=null,s())},l=()=>{if(r)return;const c=e.state.max;scrollY>=c-4&&e.reset(),r=!0,a=null,n=scrollY,s()};i.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),r?o():l()});const u=c=>{c.target&&c.target.closest&&c.target.closest("#autoplay")||o()};return addEventListener("wheel",u,{passive:!0}),addEventListener("touchstart",u,{passive:!0}),addEventListener("keydown",c=>{["ArrowDown","ArrowUp","PageDown","PageUp"," ","Home","End"].includes(c.key)&&o()}),addEventListener("scroll",()=>{!r||a===null||(Math.abs(scrollY-a)>6?o():a=null)},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),{update(c){if(!r)return;const h=e.state.max;if(!h||c<=0)return;const d=h*c/_0;n=Math.min(h,n+d),a=n,window.scrollTo(0,n),n>=h-1&&(n=h,o())},get active(){return r},stop:o,start:l}}var y0="./assets/bgm.mp3",M0='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';function S0(){const e=new Audio;e.src=y0,e.loop=!0,e.volume=.5,e.preload="auto";const t=document.createElement("button");t.id="bgm",t.type="button",t.setAttribute("aria-label","\u665A\u5B89\u55B5 \u80CC\u666F\u97F3\u4E50"),t.innerHTML=M0+'<span class="bgm-label">\u665A\u5B89\u55B5</span>',document.body.appendChild(t);let i=!1;const r=()=>{t.classList.toggle("on",i),t.setAttribute("aria-pressed",i?"true":"false")},a=()=>{const c=e.play();c&&c.catch?c.then(()=>{i=!0,r()}).catch(()=>{i=!1,r()}):(i=!0,r())},n=()=>{e.pause(),i=!1,r()};t.addEventListener("click",c=>{c.stopPropagation(),i?n():a()});const s=c=>{c.target&&c.target.closest&&c.target.closest("#bgm")||(i||a(),l())},o=["pointerdown","keydown","wheel","touchstart"],l=()=>o.forEach(c=>window.removeEventListener(c,s,!0));o.forEach(c=>window.addEventListener(c,s,!0)),r(),a();const u={audio:e,start:a,stop:n,get playing(){return i}};return window.__bgm=u,u}var Ms=Math.PI/180,E0=document.querySelector("#stage"),an=document.querySelector("#loading"),Zt=new Pl,ea=new Ce(getComputedStyle(document.documentElement).getPropertyValue("--ink").trim());try{const e=localStorage.getItem(Ar.storageKey);/^#[0-9a-f]{6}$/i.test(e||"")&&(ea.set(e),document.documentElement.style.setProperty("--ink",e))}catch{}var at=new Cl({antialias:!0,powerPreference:"high-performance"});at.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),at.outputColorSpace=nt,at.toneMapping=Fs,at.toneMappingExposure=1.15,at.setClearColor(ea,1),E0.prepend(at.domElement);var xc=new Pl,T0=new jn(-1,1,1,-1,0,1),Ss=new je({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1});xc.add(new Je(new Ht(2,2),Ss));var vt=kv(),nn=Wv(),Rt=nn.camera;function b0(e,t){const i=t.parent,r=new gt;r.name="Layout_"+e,r.userData.layoutId=e,r.add(t),t.position.set(0,0,0),t.quaternion.identity(),t.scale.set(1,1,1);const a=Dv[e];r.position.fromArray(a.position),r.rotation.set(a.rotation[0]*Ms,a.rotation[1]*Ms,a.rotation[2]*Ms),r.scale.fromArray(a.scale);const n=new gt;return n.name="Entrance_"+e,i.add(n),n.add(r),{id:e,anchor:r,lift:n,distance:null}}var yc=new $t,w0={Flow_Glyph_Pad:6.2,Ember_Level_Dial:6.2};function A0(e,t,i){const r=t>Hi.entranceStart,a=Ut((t-Hi.entranceStart)/Hi.entranceSpan,0,1),n=i?r?1:0:1-Math.pow(1-a,3);for(const s of e)s.distance===null&&(s.lift.position.y=0,s.lift.updateMatrixWorld(!0),yc.setFromObject(s.anchor),s.distance=w0[s.id]??Math.max(2,yc.max.y+.65)),s.lift.visible=r,s.lift.position.y=-(1-n)*s.distance}(async()=>{try{let e=function(b,P){_.set(b/innerWidth*2-1,1-P/innerHeight*2),m.setFromCamera(_,Rt);const T=x.flatMap(B=>B.hitAreas).filter(y),E=vt.state.progress>=.995?null:m.intersectObjects(T,!1)[0];p.setFromCamera(_,Rt);const I=y(d.control.surface)?p.intersectObject(d.control.surface,!1)[0]:null;return I&&(!E||I.distance<E.distance)?{owner:d.control,central:!0,action:d.control.hit(I.uv),uv:I.uv}:E?{owner:x.find(B=>B.hitAreas.includes(E.object)),central:!1,action:E.object.userData.action,hit:E}:null},t=function(){at.setSize(innerWidth,innerHeight,!1),nn.resize(),h.resize(),vt.measure();const b=vt.state.target;scrollTo(0,b*vt.state.max),vt.state.target=b},i=function(b){if(requestAnimationFrame(i),document.hidden)return;const P=Math.min((b-S)/1e3,.1);S=b,r.update(P*1e3);const T=vt.state.reduce,E=vt.update(P,b),I=n.update(E);n.face(Rt),s.update(I),nn.update(E,n.rootZ,d.group,P,T),o.update(E,Rt),f.update(E,Rt,b/1e3),d.update(E),l.update(E,b,T),u.update(E,b,T),c.update(E,b,T),h.update(E,b,T),A0(g,E,T),v.update(E),Rt.layers.set(0),at.render(Zt,Rt),at.autoClear=!1,Rt.layers.set(1),at.render(Zt,Rt),h.capture(),Rt.layers.set(2),at.render(Zt,Rt);const B=Ft(E,.88,.96);B>0&&(Ss.opacity=B,Ss.color.copy(ea),at.render(xc,T0),at.clearDepth(),Rt.layers.set(5),at.render(Zt,Rt)),at.autoClear=!0,Rt.layers.set(0)};an.textContent="\u7F57\u5C0F\u9ED1 \xB7 \u52A0\u8F7D\u4E2D",await Promise.all([document.fonts.load("200 100px PlexMono"),document.fonts.load("300 100px PlexMono")]),an.textContent="\u7F57\u5C0F\u9ED1 \xB7 \u5C31\u4F4D";const r=x0(vt),a=S0(),n=Kv(Zt),s=Zv(Zt),o=await t0(Zt),l={root:new gt,hitAreas:[],update(){},resize(){}},u={root:new gt,hitAreas:[],update(){}},c={root:new gt,hitAreas:[],update(){}},h=a0(Zt,at),d=u0(Zt),f=v0(Zt),g=[...[...l.root.children].map(b=>[b.name,b]),...[...h.root.children].map(b=>[b.name,b]),...[...c.root.children].map(b=>[b.name,b]),...[...u.root.children].map(b=>[b.name,b]),["destination",d.root]].map(([b,P])=>b0(b,P)),v=f0({onColor:b=>{ea.set(b),at.setClearColor(ea,1)},onScrollCue:()=>{vt.state.completed=!1,vt.snapTo(Math.min(vt.state.max,scrollY+innerHeight*.8),900)},onInfo:()=>{vt.state.completed=!0,vt.snapTo("max",2200)},onRestart:()=>{vt.state.completed=!1,vt.snapTo(0,1400)}}),m=new sc;m.layers.set(3);const p=new sc;p.layers.set(1);const _=new te,x=[l,u,c,h],y=b=>{for(let P=b;P;P=P.parent)if(!P.visible)return!1;return!0};let R=null;at.domElement.addEventListener("pointerdown",b=>{R=[b.clientX,b.clientY]}),at.domElement.addEventListener("pointercancel",()=>{R=null}),at.domElement.addEventListener("pointerup",b=>{if(!R||Math.hypot(b.clientX-R[0],b.clientY-R[1])>8){R=null;return}R=null;const P=e(b.clientX,b.clientY);!P||!P.action||(P.central?P.action==="enter"?(vt.state.completed=!0,vt.snapTo("max",2200)):P.owner.interact():P.owner.interact(P.hit))}),at.domElement.addEventListener("pointermove",b=>{const P=e(b.clientX,b.clientY);d.control.setPointer(P&&P.central?P.uv:null),at.domElement.style.cursor=P&&P.action?"pointer":""}),at.domElement.addEventListener("pointerleave",()=>d.control.setPointer(null)),addEventListener("resize",t),t(),an.remove(),vt.reset(),window.__replica={camera:Rt,cheetah:n,rig:nn,scroll:vt,scene:Zt,characters:f};let S=performance.now();requestAnimationFrame(i)}catch(e){an.textContent="\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u3002",console.error(e),document.documentElement.dataset.error=String(e)}})()})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

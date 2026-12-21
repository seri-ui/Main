import { clamp, lerp, smootherStep } from "../utils/math.js";
import { journeyProgressAt } from "./mediaConfig.js";
import { journeyTiming } from "./mediaTimeline.js";

const [inspectionStart, inspectionSecond, inspectionThird, inspectionEnd] =
  journeyTiming.inspectionDetails.map(journeyProgressAt);
const [studioStart, studioSecond, studioThird, studioFourth, studioEnd] =
  journeyTiming.studioDetails.map(journeyProgressAt);
const transitionStart = journeyProgressAt(journeyTiming.inspectionTransition);
const transitionEnd = journeyProgressAt(journeyTiming.studioReady);

export const inspectionDetails=[
 {start:inspectionStart,end:inspectionSecond,title:'자체 진단 기준',desc:'해외 바이어 중심의 진단평가',part:'front',side:'left',top:48,x:48,y:65,zoom:2.42},
 {start:inspectionSecond,end:inspectionThird,title:'자체 전문인력',desc:'자동차 정비 자격 및 실무 경험',part:'side',side:'right',top:51,x:89,y:64,zoom:2.45},
 {start:inspectionThird,end:inspectionEnd,title:'자체 개발 시스템',desc:'IT 기반 체계적 진단',part:'body',side:'left',top:45,x:54,y:45,zoom:2.34}
];
export const studioDetails=[
 {start:studioStart,end:studioSecond,title:'자체 스튜디오 보유',desc:'전용 촬영 공간에서 차량의 모든 면을 기록합니다.',part:'front',side:'right',top:47,x:67,y:57,zoom:2.34},
 {start:studioSecond,end:studioThird,title:'직접 촬영',desc:'전조등, 그릴 등 차량의 주요 부위를 직접 촬영합니다.',part:'side',side:'left',top:51,x:40,y:66,zoom:2.48},
 {start:studioThird,end:studioFourth,title:'차량 정보 기록',desc:'휠과 외관의 세부 상태까지 정확하게 기록합니다.',part:'roofline',side:'right',top:45,x:72,y:46,zoom:2.44},
 {start:studioFourth,end:studioEnd,title:'신속한 업로드',desc:'촬영한 차량 정보를 해외 바이어에게 신속하게 제공합니다.',part:'rear',side:'left',top:49,x:43,y:61,zoom:2.24}
];
const groups=[inspectionDetails,studioDetails];
const details=groups.flat();
const wide={zoom:1,x:65,y:50};
const midpoint=d=>(d.start+d.end)/2;
const tracks=groups.map(group=>{
 const keys=[{p:group[0].start,...wide}];
 group.forEach((d,i)=>{
  keys.push({p:midpoint(d),zoom:d.zoom,x:d.x,y:d.y});
  const next=group[i+1];
  if(next)keys.push({p:d.end,zoom:1.67,x:lerp(d.x,next.x,.5),y:lerp(d.y,next.y,.5)});
 });
 keys.push({p:group.at(-1).end,...wide});
 return keys;
});
const tracksByDetail = new Map(groups.flatMap((group, index) => group.map(detail => [detail, tracks[index]])));

export function detailAt(p){return details.find(d=>p>=d.start&&p<d.end)||null}
export function cameraAt(p,mobile=false,now=0,detail=detailAt(p)){
 if(!detail){
  if(mobile&&p>=transitionStart&&p<transitionEnd){
   const t=(p-transitionStart)/(transitionEnd-transitionStart);
   const amount=smootherStep(Math.min(t/.25,(1-t)/.25));
   return {zoom:1,x:65-27*amount,y:50,dx:0,dy:0};
  }
  return {...wide,dx:0,dy:0};
 }
 const track=tracksByDetail.get(detail);
 const i=track.findIndex(key=>key.p>=p);
 const a=track[Math.max(0,i-1)],b=track[Math.max(0,i)];
 const t=a.p===b.p?0:smootherStep((p-a.p)/(b.p-a.p));
 const z=lerp(a.zoom,b.zoom,t);
 const x=lerp(a.x,b.x,t);
 const y=lerp(a.y,b.y,t);
 const local=(p-detail.start)/(detail.end-detail.start);
 const hold=smootherStep(1-Math.abs(local-.5)*2);
 const phase=now/1000;
 const drift=hold*(mobile?.68:1);
 return {
  zoom:1+(z-1)*(mobile?.20:.55)+Math.sin(phase*.28)*.009*drift,
  x:clamp(x,0,100),y:clamp(y,0,100),
  dx:Math.sin(phase*.46)*.36*drift,
  dy:Math.sin(phase*.31+.65)*.23*drift
 };
}

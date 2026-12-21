
export const INTRO_SECONDS=8;
export const INTRO_PORTION=INTRO_SECONDS?0.18:0;
export const ORBIT_SECONDS=0;
export const ORBIT_AT=8;
export const TOTAL_SECONDS=40+INTRO_SECONDS+ORBIT_SECONDS;
export const introActive=p=>INTRO_SECONDS>0&&p<INTRO_PORTION;
export const journeyProgress=p=>INTRO_PORTION?Math.max(0,Math.min(1,(p-INTRO_PORTION)/(1-INTRO_PORTION))):p;
export const withIntro=p=>p===0?0:INTRO_PORTION+(1-INTRO_PORTION)*p;

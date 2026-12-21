import { journeyProgressAt } from "./mediaConfig.js";
import { journeyTiming } from "./mediaTimeline.js";

export const chapters = [
  { en: "MANGOCAR", kr: "YOU CHOOSE\nMANGO MOVES.", desc: "차량의 첫 순간부터 세상으로 나아가는 마지막 순간까지.", tag: "출발", at: journeyProgressAt(journeyTiming.arrivalStart) },
  { en: "INSPECTION", kr: "우리가 본 차,\n우리가 책임집니다.", desc: "망고카만의 기준과 전문인력, 자체 개발 시스템으로 차량의 모습부터 소리까지 투명하게 전달합니다.", tag: "점검", at: journeyProgressAt(journeyTiming.inspectionStart) },
  { en: "STUDIO", kr: "MANGO\n TOTAL CARE SERVICE.", desc: "차량 진단부터 사진 촬영, 야드 보관까지 제공합니다.", tag: "촬영", at: journeyProgressAt(journeyTiming.studioStart) },
  { en: "SHIPPING", kr: "더 넓은 세계를 향해.", desc: "차량이 안전하게 선적되어 새로운 목적지로 향합니다.", tag: "선적", at: journeyProgressAt(journeyTiming.shippingStart) },
  { en: "BEYOND THE ROAD", kr: "세계를 연결하는 망고카.", desc: "국내에서 세계로, 차량의 새로운 여정이 시작됩니다.", tag: "출항", at: journeyProgressAt(journeyTiming.departureStart) },
];

export function phase(progress) {
  if (progress < chapters[1].at) return 0;
  if (progress < chapters[2].at) return 1;
  if (progress < chapters[3].at) return 2;
  if (progress < chapters[4].at) return 3;
  return 4;
}

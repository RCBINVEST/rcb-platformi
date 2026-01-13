
import { Product } from './types';

export const PRODUCTS: Product[] = [
  { id: 'RCB_A1', name: 'RCB_A1', price: 450, duration: 7, dailyIncomeMin: 80, dailyIncomeMax: 100 },
  { id: 'RCB_A2', name: 'RCB_A2', price: 1000, duration: 7, dailyIncomeMin: 180, dailyIncomeMax: 200 },
  { id: 'RCB_A3', name: 'RCB_A3', price: 2500, duration: 7, dailyIncomeMin: 350, dailyIncomeMax: 450 },
  { id: 'RCB_A4', name: 'RCB_A4', price: 5000, duration: 7, dailyIncomeMin: 850, dailyIncomeMax: 1000 },
  { id: 'RCB_A5', name: 'RCB_A5', price: 10000, duration: 7, dailyIncomeMin: 1800, dailyIncomeMax: 2200, isLocked: true },
  { id: 'RCB_A6', name: 'RCB_A6', price: 25000, duration: 7, dailyIncomeMin: 4000, dailyIncomeMax: 5000, isLocked: true },
];

export const TASKS_DATA = [
  { level: 'Free User', videos: 1, rewardPerVideo: 5 }, 
  { level: 'Tier 1 (A1)', videos: 2, rewardPerVideo: 45 }, 
  { level: 'Tier 2 (A2)', videos: 3, rewardPerVideo: 65 }, 
  { level: 'Tier 3 (A3)', videos: 4, rewardPerVideo: 100 }, 
  { level: 'Tier 4 (A4)', videos: 5, rewardPerVideo: 185 }, 
  { level: 'Tier 5 (A5)', videos: 6, rewardPerVideo: 335 }, 
  { level: 'Tier 6 (A6)', videos: 8, rewardPerVideo: 560 }, 
];

export const CARTOON_TASKS = [
  { id: 1, title: "توم وجيري: مطاردة المطبخ", thumbnail: "https://img.youtube.com/vi/t0Q2otsqC4I/0.jpg", url: "https://www.youtube.com/embed/t0Q2otsqC4I?autoplay=1&controls=0&mute=1" },
  { id: 2, title: "ميكي ماوس: مغامرة التصليح", thumbnail: "https://img.youtube.com/vi/6uY4uM-70-Y/0.jpg", url: "https://www.youtube.com/embed/6uY4uM-70-Y?autoplay=1&controls=0&mute=1" },
  { id: 3, title: "توم وجيري: يوم في السينما", thumbnail: "https://img.youtube.com/vi/kP9TfCW865Y/0.jpg", url: "https://www.youtube.com/embed/kP9TfCW865Y?autoplay=1&controls=0&mute=1" },
  { id: 4, title: "مغامرات ماشا والدب", thumbnail: "https://img.youtube.com/vi/KYNiU_L-sS8/0.jpg", url: "https://www.youtube.com/embed/KYNiU_L-sS8?autoplay=1&controls=0&mute=1" },
  { id: 5, title: "توم وجيري: صيد السمك", thumbnail: "https://img.youtube.com/vi/X_v03L48fP8/0.jpg", url: "https://www.youtube.com/embed/X_v03L48fP8?autoplay=1&controls=0&mute=1" },
  { id: 6, title: "سبونج بوب: طبخ البرجر", thumbnail: "https://img.youtube.com/vi/a_iaYVpLtg8/0.jpg", url: "https://www.youtube.com/embed/a_iaYVpLtg8?autoplay=1&controls=0&mute=1" },
  { id: 7, title: "بينك بانثر: المهمة الوردية", thumbnail: "https://img.youtube.com/vi/O7D-1RG-VRk/0.jpg", url: "https://www.youtube.com/embed/O7D-1RG-VRk?autoplay=1&controls=0&mute=1" },
  { id: 8, title: "توم وجيري: ليلة التخييم", thumbnail: "https://img.youtube.com/vi/H_vN_W_K2rI/0.jpg", url: "https://www.youtube.com/embed/H_vN_W_K2rI?autoplay=1&controls=0&mute=1" }
];

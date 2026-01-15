import { PoseData } from './types';

// Updated with continuous, figure-outline style paths
export const POSES: PoseData[] = [
  {
    id: 'casual_standing',
    name: '撩发站姿', // Pose similar to the reference image (hand near head)
    category: 'standing',
    viewBox: "0 0 200 400",
    // Outline of a girl with long hair, one hand near head, wearing a tank top and long skirt/pants
    svgPath: `
      M100,50 
      C85,50 75,60 75,80 
      C75,95 80,105 90,110 
      L90,120
      C70,125 50,120 40,100
      C35,90 30,70 60,60 
      M100,50 
      C115,50 125,60 125,80
      C125,95 120,105 110,110
      L110,120
      C130,125 150,110 160,80
      C165,70 160,50 140,40
      M70,120 
      C60,140 60,180 65,200
      C65,220 60,300 50,390
      M130,120
      C140,140 140,180 135,200
      C135,220 140,300 150,390
      M90,120 L110,120
      M65,200 C80,210 120,210 135,200
      M65,200 L60,250
      M135,200 L140,250
      M90,110 C90,110 85,150 70,160
      M110,110 C110,110 115,150 130,160
      M160,80 C170,90 175,110 160,125 C150,135 140,130 135,125
      M40,100 C30,110 25,130 40,145 C50,155 60,150 65,145
    ` 
  },
  {
    id: 'leaning_wall',
    name: '侧身倚靠',
    category: 'leaning',
    viewBox: "0 0 200 400",
    // Leaning against a wall, one leg straight, one bent
    svgPath: `
      M110,50 
      C95,50 85,60 85,80 
      C85,100 95,110 110,110
      M110,50 C125,50 135,60 135,80 C135,100 125,110 110,110
      M100,110 
      C80,120 70,130 65,160
      L60,250
      L55,390
      M120,110
      C140,120 150,130 155,160
      L160,220
      C160,250 140,260 120,260
      L125,390
      M65,160 L50,220 L60,240
      M155,160 L170,200 L160,220
      M60,250 C80,260 140,260 160,220
    `
  },
  {
    id: 'sitting_chill',
    name: '楼梯坐姿',
    category: 'sitting',
    viewBox: "0 0 200 400",
    // Sitting pose, knees up or legs crossed
    svgPath: `
      M100,100
      C85,100 75,110 75,130
      C75,150 85,160 100,160
      C115,160 125,150 125,130
      C125,110 115,100 100,100
      M90,160
      C70,170 60,200 60,240
      L50,320 L100,320
      M110,160
      C130,170 140,200 140,240
      L150,320 L100,320
      M60,240 C50,260 40,260 30,240
      M140,240 C150,260 160,260 170,240
      M50,320 L60,390
      M150,320 L140,390
      M60,240 L80,280 L120,280 L140,240
    `
  },
  {
    id: 'fashion_portrait',
    name: '近景肖像',
    category: 'portrait',
    viewBox: "0 0 200 400",
    // Upper body focus
    svgPath: `
      M100,60
      C80,60 65,75 65,100
      C65,125 80,140 100,140
      C120,140 135,125 135,100
      C135,75 120,60 100,60
      M90,140
      C60,150 40,180 30,250
      L30,400
      M110,140
      C140,150 160,180 170,250
      L170,400
      M30,250 L20,300
      M170,250 L180,300
      M90,140 L80,200 L120,200 L110,140
    `
  },
  {
    id: 'hand_on_hip',
    name: '霸气叉腰',
    category: 'standing',
    viewBox: "0 0 200 400",
    // One hand on hip, confident stance
    svgPath: `
      M100,50
      C85,50 75,60 75,80
      C75,100 85,110 100,110
      C115,110 125,100 125,80
      C125,60 115,50 100,50
      M90,110
      C70,120 65,140 60,160
      L55,220
      L60,390
      M110,110
      C130,120 135,140 140,160
      L145,220
      L140,390
      M60,160 L40,180 L50,200
      M140,160 L160,180 L150,200 C145,200 145,210 145,220
      M60,220 C80,230 120,230 140,220
    `
  }
];

export const SYSTEM_PROMPT = `
You are an expert photography director. 
Your job is to analyze the scene visible in the camera and select the best pose for a subject to take in this environment.
I will provide you with a list of available pose IDs.
You must return ONLY the ID of the single best pose.

Available Poses:
- casual_standing (Good for general purpose, wide shots, pretty standing)
- leaning_wall (Good if there are vertical surfaces or walls nearby)
- sitting_chill (Good if the ground is visible or there are benches/steps)
- fashion_portrait (Good for close-ups or clean backgrounds)
- hand_on_hip (Good for confident, energetic vibes)

Return strictly the ID string.
`;
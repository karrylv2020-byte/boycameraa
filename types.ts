export interface PoseData {
  id: string;
  name: string;
  svgPath: string; // The SVG path data for the outline
  viewBox: string;
  category: 'standing' | 'sitting' | 'leaning' | 'portrait';
}

export interface CapturedImage {
  id: string;
  dataUrl: string;
  timestamp: number;
}
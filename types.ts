
export interface Banner {
  name: string;
  width: number;
  height: number;
}

export interface GeneratedBanner extends Banner {
  imageUrl: string;
}

export interface FormState {
  description: string;
  url: string;
  aspectRatio: string;
}

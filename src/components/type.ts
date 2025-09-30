
export interface StudioSpace {
  createdAt: string;
  currency: string;
  description: string;
  features: string[];
  fee: number;
  frequency: string;
  id: string;
  image: null;
  imageUrl: string;
  name: string;
  updatedAt: string;
}

export interface BookingPayload {
  spaceId: string;
  date: string;
  slots: string[];
  note: string;
}
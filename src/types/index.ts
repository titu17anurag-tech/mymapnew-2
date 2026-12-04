export interface FloorPlanItem {
  id: string;
  title: string;
  plotSize: string; // e.g. "30 x 40 ft"
  totalArea: string; // e.g. "1200 sq.ft"
  bhk: string; // e.g. "3 BHK Duplex"
  facing: 'North' | 'East' | 'South' | 'West';
  vastuCompliant: boolean;
  floors: string;
  image2D: string;
  image3D: string;
  imageElevation?: string;
  description: string;
  rooms: {
    name: string;
    dimensions: string;
    vastuDirection: string;
    details: string;
  }[];
}

export interface PricingPlan {
  id: 'starter' | 'standard' | 'premium-3d';
  name: string;
  price: number;
  originalPrice: number;
  deliveryTime: string;
  popular?: boolean;
  tagline: string;
  features: string[];
  ctaLabel: string;
}

export type ReferenceImageCategory =
  | 'Plot Sketch'
  | 'Site Photo'
  | 'Elevation Inspiration'
  | 'Survey Map';

export interface ReferenceImageItem {
  id: string;
  fileName: string;
  category: ReferenceImageCategory;
  note: string;
  sizeLabel: string;
  previewUrl: string;
}

export type HouseStyle = 'All Styles' | 'Villa' | 'Modern' | 'Kerala Heritage' | 'Minimalist';
export type PackageId = 'starter' | 'standard' | 'premium-3d';
export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'WhatsApp' | 'Email';
export type PaymentMode = 'prepaid' | 'whatsapp';
export type OrderStatus =
  | 'requirement_sent'
  | 'prepaid_submitted'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface UserRequirement {
  plotLength: number;
  plotLengthInches: number;
  plotWidth: number;
  plotWidthInches: number;
  unit: 'ft' | 'meter';
  facing: 'North' | 'East' | 'West' | 'South';
  bhk: '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | 'Duplex / Villa';
  floors: 'Ground Floor' | 'G+1 (Duplex)' | 'G+2' | 'G+3';
  vastuPriority: boolean;
  parkingNeeded: boolean;
  poojaRoomNeeded: boolean;
  additionalNotes: string;
  clientName: string;
  clientCity: string;
  clientPhone: string;
  clientEmail: string;
  style: HouseStyle;
  selectedPackageId: PackageId;
  imageDeliverables: string[];
}

export interface PlanOrderRecord {
  orderId: string;
  userId: string;
  userEmail: string;
  clientName: string;
  clientPhone: string;
  clientCity?: string;
  packageId: PackageId;
  packageName: string;
  amountInr: number;
  paymentMode: PaymentMode;
  paymentMethod: PaymentMethod;
  paymentReference: string;
  paymentStatus: OrderStatus;
  plotWidthFt: number;
  plotWidthIn: number;
  plotLengthFt: number;
  plotLengthIn: number;
  totalAreaSqFt: number;
  facing: 'North' | 'East' | 'West' | 'South';
  bhk: string;
  floors: string;
  style: HouseStyle;
  vastuPriority: boolean;
  parkingNeeded: boolean;
  poojaRoomNeeded: boolean;
  imageDeliverables: string[];
  referenceImageSummaries: string[];
  notes?: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

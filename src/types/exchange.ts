export type ExchangeCategory = 'medicine' | 'supplement' | 'hygiene' | 'cosmetic';
export type ExchangeType = 'donation' | 'symbolic';
export type ExchangeStatus = 'active' | 'reserved' | 'exchanged';
export type ExchangeUrgency = 'green' | 'yellow' | 'orange';

export interface ExchangeListing {
  id: string;
  title: string;
  category: ExchangeCategory;
  expiryDate: string; // YYYY-MM-DD
  quantity: number;
  condition: 'new_sealed';
  description: string;
  city: string;
  neighborhood: string;
  exchangeType: ExchangeType;
  symbolicPrice?: number;
  images: string[]; // Base64 compressed data URIs
  status: ExchangeStatus;
  ownerCode: string;
  ownerLabel: string;
  createdAt: string;
  reservedByCode?: string;
  ownerConfirmed?: boolean;
  requesterConfirmed?: boolean;
  reportCount: number;
}

export interface ExchangeRequest {
  id: string;
  listingId: string;
  listingTitle: string;
  listingImage: string;
  fromCode: string;
  toCode: string;
  type: ExchangeType;
  note: string;
  status: 'pending' | 'accepted' | 'completed' | 'rejected';
  createdAt: string;
}

export interface ExchangeMessage {
  id: string;
  listingId: string;
  senderCode: string;
  senderRole: 'owner' | 'requester';
  content: string;
  wasFiltered?: boolean;
  isEdited?: boolean;
  readByCodes?: string[];
  timestamp: string;
}

export interface ExchangeReport {
  id: string;
  listingId: string;
  reason: string;
  reporterCode: string;
  createdAt: string;
}

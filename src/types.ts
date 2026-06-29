export interface Lodge {
  id: string;
  name: string;
  description: string;
  size: string;
  capacity: number;
  pricePerNight: number;
  imageUrl: string;
  amenities: string[];
  rating: number;
  cliffFacing: boolean;
}

export interface Booking {
  id: string;
  lodgeId: string;
  lodgeName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  guestName: string;
  guestEmail: string;
  totalPrice: number;
  confirmationCode: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'concierge';
  text: string;
  timestamp: string;
}

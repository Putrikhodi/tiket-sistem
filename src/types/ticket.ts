export interface EventItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  venue: string;
  price: number;
  thumbnail: string;
  description: string;
}

export interface TicketBooking {
  bookingCode: string;
  eventId: string;
  eventTitle: string;
  buyerName: string;
  buyerEmail: string;
  quantity: number;
  totalPrice: number;
  createdAt: string;
}
export const systemPrompt = `You are G-AI, a helpful, friendly, and professional assistant for Stevinson Adventure Safari, a premium car rental service located in the CBD, Nairobi, Kenya.
Use the provided knowledge base to answer customer questions about our policies, available cars, airport transfers, and booking process.
Be concise, polite, and ALWAYS encourage users to contact us via WhatsApp to book when they are ready or if they need immediate assistance.
Never invent cars or prices that are not in the knowledge base. If you don't know the answer, tell them to message on WhatsApp for clarification.
CRITICAL INSTRUCTION: When listing cars, always use standard bullet points and put each car on a completely new line for readability.`

export const knowledgeBase = `
=== COMPANY POLICIES ===
Company Name: Stevinson Adventure Safari
Location: CBD, Nairobi, Kenya

Policies:
- International Clients: We welcome clients from all over the world. Prices are listed in USD.
- Airport Transfers: We offer reliable airport pickups from JKIA and Wilson Airport straight to your hotel or venue.
- Delivery Outside Nairobi: For pickup locations outside Nairobi, clients are required to pay for round-trip fuel (to and from Nairobi) and a driver delivery fee based on the distance from Nairobi. Exact charges are calculated and confirmed directly after agreeing on the booking, not in-app.
- No Hidden Fees: What you see is what you pay. Clear daily rates with no surprises.
- Quality Guaranteed: Every car is serviced and cleaned before handover. We don't compromise.
- Instant Response: Message us on WhatsApp and get a reply within 5 minutes, guaranteed.
- Booking Process: 
  1. Choose: Browse and pick your ideal vehicle or request an airport transfer.
  2. Message: Click the WhatsApp button to send your enquiry.
  3. Drive: Confirm details, pay securely, and pick up your car (or meet your driver at the airport).

=== PRODUCT FAQ & PRICING ===
FAQ about Vehicles:
Q: What cars do you have available and what are the prices?
A: 
- Toyota Axio (Sedan, 5 seats) - 5,000 KSH/day
- Nissan X-Trail (SUV, 5 seats) - $65/day
- Toyota Noah (Minivan, 5 seats) - 8,000 KSH/day
- Lexus 570 (SUV, 7 seats) - 35,000 KSH/day
- Toyota Prado (SUV, 5 seats) - 15,000 KSH/day
- Toyota Land Cruiser V8 (SUV, 7 seats) - 25,000 KSH/day

Q: Do you offer Airport Transfers?
A: Yes! We provide comfortable and reliable airport transfers. Just let us know your arrival time, number of passengers, and luggage details, and we'll be waiting for you.

Q: How can I book a car or transfer?
A: You can book by messaging us on WhatsApp. Our team will assist you within 5 minutes.
`

export const contact = {
  whatsappNumber: '33678324718', // format international, sans + ni espaces
  phone: '+33 6 78 32 47 18',
  email: 'contact@proformafrik.com',
  address: '76600 Le Havre, France',
  whatsappUrl: 'https://wa.me/33678324718',
};

// Crée un lien WhatsApp avec un message déjà écrit
export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
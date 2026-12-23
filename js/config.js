/* Settings for this site. See README.md, "Set up the booking section".
   Change only the text between the quotes. */
window.ARCH_CONFIG = {
  // How clients book. Choose one:
  //   'whatsapp' : WhatsApp and call buttons. The form (if used) opens a ready-written WhatsApp message. (good for salons, karaoke, most small businesses)
  //   'form'     : the enquiry form is sent to formEndpoint (Google Apps Script or Formspree) and emailed to the owner.
  //   'link'     : a "Book online" button opens bookingUrl (Fresha, Booksy, Setmore, Calendly, Square and so on).
  //   'embed'    : the booking calendar from bookingUrl appears inside the page.
  mode: 'whatsapp',

  // Country code first, no plus sign and no leading zero, for example 447123456789.
  whatsapp: '85260676671',
  // The phone number people can tap to call, for example 020 7123 4567. Leave empty to hide the call buttons.
  phone: '+852 6067 6671',

  // Only for mode 'form'.
  formEndpoint: '',
  // Only for modes 'link' and 'embed'.
  bookingUrl: '',
};

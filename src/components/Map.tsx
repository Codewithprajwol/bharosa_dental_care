export default function Map() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
          Our Location
        </h2>
        <p className="text-lg text-text-muted">
          Visit Bharosa Dental Care in Mid Baneshwor, Kathmandu, Nepal.
        </p>
      </div>

      <div className="relative z-0 h-[380px] md:h-[480px] rounded-2xl overflow-hidden shadow-xl border border-border bg-surface">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d14131.217707839352!2d85.28259279999999!3d27.6924389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x45a17c420a6a3d83%3A0xe2c5e38c8102e963!2sBharosa%20Dental%20Care%2C%20Bharosa%20Hospital%2C%20Devkota%20Sadak%2C%20Kathmandu%2044600!3m2!1d27.6943712!2d85.3370187!5e0!3m2!1sen!2snp!4v1774858700103!5m2!1sen!2snp"
        ></iframe>
      </div>
    </div>
  );
}
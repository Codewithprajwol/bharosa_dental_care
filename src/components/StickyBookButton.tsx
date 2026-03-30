import Link from "next/link";

type StickyBookButtonProps = {
  text?: string;
};

export default function StickyBookButton({ text = "Book Consultation" }: StickyBookButtonProps) {
  return (
    <Link
      href="/contact"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-primary/30 transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
    >
      {text}
    </Link>
  );
}

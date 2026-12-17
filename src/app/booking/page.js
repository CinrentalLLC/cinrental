import BookingView from "@/components/BookingView";

export const metadata = {
  title: "Quote",
  description:
    "Review selected Cin Rental gear, choose rental dates, and send a quote or check-out request.",
  alternates: { canonical: "/booking" },
};

export default function Page() {
  return <BookingView />;
}

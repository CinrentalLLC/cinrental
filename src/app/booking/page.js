import BookingView from "@/components/BookingView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quote",
  description:
    "Review selected Cin Rental gear, choose rental dates, and send a quote or check-out request.",
  path: "/booking",
});

export default function Page() {
  return <BookingView />;
}

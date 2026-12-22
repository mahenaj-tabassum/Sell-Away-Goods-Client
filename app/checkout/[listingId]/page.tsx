import { notFound, redirect } from "next/navigation";
import CheckoutForm from "@/components/Checkout/CheckoutForm";
import EmptyState from "@/components/Shared/EmptyState";
import { ApiError } from "@/lib/api-shared";
import { serverApi } from "@/lib/server-api";
import { getCurrentUser } from "@/lib/server-user";
import { getListing } from "@/services/listings";

type Profile = { name?: string; phone?: string; address?: string };
type ProfileResponse = Profile & { user?: Profile };

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;

  const user = await getCurrentUser();
  if (!user)
    redirect(`/login?redirect=${encodeURIComponent(`/checkout/${listingId}`)}`);

  // note: /listings/:id also counts a view
  let listing;
  try {
    listing = await getListing(listingId);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400))
      notFound();
    throw e;
  }

  // The server enforces both rules again, this just gives a clear message up front
  if (listing.sellerId._id === user.id) {
    return (
      <EmptyState
        title="This is your own listing"
        description="You can't buy an item you're selling."
        action={{ label: "Browse listings", href: "/browse" }}
      />
    );
  }
  if (listing.status === "sold") {
    return (
      <EmptyState
        art="search"
        title="This item has been sold"
        description="Someone else got there first. Have a look at similar items."
        action={{ label: "Browse listings", href: "/browse" }}
      />
    );
  }

  const profile = await serverApi<ProfileResponse>("/users/me");
  const me = profile?.user ?? profile ?? {};

  return (
    <CheckoutForm
      listing={{
        id: listing._id,
        title: listing.title,
        image: listing.images?.[0],
        price: listing.price,
        condition: listing.condition,
        location: listing.location,
        seller: listing.sellerId.businessName || listing.sellerId.name,
      }}
      defaults={{
        fullName: me.name ?? user.name,
        phone: me.phone ?? "",
        address: me.address ?? "",
        city: "",
        postalCode: "",
      }}
    />
  );
}

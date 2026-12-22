import EmptyState from "@/components/Shared/EmptyState";

export default function CheckoutNotFound() {
  return (
    <EmptyState
      art="search"
      title="Listing not found"
      description="It may have been removed, or the link is incorrect."
      action={{ label: "Browse listings", href: "/browse" }}
    />
  );
}

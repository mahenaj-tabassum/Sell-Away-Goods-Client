"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryParams } from "@/hooks/useQueryParams";
import AdminApplications from "./AdminApplications";
import AdminUsersTable from "./AdminUsersTable";

export default function AdminSellers() {
  const { searchParams: sp, update } = useQueryParams();
  const tab = sp.get("tab") === "sellers" ? "sellers" : "applications";

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => update({ tab: v === "applications" ? null : v, search: null, appStatus: null, sellerStatus: null, isBanned: null })}
      className="gap-4"
    >
      <TabsList variant="line" className="h-10 w-full justify-start border-b">
        <TabsTrigger value="applications" className="flex-none px-4">Applications</TabsTrigger>
        <TabsTrigger value="sellers" className="flex-none px-4">All sellers</TabsTrigger>
      </TabsList>
      <TabsContent value="applications"><AdminApplications /></TabsContent>
      <TabsContent value="sellers"><AdminUsersTable sellersOnly /></TabsContent>
    </Tabs>
  );
}
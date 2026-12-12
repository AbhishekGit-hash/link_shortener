import { auth } from "@clerk/nextjs/server";
import { getLinksByUserId } from "@/data/links";
import { LinksManager } from "./links-manager";

export default async function DashboardPage() {
  const { userId } = await auth.protect();
  const links = await getLinksByUserId(userId);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">Your workspace</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Link dashboard
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Create and manage your short links in one place.
          </p>
        </header>
        <LinksManager links={links} />
      </div>
    </main>
  );
}

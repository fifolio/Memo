import { createClient } from "@/utils/supabase/server"
import redirectIfNotAuthenticated from "@/utils/redirectIfNotAuthenticated";

export default async function DashboardPage() {
    await redirectIfNotAuthenticated();
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <div>
            <h1 className="text-3xl font-bold">Welcome, {user?.email}</h1>
            <p className="mt-4 text-lg">This is your dashboard.</p>
            {/* <LogoutButton /> */}
        </div>
    )
}
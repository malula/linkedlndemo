import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ActionCard from "@/components/ActionCard";
import MetricCard from "@/components/MetricCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 space-y-6">
            {/* Today's Actions Section */}
            <section>
              <div className="mb-4">
                <h1 className="text-2xl font-semibold mb-1">Today&apos;s actions</h1>
                <p className="text-sm text-muted-foreground">
                  Pages that complete these actions regularly grow 4x faster
                </p>
              </div>
              
              <div className="space-y-3">
                <ActionCard
                  title="Add services to your company page"
                  description="Let potential clients know about services from your company page."
                  actionLabel="Add services"
                />
                <ActionCard
                  title="Save time with content sharing"
                  description="Grow followers by sharing content from your organization's website and other sources to your Page."
                  actionLabel="Set up"
                />
              </div>
            </section>

            {/* Track Performance Section */}
            <section>
              <div className="mb-4">
                <h2 className="text-xl font-semibold mb-1">Track performance</h2>
                <p className="text-sm text-muted-foreground">
                  Grow your Page 3x faster by leveraging insights and analytics
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  value={79}
                  label="Search appearances"
                  change={64.6}
                  period="last 7 days"
                />
                <MetricCard
                  value={41}
                  label="New followers"
                  change={-16.3}
                  period="last 7 days"
                />
                <MetricCard
                  value={122}
                  label="Post impressions"
                  change={-0.8}
                  period="last 7 days"
                />
                <MetricCard
                  value={20}
                  label="Page visitors"
                  change={5.3}
                  period="last 7 days"
                />
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;

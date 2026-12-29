import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import ThemeToggle from "@/components/ThemeToggle";
import SkipToMain from "@/components/SkipToMain";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Basic",
    price: "Free",
    description: "Access basic roadmap features",
    features: ["Basic Roadmaps", "Limited Courses"],
  },
  {
    name: "Pro",
    price: "$9.99/month",
    description: "Premium roadmap & suggestions",
    features: ["Advanced Roadmaps", "Smart Suggestions", "Priority Support"],
  },
  {
    name: "Premium",
    price: "$19.99/month",
    description: "Full access with mentoring",
    features: ["AI Career Coach", "Unlimited Courses", "1-on-1 Mentoring"],
  },
];

export default function PlansPage() {
  const navigate = useNavigate();

  const handleSelect = (planName) => {
    localStorage.setItem("selectedPlan", planName);
    navigate("/payment-methods");
  };

  return (
    <>
      <SkipToMain />
      <main
        id="main-content"
        tabIndex="-1"
        className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <BackButton />
            <ThemeToggle />
          </div>

          <header className="mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Choose Your Plan
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Select the level of career guidance that fits your next step.
            </p>
          </header>

          <ul className="grid gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <h2 className="text-xl font-semibold">{plan.name}</h2>
                  <p className="mt-3 text-2xl font-bold">{plan.price}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-success"
                        >
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  type="button"
                  onClick={() => handleSelect(plan.name)}
                  className="mt-7 min-h-11 w-full"
                >
                  Select {plan.name}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}

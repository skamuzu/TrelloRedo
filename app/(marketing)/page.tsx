import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Layout, IdCard, Users2 } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { getFullYear } from "@/lib/utils";

const MarketingCards = [
  {
    icon: Layout,
    title: "Visual Boards",
    description:
      "Visualize entire projects at a glance and see progress in real-time.",
  },
  {
    icon: IdCard,
    title: "Task Cards",
    description:
      "Cards contain all necessary task information like checklists, due dates, and attachments.",
  },
  {
    icon: Users2,
    title: "Team Sync",
    description:
      "Get real-time updates and keep your entire-team on the same page, seamlessly.",
  },
];

export default function MarketingPage() {
  return (
    <div className="w-full flex flex-col">
      <nav className="flex w-full justify-between py-4 mx-auto px-8 shadow-md items-center">
        <h2 className="flex items-center text-xl gap-2 font-semibold">
          <CheckCheck className="w-13 h-13 text-primary stroke-3" />
          TaskFlow
        </h2>
        <Button asChild variant={"link"} className="text-lg text-foreground">
          <Link href={"/auth/login"}>Log In</Link>
        </Button>
      </nav>
      <div className="p-8 space-y-12">
        <div className="bg-linear-to-b mx-auto md:w-8/9 from-[#c8e9e9] to-[#F6DEDF] flex flex-col justify-center items-center h-120 rounded-md text-center gap-8 mb-32">
          <div className="flex flex-col items-center justify-center gap-1">
            <h1 className="md:text-7xl text-4xl font-bold">Organize Your Workflow</h1>
            <p className="text-muted-foreground md:tracking-wider text-lg md:text-2xl">
              Simplify teamwork and boost your productivity from anywhere.
            </p>
          </div>
          <Button
            asChild
            className="md:w-1/8 text-xl p-7 rounded-3xl bg-[#00A79D]"
          >
            <Link href={"/auth/signup"}>Sign Up for Free</Link>
          </Button>
        </div>
        <div className="text-center flex flex-col items-center justify-center gap-1"> 
          <h1 className="md:text-5xl text-3xl font-bold">
            Everything you need to move work forward.
          </h1>
          <p className="text-muted-foreground tracking-wide text-2xl">
            Taskflow is the visual tool that empowers your team to manage any
            type of project, workflow, or task tracking.
          </p>
        </div>
        <div className="flex flex-col xl:flex-row justify-center items-center gap-4 md:w-8/9 mx-auto mb-32">
          {MarketingCards.map((card) => (
            <Card key={card.title} className="p-6 xl:w-1/3 h-45">
              <card.icon className="text-primary w-12 h-12" />
              <CardTitle className="text-xl">{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </Card>
          ))}
        </div>
        <div className="flex flex-col items-center justify-between gap-4">
          <h1 className="text-5xl font-bold mb-6 text-center">
            Ready to streamline your tasks?
          </h1>
          <Button asChild className=" text-2xl p-7 rounded-3xl bg-[#00A79D]">
            <Link href={"/auth/signup/"}>Sign Up</Link>
          </Button>
          <Button asChild variant={"link"} className="text-muted-foreground ">
            <Link href={"/auth/login"}>Already have an account? Log In</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center border-t p-4">
        <p>© 2025 Taskflow. All rights reserved.</p>
        <div className="flex justify-center items-center gap-4">
            <p className="underline text-muted-foreground">Privacy Policy</p>
            <p className="underline text-muted-foreground">Terms Of Service</p>
        </div>
      </div>
    </div>
  );
}

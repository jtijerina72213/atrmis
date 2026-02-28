"use client";

import * as React from "react";

import { NavMember } from "@/components/ui/dashboard/nav-member";
import { NavProjects } from "@/components/ui/dashboard/nav-projects";
import { NavCounseling } from "@/components/ui/dashboard/nav-counseling";
import { NavPayroll } from "@/components/ui/dashboard/nav-payroll";
import { NavEmployer } from "@/components/ui/dashboard/nav-employer";
import { NavFinancial } from "@/components/ui/dashboard/nav-financial";
import { NavReporting } from "@/components/ui/dashboard/nav-reporting";
import { NavUser } from "@/components/ui/dashboard/nav-user";
import { TeamSwitcher } from "@/components/ui/dashboard/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import {
  Frame,
  Map,
  PieChart,
  Speech,
  University,
  UserRound,
  PiggyBank,
  IdCardLanyard,
  HandCoins,
} from "lucide-react";

// This is sample data.
const data = {
  user: {
    name: "dpbatch",
    email: "dpbatch@artrs.gov",
    avatar: "/AtrsLogoLarge.png",
  },
  teams: [
    {
      name: "ARTRS",
      logo: University,
      plan: "Enterprise",
    },
    // {
    //   name: "Acme Corp.",
    //   logo: AudioWaveform,
    //   plan: "Startup",
    // },
    // {
    //   name: "Evil Corp.",
    //   logo: Command,
    //   plan: "Free",
    // },
  ],
  navMember: [
    {
      title: "Member",
      url: "#",
      icon: UserRound,
      // isActive: true,
      items: [
        {
          title: "Membership Maintenance",
          url: "#",
        },
        {
          title: "Member",
          url: "#",
        },
        {
          title: "Member Beneficiary",
          url: "#",
        },
        {
          title: "Member Employer",
          url: "#",
        },
        {
          title: "Name Cross Reference",
          url: "#",
        },
        {
          title: "Member Search",
          url: "#",
        },
        {
          title: "Non-Member Maintenance",
          url: "#",
        },
        {
          title: "Member History",
          url: "#",
        },
        {
          title: "Waiver History",
          url: "#",
        },
        {
          title: "Purchase Summary",
          url: "#",
        },
        {
          title: "Purchase Maintenance",
          url: "#",
        },
        {
          title: "Post Payments By Member",
          url: "#",
        },
        {
          title: "Post Payments By JE",
          url: "#",
        },
        {
          title: "Partial Payment History",
          url: "#",
        },
        {
          title: "Pending Payment History",
          url: "#",
        },
      ],
    },
  ],
  navCounseling: [
    {
      title: "Counseling",
      url: "#",
      icon: Speech,
      // isActive: true,
      items: [
        {
          title: "Cost Statements",
          url: "#",
        },
        {
          title: "Back Contributions",
          url: "#",
        },
        {
          title: "Repay Refund",
          url: "#",
        },
        {
          title: "Purchase Service",
          url: "#",
        },
        {
          title: "Calculate Cost Statements",
          url: "#",
        },
        {
          title: "Withholdings Estimate",
          url: "#",
        },
        {
          title: "Benefit Projection",
          url: "#",
        },
        {
          title: "CASH Projection",
          url: "#",
        },
        {
          title: "LSDB Projection",
          url: "#",
        },
        {
          title: "Check Sheet-Retiree",
          url: "#",
        },
        {
          title: "Check Sheet-Disability",
          url: "#",
        },
        {
          title: "Check Sheet-TDROP",
          url: "#",
        },
        {
          title: "Check Sheet-Term Refund",
          url: "#",
        },
        {
          title: "Check Sheet-QDRO",
          url: "#",
        },
      ],
    },
  ],
  navPayroll: [
    {
      title: "Payroll",
      url: "#",
      icon: HandCoins,
      // isActive: true,
      items: [
        {
          title: "Payee Summary",
          url: "#",
        },
        {
          title: "Payee",
          url: "#",
        },
        {
          title: "Raise Adjustment",
          url: "#",
        },
        {
          title: "T-DROP Calculation",
          url: "#",
        },
        {
          title: "T-DROP History",
          url: "#",
        },
        {
          title: "CBA History",
          url: "#",
        },
        {
          title: "CBA Withdraw History",
          url: "#",
        },
        { title: "CBA Recurring Distribution", url: "#" },
        {
          title: "Benefit Recalculation Non T-DROP",
          url: "#",
        },
        {
          title: "Benefit Recalculation T-DROP",
          url: "#",
        },
        {
          title: "Benefit Recalculation T-DROP Pre 07/2003",
          url: "#",
        },
      ],
    },
  ],
  navEmployer: [
    {
      title: "Employer",
      url: "#",
      icon: IdCardLanyard,
      // isActive: true,
      items: [
        {
          title: "Employer Summary",
          url: "#",
        },
        {
          title: "Employer",
          url: "#",
        },
        {
          title: "Employer History",
          url: "#",
        },
        {
          title: "Employer Matching Refund History",
          url: "#",
        },
      ],
    },
  ],
  navFinancial: [
    {
      title: "Financial",
      url: "#",
      icon: PiggyBank,
      // isActive: true,
      items: [
        {
          title: "Voucher",
          url: "#",
        },
        {
          title: "Member Refund Audit",
          url: "#",
        },
        {
          title: "Member Refund",
          url: "#",
        },
        {
          title: "Employer Refund Audit",
          url: "#",
        },
        {
          title: "Employer Refund",
          url: "#",
        },
        {
          title: "1099",
          url: "#",
        },
        {
          title: "Je Number Assignment",
          url: "#",
        },
        {
          title: "Journal Entry",
          url: "#",
        },
        {
          title: "Account Setup",
          url: "#",
        },
        {
          title: "Account Activity",
          url: "#",
        },
      ],
    },
  ],
  navReporting: [
    {
      title: "Reporting",
      url: "#",
      icon: PieChart,
      // isActive: true,
      items: [
        {
          title: "APSCN",
          url: "#",
        },
        {
          title: "APSCN Rejects",
          url: "#",
        },
        {
          title: "Milestone Dates",
          url: "#",
        },
        {
          title: "Reporting Sunmmary Regular",
          url: "#",
        },
        {
          title: "PreList Regular",
          url: "#",
        },
        {
          title: "Reporting Summary T-DROP",
          url: "#",
        },
        {
          title: "PreList T-DROP",
          url: "#",
        },
        {
          title: "Reporting Summary Working Retiree",
          url: "#",
        },
        {
          title: "PreList Working Retiree",
          url: "#",
        },
        {
          title: "Less Than a Quarter",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

/**
 * A sidebar component for the dashboard.
 * It renders a sidebar with a header for team switching, a content area for navigation, a footer for user information, and a rail for extra content.
 * The sidebar is collapsible.
 * @param {Object} props - The props for the component.
 * @returns {React.Component} The rendered component.
 */
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMember items={data.navMember} />
        <NavCounseling items={data.navCounseling} />
        <NavPayroll items={data.navPayroll} />
        <NavEmployer items={data.navEmployer} />
        <NavFinancial items={data.navFinancial} />
        <NavReporting items={data.navReporting} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

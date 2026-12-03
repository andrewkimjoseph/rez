"use client";

import {
  BookOpenIcon,
  Squares2X2Icon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  ArrowTopRightOnSquareIcon,
  ShieldCheckIcon,
  InformationCircleIcon,
  DocumentTextIcon,
  PlusIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { useTaskMasterStore } from "@/stores/taskmaster-store";
import { useEffect } from "react";
import { useAmplitudeEvents } from "@/hooks/use-amplitude-events";
import { useRejectedTasksCount } from "@/hooks/use-rejected-tasks-count";
import { usePendingTasksCount } from "@/hooks/use-pending-tasks-count";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Main navigation items
const mainNavItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Squares2X2Icon,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: ClipboardDocumentListIcon,
  },
  {
    title: "Insights",
    url: "/insights",
    icon: ChartBarIcon,
  },
  {
    title: "Resources",
    url: "/resources",
    icon: BookOpenIcon,
  },
];

// Settings & account items
const settingsItems = [
  {
    title: "Account",
    url: "/account",
    icon: Cog6ToothIcon,
  },
];

// External links
const externalItems: Array<{
  title: string;
  url: string;
  iconElement: React.ReactNode;
  external: boolean;
}> = [
  // PAX ROUTE COMMENTED OUT - NOT ACCESSIBLE
  // {
  //   title: "Pax: Analytics",
  //   url: "/pax",
  //   iconElement: <Image src="/pax.png" alt="Pax Logo" width={18} height={18} className="rounded-sm" />,
  //   external: false,
  // },
];

// Legal links
const legalItems = [
  {
    title: "About",
    url: "/about",
    icon: InformationCircleIcon,
  },
  {
    title: "Terms",
    url: "/terms-of-service",
    icon: DocumentTextIcon,
    external: true,
  },
  {
    title: "Privacy",
    url: "/privacy-policy",
    icon: ShieldCheckIcon,
    external: true,
  },
];

// Admin items (only shown for superadmins)
const adminItems = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: ShieldCheckIcon,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useTaskMasterStore();
  const isSuperAdmin = user?.isSuperAdmin === true;
  const { isMobile, setOpenMobile, state } = useSidebar();
  const { sidebarCreateTaskClicked, adminDashboardClicked } = useAmplitudeEvents();
  const { count: rejectedTasksCount } = useRejectedTasksCount();
  const { count: pendingTasksCount, refetch: refetchPendingCount } = usePendingTasksCount();

  const isActive = (url: string) => {
    return pathname === url || pathname.startsWith(url + "/");
  };

  // Close sidebar on mobile when pathname changes
  useEffect(() => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [pathname, isMobile, setOpenMobile]);

  // Refetch pending tasks count when visiting admin dashboard so the badge is fresh
  useEffect(() => {
    if (isSuperAdmin && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
      refetchPendingCount();
    }
  }, [pathname, isSuperAdmin, refetchPendingCount]);

  return (
    <Sidebar 
      variant="sidebar" 
      collapsible="icon" 
      className="border-r-0 data-[collapsible=icon]:overflow-hidden"
    >
      {/* Header with Logo */}
      <SidebarHeader className="px-4 py-5 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:overflow-hidden">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-full">
          <Image 
            src="/rez-logo.svg" 
            alt="Rez" 
            width={48} 
            height={48} 
            className="shrink-0 w-12 h-12 group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:h-8"
          />
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-lg font-semibold rez-gradient-text">Rez</span>
            <span className="text-xs text-sidebar-foreground/60">by CNV</span>
            {process.env.NEXT_PUBLIC_APP_VERSION && (
              <span className="text-[10px] text-sidebar-foreground/50 mt-0.5">v{process.env.NEXT_PUBLIC_APP_VERSION}</span>
            )}
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 group-data-[collapsible=icon]:overflow-hidden">
        {/* Prominent Create Task Button */}
        <div className="px-3 mb-4 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="/tasks" className="block w-full min-w-0 group-data-[collapsible=icon]:w-auto" onClick={() => sidebarCreateTaskClicked()}>
                <Button
                  className="w-full rez-gradient hover:opacity-90 text-white font-semibold border-2 border-border shadow-[var(--shadow-brutal-sm)] h-11 text-base group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:min-w-8 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:justify-center"
                  size="lg"
                >
                  <PlusIcon className="w-5 h-5 group-data-[collapsible=icon]:w-4 group-data-[collapsible=icon]:h-4" />
                  <span className="group-data-[collapsible=icon]:hidden ml-1">Create Task</span>
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile}>
              Create Task
            </TooltipContent>
          </Tooltip>
        </div>

        <Separator className="mb-3 bg-sidebar-border/50 group-data-[collapsible=icon]:hidden" />

        {/* Main Navigation */}
        <SidebarGroup className="group-data-[collapsible=icon]:px-0">
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs font-medium uppercase tracking-wider px-3 mb-1">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => {
                const showBadge = item.title === "Tasks" && rejectedTasksCount > 0;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      tooltip={item.title}
                      isActive={isActive(item.url)}
                      className="h-10 px-3 rounded-[2px] transition-colors hover:bg-sidebar-accent data-[active=true]:rez-gradient data-[active=true]:text-white data-[active=true]:border-2 data-[active=true]:border-white/80 data-[active=true]:shadow-[var(--shadow-brutal-sm)] group-data-[collapsible=icon]:justify-center"
                    >
                      <Link href={item.url}>
                        <span className="relative shrink-0 flex items-center justify-center">
                          <item.icon className="w-[18px] h-[18px]" />
                          {showBadge && (
                            <span
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 min-w-4 px-1 flex items-center justify-center bg-red-500 text-white text-[9px] font-semibold rounded-[2px] hidden group-data-[collapsible=icon]:flex"
                              aria-label={`${rejectedTasksCount} rejected`}
                            >
                              {rejectedTasksCount > 9 ? '9+' : rejectedTasksCount}
                            </span>
                          )}
                        </span>
                        <span className="font-medium group-data-[collapsible=icon]:hidden">{item.title}</span>
                        {showBadge && (
                          <Badge className="ml-2 h-5 min-w-5 px-1.5 flex items-center justify-center bg-red-500 text-white text-[10px] font-semibold rounded-[2px] group-data-[collapsible=icon]:hidden">
                            {rejectedTasksCount > 9 ? '9+' : rejectedTasksCount}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="my-3 bg-sidebar-border/50" />

        {/* Settings */}
        <SidebarGroup className="group-data-[collapsible=icon]:px-0">
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs font-medium uppercase tracking-wider px-3 mb-1">
            Settings
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    tooltip={item.title}
                    isActive={isActive(item.url)}
                    className="h-10 px-3 rounded-[2px] transition-colors hover:bg-sidebar-accent data-[active=true]:rez-gradient data-[active=true]:text-white data-[active=true]:border-2 data-[active=true]:border-white/80 data-[active=true]:shadow-[var(--shadow-brutal-sm)] group-data-[collapsible=icon]:justify-center"
                  >
                    <Link href={item.url}>
                      <item.icon className="w-[18px] h-[18px] shrink-0" />
                      <span className="font-medium group-data-[collapsible=icon]:hidden">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Admin Section - Only visible for superadmins */}
        {isSuperAdmin && (
          <>
            <Separator className="my-3 bg-sidebar-border/50" />
            <SidebarGroup className="group-data-[collapsible=icon]:px-0">
              <SidebarGroupLabel className="text-amber-600/80 text-xs font-medium uppercase tracking-wider px-3 mb-1">
                Admin
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {adminItems.map((item) => {
                    const showBadge = item.title === "Dashboard" && pendingTasksCount > 0;
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          tooltip={item.title}
                          isActive={isActive(item.url)}
                          className="h-10 px-3 rounded-[2px] transition-colors hover:bg-amber-500/10 data-[active=true]:bg-amber-500/20 data-[active=true]:text-amber-700 data-[active=true]:border-2 data-[active=true]:border-amber-700/70 data-[active=true]:shadow-[var(--shadow-brutal-sm)] group-data-[collapsible=icon]:justify-center"
                        >
                          <Link href={item.url} onClick={() => adminDashboardClicked()}>
                            <span className="relative shrink-0 flex items-center justify-center">
                              <item.icon className="w-[18px] h-[18px] text-amber-600" />
                              {showBadge && (
                                <span
                                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 min-w-4 px-1 flex items-center justify-center bg-amber-500 text-white text-[9px] font-semibold rounded-[2px] hidden group-data-[collapsible=icon]:flex"
                                  aria-label={`${pendingTasksCount} pending review`}
                                >
                                  {pendingTasksCount > 9 ? '9+' : pendingTasksCount}
                                </span>
                              )}
                            </span>
                            <span className="font-medium group-data-[collapsible=icon]:hidden">{item.title}</span>
                            {showBadge && (
                              <Badge className="ml-2 h-5 min-w-5 px-1.5 flex items-center justify-center bg-amber-500 text-white text-[10px] font-semibold rounded-[2px] group-data-[collapsible=icon]:hidden">
                                {pendingTasksCount > 9 ? '9+' : pendingTasksCount}
                              </Badge>
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>

      {/* Footer with External Links and Legal */}
      <SidebarFooter className="px-2 pb-4">
        <Separator className="mb-3 bg-sidebar-border/50" />
        <SidebarMenu>
          {externalItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild
                tooltip={item.title}
                isActive={isActive(item.url)}
                className="h-10 px-3 rounded-[2px] transition-colors hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center"
              >
                <Link href={item.url}>
                  {item.iconElement}
                  <span className="font-medium group-data-[collapsible=icon]:hidden">{item.title}</span>
                  {item.external && (
                    <ArrowTopRightOnSquareIcon className="w-3 h-3 ml-auto opacity-50" />
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          {legalItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={isActive(item.url)}
                className="h-10 px-3 rounded-[2px] transition-colors hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center"
              >
                <Link
                  href={item.url}
                  {...("external" in item && item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <item.icon className="w-[18px] h-[18px] shrink-0 opacity-60" />
                  <span className="font-medium text-sidebar-foreground/70 text-sm group-data-[collapsible=icon]:hidden">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <Separator className="my-3 bg-sidebar-border/50" />

        {/* Social Icons */}
        <div className="flex items-center justify-start gap-4 px-3 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-3 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://t.me/+RJV2NKAo85Y1Yjhk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors"
                aria-label="Telegram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </TooltipTrigger>
            <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile}>
              Telegram
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://x.com/thecanvassing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors"
                aria-label="X (Twitter)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </TooltipTrigger>
            <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile}>
              X (Twitter)
            </TooltipContent>
          </Tooltip>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

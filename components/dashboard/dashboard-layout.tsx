"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import {
  useUser,
  useProfile,
  useLogout,
  useTokenRefresh,
} from "@/hooks/useAuth";
import { LanguageToggle } from "@/components/ui";
import { AuthGuard } from "@/components/auth/auth-guard";
import {
  Menu,
  X,
  Home,
  FileText,
  Settings,
  LogOut,
  Bell,
  Search,
  User,
  Upload,
  Crown,
  Shield,
  Scale,
  FolderOpen,
  FileCheck,
  Brain,
  Users2,
  Library,
  Edit3,
  ShieldCheck,
  Copyright,
  AlertTriangle,
  BarChart3,
  TrendingUp,
  Plug,
  ChevronRight,
  Gavel,
  MessageSquare,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { t, locale } = useTranslation();
  const user = useUser();
  const profile = useProfile();
  const logoutMutation = useLogout();

  // Start automatic token refresh
  useTokenRefresh();

  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>(() => {
    // Initialize from localStorage or default values
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("dashboard-expanded-sections");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return {
            aiAssistant: false,
            caseManagement: false,
            contractsHub: false,
            complianceRisk: false,
            analyticsReports: false,
            adminPanel: false,
          };
        }
      }
    }
    return {
      aiAssistant: false,
      caseManagement: false,
      contractsHub: false,
      complianceRisk: false,
      analyticsReports: false,
      adminPanel: false,
    };
  });
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Mock data - replace with real data from your API
  const unreadNotifications = 3;
  const userSubscription = "Pro"; // Could be 'Basic', 'Pro', 'Enterprise'
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Save expanded sections to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(
      "dashboard-expanded-sections",
      JSON.stringify(expandedSections)
    );
  }, [expandedSections]);

  // Auto-expand sections based on current pathname
  useEffect(() => {
    const autoExpandSections = () => {
      const newExpandedSections = { ...expandedSections };

      // Check which section should be expanded based on current pathname
      if (
        pathname.startsWith("/dashboard/legal-assistant") ||
        pathname.startsWith("/dashboard/ai-analysis")
      ) {
        newExpandedSections.aiAssistant = true;
      }

      if (
        pathname.startsWith("/dashboard/cases") ||
        pathname.startsWith("/dashboard/class-actions")
      ) {
        newExpandedSections.caseManagement = true;
      }

      if (
        pathname.startsWith("/dashboard/templates") ||
        pathname.startsWith("/dashboard/contracts") ||
        pathname.startsWith("/dashboard/smart-editor")
      ) {
        newExpandedSections.contractsHub = true;
      }

      if (
        pathname.startsWith("/dashboard/compliance") ||
        pathname.startsWith("/dashboard/ip-protection") ||
        pathname.startsWith("/dashboard/fraud-detection")
      ) {
        newExpandedSections.complianceRisk = true;
      }

      if (
        pathname.startsWith("/dashboard/compliance-score") ||
        pathname.startsWith("/dashboard/reports")
      ) {
        newExpandedSections.analyticsReports = true;
      }

      // Auto-expand admin panel if on admin routes
      if (pathname.startsWith('/dashboard/admin')) {
        newExpandedSections.adminPanel = true;
      }

      // Only update if there are changes
      const hasChanges = Object.keys(newExpandedSections).some(
        (key) => newExpandedSections[key] !== expandedSections[key]
      );

      if (hasChanges) {
        setExpandedSections(newExpandedSections);
      }
    };

    autoExpandSections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Get user role to determine admin navigation
  const userRole = user?.role || "user";
  const isAdmin = userRole === "super_admin";

  const navigation = [
    {
      name: t("dashboard.navigation.dashboard"),
      href: "/dashboard",
      icon: Home,
      type: "single",
    },
    // AI Assistant Section
    {
      name: t("dashboard.navigation.aiAssistant"),
      icon: Brain,
      type: "section",
      key: "aiAssistant",
      subItems: [
        {
          name: t("dashboard.navigation.legalAssistant"),
          href: "/dashboard/legal-assistant",
          icon: MessageSquare,
        },
        {
          name: t("dashboard.navigation.aiCaseAnalysis"),
          href: "/dashboard/ai-analysis",
          icon: Brain,
        },
      ],
    },
    // Admin-only navigation
    ...(isAdmin
      ? [
          {
            name: t("dashboard.navigation.adminPanel"),
            icon: Settings,
            type: "section",
            key: "adminPanel",
            subItems: [
              {
                name: t("dashboard.navigation.adminDashboard"),
                href: "/dashboard/admin",
                icon: BarChart3,
              },
              {
                name: t("dashboard.navigation.caseKnowledge"),
                href: "/dashboard/admin/upload-case",
                icon: Upload,
              },
              {
                name: t("dashboard.navigation.documentManagement"),
                href: "/dashboard/admin/documents",
                icon: FileText,
              },
              {
                name: t("dashboard.navigation.modelTraining"),
                href: "/dashboard/admin/training",
                icon: Brain,
              },
              {
                name: t("dashboard.navigation.lawSourceList"),
                href: "/dashboard/admin/source-list",
                icon: Gavel,
              },
            ],
          },
        ]
      : []),
    {
      name: t("dashboard.navigation.caseManagement"),
      icon: Scale,
      type: "section",
      key: "caseManagement",
      subItems: [
        {
          name: t("dashboard.navigation.cases"),
          href: "/dashboard/cases",
          icon: FolderOpen,
        },
        {
          name: t("dashboard.navigation.classActions"),
          href: "/dashboard/class-actions",
          icon: Users2,
        },
      ],
    },
    {
      name: t("dashboard.navigation.contractsHub"),
      icon: FileText,
      href: "/dashboard",
      type: "section",
      key: "contractsHub",
      subItems: [
        {
          name: t("dashboard.navigation.templatesLibrary"),
          href: "/dashboard/templates",
          icon: Library,
        },
        {
          name: t("dashboard.navigation.myContracts"),
          href: "/dashboard/contracts",
          icon: FileCheck,
        },
        {
          name: t("dashboard.navigation.smartEditor"),
          href: "/dashboard/smart-editor",
          icon: Edit3,
        },
      ],
    },
    {
      name: t("dashboard.navigation.complianceRisk"),
      icon: Shield,
      type: "section",
      href: "/dashboard",
      key: "complianceRisk",
      subItems: [
        {
          name: t("dashboard.navigation.complianceManagement"),
          href: "/dashboard/compliance",
          icon: ShieldCheck,
        },
        {
          name: t("dashboard.navigation.ipCopyrightProtection"),
          href: "/dashboard/ip-protection",
          icon: Copyright,
        },
        {
          name: t("dashboard.navigation.fraudDetection"),
          href: "/dashboard/fraud-detection",
          icon: AlertTriangle,
        },
      ],
    },
    {
      name: t("dashboard.navigation.analyticsReports"),
      icon: BarChart3,
      type: "section",
      href: "/dashboard",
      key: "analyticsReports",
      subItems: [
        {
          name: t("dashboard.navigation.complianceScoreDashboard"),
          href: "/dashboard/compliance-score",
          icon: TrendingUp,
        },
        {
          name: t("dashboard.navigation.performanceReports"),
          href: "/dashboard/reports",
          icon: BarChart3,
        },
      ],
    },
    {
      name: t("dashboard.navigation.integrations"),
      href: "/dashboard/integrations",
      icon: Plug,
      type: "single",
    },
  ];

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const getSubscriptionBadge = (subscription: string) => {
    switch (subscription) {
      case "Enterprise":
        return {
          icon: Shield,
          color: "bg-purple-100 text-purple-800",
          iconColor: "text-purple-600",
        };
      case "Pro":
        return {
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800",
          iconColor: "text-yellow-600",
        };
      default:
        return {
          icon: User,
          color: "bg-gray-100 text-gray-800",
          iconColor: "text-gray-600",
        };
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log("Searching for:", searchQuery);
  };

  const isRTL = locale === "ar";
  return (
    <AuthGuard>
      <div
        className={`min-h-screen md:m-4 ${isRTL ? "rtl" : "ltr"}`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-transparent bg-opacity-75 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed shadow-sm inset-y-0 z-50 w-64 rounded-2xl m-md-4 bg-neutral-50 transform transition-transform duration-300  slow ease-in-out lg:translate-x-0 flex flex-col ${
            isRTL
              ? `right-0 ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`
              : `left-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-center px-6 pt-3 border-gray-200 md:h-20 flex-shrink-0">
            <Link href="/dashboard" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Legatoo Logo"
                width={150}
                height={40}
                className=""
              />
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  if (item.type === "single") {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        (pathname.startsWith(item.href + "/") ||
                          pathname.startsWith(item.href + "?") ||
                          pathname.startsWith(item.href + "#")));
                    return (
                      <Link
                        key={item.name}
                        href={item?.href || "#"}
                        className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors group ${
                          isActive
                            ? "bg-primary text-white"
                            : "text-gray-700 hover:bg-primary hover:text-white"
                        }`}
                      >
                        <Icon
                          className={`${isRTL ? "ml-3" : "mr-3"} h-5 w-5 ${
                            isActive ? "text-white" : "group-hover:text-white"
                          }`}
                        />
                        {item.name}
                      </Link>
                    );
                  }

                  if (item.type === "section") {
                    const isExpanded = expandedSections[item.key!];
                    return (
                      <div key={item.name}>
                        <button
                          onClick={() => toggleSection(item.key!)}
                          className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-primary hover:text-white transition-colors group"
                        >
                          <div className="flex items-center">
                            <Icon
                              className={`${
                                isRTL ? "ml-3" : "mr-3"
                              } h-5 w-5 group-hover:text-white`}
                            />
                            {item.name}
                          </div>
                          {React.createElement(ChevronRight, {
                            className: `h-4 w-4 transition-transform duration-200 group-hover:text-white ${
                              isExpanded
                                ? isRTL
                                  ? "-rotate-90"
                                  : "rotate-90"
                                : ""
                            }`,
                            style: isRTL ? { transform: "scaleX(-1)" } : {},
                          })}
                        </button>

                        {isExpanded && (
                          <div
                            className={`${
                              isRTL ? "mr-4" : "ml-4"
                            } mt-1 space-y-1`}
                          >
                            {item.subItems?.map((subItem) => {
                              const SubIcon = subItem.icon;
                              const isSubItemActive =
                                pathname === subItem.href ||
                                (subItem.href !== "/dashboard/admin" && 
                                 (pathname.startsWith(subItem.href + "/") ||
                                  pathname.startsWith(subItem.href + "?") ||
                                  pathname.startsWith(subItem.href + "#")));
                              return (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className={`flex items-center px-4 py-2 text-sm rounded-lg transition-colors group ${
                                    isSubItemActive
                                      ? "bg-primary text-white"
                                      : "text-gray-600 hover:bg-primary hover:text-white"
                                  }`}
                                >
                                  <SubIcon
                                    className={`${
                                      isRTL ? "ml-3" : "mr-3"
                                    } h-4 w-4 ${
                                      isSubItemActive
                                        ? "text-white"
                                        : "group-hover:text-white"
                                    }`}
                                  />
                                  {subItem.name}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return null;
                })}
              </div>
            </div>

            {/* Logout Button at Bottom */}
            <div className="flex-shrink-0 p-4   border-gray-200">
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3 text-sm font-medium !text-gray-700 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors group"
              >
                <LogOut
                  className={`${
                    isRTL ? "ml-3" : "mr-3"
                  } h-5 w-5 group-hover:text-red-600`}
                />
                {t("dashboard.header.logOut")}
              </button>
            </div>
          </nav>
        </div>

        {/* Main content */}
        <div
          className={`min-h-screen ms-md-4 flex flex-col ${
            isRTL ? "lg:pr-64" : "lg:pl-64"
          }`}
        >
          {/* Top header */}
          <header className="sticky shadow-sm top-0 z-40 bg-neutral-50 rounded-2xl py-2 md:h-20 border-gray-200">
            <div
              className={`flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 ${
                isRTL ? " w-full   " : ""
              }`}
            >
              <div
                className={`flex items-center flex-1 ${
                  isRTL ? "flex-row-r everse" : ""
                }`}
              >
                <button
                  onClick={() => setSidebarOpen(true)}
                  className={`lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 ${
                    isRTL ? "ml-2" : "mr-2"
                  }`}
                >
                  <Menu className="h-6 w-6" />
                </button>

                {/* Unified Search Bar */}
                <div className="flex-1  hidden md:block max-w-2xl">
                  <form onSubmit={handleSearch} className="relative">
                    <div
                      className={`absolute inset-y-0 flex items-center pointer-events-none ${
                        isRTL ? "right-0 pr-3" : "left-0 pl-3"
                      }`}
                    >
                      <Search className="h-5 w-5 text-primary" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t("dashboard.header.searchPlaceholder")}
                      className={`block w-full py-3 border !border-primary rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm ${
                        isRTL ? "pr-10 pl-3 !text-right" : "pl-10 pr-3 text-left"
                      }`}
                      dir={isRTL ? "rtl" : "ltr"}
                    />
                  </form>
                </div>
              </div>

              <div
                className={`flex items-center ${
                  isRTL ? "space-x-reverse space-x-4 ml-4" : "space-x-4 mr-4"
                }`}
              >
                {/* Notifications with Badge */}
                <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Bell className="h-5 text-primary w-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                      {unreadNotifications > 9 ? "9+" : unreadNotifications}
                    </span>
                  )}
                </button>

                {/* Language Toggle Dropdown */}
                <LanguageToggle />

                {/* User Profile Area */}
                <div
                  className="relative   !border-primary rounded-lg "
                  ref={userMenuRef}
                >
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {/* User Profile Picture */}
                    <div className=" bg-primary rounded-full flex items-center justify-center relative">
                      {/* <span className="text-white font-semibold text-sm">
                        {profile?.first_name?.[0] ||
                          user?.email?.[0]?.toUpperCase()}
                        {profile?.last_name?.[0] || ""}
                      </span> */}
                      <Image src="/photo.jpeg" alt="Profile" width={60} height={60} className=" w-10 h-10  rounded-full" />
                      {/* Subscription Badge */}
                      <div
                        className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
                          getSubscriptionBadge(userSubscription).color
                        }`}
                      >
                        {React.createElement(
                          getSubscriptionBadge(userSubscription).icon,
                          {
                            className: `h-3 w-3 ${
                              getSubscriptionBadge(userSubscription).iconColor
                            }`,
                          }
                        )}
                      </div>
                    </div>

                    {/* User Info */}
                   

                  </button>

                  {/* User Menu Dropdown */}
                  {userMenuOpen && (
                    <div
                      className={`absolute mt-2 w-56 bg-white rounded-lg shadow-lg border !border-primary py-1 z-50 ${
                        isRTL ? "left-0" : "right-0"
                      }`}
                    >
                      <div className="px-4 py-3 border-b !border-primary">
                        <p className="text-sm font-medium text-gray-900">
                          {profile?.first_name || user?.email}{" "}
                          {profile?.last_name || ""}
                        </p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                        <div className="mt-1">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              getSubscriptionBadge(userSubscription).color
                            }`}
                          >
                            {userSubscription} Plan
                          </span>
                        </div>
                      </div>

                      <Link
                        href="/dashboard/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User
                          className={`h-4 w-4 ${isRTL ? "ml-3" : "mr-3"}`}
                        />
                        {t("dashboard.header.profile")}
                      </Link>

                      <Link
                        href="/dashboard/settings"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings
                          className={`h-4 w-4 ${isRTL ? "ml-3" : "mr-3"}`}
                        />
                        {t("dashboard.header.accountSettings")}
                      </Link>

                      <Link
                        href="/dashboard/subscription"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-600 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Crown
                          className={`h-4 w-4 ${isRTL ? "ml-3" : "mr-3"}`}
                        />
                        {t("dashboard.header.manageSubscription")}
                      </Link>

                      <div className="border-t !border-primary my-1"></div>

                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          handleLogout();
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <LogOut
                          className={`h-4 w-4 ${isRTL ? "ml-3" : "mr-3"}`}
                        />
                        {t("dashboard.header.logOut")}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 ">
            <div className="py-4">
              <div className=" mx-auto px-4 p-4 sm:px-6 lg:px-8 rounded-2xl  shadow-sm bg-neutral-50">
                {children}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-neutral-100  rounded-2xl  border-gray-200 mt-auto">
            <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-5">
              {/* Bottom Section */}
              <div className="    border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
                    <p className="text-sm text-gray-500">
                      {t("dashboard.footer.copyright")}
                    </p>
                    <div className="flex space-x-6">
                      <Link
                        href="/privacy"
                        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {t("dashboard.footer.privacyPolicy")}
                      </Link>
                      <Link
                        href="/terms"
                        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {t("dashboard.footer.termsOfService")}
                      </Link>
                      <Link
                        href="/cookies"
                        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {t("dashboard.footer.cookiePolicy")}
                      </Link>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <p className="text-sm text-gray-500">
                      {t("dashboard.footer.version")} •{" "}
                      {t("dashboard.footer.lastUpdated")}
                      {new Date().toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </AuthGuard>
  );
}

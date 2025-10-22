"use client";

import React from "react";
import { DashboardLayout } from "@/components/dashboard";
import { useTranslation } from "@/hooks/useTranslation";
import { useUser } from "@/hooks/useAuth";
import {
  Upload,
  FileText,
  Brain,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

export default function AdminDashboard() {
  const { locale } = useTranslation();
  const isRTL = locale === "ar";
  const user = useUser();
  console.log("User data:", user);
  // Check if user is admin
  const isAdmin =  user?.role === 'super_admin';

  if (!isAdmin) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {isRTL ? "غير مصرح لك بالوصول" : "Access Denied"}
            </h2>
            <p className="text-gray-600">
              {isRTL ? "تحتاج إلى صلاحيات المدير للوصول إلى هذه الصفحة" : "You need admin privileges to access this page"}
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    {
      title: isRTL ? "إجمالي المستندات" : "Total Documents",
      value: "1,247",
      change: "+12%",
      changeType: "positive",
      icon: FileText,
    },
    {
      title: isRTL ? "المستخدمين النشطين" : "Active Users",
      value: "342",
      change: "+8%",
      changeType: "positive",
      icon: Users,
    },
    {
      title: isRTL ? "نموذج التدريب" : "Model Training",
      value: "85%",
      change: "+5%",
      changeType: "positive",
      icon: Brain,
    },
    {
      title: isRTL ? "معدل النجاح" : "Success Rate",
      value: "94%",
      change: "+2%",
      changeType: "positive",
      icon: TrendingUp,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "upload",
      message: isRTL ? "تم رفع عقد تجاري جديد" : "New commercial contract uploaded",
      time: "2 minutes ago",
      icon: Upload,
    },
    {
      id: 2,
      type: "training",
      message: isRTL ? "اكتمل تدريب النموذج على العقود العقارية" : "Model training completed for real estate contracts",
      time: "15 minutes ago",
      icon: CheckCircle,
    },
    {
      id: 3,
      type: "analysis",
      message: isRTL ? "تم تحليل 50 عقد بنجاح" : "Successfully analyzed 50 contracts",
      time: "1 hour ago",
      icon: FileText,
    },
    {
      id: 4,
      type: "user",
      message: isRTL ? "مستخدم جديد انضم للنظام" : "New user joined the system",
      time: "2 hours ago",
      icon: Users,
    },
  ];

  return (
    <DashboardLayout>
      <div className={`space-y-6 ${isRTL ? "!text-right" : "text-left"}`}>
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 ">
            {isRTL ? "لوحة تحكم المدير" : "Admin Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {isRTL ? "نظرة عامة على النظام وإدارة المستندات" : "System overview and document management"}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change} {isRTL ? "من الشهر الماضي" : "from last month"}
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {isRTL ? "الإجراءات السريعة" : "Quick Actions"}
            </h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <Upload className="h-5 w-5 text-primary mr-3" />
                  <span className="font-medium">{isRTL ? "رفع مستندات جديدة" : "Upload New Documents"}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <Brain className="h-5 w-5 text-primary mr-3" />
                  <span className="font-medium">{isRTL ? "بدء تدريب النموذج" : "Start Model Training"}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-primary mr-3" />
                  <span className="font-medium">{isRTL ? "إدارة المستندات" : "Manage Documents"}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {isRTL ? "النشاط الأخير" : "Recent Activity"}
            </h3>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Model Training Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {isRTL ? "حالة تدريب النموذج" : "Model Training Status"}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {isRTL ? "عقود تجارية" : "Commercial Contracts"}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm text-gray-600">85%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {isRTL ? "عقود عقارية" : "Real Estate Contracts"}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <span className="text-sm text-gray-600">72%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {isRTL ? "عقود عمل" : "Employment Contracts"}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '58%' }}></div>
                </div>
                <span className="text-sm text-gray-600">58%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

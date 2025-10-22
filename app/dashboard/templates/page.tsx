"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard";
import { useTranslation } from "@/hooks/useTranslation";
import { 
  Library, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit3,
  FileText,
  Calendar,
  Tag,
  Star,
  Copy
} from "lucide-react";

export default function TemplatesPage() {
  const { t, locale } = useTranslation();
  const isRTL = locale === 'ar';
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data - replace with real data from your API
  const templates = [
    {
      id: 1,
      title: "Employment Agreement Template",
      category: "Employment",
      description: "Standard employment agreement with customizable terms",
      lastModified: "2024-01-20",
      downloads: 245,
      rating: 4.8,
      tags: ["employment", "contract", "hr"],
      isFavorite: true,
      fileSize: "2.3 MB",
      format: "DOCX"
    },
    {
      id: 2,
      title: "Non-Disclosure Agreement (NDA)",
      category: "Confidentiality",
      description: "Comprehensive NDA template for business partnerships",
      lastModified: "2024-01-18",
      downloads: 189,
      rating: 4.6,
      tags: ["nda", "confidentiality", "business"],
      isFavorite: false,
      fileSize: "1.8 MB",
      format: "PDF"
    },
    {
      id: 3,
      title: "Service Level Agreement",
      category: "Service",
      description: "SLA template for IT services and support agreements",
      lastModified: "2024-01-15",
      downloads: 156,
      rating: 4.7,
      tags: ["sla", "service", "it"],
      isFavorite: true,
      fileSize: "3.1 MB",
      format: "DOCX"
    },
    {
      id: 4,
      title: "Purchase Agreement Template",
      category: "Commercial",
      description: "Standard purchase agreement for goods and services",
      lastModified: "2024-01-12",
      downloads: 98,
      rating: 4.4,
      tags: ["purchase", "commercial", "goods"],
      isFavorite: false,
      fileSize: "2.7 MB",
      format: "DOCX"
    }
  ];

  const categories = [
    { id: 'all', name: isRTL ? 'الكل' : 'All', count: templates.length },
    { id: 'Employment', name: isRTL ? 'التوظيف' : 'Employment', count: templates.filter(t => t.category === 'Employment').length },
    { id: 'Confidentiality', name: isRTL ? 'السرية' : 'Confidentiality', count: templates.filter(t => t.category === 'Confidentiality').length },
    { id: 'Service', name: isRTL ? 'الخدمات' : 'Service', count: templates.filter(t => t.category === 'Service').length },
    { id: 'Commercial', name: isRTL ? 'التجارية' : 'Commercial', count: templates.filter(t => t.category === 'Commercial').length }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Employment':
        return 'bg-blue-100 text-blue-800';
      case 'Confidentiality':
        return 'bg-purple-100 text-purple-800';
      case 'Service':
        return 'bg-green-100 text-green-800';
      case 'Commercial':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  return (
    <DashboardLayout>
      <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
        {/* Header */}
        <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isRTL ? 'مكتبة القوالب' : 'Templates Library'}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {isRTL ? 'مجموعة شاملة من قوالب العقود القانونية' : 'Comprehensive collection of legal contract templates'}
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إضافة قالب جديد' : 'Add New Template'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0">
                  <Library className="h-8 w-8 text-blue-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? 'mr-5 ml-0' : ''}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? 'إجمالي القوالب' : 'Total Templates'}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">156</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0">
                  <Download className="h-8 w-8 text-green-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? 'mr-5 ml-0' : ''}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? 'إجمالي التحميلات' : 'Total Downloads'}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">2,847</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0">
                  <Star className="h-8 w-8 text-yellow-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? 'mr-5 ml-0' : ''}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? 'متوسط التقييم' : 'Average Rating'}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">4.6</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0">
                  <Tag className="h-8 w-8 text-purple-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? 'mr-5 ml-0' : ''}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? 'الفئات المتاحة' : 'Available Categories'}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">12</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {isRTL ? 'الفئات' : 'Categories'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  selectedCategory === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className={`flex flex-col sm:flex-row gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <div className="flex-1">
              <div className="relative">
                <div className={`absolute inset-y-0 flex items-center pointer-events-none ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'}`}>
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder={isRTL ? "البحث في القوالب..." : "Search templates..."}
                  className={`block w-full ${isRTL ? 'pr-10 pl-3 text-right' : 'pl-10 pr-3 text-left'}  border !border-primary rounded-md py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary`}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="inline-flex items-center px-3 py-2 border !border-primary shadow-sm text-sm leading-4 font-medium rounded-md text-primary bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                <Filter className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {isRTL ? 'تصفية' : 'Filter'}
              </button>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className={`ml-3 ${isRTL ? 'mr-3 ml-0 text-right' : 'text-left'}`}>
                        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                          {template.title}
                        </h3>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${getCategoryColor(template.category)}`}>
                          {template.category}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-gray-500 line-clamp-2">
                      {template.description}
                    </p>
                  </div>
                  <button className={`ml-2 ${isRTL ? 'mr-2 ml-0' : ''}`}>
                    <Star className={`h-5 w-5 ${template.isFavorite ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4" />
                    <span className={`${isRTL ? 'mr-1' : 'ml-1'}`}>
                      {new Date(template.lastModified).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Download className="h-4 w-4" />
                    <span className={`${isRTL ? 'mr-1' : 'ml-1'}`}>
                      {template.downloads}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className={`text-sm text-gray-600 ${isRTL ? 'mr-1' : 'ml-1'}`}>
                      {template.rating}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {template.fileSize} • {template.format}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {template.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      {tag}
                    </span>
                  ))}
                  {template.tags.length > 3 && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      +{template.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {isRTL ? 'عرض' : 'Preview'}
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    <Copy className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {isRTL ? 'استخدام' : 'Use'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Templates */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            {isRTL ? 'القوالب الأكثر شعبية' : 'Most Popular Templates'}
          </h3>
          <div className="space-y-3">
            {templates
              .sort((a, b) => b.downloads - a.downloads)
              .slice(0, 5)
              .map((template, index) => (
                <div key={template.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {index + 1}
                    </div>
                    <div className={`ml-3 ${isRTL ? 'mr-3 ml-0 text-right' : 'text-left'}`}>
                      <div className="text-sm font-medium text-gray-900">
                        {template.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {template.downloads} {isRTL ? 'تحميل' : 'downloads'} • {template.rating} ⭐
                      </div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(template.category)}`}>
                    {template.category}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


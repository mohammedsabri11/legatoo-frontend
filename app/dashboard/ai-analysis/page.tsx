"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard";
import { useTranslation } from "@/hooks/useTranslation";
import { Tabs, CaseTabs, Modal } from "@/components/ui";
import {
  Brain,
  Upload,
  FileText,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Plus, 
  FolderOpen,
} from "lucide-react";

export default function AIAnalysisPage() {
  const { locale } = useTranslation();
  const isRTL = locale === "ar";
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"analysis" | "management">(
    "analysis"
  );

  // Mock data - replace with real data from your API
  const analysisResults = [
    {
      id: 1,
      fileName: "Contract_ABC_Corp.pdf",
      uploadedAt: "2024-01-20",
      status: "completed",
      riskScore: 25,
      keyFindings: [
        "Unusual termination clause detected",
        "Missing force majeure provision",
        "Payment terms may favor one party",
      ],
      recommendations: [
        "Review termination conditions",
        "Add force majeure clause",
        "Balance payment terms",
      ],
    },
    {
      id: 2,
      fileName: "Employment_Agreement_XYZ.pdf",
      uploadedAt: "2024-01-18",
      status: "processing",
      riskScore: 45,
      keyFindings: [],
      recommendations: [],
    },
    {
      id: 3,
      fileName: "NDA_Tech_Innovations.pdf",
      uploadedAt: "2024-01-15",
      status: "completed",
      riskScore: 15,
      keyFindings: [
        "Standard confidentiality terms",
        "Appropriate duration specified",
        "Clear breach definitions",
      ],
      recommendations: [
        "Consider adding penalty clauses",
        "Review geographic scope",
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRiskColor = (score: number) => {
    if (score <= 25) return "text-green-600";
    if (score <= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getRiskLabel = (score: number) => {
    if (score <= 25) return isRTL ? "منخفض" : "Low";
    if (score <= 50) return isRTL ? "متوسط" : "Medium";
    return isRTL ? "عالي" : "High";
  };

  const handleOpenModal = (type: "analysis" | "management") => {
    setModalType(type);
    setIsModalOpen(true);
  };

  interface UploadedFile {
    id: string;
    file: File;
    status: "pending" | "uploading" | "completed" | "error";
    progress?: number;
  }

  interface LegalAnalysisData {
    analysisType: "case-analysis" | "contract-review" | "";
    jurisdiction: string;
    lawsuitType: string;
    resultSeeking: string;
    opposingParty: string;
    files: UploadedFile[];
  }

  const handleModalSubmit = (data: LegalAnalysisData) => {
    console.log("Modal submitted:", data);
    // Here you would handle the submission
    // For now, just set the selected file
    if (data.files.length > 0) {
      setSelectedFile(data.files[0].file);
    }
    // You can also process the form data here
    console.log("Analysis Type:", data.analysisType);
    console.log("Jurisdiction:", data.jurisdiction);
    console.log("Lawsuit Type:", data.lawsuitType);
    console.log("Result Seeking:", data.resultSeeking);
    console.log("Opposing Party:", data.opposingParty);
    console.log("Files:", data.files);
  };

  // Case Analysis Tab Content
  const CaseAnalysisContent = () => (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <div
          className={`flex items-center justify-between mb-4 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {isRTL ? "رفع مستند للتحليل" : "Upload Document for Analysis"}
          </h3>
          <button
            onClick={() => handleOpenModal("analysis")}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90  ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <Plus className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "رفع مستند جديد" : "Upload New Document"}
          </button>
        </div>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <span className="mt-2 block text-sm font-medium text-gray-900">
              {isRTL
                ? "انقر على الزر أعلاه لرفع ملف للتحليل"
                : "Click the button above to upload a file for analysis"}
            </span>
            <span className="mt-1 block text-sm text-gray-500">
              {isRTL
                ? "PDF, DOC, DOCX (حتى 10 ميجابايت)"
                : "PDF, DOC, DOCX (up to 10MB)"}
            </span> 
          </div>
        </div>
      </div>

      {/* AI Assistant Banner */}
      {selectedFile && (
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 rounded-xl shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-indigo-700/90"></div>
          <div className="relative px-8 py-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-3">
                <Brain className="h-8 w-8 text-white animate-pulse mr-3" />
                <h3 className="text-2xl font-bold !text-white">
                  {isRTL ? "مساعد الذكاء الاصطناعي" : "AI Assistant"}
                </h3>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg w-[40%] mx-auto px-6 py-4 mb-4">
                <p className="text-white font-semibold text-lg">
                  {selectedFile.name}
                </p>
                <p className="text-purple-100 text-sm mt-1">
                  {isRTL
                    ? "مستندك جاهز للتحليل المتقدم"
                    : "Your document is ready for advanced analysis"}
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div
                className={`flex-1 ${
                  isRTL ? "text-right" : "text-left"
                } mb-4 lg:mb-0`}
              >
                <p className="text-purple-100 text-sm lg:text-base max-w-2xl">
                  {isRTL
                    ? "احصل على مساعدة فورية من مساعد الذكاء الاصطناعي المتقدم لتحليل أعمق وتوصيات مخصصة لمستندك القانوني"
                    : "Get instant assistance from our advanced AI assistant for deeper analysis and personalized recommendations for your legal document"}
                </p>
                <div className="flex items-center mt-3 space-x-4">
                  <div className="flex items-center text-purple-200">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      {isRTL ? "تحليل متقدم" : "Advanced Analysis"}
                    </span>
                  </div>
                  <div className="flex items-center text-purple-200">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      {isRTL ? "توصيات مخصصة" : "Custom Recommendations"}
                    </span>
                  </div>
                  <div className="flex items-center text-purple-200">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      {isRTL ? "دعم فوري" : "Instant Support"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                <button className="group relative inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-purple-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-all duration-200 transform hover:scale-105 shadow-lg animate-pulse">
                  <Brain className="h-6 w-6 mr-3 text-purple-600 group-hover:animate-pulse" />
                  <span>
                    {isRTL
                      ? `احصل على المساعدة لحالتك`
                      : `Get Assistance for your case`}
                  </span>
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-ping"></div>
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full"></div>
                </button>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
        </div>
      )}

      {/* Analysis Results */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            {isRTL ? "نتائج التحليل الحديثة" : "Recent Analysis Results"}
          </h3>
          <div className="space-y-4">
            {analysisResults.map((result) => (
              <div
                key={result.id}
                className="shadow-md border-gray-200 rounded-lg p-4"
              >
                <div
                  className={`flex items-center justify-between ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-purple-600" />
                      </div>
                    </div>
                    <div
                      className={`ml-4 ${
                        isRTL ? "mr-4 ml-0 text-right" : "text-left"
                      }`}
                    >
                      <div className="text-sm font-medium text-gray-900">
                        {result.fileName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(result.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        result.status
                      )}`}
                    >
                      {result.status === "completed"
                        ? isRTL
                          ? "مكتمل"
                          : "Completed"
                        : result.status === "processing"
                        ? isRTL
                          ? "قيد المعالجة"
                          : "Processing"
                        : result.status === "failed"
                        ? isRTL
                          ? "فشل"
                          : "Failed"
                        : result.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {result.status === "completed" && (
                  <div className="mt-4 space-y-4">
                    {/* Risk Score */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">
                        {isRTL ? "درجة المخاطر:" : "Risk Score:"}
                      </span>
                      <div className="flex items-center">
                        <span
                          className={`text-lg font-bold ${getRiskColor(
                            result.riskScore
                          )}`}
                        >
                          {result.riskScore}%
                        </span>
                        <span
                          className={`ml-2 text-sm ${getRiskColor(
                            result.riskScore
                          )}`}
                        >
                          ({getRiskLabel(result.riskScore)})
                        </span>
                      </div>
                    </div>

                    {/* Key Findings */}
                    {result.keyFindings.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                          {isRTL ? "النتائج الرئيسية:" : "Key Findings:"}
                        </h4>
                        <ul className="space-y-1">
                          {result.keyFindings.map((finding, index) => (
                            <li key={index} className="flex items-start">
                              <AlertTriangle
                                className={`h-4 w-4 text-yellow-500 mt-0.5 ${
                                  isRTL ? "ml-2" : "mr-2"
                                }`}
                              />
                              <span className="text-sm text-gray-600">
                                {finding}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Recommendations */}
                    {result.recommendations.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                          {isRTL ? "التوصيات:" : "Recommendations:"}
                        </h4>
                        <ul className="space-y-1">
                          {result.recommendations.map(
                            (recommendation, index) => (
                              <li key={index} className="flex items-start">
                                <CheckCircle
                                  className={`h-4 w-4 text-green-500 mt-0.5 ${
                                    isRTL ? "ml-2" : "mr-2"
                                  }`}
                                />
                                <span className="text-sm text-gray-600">
                                  {recommendation}
                                </span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Case Management Tab Content
  const CaseManagementContent = () => (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <div
          className={`flex items-center justify-between mb-4 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {isRTL
              ? "رفع مستند لإدارة القضية"
              : "Upload Document for Case Management"}
          </h3>
          <button
            onClick={() => handleOpenModal("management")}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white  bg-primary hover:bg-primary/90   ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <Plus className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "رفع مستند جديد" : "Upload New Document"}
          </button>
        </div>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FolderOpen className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <span className="mt-2 block text-sm font-medium text-gray-900">
              {isRTL
                ? "انقر على الزر أعلاه لرفع ملف لإدارة القضية"
                : "Click the button above to upload a file for case management"}
            </span>
            <span className="mt-1 block text-sm text-gray-500">
              {isRTL
                ? "PDF, DOC, DOCX (حتى 10 ميجابايت)"
                : "PDF, DOC, DOCX (up to 10MB)"}
            </span>
          </div>
        </div>
      </div>

      {/* Case Management Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  {isRTL ? "تتبع التقدم" : "Progress Tracking"}
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isRTL ? "مراقبة حالة القضايا" : "Monitor case status"}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  {isRTL ? "إدارة المواعيد" : "Deadline Management"}
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isRTL ? "تتبع المواعيد النهائية" : "Track deadlines"}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
            <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  {isRTL ? "إدارة المستندات" : "Document Management"}
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isRTL ? "تنظيم الملفات" : "Organize files"}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Cases */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            {isRTL ? "القضايا الحديثة" : "Recent Cases"}
          </h3>
          <div className="space-y-4">
            {analysisResults.map((result) => (
              <div
                key={result.id}
                className="shadow-md border-gray-200 rounded-lg p-4"
              >
                <div
                  className={`flex items-center justify-between ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <FolderOpen className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <div
                      className={`ml-4 ${
                        isRTL ? "mr-4 ml-0 text-right" : "text-left"
                      }`}
                    >
                      <div className="text-sm font-medium text-gray-900">
                        {result.fileName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(result.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        result.status
                      )}`}
                    >
                      {result.status === "completed"
                        ? isRTL
                          ? "مكتمل"
                          : "Completed"
                        : result.status === "processing"
                        ? isRTL
                          ? "قيد المعالجة"
                          : "Processing"
                        : result.status === "failed"
                        ? isRTL
                          ? "فشل"
                          : "Failed"
                        : result.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    {
      ...CaseTabs.analysis,
      content: <CaseAnalysisContent />,
    },
    {
      ...CaseTabs.management,
      content: <CaseManagementContent />,
    },
  ];

  return (
    <DashboardLayout>
      <div className={`space-y-6 ${isRTL ? "text-right" : "text-left"}`}>
        {/* Header */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center sm:justify-between ${
            isRTL ? "sm:flex-row-reverse" : ""
          }`}
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isRTL ? "تحليل وإدارة القضايا" : "Case Analysis & Management"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {isRTL
                ? "تحليل وإدارة المستندات القانونية باستخدام الذكاء الاصطناعي"
                : "Analyze and manage legal documents using artificial intelligence"}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div
                className={`flex items-center ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? "إجمالي التحليلات" : "Total Analyses"}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">156</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div
                className={`flex items-center ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? "تحليلات مكتملة" : "Completed"}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">142</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div
                className={`flex items-center ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? "قيد المعالجة" : "Processing"}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">8</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div
                className={`flex items-center ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <div className={`ml-5 w-0 flex-1 ${isRTL ? "mr-5 ml-0" : ""}`}>
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {isRTL ? "متوسط دقة التحليل" : "Avg. Accuracy"}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">94.2%</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs tabs={tabs} isRTL={isRTL} defaultTab="analysis" />

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={
            modalType === "analysis"
              ? isRTL
                ? "تحليل القضية"
                : "Case Analysis"
              : isRTL
              ? "إدارة القضية"
              : "Case Management"
          }
          onSubmit={handleModalSubmit}
          isRTL={isRTL}
          type={modalType}
        />
      </div>
    </DashboardLayout>
  );
}

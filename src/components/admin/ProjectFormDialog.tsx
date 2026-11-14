import { useState, useEffect } from "react";
import {
  X,
  Upload,
  Plus,
  Trash2,
  ExternalLink,
  Sparkles,
  Image as ImageIcon,
  Check,
  AlertCircle,
} from "lucide-react";
import type { Project, Category } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ProjectFormDialogProps {
  project?: Project | null;
  categories: Category[];
  isOpen: boolean;
  onClose: () => void;
  onSaved: (saved: Project) => void;
}

export function ProjectFormDialog({
  project,
  categories,
  isOpen,
  onClose,
  onSaved,
}: ProjectFormDialogProps) {
  const { lang } = useLang();
  const [activeLangTab, setActiveLangTab] = useState<"en" | "ar">("en");
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [nameEn, setNameEn] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("travel");
  const [status, setStatus] = useState<"published" | "draft">("published");
  const [featured, setFeatured] = useState(false);
  const [orderIndex, setOrderIndex] = useState(0);

  const [taglineEn, setTaglineEn] = useState("");
  const [taglineAr, setTaglineAr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descAr, setDescAr] = useState("");
  const [roleEn, setRoleEn] = useState("");
  const [roleAr, setRoleAr] = useState("");
  const [problemEn, setProblemEn] = useState("");
  const [problemAr, setProblemAr] = useState("");
  const [solutionEn, setSolutionEn] = useState("");
  const [solutionAr, setSolutionAr] = useState("");

  const [featuresEn, setFeaturesEn] = useState<string[]>([]);
  const [featuresAr, setFeaturesAr] = useState<string[]>([]);
  const [newFeatureEn, setNewFeatureEn] = useState("");
  const [newFeatureAr, setNewFeatureAr] = useState("");

  const [techList, setTechList] = useState<string[]>([]);
  const [newTech, setNewTech] = useState("");

  const [demo, setDemo] = useState("");
  const [github, setGithub] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [image, setImage] = useState("");
  const [gallery, setGallery] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");

  // Populate form on project change
  useEffect(() => {
    if (project) {
      setNameEn(project.name.en || "");
      setNameAr(project.name.ar || "");
      setSlug(project.slug || project.id);
      setCategory(project.category || "travel");
      setStatus(project.status || "published");
      setFeatured(Boolean(project.featured));
      setOrderIndex(project.orderIndex ?? 0);

      setTaglineEn(project.tagline?.en || "");
      setTaglineAr(project.tagline?.ar || "");
      setDescEn(project.description?.en || "");
      setDescAr(project.description?.ar || "");
      setRoleEn(project.role?.en || "");
      setRoleAr(project.role?.ar || "");
      setProblemEn(project.problem?.en || "");
      setProblemAr(project.problem?.ar || "");
      setSolutionEn(project.solution?.en || "");
      setSolutionAr(project.solution?.ar || "");

      setFeaturesEn(project.features?.en || []);
      setFeaturesAr(project.features?.ar || []);
      setTechList(project.tech || []);
      setDemo(project.demo || "");
      setGithub(project.github || "");
      setVideoUrl(project.videoUrl || "");
      setImage(project.image || "");
      setGallery(project.gallery || []);
    } else {
      // Defaults for brand new project
      setNameEn("");
      setNameAr("");
      setSlug("");
      setCategory("travel");
      setStatus("published");
      setFeatured(false);
      setOrderIndex(0);
      setTaglineEn("");
      setTaglineAr("");
      setDescEn("");
      setDescAr("");
      setRoleEn("");
      setRoleAr("");
      setProblemEn("");
      setProblemAr("");
      setSolutionEn("");
      setSolutionAr("");
      setFeaturesEn([]);
      setFeaturesAr([]);
      setTechList(["HTML5", "Tailwind CSS", "JavaScript"]);
      setDemo("");
      setGithub("https://github.com/mohmed-ahmed-dev");
      setVideoUrl("");
      setImage("/images/projects/travpro.jpg");
      setGallery([]);
    }
    setErrorMessage(null);
  }, [project, isOpen]);

  if (!isOpen) return null;

  // Auto slug generation from EN name
  const handleNameEnChange = (val: string) => {
    setNameEn(val);
    if (!project) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      );
    }
  };

  // Image file upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (PNG, JPG, WebP).");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage("Image file size must be less than 8MB.");
      return;
    }

    try {
      setUploadingImage(true);
      setErrorMessage(null);
      const url = await DataRepository.uploadImage(file);
      setImage(url);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  // Add feature helper
  const addFeature = () => {
    if (activeLangTab === "en" && newFeatureEn.trim()) {
      setFeaturesEn([...featuresEn, newFeatureEn.trim()]);
      setNewFeatureEn("");
    } else if (activeLangTab === "ar" && newFeatureAr.trim()) {
      setFeaturesAr([...featuresAr, newFeatureAr.trim()]);
      setNewFeatureAr("");
    }
  };

  const removeFeature = (idx: number) => {
    if (activeLangTab === "en") {
      setFeaturesEn(featuresEn.filter((_, i) => i !== idx));
    } else {
      setFeaturesAr(featuresAr.filter((_, i) => i !== idx));
    }
  };

  // Tech chip handlers
  const addTech = () => {
    if (newTech.trim() && !techList.includes(newTech.trim())) {
      setTechList([...techList, newTech.trim()]);
      setNewTech("");
    }
  };

  const removeTech = (item: string) => {
    setTechList(techList.filter((t) => t !== item));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn.trim() || !nameAr.trim()) {
      setErrorMessage("Please provide project names in both English and Arabic.");
      return;
    }
    if (!slug.trim()) {
      setErrorMessage("Please enter a URL slug.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage(null);

      const payload: Partial<Project> & { name: { en: string; ar: string } } = {
        id: project?.id || slug,
        slug: slug.trim().toLowerCase(),
        name: { en: nameEn.trim(), ar: nameAr.trim() },
        category,
        status,
        featured,
        orderIndex,
        tagline: { en: taglineEn.trim(), ar: taglineAr.trim() },
        description: { en: descEn.trim(), ar: descAr.trim() },
        role: { en: roleEn.trim(), ar: roleAr.trim() },
        problem: { en: problemEn.trim(), ar: problemAr.trim() },
        solution: { en: solutionEn.trim(), ar: solutionAr.trim() },
        features: { en: featuresEn, ar: featuresAr },
        tech: techList,
        demo: demo.trim() || "#",
        github: github.trim(),
        videoUrl: videoUrl.trim(),
        image: image.trim() || "/images/projects/travpro.jpg",
        gallery,
      };

      const saved = await DataRepository.saveProject(payload);
      onSaved(saved);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to save project.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-3 sm:p-6 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-2xl my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/80 pb-4 shrink-0">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              {project ? (lang === "ar" ? "تعديل المشروع" : "Edit Project") : (lang === "ar" ? "إضافة مشروع جديد" : "Create New Project")}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              {lang === "ar" ? "أدخل كافة تفاصيل المشروع باللغتين العربية والإنجليزية" : "Fill out bilingual details, media, tech stack, and links."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {errorMessage && (
          <div className="my-3 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2 shrink-0">
            <AlertCircle className="size-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body (Scrollable) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto py-4 space-y-6 pe-2">
          {/* Top row settings: Category, Status, Featured, Order */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-xl border border-border/80 bg-background/50">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              >
                {categories
                  .filter((c) => c.id !== "all")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label.en} ({c.label.ar})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground block mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "published" | "draft")}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground block mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={orderIndex}
                onChange={(e) => setOrderIndex(Number(e.target.value))}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="featured"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="size-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="featured" className="text-sm font-medium text-foreground cursor-pointer">
                Featured Showcase
              </label>
            </div>
          </div>

          {/* Bilingual Language Selector Tab */}
          <div className="flex items-center justify-between border-b border-border/80 pb-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Bilingual Content
            </span>
            <div className="flex items-center rounded-lg border border-border bg-background p-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveLangTab("en")}
                className={cn(
                  "rounded px-3 py-1 font-medium transition-colors",
                  activeLangTab === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                English (EN)
              </button>
              <button
                type="button"
                onClick={() => setActiveLangTab("ar")}
                className={cn(
                  "rounded px-3 py-1 font-medium transition-colors",
                  activeLangTab === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                العربية (AR)
              </button>
            </div>
          </div>

          {/* Title & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeLangTab === "en" ? (
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Project Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={(e) => handleNameEnChange(e.target.value)}
                  placeholder="e.g. TravPro"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            ) : (
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  اسم المشروع (بالعربية) *
                </label>
                <input
                  type="text"
                  required
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  placeholder="مثال: تراف برو"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                URL Slug (for /projects/:slug) *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "-"))}
                placeholder="e.g. travpro"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground font-mono focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Tagline */}
          <div>
            {activeLangTab === "en" ? (
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Short Tagline (English)
                </label>
                <input
                  type="text"
                  value={taglineEn}
                  onChange={(e) => setTaglineEn(e.target.value)}
                  placeholder="Operations & booking platform for travel agencies"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            ) : (
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الوصف المختصر (بالعربية)
                </label>
                <input
                  type="text"
                  value={taglineAr}
                  onChange={(e) => setTaglineAr(e.target.value)}
                  placeholder="منصة تشغيلية متكاملة لإدارة وكالات السفر والسياحة"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            )}
          </div>

          {/* Full Description */}
          <div>
            {activeLangTab === "en" ? (
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Full Detailed Description (English)
                </label>
                <textarea
                  rows={4}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  placeholder="Comprehensive description of the application architecture, business value, and operational impact..."
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            ) : (
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الوصف الكامل والشامل (بالعربية)
                </label>
                <textarea
                  rows={4}
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  placeholder="شرح مفصل لطبيعة المشروع البرمجي، قيمته التشغيلية للعملاء، وكيف يحل المشكلات اليومية..."
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            )}
          </div>

          {/* Role, Problem, Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {activeLangTab === "en" ? (
              <>
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">My Role</label>
                  <input
                    type="text"
                    value={roleEn}
                    onChange={(e) => setRoleEn(e.target.value)}
                    placeholder="Lead Developer"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">The Problem</label>
                  <input
                    type="text"
                    value={problemEn}
                    onChange={(e) => setProblemEn(e.target.value)}
                    placeholder="Fragmented WhatsApp chats"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">The Solution</label>
                  <input
                    type="text"
                    value={solutionEn}
                    onChange={(e) => setSolutionEn(e.target.value)}
                    placeholder="Automated web portal"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </>
            ) : (
              <>
                <div dir="rtl">
                  <label className="text-xs font-medium text-foreground block mb-1">دوري في المشروع</label>
                  <input
                    type="text"
                    value={roleAr}
                    onChange={(e) => setRoleAr(e.target.value)}
                    placeholder="المطور الرئيسي"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div dir="rtl">
                  <label className="text-xs font-medium text-foreground block mb-1">المشكلة والتحدي</label>
                  <input
                    type="text"
                    value={problemAr}
                    onChange={(e) => setProblemAr(e.target.value)}
                    placeholder="تشتت الحجوزات يدوياً"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div dir="rtl">
                  <label className="text-xs font-medium text-foreground block mb-1">الحل التقني</label>
                  <input
                    type="text"
                    value={solutionAr}
                    onChange={(e) => setSolutionAr(e.target.value)}
                    placeholder="بوابة ويب موحدة ومؤتمتة"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </>
            )}
          </div>

          {/* Key Features Bullet Points */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/50">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-foreground">
                Key Features ({activeLangTab.toUpperCase()})
              </label>
              <span className="text-[11px] text-muted-foreground">
                {activeLangTab === "en" ? featuresEn.length : featuresAr.length} features
              </span>
            </div>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={activeLangTab === "en" ? newFeatureEn : newFeatureAr}
                onChange={(e) =>
                  activeLangTab === "en" ? setNewFeatureEn(e.target.value) : setNewFeatureAr(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addFeature();
                  }
                }}
                placeholder={
                  activeLangTab === "en"
                    ? "Add a key feature and press enter..."
                    : "أضف ميزة رئيسية واضغط إنتر..."
                }
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="flex-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={addFeature}
                className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                Add
              </button>
            </div>

            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {(activeLangTab === "en" ? featuresEn : featuresAr).map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-card px-3 py-1.5 text-xs"
                >
                  <span className="truncate">{f}</span>
                  <button
                    type="button"
                    onClick={() => removeFeature(idx)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Media & Thumbnail Section */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/50 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Visual Content & Media
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-8 space-y-3">
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">
                    Thumbnail Image URL or Path
                  </label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/projects/travpro.jpg or https://..."
                    className="w-full rounded-lg border border-border bg-card px-3.5 py-2 text-xs text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:border-primary hover:bg-muted transition-colors">
                    <Upload className="size-3.5" />
                    <span>{uploadingImage ? "Uploading..." : "Upload from Computer"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      disabled={uploadingImage}
                    />
                  </label>
                  <span className="text-[11px] text-muted-foreground">PNG, JPG, WebP up to 8MB</span>
                </div>
              </div>

              {/* Preview Box */}
              <div className="sm:col-span-4">
                <span className="text-[11px] text-muted-foreground block mb-1">Preview</span>
                <div className="aspect-[16/10] rounded-lg border border-border overflow-hidden bg-card flex items-center justify-center">
                  {image ? (
                    <img src={image} alt="Preview" className="size-full object-cover object-top" />
                  ) : (
                    <ImageIcon className="size-8 text-muted-foreground/40" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/50">
            <label className="text-xs font-medium text-foreground block mb-2">
              Technologies & Tools (Tech Stack)
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTech();
                  }
                }}
                placeholder="e.g. React, Tailwind CSS, PHP, MySQL, n8n..."
                className="flex-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary font-mono"
              />
              <button
                type="button"
                onClick={addTech}
                className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                Add Tech
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {techList.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-mono text-foreground"
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => removeTech(t)}
                    className="hover:text-destructive"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Live Demo URL</label>
              <input
                type="url"
                value={demo}
                onChange={(e) => setDemo(e.target.value)}
                placeholder="https://trav-pro.netlify.app"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">GitHub Repository</label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Optional Video / Demo URL</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://youtube.com/..."
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-border/80 pt-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border px-4 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all"
          >
            <Check className="size-4" />
            <span>{submitting ? "Saving Project..." : "Save & Publish"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}


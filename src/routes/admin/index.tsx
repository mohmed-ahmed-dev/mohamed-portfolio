import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAdminAuth } from "@/lib/auth";
import { LangProvider } from "@/lib/i18n";
import {
  useProjects,
  useCategories,
  useExperiences,
  useSkills,
  useProfile,
  useSettings,
} from "@/lib/data-repository";
import type { Project } from "@/lib/types";
import { AdminLayout, type AdminTab } from "@/components/admin/AdminLayout";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { ProjectsTab } from "@/components/admin/ProjectsTab";
import { CategoriesTab } from "@/components/admin/CategoriesTab";
import { ExperiencesTab } from "@/components/admin/ExperiencesTab";
import { SkillsTab } from "@/components/admin/SkillsTab";
import { ProfileTab } from "@/components/admin/ProfileTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { ProjectFormDialog } from "@/components/admin/ProjectFormDialog";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Mohamed Ahmed CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => (
    <LangProvider>
      <AdminDashboardPage />
    </LangProvider>
  ),
});

function AdminDashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAdminAuth();

  const [currentTab, setCurrentTab] = useState<AdminTab>("overview");
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectFormOpen, setProjectFormOpen] = useState(false);

  // Data Hooks
  const { projects, refetch: refetchProjects } = useProjects({ includeDrafts: true });
  const categories = useCategories();
  const experiences = useExperiences();
  const skills = useSkills();
  const profile = useProfile();
  const settings = useSettings();

  // Route protection
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: "/admin/login" });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-muted-foreground">Verifying administrator session...</span>
        </div>
      </div>
    );
  }

  const handleOpenProjectForm = (project?: Project) => {
    setEditingProject(project || null);
    setProjectFormOpen(true);
  };

  const handleCloseProjectForm = () => {
    setEditingProject(null);
    setProjectFormOpen(false);
  };

  const handleProjectSaved = () => {
    refetchProjects();
  };

  return (
    <AdminLayout currentTab={currentTab} onSelectTab={setCurrentTab}>
      {currentTab === "overview" && (
        <OverviewTab
          projects={projects}
          categories={categories}
          experiences={experiences}
          onSelectTab={setCurrentTab}
          onOpenProjectForm={handleOpenProjectForm}
        />
      )}

      {currentTab === "projects" && (
        <ProjectsTab
          projects={projects}
          categories={categories}
          onOpenProjectForm={handleOpenProjectForm}
          onRefresh={refetchProjects}
        />
      )}

      {currentTab === "categories" && (
        <CategoriesTab
          categories={categories}
          projects={projects}
          onRefresh={refetchProjects}
        />
      )}

      {currentTab === "experiences" && (
        <ExperiencesTab
          experiences={experiences}
          onRefresh={refetchProjects}
        />
      )}

      {currentTab === "skills" && (
        <SkillsTab
          skills={skills}
          onRefresh={refetchProjects}
        />
      )}

      {currentTab === "profile" && (
        <ProfileTab
          profile={profile}
          onRefresh={refetchProjects}
        />
      )}

      {currentTab === "settings" && (
        <SettingsTab
          settings={settings}
          onRefresh={refetchProjects}
        />
      )}

      {/* Complete Project CRUD Modal */}
      <ProjectFormDialog
        project={editingProject}
        categories={categories}
        isOpen={projectFormOpen}
        onClose={handleCloseProjectForm}
        onSaved={handleProjectSaved}
      />
    </AdminLayout>
  );
}


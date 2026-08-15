import React, { useState } from 'react';
import { Project, UserProfile } from '../../types';
import { PROJECTS_DATA } from '../../data/projectsData';
import { FolderGit2, CheckCircle2, Circle, Sparkles, ExternalLink, Code2, Layers, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectsDirectoryProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ProjectsDirectory: React.FC<ProjectsDirectoryProps> = ({
  userProfile,
  onUpdateProfile
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS_DATA[0]);

  const categories = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Master'];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleToggleTask = (projectId: string, taskId: string) => {
    const taskKey = `${projectId}-${taskId}`;
    const currentStatus = !!userProfile.projectTasksStatus?.[taskKey];
    const newStatus = !currentStatus;

    const updatedTasks = {
      ...(userProfile.projectTasksStatus || {}),
      [taskKey]: newStatus
    };

    const proj = PROJECTS_DATA.find((p) => p.id === projectId);
    let updatedCompletedProjects = [...userProfile.completedProjectIds];

    if (proj) {
      const allDone = proj.tasks.every((t) => updatedTasks[`${projectId}-${t.id}`]);
      if (allDone && !updatedCompletedProjects.includes(projectId)) {
        updatedCompletedProjects.push(projectId);
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } else if (!allDone && updatedCompletedProjects.includes(projectId)) {
        updatedCompletedProjects = updatedCompletedProjects.filter((id) => id !== projectId);
      }
    }

    onUpdateProfile({
      projectTasksStatus: updatedTasks,
      completedProjectIds: updatedCompletedProjects,
      xp: userProfile.xp + (newStatus ? 40 : -40)
    });
  };

  const isProjectCompleted = userProfile.completedProjectIds.includes(activeProject.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Editorial Header Banner */}
      <div className="border-b border-black/15 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
              <FolderGit2 className="w-3.5 h-3.5" /> Section IV // Engineering Portfolio
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              Production AI Engineering Projects
            </h1>
            <p className="font-serif italic text-sm text-[#5A5A5A] mt-1 max-w-3xl leading-relaxed">
              Architect and build production systems from multi-turn conversational agents to enterprise hybrid RAG pipelines, autonomous researchers, and multimodal vision studios.
            </p>
          </div>

          <div className="bg-[#FFFFFF] px-4 py-3 border border-black/15 text-xs font-mono text-[#1A1A1A] shadow-2xs">
            <div className="text-[9px] uppercase tracking-wider text-[#777] font-sans">Portfolio Progress</div>
            <div className="font-bold font-serif text-sm mt-0.5">
              <span className="text-[#8B4513]">{userProfile.completedProjectIds.length}</span> of {PROJECTS_DATA.length} Projects Shipped
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 mt-5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.1em] font-sans font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] font-bold shadow-2xs'
                  : 'bg-[#FFFFFF] text-[#5A5A5A] hover:text-[#1A1A1A] hover:bg-[#F3EFE6] border border-black/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Selector & Active Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Project Cards List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-[11px] font-sans font-bold uppercase tracking-[0.15em] text-[#5A5A5A] px-1">
            Available Blueprints ({filteredProjects.length})
          </div>

          {filteredProjects.map((p) => {
            const isSelected = activeProject.id === p.id;
            const isDone = userProfile.completedProjectIds.includes(p.id);

            return (
              <button
                key={p.id}
                onClick={() => setActiveProject(p)}
                className={`w-full text-left p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-xs'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] border-black/15 hover:border-black/40 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                  <span className={isSelected ? 'text-[#D5A021]' : 'text-[#8B4513]'}>
                    {p.category.toUpperCase()} • {p.difficulty.toUpperCase()}
                  </span>
                  {isDone && (
                    <span className={`flex items-center gap-1 font-bold ${isSelected ? 'text-[#81C784]' : 'text-[#2E7D32]'}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Certified
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base mb-1 leading-snug">
                  {p.title}
                </h3>
                <p className={`text-xs font-serif italic line-clamp-2 ${isSelected ? 'text-white/70' : 'text-[#666]'}`}>
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-1 mt-3">
                  {p.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-2 py-0.5 text-[9px] font-mono border ${
                        isSelected
                          ? 'bg-white/10 border-white/20 text-white'
                          : 'bg-[#F3EFE6] border-black/10 text-[#444]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Project Workspace (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-2xs">
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-2 mb-3">
                <span className="text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em]">
                  ENGINEERING SPECIFICATION // {activeProject.category}
                </span>
                {isProjectCompleted && (
                  <span className="px-2.5 py-0.5 bg-[#E8F5E9] text-[#2E7D32] font-mono text-[10px] font-bold border border-[#A5D6A7] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Project Completed
                  </span>
                )}
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                {activeProject.title}
              </h2>
              <p className="font-serif italic text-sm text-[#4A4A4A] mt-2 leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            {/* Architecture Flow */}
            <div className="p-4 bg-[#F3EFE6] border border-black/10 space-y-2">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#8B4513] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> System Architecture Blueprint
              </span>
              <p className="text-xs font-mono text-[#1A1A1A] leading-relaxed bg-[#FFFFFF] p-3 border border-black/10">
                {activeProject.architecture}
              </p>
            </div>

            {/* Step-by-Step Task Checklist */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666]">
                Implementation Milestones & Checklist
              </h3>
              <div className="space-y-2">
                {activeProject.tasks.map((task) => {
                  const taskKey = `${activeProject.id}-${task.id}`;
                  const isChecked = !!userProfile.projectTasksStatus?.[taskKey];

                  return (
                    <button
                      key={task.id}
                      onClick={() => handleToggleTask(activeProject.id, task.id)}
                      className={`w-full text-left p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-[#F1F8E9] border-[#C8E6C9] text-[#1A1A1A]'
                          : 'bg-[#FAF8F5] border-black/10 text-[#1A1A1A] hover:bg-[#F3EFE6]'
                      }`}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#999] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className={`text-xs font-bold font-serif ${isChecked ? 'line-through text-[#666]' : 'text-[#1A1A1A]'}`}>
                          {task.title}
                        </div>
                        <div className="text-[11px] font-sans text-[#666] mt-0.5">{task.detail}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Starter Code Blueprint */}
            {activeProject.starterCode && (
              <div className="space-y-2">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#8B4513]" /> Starter Code Boilerplate
                </span>
                <pre className="p-4 bg-[#1A1A1A] border border-black text-xs text-[#E6C280] font-mono overflow-x-auto leading-relaxed">
                  {activeProject.starterCode}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

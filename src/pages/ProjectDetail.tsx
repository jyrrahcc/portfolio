import { Navigate, useParams } from "react-router-dom";
import { getAdjacentProjects, PROJECTS } from "@/constants/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectDetailView from "@/components/projects/detail/ProjectDetailView";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = PROJECTS.find((item) => item.id === Number(projectId));

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const { prev, next } = getAdjacentProjects(project.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <ProjectDetailView project={project} prev={prev} next={next} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;

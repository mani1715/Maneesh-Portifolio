import { notFound } from 'next/navigation';
import { contact, projects } from '@/lib/portfolio-data';
import { ProjectDetail } from '@/components/portfolio';

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return {
    title: project ? `${project.name} — ${contact.name}` : 'Project not found',
    description: project?.summary,
  };
}

export default async function Page({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return <ProjectDetail key={project.slug} project={project} />;
}

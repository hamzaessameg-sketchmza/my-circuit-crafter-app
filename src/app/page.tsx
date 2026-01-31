import { Header } from '@/components/layout/header';
import { ProjectExplorer } from '@/components/project-explorer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProjectExplorer />
      </main>
    </div>
  );
}

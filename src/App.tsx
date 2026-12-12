import { useState } from 'react';
import MainHubLanding from '@/apps/main-hub/src/App';
import JobsLayout, { type StudioView } from '@/apps/jobs/layout';
import JobsPage from '@/apps/jobs/page';
import EcosistemCockpit from '@/apps/main-hub/src/components/EcosistemCockpit';
import PostShiftBriefing from '@/apps/main-hub/src/components/PostShiftBriefing';
import StudioDashboard from '@/apps/studio/src/pages/Dashboard';
import MediaStudio from '@/apps/media/src/components/MediaStudio';
import SecurityOptimization from '@/apps/profile/src/components/SecurityOptimization';

export default function App() {
  const [activeView, setActiveView] = useState<StudioView>('landing');

  const handleSelectView = (view: StudioView, sectionId?: string) => {
    setActiveView(view);
    if (sectionId) {
      window.setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <JobsLayout
      activeView={activeView}
      onSelectView={handleSelectView}
      onApplyClick={() => handleSelectView('jobs', 'aplica')}
    >
      {activeView === 'landing' && (
        <MainHubLanding
          hideChrome
          onNavigateToJobs={() => handleSelectView('jobs', 'aplica')}
        />
      )}
      {activeView === 'jobs' && <JobsPage />}
      {activeView === 'cockpit' && (
        <EcosistemCockpit
          onFinishShift={() => handleSelectView('briefing')}
        />
      )}
      {activeView === 'briefing' && (
        <PostShiftBriefing
          onBackToDashboard={() => handleSelectView('studio')}
        />
      )}
      {activeView === 'media' && <MediaStudio />}
      {activeView === 'profile' && <SecurityOptimization />}
      {activeView === 'studio' && <StudioDashboard />}
    </JobsLayout>
  );
}

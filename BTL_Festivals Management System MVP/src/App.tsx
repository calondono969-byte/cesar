import React, { useState } from 'react';
import Layout from './components/Layout';
import FrameNavigator from './components/FrameNavigator';
import ProjectsList from './components/ProjectsList';
import ProjectDetail from './components/ProjectDetail';
import BudgetTable from './components/BudgetTable';
import CategorySummary from './components/CategorySummary';
import RequisitionsList from './components/RequisitionsList';
import ProvidersList from './components/ProvidersList';
import Dashboard from './components/Dashboard';
import ProductCatalog from './components/ProductCatalog';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import TeamManagement from './components/TeamManagement';
import WireframeProjectsList from './components/wireframes/WireframeProjectsList';
import WireframeProjectDetail from './components/wireframes/WireframeProjectDetail';
import UIKitShowcase from './components/ui-kit/UIKitShowcase';
import Documentation from './components/docs/Documentation';
import { Project } from './types';
import { mockProjects, mockBudgetItems } from './data/mockData';

type FrameType = 'wireframes' | 'prototype' | 'ui-kit' | 'docs';
type FrameView = 
  | '1_ProjectsList' 
  | '2_ProjectDetail' 
  | '3_BudgetTable' 
  | '4_CategorySummary' 
  | '5_Requisitions'
  | 'empty-states'
  | 'modals';

type AppView = 'dashboard' | 'projects' | 'providers' | 'products' | 'analytics' | 'reports' | 'team';

export default function App() {
  const [currentFrame, setCurrentFrame] = useState<FrameType>('prototype');
  const [currentView, setCurrentView] = useState<FrameView>('1_ProjectsList');
  const [currentAppView, setCurrentAppView] = useState<AppView>('dashboard');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('2_ProjectDetail');
  };
  
  const handleBackToProjects = () => {
    setSelectedProject(null);
    setCurrentView('1_ProjectsList');
  };

  const handleFrameChange = (frame: FrameType) => {
    setCurrentFrame(frame);
    // Reset to default view when changing frames
    if (frame === 'wireframes' || frame === 'prototype') {
      setCurrentView('1_ProjectsList');
      setSelectedProject(null);
      setCurrentAppView('dashboard');
    }
  };

  const handleViewChange = (view: FrameView) => {
    setCurrentView(view);
    // Handle project selection based on view
    if (view === '2_ProjectDetail' && !selectedProject) {
      setSelectedProject(mockProjects[0]); // Select first project as example
    } else if (view === '1_ProjectsList') {
      setSelectedProject(null);
    }
  };

  const handleAppNavigation = (view: string) => {
    setCurrentAppView(view as AppView);
    // Reset project selection when navigating to other sections
    if (view !== 'projects') {
      setSelectedProject(null);
      setCurrentView('1_ProjectsList');
    }
  };

  const renderAppContent = () => {
    switch (currentAppView) {
      case 'dashboard':
        return <Dashboard />;
      case 'providers':
        return <ProvidersList />;
      case 'products':
        return <ProductCatalog />;
      case 'analytics':
        return <Analytics />;
      case 'reports':
        return <Reports />;
      case 'team':
        return <TeamManagement />;
      case 'projects':
      default:
        const projectBudgetItems = selectedProject 
          ? mockBudgetItems.filter(item => item.projectId === selectedProject.id)
          : [];

        switch (currentView) {
          case '1_ProjectsList':
            return <ProjectsList onProjectSelect={handleProjectSelect} />;
          case '2_ProjectDetail':
            return selectedProject ? (
              <ProjectDetail project={selectedProject} onBack={handleBackToProjects} />
            ) : (
              <ProjectsList onProjectSelect={handleProjectSelect} />
            );
          case '3_BudgetTable':
            return (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Budget Table</h2>
                <BudgetTable items={projectBudgetItems} />
              </div>
            );
          case '4_CategorySummary':
            return (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Category Analysis</h2>
                <CategorySummary items={projectBudgetItems} />
              </div>
            );
          case '5_Requisitions':
            return (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Requisitions Management</h2>
                <RequisitionsList projectId={selectedProject?.id || mockProjects[0].id} />
              </div>
            );
          case 'empty-states':
            return (
              <div className="p-6 space-y-6">
                <h2 className="text-xl font-semibold">Empty States</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-dashed border-muted-foreground/25 p-8 text-center rounded-lg">
                    <h3 className="font-medium mb-2">No Projects</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      No tienes proyectos creados aún
                    </p>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded">
                      Crear primer proyecto
                    </button>
                  </div>
                  <div className="border border-dashed border-muted-foreground/25 p-8 text-center rounded-lg">
                    <h3 className="font-medium mb-2">No Budget Items</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Este proyecto no tiene ítems presupuestales
                    </p>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded">
                      Agregar primer ítem
                    </button>
                  </div>
                </div>
              </div>
            );
          case 'modals':
            return (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Modal States</h2>
                <div className="space-y-4">
                  <div className="border border-border p-4 rounded-lg">
                    <h3 className="font-medium mb-2">New Project Modal</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Modal para crear nuevo proyecto con campos: nombre, cliente, venue, etc.
                    </p>
                    <div className="bg-muted p-4 rounded border-2 border-dashed">
                      <div className="text-center text-sm text-muted-foreground">
                        [Modal Component Preview]
                      </div>
                    </div>
                  </div>
                  <div className="border border-border p-4 rounded-lg">
                    <h3 className="font-medium mb-2">Attach Document Modal</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Modal para subir archivos y documentos al proyecto
                    </p>
                    <div className="bg-muted p-4 rounded border-2 border-dashed">
                      <div className="text-center text-sm text-muted-foreground">
                        [File Upload Modal Preview]
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          default:
            return <ProjectsList onProjectSelect={handleProjectSelect} />;
        }
    }
  };

  const renderFrameContent = () => {
    // UI Kit
    if (currentFrame === 'ui-kit') {
      return <UIKitShowcase />;
    }

    // Documentation
    if (currentFrame === 'docs') {
      return <Documentation />;
    }

    // Wireframes
    if (currentFrame === 'wireframes') {
      switch (currentView) {
        case '1_ProjectsList':
          return <WireframeProjectsList />;
        case '2_ProjectDetail':
          return <WireframeProjectDetail />;
        case '3_BudgetTable':
          return (
            <div className="p-6 bg-white text-black">
              <div className="border border-black p-4 mb-4">
                <div className="w-32 h-6 bg-gray-200 mb-4"></div>
                <div className="space-y-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="flex space-x-4 p-2 border-b border-black">
                      <div className="w-16 h-4 bg-gray-200"></div>
                      <div className="w-24 h-4 bg-gray-200"></div>
                      <div className="w-32 h-4 bg-gray-200"></div>
                      <div className="w-20 h-4 bg-gray-200"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        case '4_CategorySummary':
          return (
            <div className="p-6 bg-white text-black">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[1,2,3].map(i => (
                  <div key={i} className="border border-black p-4">
                    <div className="w-24 h-4 bg-gray-200 mb-2"></div>
                    <div className="w-32 h-6 bg-gray-200"></div>
                  </div>
                ))}
              </div>
              <div className="border border-black h-64 bg-gray-50"></div>
            </div>
          );
        case '5_Requisitions':
          return (
            <div className="p-6 bg-white text-black">
              <div className="flex space-x-4 mb-4">
                {['Pendiente', 'Solicitada', 'OC'].map(status => (
                  <div key={status} className="w-20 h-8 border border-black"></div>
                ))}
              </div>
              <div className="border border-black">
                {[1,2,3].map(i => (
                  <div key={i} className="grid grid-cols-6 gap-4 p-3 border-b border-black">
                    <div className="w-16 h-6 border border-black"></div>
                    <div className="w-24 h-4 bg-gray-200"></div>
                    <div className="w-28 h-4 bg-gray-200"></div>
                    <div className="w-20 h-4 bg-gray-200"></div>
                    <div className="w-16 h-4 bg-gray-200"></div>
                    <div className="w-12 h-4 bg-gray-200"></div>
                  </div>
                ))}
              </div>
            </div>
          );
        default:
          return <WireframeProjectsList />;
      }
    }

    // Prototype (High-fi)
    if (currentFrame === 'prototype') {
      return renderAppContent();
    }

    return renderAppContent();
  };

  return (
    <div className={`h-screen flex flex-col ${wireframeMode ? 'wireframe-mode' : ''}`}>
      <FrameNavigator
        currentFrame={currentFrame}
        currentView={currentView}
        wireframeMode={wireframeMode}
        onFrameChange={handleFrameChange}
        onViewChange={handleViewChange}
        onWireframeModeToggle={() => setWireframeMode(!wireframeMode)}
      />
      
      {currentFrame === 'wireframes' || currentFrame === 'ui-kit' || currentFrame === 'docs' ? (
        <div className="flex-1 overflow-auto">
          {renderFrameContent()}
        </div>
      ) : (
        <Layout currentView={currentAppView} onNavigate={handleAppNavigation}>
          {renderFrameContent()}
        </Layout>
      )}
    </div>
  );
}
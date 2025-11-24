import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { BeekeeperForm } from './components/BeekeeperForm';
import { WebPreview } from './components/WebPreview';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AppState, BeekeeperInput, GeneratedWebProfile } from './types';
import { generateWebProfile } from './services/geminiService';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.LANDING);
  const [inputData, setInputData] = useState<BeekeeperInput | null>(null);
  
  // State for the generated profile (active) and the backup (original AI)
  const [profile, setProfile] = useState<GeneratedWebProfile | null>(null);
  const [originalProfile, setOriginalProfile] = useState<GeneratedWebProfile | null>(null);

  const handleStart = () => {
    setState(AppState.FORM);
  };

  const handleGoHome = () => {
    setState(AppState.LANDING);
  };

  const handleBack = () => {
    if (state === AppState.RESULT) {
        setState(AppState.FORM);
    } else if (state === AppState.FORM) {
        setState(AppState.LANDING);
    }
  };

  const handleFormSubmit = async (data: BeekeeperInput) => {
    setInputData(data);
    setState(AppState.LOADING);
    
    try {
      const result = await generateWebProfile(data);
      setProfile(result);
      setOriginalProfile(result); // Save backup
      setState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      alert("Hubo un error conectando con la colmena (API Error). Por favor intenta de nuevo.");
      setState(AppState.FORM);
    }
  };

  const handleEditInputData = () => {
    setState(AppState.FORM);
  };

  // Updates the active profile with manual edits
  const handleProfileUpdate = (updatedProfile: GeneratedWebProfile) => {
    setProfile(updatedProfile);
  };

  // Resets the active profile to the original AI generation
  const handleResetToOriginal = () => {
    if (originalProfile) {
        setProfile(originalProfile);
    }
  };

  return (
    <main className="min-h-screen font-sans text-black selection:bg-nounRed selection:text-white pb-0 flex flex-col">
      <Header 
        currentState={state} 
        onGoHome={handleGoHome} 
        onBack={handleBack}
      />

      <div className="flex-grow">
        {state === AppState.LANDING && (
          <Hero onStart={handleStart} />
        )}

        {state === AppState.FORM && (
          <BeekeeperForm 
              onSubmit={handleFormSubmit} 
              isLoading={false} 
              onBack={handleBack}
          />
        )}

        {state === AppState.LOADING && (
          <div className="min-h-screen bg-nounYellow flex flex-col items-center justify-center p-4 text-center">
              <div className="mb-8 animate-spin text-black">
                  <Loader2 size={64} strokeWidth={3} />
              </div>
              <h2 className="text-4xl md:text-6xl font-black uppercase pixel-font mb-4">
                  Construyendo...
              </h2>
              <p className="text-xl font-bold max-w-xl mx-auto">
                  La IA está aplicando la plantilla "Colmena Pro" a tus datos.
              </p>
              <div className="mt-8 flex gap-2">
                  <div className="w-4 h-4 bg-black animate-bounce delay-100"></div>
                  <div className="w-4 h-4 bg-black animate-bounce delay-200"></div>
                  <div className="w-4 h-4 bg-black animate-bounce delay-300"></div>
              </div>
          </div>
        )}

        {state === AppState.RESULT && profile && inputData && (
          <WebPreview 
            profile={profile} 
            inputData={inputData} 
            onEditInputs={handleEditInputData}
            onUpdateProfile={handleProfileUpdate}
            onResetProfile={handleResetToOriginal}
            isModified={JSON.stringify(profile) !== JSON.stringify(originalProfile)}
          />
        )}
      </div>

      <Footer />
    </main>
  );
};

export default App;

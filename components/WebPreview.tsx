import React, { useState, useEffect } from 'react';
import { GeneratedWebProfile, BeekeeperInput } from '../types';
import { BlockCard } from './BlockCard';
import { Button } from './Button';
import { Check, Facebook, Instagram, Twitter, Edit2, Save, RotateCcw, X } from 'lucide-react';

interface Props {
  profile: GeneratedWebProfile;
  inputData: BeekeeperInput;
  onEditInputs: () => void; // Go back to form
  onUpdateProfile: (p: GeneratedWebProfile) => void;
  onResetProfile: () => void;
  isModified: boolean;
}

export const WebPreview: React.FC<Props> = ({ 
    profile, 
    inputData, 
    onEditInputs, 
    onUpdateProfile, 
    onResetProfile,
    isModified 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState<GeneratedWebProfile>(profile);

  // Sync temp state if external profile changes (e.g. reset)
  useEffect(() => {
    setTempProfile(profile);
  }, [profile]);

  const handleSave = () => {
    onUpdateProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const handleChange = (field: keyof GeneratedWebProfile, value: string | string[]) => {
    setTempProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleValuePropChange = (index: number, value: string) => {
    const newProps = [...tempProfile.valueProposition];
    newProps[index] = value;
    handleChange('valueProposition', newProps);
  };

  return (
    <div className="min-h-screen bg-nounOffWhite py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: The Website Preview (Template) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white border-4 border-black p-4 shadow-hard-sm gap-4">
            <div className="flex items-center gap-4">
                <div className="bg-black text-white px-3 py-1 font-bold text-sm md:text-lg uppercase tracking-widest">
                    Vista: {isEditing ? "Modo Editor" : "Colmena Pro"}
                </div>
                {isModified && !isEditing && (
                    <span className="text-xs font-bold text-nounRed bg-yellow-100 px-2 py-1 border border-nounRed">
                        Modificado
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                {isEditing ? (
                    <>
                        <button onClick={handleCancel} className="p-2 hover:bg-gray-100 border-2 border-transparent hover:border-gray-300" title="Cancelar">
                            <X size={20} />
                        </button>
                        <button onClick={handleSave} className="flex items-center gap-2 bg-nounRed text-white px-4 py-2 font-bold hover:bg-red-600 border-2 border-black shadow-sm active:translate-y-0.5">
                            <Save size={18} /> Guardar
                        </button>
                    </>
                ) : (
                    <>
                        {isModified && (
                            <button 
                                onClick={() => {
                                    if(window.confirm("¿Volver a la versión original de la IA? Perderás tus cambios manuales.")) {
                                        onResetProfile();
                                    }
                                }} 
                                className="flex items-center gap-2 px-3 py-2 font-bold text-xs uppercase hover:bg-gray-200 border-2 border-transparent"
                            >
                                <RotateCcw size={16} /> Restaurar Original
                            </button>
                        )}
                        <button 
                            onClick={() => setIsEditing(true)} 
                            className="flex items-center gap-2 bg-nounYellow px-4 py-2 font-bold border-2 border-black hover:bg-yellow-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none"
                        >
                            <Edit2 size={18} /> Editar Textos
                        </button>
                    </>
                )}
            </div>
          </div>

          {/* The Website Frame */}
          <div className={`border-4 border-black bg-white shadow-hard relative flex flex-col min-h-[600px] transition-all ${isEditing ? 'ring-4 ring-nounBlue ring-opacity-50' : ''}`}>
            
            {/* Fake Browser Header */}
            <div className="bg-black p-3 flex items-center gap-2 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-4 bg-gray-800 rounded px-2 text-xs text-gray-400 font-mono flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
                {inputData.farmName.toLowerCase().replace(/\s/g, '')}.beenons.eth
              </div>
            </div>

            {/* Generated Content Body */}
            <div className="flex-grow flex flex-col">
              
              {/* Navbar within the preview */}
              <div className="border-b-4 border-black p-4 flex justify-between items-center bg-white">
                 <div className="flex items-center gap-3">
                    {inputData.logo ? (
                        <img src={inputData.logo} alt="Logo" className="h-12 w-auto object-contain" />
                    ) : (
                        <div className="h-12 w-12 bg-nounYellow border-2 border-black flex items-center justify-center font-black text-xl">
                            {inputData.farmName.substring(0,1)}
                        </div>
                    )}
                    <span className="font-bold text-lg hidden sm:block">{inputData.farmName}</span>
                 </div>
                 <div className="hidden sm:flex gap-4 font-bold text-sm">
                    <span className="cursor-pointer hover:text-nounBlue">Inicio</span>
                    <span className="cursor-pointer hover:text-nounBlue">Productos</span>
                    <span className="cursor-pointer hover:text-nounBlue">Contacto</span>
                 </div>
              </div>

              {/* Hero Section */}
              <div className="bg-nounYellow p-10 md:p-16 text-center border-b-4 border-black flex-col flex items-center justify-center space-y-6 relative group">
                {isEditing ? (
                    <textarea 
                        value={tempProfile.heroTitle} 
                        onChange={(e) => handleChange('heroTitle', e.target.value)}
                        className="w-full text-4xl md:text-6xl font-black uppercase text-center bg-white border-2 border-dashed border-nounBlue p-2 focus:outline-none text-black"
                        rows={2}
                    />
                ) : (
                    <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-tight text-black drop-shadow-sm break-words max-w-full">
                        {tempProfile.heroTitle}
                    </h2>
                )}

                <div className={`inline-block bg-white px-6 py-2 border-4 border-black shadow-hard-sm -rotate-2 ${isEditing ? 'w-full max-w-md' : ''}`}>
                    {isEditing ? (
                         <input 
                            value={tempProfile.tagline} 
                            onChange={(e) => handleChange('tagline', e.target.value)}
                            className="w-full text-xl font-bold font-mono text-nounRed text-center bg-gray-50 border-b-2 border-nounBlue focus:outline-none"
                         />
                    ) : (
                        <p className="text-xl font-bold font-mono text-nounRed break-words">
                            {tempProfile.tagline}
                        </p>
                    )}
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-2 flex-grow">
                  {/* About */}
                  <div className="p-8 md:p-12 border-b-4 md:border-b-0 md:border-r-4 border-black flex flex-col justify-center">
                    <h3 className="text-2xl font-black uppercase mb-4 text-nounBlue">Nuestra Historia</h3>
                    {isEditing ? (
                        <textarea 
                            value={tempProfile.aboutUsText}
                            onChange={(e) => handleChange('aboutUsText', e.target.value)}
                            className="w-full h-40 p-2 text-lg font-medium border-2 border-dashed border-nounBlue bg-gray-50 focus:outline-none"
                        />
                    ) : (
                        <p className="text-lg leading-relaxed font-medium text-gray-800">
                            {tempProfile.aboutUsText}
                        </p>
                    )}

                    <div className="mt-8 flex gap-4">
                        {inputData.socialUrl && (
                            <div className="flex gap-2">
                                <Instagram className="w-6 h-6 hover:text-nounRed cursor-pointer" />
                                <Facebook className="w-6 h-6 hover:text-nounRed cursor-pointer" />
                                <Twitter className="w-6 h-6 hover:text-nounRed cursor-pointer" />
                            </div>
                        )}
                    </div>
                  </div>

                  {/* Value Props */}
                  <div className="p-8 md:p-12 bg-nounOffWhite flex flex-col justify-center">
                    <h3 className="text-2xl font-black uppercase mb-6">¿Por qué nosotros?</h3>
                    <div className="space-y-4">
                        {tempProfile.valueProposition.map((vp, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                            <div className="bg-nounRed text-white p-1 border-2 border-black flex-shrink-0 mt-1">
                                <Check size={16} strokeWidth={4} />
                            </div>
                            {isEditing ? (
                                <input 
                                    value={vp}
                                    onChange={(e) => handleValuePropChange(idx, e.target.value)}
                                    className="w-full font-bold text-sm md:text-base bg-white border-b-2 border-nounBlue focus:outline-none p-1"
                                />
                            ) : (
                                <p className="font-bold text-sm md:text-base">{vp}</p>
                            )}
                        </div>
                        ))}
                    </div>
                    
                    <button className="mt-8 w-full bg-black text-white font-bold py-4 border-2 border-transparent hover:bg-nounRed hover:border-black transition-colors">
                        COMPRAR AHORA
                    </button>
                  </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Call to Action / Analysis */}
        <div className="lg:col-span-4 space-y-6">
            <BlockCard variant="red" className="relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white opacity-20 rotate-45"></div>
                <h3 className="text-2xl font-black uppercase mb-4 text-nounYellow">Diagnóstico IA</h3>
                <p className="font-bold text-white mb-2 text-sm opacity-90 uppercase tracking-widest">
                  Problema Detectado:
                </p>
                <div className="bg-black bg-opacity-30 p-4 border-2 border-white mb-4 italic text-sm md:text-base">
                   "{profile.strategicAnalysis}"
                </div>
                <p className="text-sm font-medium">
                  BeeNouns soluciona esto integrando tu web con contratos inteligentes de trazabilidad.
                </p>
            </BlockCard>

            <BlockCard className="bg-yellow-100 border-yellow-500">
                <h3 className="text-xl font-black uppercase mb-2">Pasos siguientes</h3>
                <p className="mb-4 text-sm font-medium">
                  Si ya terminaste de editar tu propuesta, haz clic abajo para contactar al equipo de desarrollo de Nouns.
                </p>
                <Button fullWidth onClick={() => alert("¡Datos guardados! Contactando a la DAO...")}>
                  SOLICITAR PUBLICACIÓN
                </Button>
                
                <div className="mt-4 pt-4 border-t border-black border-opacity-20 text-center">
                    <button onClick={onEditInputs} className="text-sm font-bold underline text-gray-600 hover:text-black">
                        ¿Cambiar datos del formulario?
                    </button>
                </div>
            </BlockCard>
        </div>

      </div>
    </div>
  );
};
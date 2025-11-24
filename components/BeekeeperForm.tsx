import React, { useState } from 'react';
import { BeekeeperInput } from '../types';
import { Button } from './Button';
import { BlockCard } from './BlockCard';
import { Info, Image as ImageIcon, Instagram } from 'lucide-react';

interface Props {
  onSubmit: (data: BeekeeperInput) => void;
  isLoading: boolean;
  onBack: () => void;
}

export const BeekeeperForm: React.FC<Props> = ({ onSubmit, isLoading, onBack }) => {
  const [formData, setFormData] = useState<BeekeeperInput>({
    name: '',
    farmName: '',
    location: '',
    painPointMarket: '',
    painPointTraceability: '',
    painPointMoney: '',
    socialUrl: '',
    logo: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-nounOffWhite py-8 px-4 flex flex-col items-center justify-center">
      
      <div className="max-w-3xl w-full">
        <BlockCard className="bg-white">
          <h2 className="text-3xl md:text-5xl font-black mb-8 text-center uppercase pixel-font">
            El Intercambio
          </h2>
          
          <div className="mb-8 p-4 bg-nounYellow border-4 border-black shadow-hard-sm flex gap-4 items-start">
            <Info className="w-8 h-8 flex-shrink-0" />
            <p className="font-bold">
              Completa estos datos. Usaremos tu logo y redes sociales para personalizar nuestra plantilla web premium para ti.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-black text-lg uppercase">Tu Nombre</label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej. Juan Pérez"
                  className="w-full border-4 border-black p-3 text-lg font-bold focus:outline-none focus:ring-4 focus:ring-nounYellow"
                />
              </div>
              <div className="space-y-2">
                <label className="font-black text-lg uppercase">Nombre de tu Apiario</label>
                <input
                  required
                  name="farmName"
                  value={formData.farmName}
                  onChange={handleChange}
                  placeholder="Ej. Miel Dorada"
                  className="w-full border-4 border-black p-3 text-lg font-bold focus:outline-none focus:ring-4 focus:ring-nounYellow"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-black text-lg uppercase">Ubicación</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Ej. Valle de Elqui, Chile"
                className="w-full border-4 border-black p-3 text-lg font-bold focus:outline-none focus:ring-4 focus:ring-nounYellow"
              />
            </div>

            {/* Logo & Socials Section */}
            <div className="bg-gray-100 p-4 border-2 border-black border-dashed space-y-4">
                <h3 className="font-black text-lg uppercase flex items-center gap-2">
                    Personalización (Opcional)
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="font-bold text-sm uppercase flex items-center gap-2">
                            <ImageIcon size={18} /> Subir Logo
                        </label>
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="block w-full text-sm text-slate-500
                              file:mr-4 file:py-2 file:px-4
                              file:border-2 file:border-black
                              file:text-sm file:font-bold
                              file:bg-nounYellow file:text-black
                              hover:file:bg-yellow-400
                            "
                        />
                        {formData.logo && (
                            <div className="mt-2 text-xs font-bold text-green-600 flex items-center gap-1">
                                ¡Logo cargado correctamente!
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="font-bold text-sm uppercase flex items-center gap-2">
                            <Instagram size={18} /> Red Social (Link)
                        </label>
                        <input
                            name="socialUrl"
                            value={formData.socialUrl}
                            onChange={handleChange}
                            placeholder="instagram.com/tu_apiario"
                            className="w-full border-4 border-black p-2 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-nounYellow"
                        />
                    </div>
                </div>
            </div>

            <div className="border-t-4 border-black my-8"></div>
            <h3 className="text-2xl font-black uppercase text-nounRed mb-4">Tus Dolores (Desafíos)</h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="font-black text-lg">1. ¿Qué es lo más difícil de vender tu miel? (Mercado)</label>
                <textarea
                  required
                  name="painPointMarket"
                  value={formData.painPointMarket}
                  onChange={handleChange}
                  placeholder="Ej. Los intermediarios pagan muy poco..."
                  className="w-full border-4 border-black p-3 text-lg font-bold h-20 focus:outline-none focus:ring-4 focus:ring-nounYellow"
                />
              </div>

              <div className="space-y-2">
                <label className="font-black text-lg">2. ¿Te piden certificaciones que no tienes? (Trazabilidad)</label>
                <textarea
                  required
                  name="painPointTraceability"
                  value={formData.painPointTraceability}
                  onChange={handleChange}
                  placeholder="Ej. La gente no cree que es 100% natural..."
                  className="w-full border-4 border-black p-3 text-lg font-bold h-20 focus:outline-none focus:ring-4 focus:ring-nounYellow"
                />
              </div>

              <div className="space-y-2">
                <label className="font-black text-lg">3. ¿Es difícil conseguir dinero para crecer? (Financiamiento)</label>
                <textarea
                  required
                  name="painPointMoney"
                  value={formData.painPointMoney}
                  onChange={handleChange}
                  placeholder="Ej. Los bancos no entienden los ciclos de las abejas..."
                  className="w-full border-4 border-black p-3 text-lg font-bold h-20 focus:outline-none focus:ring-4 focus:ring-nounYellow"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button 
                    type="button" 
                    onClick={onBack}
                    className="flex-1 bg-white border-4 border-black font-bold py-4 text-xl hover:bg-gray-100"
                >
                    ATRÁS
                </button>
                <Button 
                    type="submit" 
                    className="flex-[2] text-2xl"
                    disabled={isLoading} 
                >
                    {isLoading ? "GENERANDO..." : "CREAR WEB"}
                </Button>
            </div>
          </form>
        </BlockCard>
      </div>
    </div>
  );
};
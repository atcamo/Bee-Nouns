import React from 'react';
import { Instagram, Twitter, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 relative z-10 border-t-4 border-white w-full">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              
              {/* Brand */}
              <div>
                  <h3 className="text-3xl font-black uppercase pixel-font mb-4 text-nounYellow">BeeNouns</h3>
                  <p className="text-sm font-medium text-gray-400">
                      Un experimento de gobernanza descentralizada para empoderar a la apicultura latinoamericana.
                  </p>
                  <p className="mt-4 text-xs font-mono text-gray-600">
                      CC0 {new Date().getFullYear()} BeeNouns.
                  </p>
              </div>

              {/* Redes Sociales */}
              <div className="flex flex-col items-center md:items-start">
                  <h4 className="text-xl font-bold uppercase mb-4 text-white">Síguenos</h4>
                  <div className="flex gap-4">
                      <a href="https://instagram.com/beenouns" target="_blank" rel="noopener noreferrer" 
                         className="bg-white text-black p-2 border-2 border-transparent hover:bg-nounRed hover:text-white hover:border-white transition-all transform hover:-translate-y-1 shadow-hard-sm hover:shadow-none"
                         title="Instagram">
                          <Instagram size={24} />
                      </a>
                      <a href="https://x.com/beenouns" target="_blank" rel="noopener noreferrer" 
                         className="bg-white text-black p-2 border-2 border-transparent hover:bg-nounRed hover:text-white hover:border-white transition-all transform hover:-translate-y-1 shadow-hard-sm hover:shadow-none"
                         title="X (Twitter)">
                          <Twitter size={24} />
                      </a>
                      <a href="https://warpcast.com/beenouns" target="_blank" rel="noopener noreferrer" 
                         className="bg-white text-black p-2 border-2 border-transparent hover:bg-nounRed hover:text-white hover:border-white transition-all transform hover:-translate-y-1 shadow-hard-sm hover:shadow-none"
                         title="Farcaster">
                          {/* Custom Farcaster Icon */}
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.24.24a2.25 2.25 0 0 1 1.056 4.09 10.5 10.5 0 0 0-1.742 2.766 2.251 2.251 0 0 1-4.008 1.156 2.25 2.25 0 0 1-3.092 0 2.251 2.251 0 0 1-4.008-1.156 10.5 10.5 0 0 0-1.742-2.766A2.25 2.25 0 0 1 5.76.24h12.48Zm-1.802 12.89a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-8.876 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm10.661-4.708a12.724 12.724 0 0 1 1.63 2.585 3.75 3.75 0 0 1-.362 4.068l-2.484 3.313a3.75 3.75 0 0 1-5.756.25L12 19.53l.749-.893a3.75 3.75 0 0 1-5.756-.25l-2.484-3.313a3.75 3.75 0 0 1-.362-4.068 12.724 12.724 0 0 1 1.63-2.585 3.751 3.751 0 0 1 6.146-.667 3.751 3.751 0 0 1 6.146.667Z" />
                          </svg>
                      </a>
                  </div>
              </div>

              {/* Aliados */}
              <div className="flex flex-col items-center md:items-start">
                  <h4 className="text-xl font-bold uppercase mb-4 text-white">Comunidad</h4>
                  <div className="flex flex-col gap-2 font-bold text-gray-300">
                      <a href="https://www.nounsamigos.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-nounRed transition-colors">
                          <ExternalLink size={16} /> Nouns Amigos
                      </a>
                      <a href="https://nouns.wtf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-nounRed transition-colors">
                          <div className="w-4 h-4 bg-nounRed rounded-sm"></div> Nouns.wtf
                      </a>
                  </div>
              </div>

          </div>
      </footer>
  );
};
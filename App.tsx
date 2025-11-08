
import React, { useState, useCallback } from 'react';
import { AdGeneratorForm } from './components/AdGeneratorForm';
import { Header } from './components/Header';
import { BannerDisplay } from './components/BannerDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generateAdImage } from './services/geminiService';
import { BANNER_SIZES } from './constants';
import type { GeneratedBanner, FormState } from './types';
import { SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [generatedBanners, setGeneratedBanners] = useState<GeneratedBanner[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState | null>(null);

  const handleGenerateBanners = useCallback(async (currentFormState: FormState) => {
    setIsLoading(true);
    setError(null);
    setGeneratedBanners([]);
    setFormState(currentFormState);

    const prompt = `Create a vibrant and professional ad creative for a banner. The product is: "${currentFormState.description}". The style should be eye-catching and suitable for online advertising. Do not include any text, logos, or words in the image. Focus on a clean, visually appealing product shot or lifestyle image related to the product.`;
    
    try {
      const imageUrl = await generateAdImage(prompt, currentFormState.aspectRatio);
      
      const banners = BANNER_SIZES.map(size => ({
        ...size,
        imageUrl,
      }));
      
      setGeneratedBanners(banners);
    } catch (e) {
      console.error(e);
      setError('Failed to generate ad image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        <main>
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 md:p-8 shadow-2xl shadow-indigo-900/10">
            <AdGeneratorForm onSubmit={handleGenerateBanners} isLoading={isLoading} />
          </div>

          {isLoading && <LoadingSpinner />}
          
          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">
              <p>{error}</p>
            </div>
          )}

          {generatedBanners.length > 0 && formState && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-8 flex items-center justify-center gap-3">
                <SparklesIcon /> Your Generated Banners
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                {generatedBanners.map(banner => (
                  <BannerDisplay
                    key={banner.name}
                    banner={banner}
                    description={formState.description}
                    url={formState.url}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
       <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;

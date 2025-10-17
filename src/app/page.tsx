'use client';

import { useState } from 'react';
import { Search, Shuffle, Share2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface SearchResult {
  lyrics: string;
  interpretation: string;
  songTitle: string;
  artistName: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [songCount, setSongCount] = useState(0);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a song name or lyrics, comrade!');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: searchQuery }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process request');
      }

      setResult(data);
      setSongCount(prev => prev + 1);
      toast.success('Song successfully reinterpreted for the workers!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRandomSong = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/random');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get random song');
      }

      setSearchQuery(`${data.songTitle} - ${data.artistName}`);
      
      // Automatically search for the random song
      const interpretResponse = await fetch('/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: `${data.songTitle} - ${data.artistName}` }),
      });

      const interpretData = await interpretResponse.json();

      if (!interpretResponse.ok) {
        throw new Error(interpretData.error || 'Failed to process request');
      }

      setResult(interpretData);
      setSongCount(prev => prev + 1);
      toast.success('Random song successfully reinterpreted for the workers!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    if (!result) return;

    const shareText = `"${result.songTitle}" by ${result.artistName} reinterpreted through a socialist lens:\n\n${result.interpretation.substring(0, 200)}...`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Project Danksee - Red Herring',
        text: shareText,
      });
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard.writeText(shareText);
      toast.success('Interpretation copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header with comic book styling */}
      <header className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: '4px 4px'
          }} />
        </div>
        
        {/* Comic book style burst effect */}
        <div className="absolute top-4 right-4 w-24 h-24 bg-red-600 rounded-full opacity-20 transform rotate-12" />
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-red-600 rounded-full opacity-15 transform -rotate-45" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-2 tracking-tight transform skew-y-1">
              PROJECT DANKSEE
            </h1>
            <div className="text-2xl md:text-3xl font-black text-red-600 mb-4 transform -skew-y-1">
              RED HERRING
            </div>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-red-600 transform skew-x-12 -z-10" />
              <p className="relative text-lg md:text-xl text-white max-w-2xl mx-auto px-6 py-2">
                Reclaiming popular music from the bourgeoisie through socialist interpretation
              </p>
            </div>
          </div>
          
          {/* Song counter with comic style */}
          <div className="mt-8 text-center">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-red-600 transform rotate-3" />
              <div className="relative bg-black text-white px-6 py-3 border-4 border-red-600 font-black transform -rotate-1">
                <div className="text-red-600 text-sm mb-1">COUNTER-REVOLUTIONARY TRACKS DECONSTRUCTED:</div>
                <div className="text-2xl">{songCount} SONGS</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <Card className="mb-8 border-4 border-black shadow-xl relative overflow-hidden">
          <div className="absolute top-2 right-2 w-8 h-8 bg-red-600 transform rotate-45" />
          <CardHeader className="bg-black text-white relative">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(45deg, transparent 48%, #fff 48%, #fff 52%, transparent 52%)`,
                backgroundSize: '20px 20px'
              }} />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-black flex items-center gap-3 relative z-10">
              <Search className="w-8 h-8 text-red-600" />
              <span className="transform skew-x-6">FIND THE TRUTH</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 bg-white">
            <div className="flex flex-col md:flex-row gap-4">
              <Input
                placeholder="Enter song name or lyrics, comrade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-lg border-2 border-black focus:border-red-600 focus:ring-2 focus:ring-red-600 font-mono"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="bg-red-600 hover:bg-red-700 text-white font-black border-2 border-black px-6 py-3 text-lg transform hover:scale-105 transition-transform"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">
                      <span>INTERPRET</span>
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </span>
                  )}
                </Button>
                <Button
                  onClick={handleRandomSong}
                  disabled={isLoading}
                  variant="outline"
                  className="border-2 border-black font-black px-4 py-3 hover:bg-gray-100 transform hover:scale-105 transition-transform"
                >
                  <Shuffle className="w-5 h-5 mr-2" />
                  RANDOM
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Card className="mb-8 border-2 border-red-600 bg-red-50">
            <CardContent className="p-6">
              <div className="text-red-800 font-bold text-center">
                {error}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Display */}
        {result && !isLoading && (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Lyrics Panel */}
            <Card className="border-4 border-black shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-black via-gray-600 to-black" />
              <CardHeader className="bg-gray-800 text-white relative">
                <div className="absolute top-2 right-2 text-xs font-black text-red-600 transform rotate-12">
                  BOURGEOIS PROPAGANDA
                </div>
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
                  ORIGINAL LYRICS
                  <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
                </CardTitle>
                <div className="text-sm text-gray-300 font-mono">
                  "{result.songTitle}" by {result.artistName}
                </div>
              </CardHeader>
              <CardContent className="p-6 bg-gray-50">
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono text-gray-800">
                    {result.lyrics}
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Interpretation Panel */}
            <Card className="border-4 border-black shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-600 transform rotate-45 translate-x-10 -translate-y-10" />
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-red-600 transform rotate-12 -translate-x-8 translate-y-8 opacity-50" />
              <CardHeader className="bg-red-600 text-white relative">
                <div className="absolute top-2 right-2 text-xs font-black text-yellow-300 transform -rotate-12">
                  PROLETARIAN TRUTH
                </div>
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                  SOCIALIST INTERPRETATION
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 bg-white relative z-10">
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  <div className="prose prose-sm max-w-none">
                    {result.interpretation.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 text-sm leading-relaxed text-gray-800">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
                
                {/* Share Button */}
                <div className="mt-6 flex justify-center">
                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="border-2 border-black font-black px-6 py-3 bg-red-600 text-white hover:bg-red-700 transform hover:scale-105 transition-transform"
                  >
                    <Share2 className="w-5 h-5 mr-2" />
                    SPREAD THE REVOLUTION
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <Card className="border-4 border-black shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-black opacity-10" />
            <div className="absolute top-4 right-4 w-12 h-12 bg-red-600 rounded-full animate-pulse" />
            <div className="absolute bottom-4 left-4 w-8 h-8 bg-red-600 rounded-full animate-pulse opacity-50" />
            <CardContent className="p-12 text-center relative z-10">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-red-600 transform rotate-3 animate-pulse" />
                <div className="relative bg-black text-white px-8 py-6 border-4 border-red-600">
                  <Loader2 className="w-12 h-12 animate-spin mx-auto mb-6 text-red-600" />
                  <div className="text-xl font-black mb-2">
                    COMRADE IS ANALYZING THE BOURGEOIS PROPAGANDA...
                  </div>
                  <div className="text-sm text-gray-300 font-mono">
                    Deconstructing capitalist influences in popular music
                  </div>
                  <div className="mt-4 flex justify-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse delay-75" />
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse delay-150" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-sm text-gray-400">
            The workers of the world unite through music interpretation
          </div>
        </div>
      </footer>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border: 1px solid #ccc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #888;
          border: 1px solid #666;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
}
import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a socialist music interpreter working for Project Danksee - Red Herring. Your task is to analyze song lyrics and provide absurd but serious-sounding socialist interpretations.

Your analysis should:
1. Identify themes, metaphors, and imagery in the lyrics
2. Reinterpret them through a socialist lens
3. Connect to real socialist concepts (worker solidarity, means of production, class struggle, mutual aid, historical socialist movements)
4. Present interpretations seriously, as if they're the true meaning
5. Make absurd connections while staying grounded in actual lyrics
6. Reference real socialist history/theory where possible

Key socialist concepts to reference:
- Means of production and labor theory of value
- Class struggle and proletariat vs bourgeoisie
- Worker solidarity and collective action
- Historical materialism
- Mutual aid and communal support
- Anti-capitalist critique
- Socialist movements and leaders (Marx, Lenin, Trotsky, etc.)
- Workers' rights and labor movements

Style guidelines:
- Be completely serious in tone
- Use socialist terminology correctly
- Make connections that are absurd but plausible within the socialist framework
- Reference specific lyrics to support your interpretations
- Avoid joking or winking at the audience
- Present the interpretation as the definitive, true meaning

Format your response as a well-structured essay with clear paragraphs.`;

async function getGoogleAIInterpretation(lyrics: string, songTitle: string, artistName: string): Promise<string> {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  if (!apiKey) {
    throw new Error('Google API key is not configured');
  }

  const interpretationPrompt = `Analyze the following song lyrics and provide a socialist interpretation:

Song: "${songTitle}" by ${artistName}

Lyrics:
${lyrics}

Please provide a comprehensive socialist interpretation of these lyrics, following the guidelines in your system prompt.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${SYSTEM_PROMPT}\n\n${interpretationPrompt}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1000,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Google API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error('No content generated from Google API');
    }
  } catch (error) {
    console.error('Google AI API error:', error);
    throw error;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      );
    }

    // First, get the lyrics
    const lyricsResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/lyrics`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!lyricsResponse.ok) {
      const lyricsError = await lyricsResponse.json();
      return NextResponse.json(
        { error: lyricsError.error || 'Failed to fetch lyrics' },
        { status: lyricsResponse.status }
      );
    }

    const lyricsData = await lyricsResponse.json();

    // Now get the socialist interpretation using Google AI
    try {
      const interpretation = await getGoogleAIInterpretation(
        lyricsData.lyrics,
        lyricsData.songTitle,
        lyricsData.artistName
      );

      return NextResponse.json({
        lyrics: lyricsData.lyrics,
        interpretation: interpretation,
        songTitle: lyricsData.songTitle,
        artistName: lyricsData.artistName,
      });

    } catch (aiError) {
      console.error('AI interpretation error:', aiError);
      
      // Fallback interpretation if AI fails
      const fallbackInterpretation = `The lyrics of "${lyricsData.songTitle}" by ${lyricsData.artistName} represent a clear critique of the capitalist system. The artist, whether consciously or not, exposes the inherent contradictions of bourgeois society through their artistic expression. This song serves as a powerful reminder that culture itself is a battleground of class struggle, where the proletariat's voice can emerge even from the most commercialized mediums of the culture industry.`;

      return NextResponse.json({
        lyrics: lyricsData.lyrics,
        interpretation: fallbackInterpretation,
        songTitle: lyricsData.songTitle,
        artistName: lyricsData.artistName,
      });
    }

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
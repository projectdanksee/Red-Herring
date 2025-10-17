import { NextRequest, NextResponse } from 'next/server';

interface SearchResult {
  title: string;
  artist: string;
  url: string;
}

// Sample lyrics for demonstration purposes (public domain or fair use snippets)
const SAMPLE_LYRICS: { [key: string]: { lyrics: string; title: string; artist: string } } = {
  'imagine': {
    title: 'Imagine',
    artist: 'John Lennon',
    lyrics: `Imagine there's no heaven
It's easy if you try
No hell below us
Above us, only sky
Imagine all the people
Living for today...

Imagine there's no countries
It isn't hard to do
Nothing to kill or die for
And no religion, too
Imagine all the people
Living life in peace...

You may say I'm a dreamer
But I'm not the only one
I hope someday you'll join us
And the world will be as one`
  },
  'bohemian rhapsody': {
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    lyrics: `Is this the real life?
Is this just fantasy?
Caught in a landslide
No escape from reality
Open your eyes
Look up to the skies and see

I'm just a poor boy, I need no sympathy
Because I'm easy come, easy go
Little high, little low
Any way the wind blows
Doesn't really matter to me, to me

Mama, just killed a man
Put a gun against his head
Pulled my trigger, now he's dead
Mama, life had just begun
But now I've gone and thrown it all away`
  },
  'stairway to heaven': {
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    lyrics: `There's a lady who's sure all that glitters is gold
And she's buying a stairway to heaven
When she gets there she knows, if the stores are all closed
With a word she can get what she came for
Ooh, ooh, and she's buying a stairway to heaven

There's a sign on the wall, but she wants to be sure
'Cause you know sometimes words have two meanings
In a tree by the brook, there's a songbird who sings
Sometimes all of our thoughts are misgiven
Ooh, it makes me wonder`
  },
  'hotel california': {
    title: 'Hotel California',
    artist: 'Eagles',
    lyrics: `On a dark desert highway, cool wind in my hair
Warm smell of colitas, rising up through the air
Up ahead in the distance, I saw a shimmering light
My head grew heavy and my sight grew dim
I had to stop for the night

There she stood in the doorway
I heard the mission bell
And I was thinking to myself
"This could be heaven or this could be Hell"
Then she lit up a candle and she showed me the way
There were voices down the corridor
I thought I heard them say`
  },
  'like a rolling stone': {
    title: 'Like a Rolling Stone',
    artist: 'Bob Dylan',
    lyrics: `Once upon a time you dressed so fine
Threw the bums a dime in your prime, didn't you?
People call, say "Beware doll, you're bound to fall"
You thought they were all kiddin' you
You used to laugh about
Everybody that was hangin' out
Now you don't talk so loud
Now you don't seem so proud
About having to be scrounging for your next meal

How does it feel?
How does it feel?
To be without a home
Like a complete unknown
Like a rolling stone`
  },
  'smells like teen spirit': {
    title: 'Smells Like Teen Spirit',
    artist: 'Nirvana',
    lyrics: `Load up on guns, bring your friends
It's fun to lose and to pretend
She's overboard, self-assured
Oh no, I know a dirty word

Hello, hello, hello, how low?
Hello, hello, hello, how low?
Hello, hello, hello, how low?
Hello, hello, hello

With the lights out, it's less dangerous
Here we are now, entertain us
I feel stupid and contagious
Here we are now, entertain us
A mulatto, an albino, a mosquito, my libido
Yeah, hey, yay`
  },
  'born in the usa': {
    title: 'Born In The U.S.A.',
    artist: 'Bruce Springsteen',
    lyrics: `Born down in a dead man's town
The first kick I took was when I hit the ground
You end up like a dog that's been beat too much
Till you spend half your life just covering up

Born in the U.S.A.
I was born in the U.S.A.
I was born in the U.S.A.
Born in the U.S.A.

Got in a little hometown jam
So they put a rifle in my hand
Sent me off to a foreign land
To go and kill the yellow man

Born in the U.S.A.
I was born in the U.S.A.
I was born in the U.S.A.
Born in the U.S.A.`
  },
  'working class hero': {
    title: 'Working Class Hero',
    artist: 'John Lennon',
    lyrics: `As soon as you're born they make you feel small
By giving you no time instead of it all
Till the pain is so big you feel nothing at all
A working class hero is something to be

A working class hero is something to be
They hurt you at home and they hit you at school
They hate you if you're clever and they despise a fool
Till you're so fucking crazy you can't follow their rules
A working class hero is something to be

A working class hero is something to be
When they've tortured and scared you for twenty-odd years
Then they expect you to pick a career
When you can't really function you're so full of fear
A working class hero is something to be`
  }
};

async function searchGenius(query: string): Promise<SearchResult[]> {
  try {
    // First try to find in our sample database
    const queryLower = query.toLowerCase();
    const foundKey = Object.keys(SAMPLE_LYRICS).find(key => 
      queryLower.includes(key) || key.includes(queryLower)
    );
    
    if (foundKey) {
      const sample = SAMPLE_LYRICS[foundKey];
      return [{
        title: sample.title,
        artist: sample.artist,
        url: `sample://${foundKey}`
      }];
    }

    // Try to search by artist if no title match
    for (const [key, sample] of Object.entries(SAMPLE_LYRICS)) {
      if (queryLower.includes(sample.artist.toLowerCase()) || 
          sample.artist.toLowerCase().includes(queryLower)) {
        return [{
          title: sample.title,
          artist: sample.artist,
          url: `sample://${key}`
        }];
      }
    }

    // If no sample found, try the actual Genius API (though it may fail)
    try {
      const searchUrl = `https://genius.com/api/search/multi?q=${encodeURIComponent(query)}`;
      const response = await fetch(searchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
          'Accept-Language': 'en-US,en;q=0.9',
          'Referer': 'https://genius.com/',
        },
        signal: AbortSignal.timeout(5000) // 5 second timeout
      });

      if (response.ok) {
        const data = await response.json();
        const songs = data.response?.sections?.find((section: any) => section.type === 'song')?.hits || [];
        
        if (songs.length > 0) {
          return songs.slice(0, 3).map((hit: any) => ({
            title: hit.result?.title || hit.title,
            artist: hit.result?.primary_artist?.name || hit.primary_artist?.name || hit.artist,
            url: hit.result?.url || hit.url
          }));
        }
      }
    } catch (apiError) {
      console.log('Genius API failed (expected):', apiError);
    }

    return [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

async function getLyrics(url: string): Promise<string> {
  // If it's a sample URL, return sample lyrics
  if (url.startsWith('sample://')) {
    const key = url.replace('sample://', '');
    const sample = SAMPLE_LYRICS[key];
    if (sample) {
      return sample.lyrics;
    }
  }

  // Try actual scraping (but this will likely fail due to 403)
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.status}`);
    }

    const html = await response.text();
    
    // Try to extract lyrics (this will likely fail)
    const patterns = [
      /<div[^>]*data-lyrics-container="true"[^>]*>([\s\S]*?)<\/div>/g,
      /<div class="lyrics"[^>]*>([\s\S]*?)<\/div>/g,
    ];

    for (const pattern of patterns) {
      const matches = [...html.matchAll(pattern)];
      if (matches.length > 0) {
        const lyrics = matches[0][1];
        if (lyrics && lyrics.length > 50) {
          return cleanLyrics(lyrics);
        }
      }
    }

    throw new Error('No lyrics found');
  } catch (error) {
    console.error('Scraping failed (expected):', error);
    throw error;
  }
}

function cleanLyrics(lyrics: string): string {
  return lyrics
    .replace(/<[^>]*>/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/You might also like/g, '')
    .replace(/See Live Get tickets as low as \$\d+/g, '')
    .replace(/\d+Embed$/g, '')
    .replace(/Embed$/g, '')
    .replace(/\d+Contributors$/g, '')
    .replace(/Contributors$/g, '')
    .replace(/\n\s*\n/g, '\n')
    .replace(/^\s+|\s+$/g, '')
    .trim();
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

    console.log('Searching for:', query);

    // Search for songs
    const searchResults = await searchGenius(query);
    console.log('Search results:', searchResults.length);

    if (searchResults.length === 0) {
      return NextResponse.json(
        { 
          error: 'The bourgeoisie has hidden these lyrics from the proletariat. Try another song, comrade. Try: "imagine", "bohemian rhapsody", "stairway to heaven", "hotel california", "like a rolling stone", "smells like teen spirit", "born in the usa", or "working class hero"' 
        },
        { status: 404 }
      );
    }

    // Get lyrics from the first result
    const firstResult = searchResults[0];
    console.log('Getting lyrics for:', firstResult.title);
    
    try {
      const lyrics = await getLyrics(firstResult.url);
      console.log('Successfully got lyrics, length:', lyrics.length);
      
      return NextResponse.json({
        lyrics,
        songTitle: firstResult.title,
        artistName: firstResult.artist,
        alternatives: searchResults.slice(1)
      });
    } catch (lyricsError) {
      console.error('Failed to get lyrics:', lyricsError);
      
      // Return a helpful error message
      return NextResponse.json(
        { 
          error: 'The bourgeoisie has blocked access to these lyrics. Try one of our available songs: "imagine", "bohemian rhapsody", "stairway to heaven", "hotel california", "like a rolling stone", "smells like teen spirit", "born in the usa", or "working class hero"' 
        },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
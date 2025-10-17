import { NextRequest, NextResponse } from 'next/server';

const AVAILABLE_SONGS = [
  { title: "Imagine", artist: "John Lennon" },
  { title: "Bohemian Rhapsody", artist: "Queen" },
  { title: "Stairway to Heaven", artist: "Led Zeppelin" },
  { title: "Hotel California", artist: "Eagles" },
  { title: "Like a Rolling Stone", artist: "Bob Dylan" },
  { title: "Smells Like Teen Spirit", artist: "Nirvana" },
  { title: "Born in the U.S.A.", artist: "Bruce Springsteen" },
  { title: "Working Class Hero", artist: "John Lennon" }
];

export async function GET(request: NextRequest) {
  try {
    const randomIndex = Math.floor(Math.random() * AVAILABLE_SONGS.length);
    const randomSong = AVAILABLE_SONGS[randomIndex];
    
    return NextResponse.json(randomSong);
  } catch (error) {
    console.error('Random song API error:', error);
    return NextResponse.json(
      { error: 'Failed to get random song' },
      { status: 500 }
    );
  }
}
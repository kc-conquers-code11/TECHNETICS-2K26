import { supabase } from '@/lib/supabase';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Timeline } from '@/components/sections/Timeline';
import { Events } from '@/components/sections/Events';
import { Rules } from '@/components/sections/Rules';
import { Footer } from '@/components/sections/Footer';
import { Navbar } from '@/components/Navbar';

// --- FALLBACK DATA ---
const FALLBACK_TIMELINE = [
  { id: 1, title: "Rapid Coding", date: "Oct 24, 2026", venue: "Main Server Arena", desc: "Solve algorithmic puzzles before the creeping lava reaches you." },
  { id: 2, title: "Debug & Rescue", date: "Oct 25, 2026", venue: "The Nether Lab", desc: "Find and fix bugs in legacy codebases to rescue the villagers." },
  { id: 3, title: "Deploy the Chaos", date: "Oct 26, 2026", venue: "The End Dimension", desc: "Build and deploy a full-stack feature while handling random server events." }
];

const FALLBACK_EVENTS = [
  { id: 1, name: "Build Battle", venue: "Creative Hub", time: "10:00 AM", prize: "50,000 XP", desc: "Showcase your UI/UX frontend skills. Build the most stunning interface in 2 hours." },
  { id: 2, name: "Redstone Logic", venue: "Logic Gate A", time: "01:00 PM", prize: "30,000 XP", desc: "A pure backend architecture design contest. Make the circuits work!" },
  { id: 3, name: "Mob Grinder", venue: "Arena 2", time: "04:00 PM", prize: "20,000 XP", desc: "Rapid fire competitive programming. Defeat algorithmic monsters." },
  { id: 4, name: "Potion Crafting", venue: "Brewing Stand", time: "11:00 AM", prize: "25,000 XP", desc: "API integration challenge. Mix the right endpoints to get the desired output." },
  { id: 5, name: "Nether Escape", venue: "Escape Room", time: "03:00 PM", prize: "40,000 XP", desc: "Cybersecurity Capture The Flag (CTF). Find the exploits to escape." },
  { id: 6, name: "Boss Fight", venue: "The End", time: "06:00 PM", prize: "100,000 XP", desc: "The grand finale hackathon. 24 hours to build a revolutionary product." }
];

const FALLBACK_RULES = [
  { id: 1, title: "No Griefing", content: "Respect your fellow developers. Plagiarism or sabotaging other teams' code will result in an immediate ban from the server." },
  { id: 2, title: "Inventory Limits", content: "You may use open-source libraries and frameworks, but paid tools or enterprise APIs are not allowed unless provided by the organizers." },
  { id: 3, title: "Survival Mode", content: "Once the timer starts, you cannot receive external help. Mentors are available only designated safe-zones." },
  { id: 4, title: "The Final Build", content: "All projects must be deployed and a GitHub repository link must be submitted before the countdown reaches zero." }
];

export const dynamic = 'force-dynamic';

export default async function Home() {
  let timelineData: { id: string | number; title: string; date: string; venue: string; desc: string }[] | null = null;
  let eventsData: { id: string | number; name: string; venue: string; time: string; prize: string; desc: string }[] | null = null;
  let rulesData: { id: string | number; title: string; content: string }[] | null = null;

  try {
    // Fetch data from Supabase
    const { data: tData } = await supabase.from('timeline').select('*').order('id', { ascending: true });
    timelineData = tData as { id: string | number; title: string; date: string; venue: string; desc: string }[];
    const { data: eData } = await supabase.from('events').select('*').order('id', { ascending: true });
    eventsData = eData as { id: string | number; name: string; venue: string; time: string; prize: string; desc: string }[];
    const { data: rData } = await supabase.from('rules').select('*').order('id', { ascending: true });
    rulesData = rData as { id: string | number; title: string; content: string }[];
  } catch {
    console.log('Using fallback data because Supabase fetch failed (likely missing credentials).');
  }

  const timeline = timelineData && timelineData.length > 0 ? timelineData : FALLBACK_TIMELINE;
  const events = eventsData && eventsData.length > 0 ? eventsData : FALLBACK_EVENTS;
  const rules = rulesData && rulesData.length > 0 ? rulesData : FALLBACK_RULES;

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Timeline data={timeline} />
      <Events data={events} />
      <Rules data={rules} />
      <Footer />
    </main>
  );
}

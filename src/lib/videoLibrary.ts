export type VideoModule = {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  category: string;
  rating: number;
  image: string;
  description: string;
  modules: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  videoUrl?: string;
  published: boolean;
  requires?: number;
  createdAt: string;
};

export const videoLibrary: VideoModule[] = [
  {
    id: 1,
    title: 'AI Foundations: ChatGPT for Daily Work',
    instructor: 'TrainAI Studio',
    duration: '32 min',
    category: 'Foundations',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    description: 'Learn the core concepts of working with AI tools. Covers prompt engineering basics, use cases, and how to integrate AI into your daily workflow.',
    modules: 4,
    level: 'Beginner',
    videoUrl: '',
    published: true,
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    title: 'Automating Repetitive Tasks with AI',
    instructor: 'TrainAI Studio',
    duration: '48 min',
    category: 'Automation',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    description: 'Build your first automated workflow using AI tools. Covers Zapier + AI integrations, document processing, and email automation.',
    modules: 5,
    level: 'Intermediate',
    videoUrl: '',
    published: true,
    requires: 1,
    createdAt: '2024-01-22',
  },
  {
    id: 3,
    title: 'AI-Powered Sales Outreach at Scale',
    instructor: 'TrainAI Studio',
    duration: '28 min',
    category: 'Sales & Marketing',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800',
    description: 'Personalize outreach at scale using AI. Covers lead research automation, email personalization, and follow-up sequences.',
    modules: 3,
    level: 'Intermediate',
    videoUrl: '',
    published: true,
    requires: 1,
    createdAt: '2024-02-01',
  },
  {
    id: 4,
    title: 'Content Creation & Marketing with AI',
    instructor: 'TrainAI Studio',
    duration: '40 min',
    category: 'Sales & Marketing',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&q=80&w=800',
    description: 'Create high-quality content 10x faster using Claude and ChatGPT. Blog posts, social media, email newsletters, and ad copy.',
    modules: 4,
    level: 'Beginner',
    videoUrl: '',
    published: true,
    createdAt: '2024-02-08',
  },
  {
    id: 5,
    title: 'AI for Operations & Reporting',
    instructor: 'TrainAI Studio',
    duration: '36 min',
    category: 'Operations',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'Automate your reporting pipeline using AI. Covers data analysis, summary generation, and dashboard creation from raw data.',
    modules: 4,
    level: 'Intermediate',
    videoUrl: '',
    published: true,
    createdAt: '2024-02-15',
  },
  {
    id: 6,
    title: 'AI for Legal & Professional Services',
    instructor: 'TrainAI Studio',
    duration: '44 min',
    category: 'Industry-Specific',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    description: 'Purpose-built for legal teams. Document review, contract summarization, client intake automation, and research acceleration.',
    modules: 5,
    level: 'Advanced',
    videoUrl: '',
    published: true,
    requires: 1,
    createdAt: '2024-02-22',
  },
  {
    id: 7,
    title: 'AI for Healthcare & Medical Teams',
    instructor: 'TrainAI Studio',
    duration: '38 min',
    category: 'Industry-Specific',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    description: 'HIPAA-conscious AI workflows for healthcare. Covers ambient scribing, patient communication, and claim documentation.',
    modules: 4,
    level: 'Advanced',
    videoUrl: '',
    published: true,
    requires: 1,
    createdAt: '2024-03-01',
  },
  {
    id: 8,
    title: 'Live Q&A: Advanced Prompt Engineering',
    instructor: 'TrainAI Studio',
    duration: '55 min',
    category: 'Live Replays',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    description: 'Replay of our monthly live Q&A session. Real questions from real teams, answered with practical, actionable prompt strategies.',
    modules: 1,
    level: 'All Levels',
    videoUrl: '',
    published: true,
    createdAt: '2024-03-08',
  },
];

let nextId = videoLibrary.length + 1;

export function addVideo(video: Omit<VideoModule, 'id' | 'createdAt'>): VideoModule {
  const newVideo: VideoModule = {
    ...video,
    id: nextId++,
    createdAt: new Date().toISOString().split('T')[0],
  };
  videoLibrary.push(newVideo);
  return newVideo;
}

export function updateVideo(id: number, updates: Partial<VideoModule>): void {
  const idx = videoLibrary.findIndex(v => v.id === id);
  if (idx !== -1) {
    videoLibrary[idx] = { ...videoLibrary[idx], ...updates };
  }
}

export function deleteVideo(id: number): void {
  const idx = videoLibrary.findIndex(v => v.id === id);
  if (idx !== -1) videoLibrary.splice(idx, 1);
}

export function togglePublished(id: number): void {
  const video = videoLibrary.find(v => v.id === id);
  if (video) video.published = !video.published;
}

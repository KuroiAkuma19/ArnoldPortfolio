export const profile = {
  name: 'Arnold Wilson Fernandes',
  firstName: 'Arnold',
  handle: 'KuroiAkuma19',
  role: 'Computer Engineering Student & Developer',
  location: 'India',
  education: 'St. Francis Institute of Technology',
  educationDetail: 'Computer Engineering',
  lookingFor: 'Internships, open-source collaboration, and junior developer roles.',
  interests: ['Singing', 'Football', 'Photography'],
  avatar: 'https://avatars.githubusercontent.com/u/185193431?v=4',
  github: 'https://github.com/KuroiAkuma19',
  linkedin: 'https://www.linkedin.com/in/arnoldfernandes1945',
  x: 'https://x.com/__arnold__19',
  email: 'arnoldfern.1945@gmail.com',
  bio: [
    'I focus on practical engineering and clean visual design. I believe software should be straightforward, fast, and intuitive to use. Instead of over-complicating things early on, I prioritize building a robust core layout, then refining the user experience with sharp, deliberate design choices.',
    "My experience covers full-stack web apps, mobile, and desktop tools. Whether I'm optimizing database logic in Django or crafting fluid 3D interactions with Three.js, I love bridging the gap between solid backend code and engaging front-end interfaces.",
  ],
  tagline: 'Building practical projects with a clean, visual edge.',
}

export const skillGroups = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin', 'C', 'C++'],
  },
  {
    category: 'Frameworks & Web',
    skills: ['React', 'Three.js', 'Django', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Tools & Databases',
    skills: ['Git', 'GitHub', 'MySQL', 'Vite'],
  },
]

export const excludedRepositoryNames = new Set(['kuroiakuma19', 'testrepo', 'myportfolio', 'personalportfolio'])

export function normalizeRepositoryName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export function categorizeLanguage(language = '') {
  const lower = language.toLowerCase()
  if (['javascript', 'typescript', 'html', 'css', 'vue', 'react'].includes(lower)) return 'web'
  if (['kotlin', 'dart', 'swift'].includes(lower)) return 'mobile'
  if (['python', 'java', 'c', 'c++', 'go', 'rust'].includes(lower)) return 'systems'
  return 'other'
}

export function buildRepositorySummary(repository) {
  const language = repository.language || 'Code'
  return {
    name: repository.name,
    category: categorizeLanguage(language),
    language,
    label: `${language} repository`,
    description: repository.description?.trim() || 'Public GitHub repository by Arnold Wilson Fernandes.',
    repo: repository.html_url,
    stars: repository.stargazers_count ?? 0,
    forks: repository.forks_count ?? 0,
    updatedAt: repository.updated_at,
    tags: [language, ...(repository.topics || []).slice(0, 3)],
    featured: false,
    accent: 'from-emerald-400/20 via-slate-400/10 to-transparent',
  }
}

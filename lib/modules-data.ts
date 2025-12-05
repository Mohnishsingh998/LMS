export interface Lesson {
  id: string
  title: string
  duration: number // in minutes
  videoUrl: string
  description: string
}

export interface Assignment {
  id: string
  title: string
  description: string
  dueDate: string
  requirements: string[]
}

export interface Module {
  id: string
  title: string
  description: string
  category: string
  image: string
  lessons: Lesson[]
  assignments: Assignment[]
  price: number
  isPremium: boolean
  level: "beginner" | "intermediate" | "advanced"
  duration: number // total hours
  studentsEnrolled: number
}

export const modules: Module[] = [
  {
    id: "1",
    title: "Introduction to Nanotechnology",
    description:
      "Learn the fundamentals of nanotechnology, from atomic structures to practical applications in medicine and materials science.",
    category: "Fundamentals",
    image: "/nanotechnology-particles.jpg",
    price: 0,
    isPremium: false,
    level: "beginner",
    duration: 4,
    studentsEnrolled: 1250,
    lessons: [
      {
        id: "l1-1",
        title: "What is Nanotechnology?",
        duration: 12,
        videoUrl: "https://example.com/video1",
        description: "An overview of nanotechnology and its scope",
      },
      {
        id: "l1-2",
        title: "Atomic and Molecular Structures",
        duration: 18,
        videoUrl: "https://example.com/video2",
        description: "Understanding atoms and molecules at nanoscale",
      },
    ],
    assignments: [
      {
        id: "a1-1",
        title: "Nanoparticle Identification",
        description: "Identify and classify different types of nanoparticles",
        dueDate: "2025-01-15",
        requirements: ["Written report", "Classification matrix"],
      },
    ],
  },
  {
    id: "2",
    title: "Nanomaterials and Applications",
    description:
      "Explore advanced nanomaterials and their real-world applications in electronics, energy, and healthcare.",
    category: "Advanced",
    image: "/advanced-materials-science.jpg",
    price: 99,
    isPremium: true,
    level: "intermediate",
    duration: 6,
    studentsEnrolled: 450,
    lessons: [
      {
        id: "l2-1",
        title: "Carbon Nanotubes",
        duration: 20,
        videoUrl: "https://example.com/video3",
        description: "Properties and applications of carbon nanotubes",
      },
      {
        id: "l2-2",
        title: "Quantum Dots",
        duration: 25,
        videoUrl: "https://example.com/video4",
        description: "Understanding and using quantum dots",
      },
    ],
    assignments: [
      {
        id: "a2-1",
        title: "Materials Synthesis Project",
        description: "Design a synthesis process for a nanomaterial",
        dueDate: "2025-02-01",
        requirements: ["Project proposal", "Synthesis steps", "Expected outcomes"],
      },
    ],
  },
  {
    id: "3",
    title: "Nanotechnology in Medicine",
    description:
      "Discover how nanotechnology is revolutionizing healthcare with targeted drug delivery, diagnostics, and tissue engineering.",
    category: "Healthcare",
    image: "/medical-nanotechnology.jpg",
    price: 149,
    isPremium: true,
    level: "advanced",
    duration: 8,
    studentsEnrolled: 320,
    lessons: [
      {
        id: "l3-1",
        title: "Drug Delivery Systems",
        duration: 22,
        videoUrl: "https://example.com/video5",
        description: "Nanoparticles for targeted drug delivery",
      },
      {
        id: "l3-2",
        title: "Biosensors and Diagnostics",
        duration: 28,
        videoUrl: "https://example.com/video6",
        description: "Nanotech-based diagnostic tools",
      },
    ],
    assignments: [
      {
        id: "a3-1",
        title: "Medical Application Case Study",
        description: "Analyze a real-world nano-medical application",
        dueDate: "2025-02-15",
        requirements: ["Case study report", "Technical analysis", "Future prospects"],
      },
    ],
  },
]

// Blog Article Data, Categories and Tags

export interface BlogPost {
  id: number;
  category: string;
  tags: string[];
  title: string;
  description: string;
  date: string;
  readTime: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    category: "React",
    tags: ["React", "Components", "Frontend"],
    title: "Understanding React Component Architecture",
    description:
      "Learn how reusable components help developers build scalable and maintainable React applications.",
    date: "December 10, 2026",
    readTime: "5 min read",
    content: [
      "React is a popular JavaScript library for building user interfaces.",
      "Components are the building blocks of React applications. They allow developers to divide large interfaces into smaller reusable pieces.",
      "A good component architecture makes applications easier to understand, maintain, and expand.",
    ],
  },
  {
    id: 2,
    category: "JavaScript",
    tags: ["JavaScript", "ES6", "Programming"],
    title: "JavaScript Concepts Every Developer Should Know",
    description:
      "Explore essential JavaScript concepts that help you write cleaner and more efficient code.",
    date: "December 08, 2026",
    readTime: "7 min read",
    content: [
      "JavaScript is an essential programming language for modern web development.",
      "Understanding variables, functions, arrays, objects, and asynchronous JavaScript helps developers write better applications.",
      "Regular practice with these concepts improves problem-solving skills.",
    ],
  },
  {
    id: 3,
    category: "CSS",
    tags: ["CSS", "Responsive Design", "UI Design"],
    title: "Building Modern Interfaces with CSS",
    description:
      "Discover how modern CSS techniques can help create responsive and beautiful user interfaces.",
    date: "December 05, 2026",
    readTime: "4 min read",
    content: [
      "CSS controls the visual appearance of web applications.",
      "Modern CSS features such as Flexbox, Grid, transitions, and media queries help developers create responsive interfaces.",
      "Combining these features makes it possible to build attractive layouts for different screen sizes.",
    ],
  },
];
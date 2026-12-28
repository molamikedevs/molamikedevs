type Question = { question: string; answer: string };

// Quick answers shown on the page. Anything else goes to the assistant.
export const questions: Question[] = [
  {
    question: 'Why would Lamin fit a junior role?',
    answer:
      'He has shipped a full-stack app that 65 real students use every week, from the database and its security rules to the interface.',
  },
  {
    question: 'What has he built?',
    answer:
      'Dersly, a learning platform for his own students. Estatly, a property management platform with three roles. TinyMoviez, a movie dashboard with no framework.',
  },
  {
    question: 'Is he open to work?',
    answer:
      'Yes. He is looking for a junior developer role, remote or on-site, and is moving to Dubai in January 2027.',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for visible FAQs.
 * Mirror these exact questions and answers in index.html FAQPage JSON-LD.
 * Run `npm run seo:validate` to verify parity.
 */
export const FAQS: readonly FAQItem[] = [
  {
    question: 'How long is the Full Stack Java course at ShiftEduTech?',
    answer:
      'The Full Stack Java program is 4 months long (Monday to Saturday, 2+ hours per day) and covers Core Java, frameworks, frontend skills, real-time projects, and interview preparation for placement.',
  },
  {
    question: 'Does ShiftEduTech provide placement support for Java students?',
    answer:
      'Yes. ShiftEduTech provides 100% placement assistance including resume building, mock interviews, interview preparation, LinkedIn profile optimization, and company referrals to help students pursue Java developer roles after the course.',
  },
  {
    question: 'What are the prerequisites for the Full Stack Java course?',
    answer:
      'No prior professional Java experience is required. The course is designed for beginners and career switchers who are ready to learn consistently for 4 months.',
  },
  {
    question: 'What are the fees for the Full Stack Java course in Hyderabad?',
    answer:
      'Course fees are shared during counseling after your free demo classes. You can attend 3 free demo sessions with no upfront payment before deciding to enroll.',
  },
  {
    question: 'Can I attend a free demo class before joining?',
    answer:
      'Yes. ShiftEduTech offers 3 free demo classes at its Hyderabad (Kondapur/KPHB) and Eluru locations. Book a demo online or call +91 96405 91713.',
  },
  {
    question: 'Which technologies are covered in the curriculum?',
    answer:
      'The curriculum covers Core and Advanced Java, Swings & AWT, Servlets & JSP, Spring Framework, Spring Boot, REST APIs, HTML5, CSS3, JavaScript basics, MySQL, Oracle, Supabase, Git/GitHub, Maven, Gradle, Apache Tomcat, and AI productivity tools.',
  },
  {
    question: 'Where are ShiftEduTech classes conducted — online or offline?',
    answer:
      'ShiftEduTech offers live classes in both classroom (offline) and online modes. Classroom centers serve Hyderabad (Kondapur/KPHB) and Eluru, Andhra Pradesh.',
  },
  {
    question: 'Will I receive an internship offer letter and certificate?',
    answer:
      'Yes. Students receive an Internship Offer Letter upon enrollment and earn an Internship Certificate upon completing the course and its 4+ real-time projects.',
  },
] as const;

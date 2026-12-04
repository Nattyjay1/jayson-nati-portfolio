export interface Certification {
  id: number;
  name: string;
  issuer: string;
  category: string;
  image: string;
  certificate: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    category: "Cybersecurity",
    image:
      "/images/certificate-pic/cisco-introduction-cybersecurity.webp",
    certificate:
      "/certificates/cisco-introduction-cybersecurity.pdf",
  },

  {
    id: 2,
    name: "Cybersecurity Ethical Hacking",
    issuer: "DICT MIMAROPA",
    category: "Cybersecurity",
    image:
      "/images/certificate-pic/dict-ethical-hacking.webp",
    certificate:
      "/certificates/dict-ethical-hacking.pdf",
  },

  {
    id: 3,
    name: "Software Engineering",
    issuer: "DICT LMS",
    category: "Software Development",
    image:
      "/images/certificate-pic/dict-software-engineering.webp",
    certificate:
      "/certificates/dict-software-engineering.pdf",
  },

  {
    id: 4,
    name: "Computer Systems Servicing NC II",
    issuer: "TESDA",
    category: "IT Infrastructure",
    image:
      "/images/certificate-pic/tesda-css-nc2.webp",
    certificate:
      "/certificates/tesda-css-nc2.pdf",
  },

  {
    id: 5,
    name: "Trainer's Methodology I",
    issuer: "TESDA",
    category: "Professional Training",
    image:
      "/images/certificate-pic/tesda-trainers-methodology.webp",
    certificate:
      "/certificates/tesda-trainers-methodology.pdf",
  },

  {
    id: 6,
    name: "Python Essentials 1",
    issuer: "Cisco",
    category: "Software Development",
    image:
      "/images/certificate-pic/cisco-python-essentials-1.webp",
    certificate:
      "/certificates/cisco-python-essentials-1.pdf",
  },

  {
    id: 7,
    name: "Python Essentials 2",
    issuer: "Cisco",
    category: "Software Development",
    image:
      "/images/certificate-pic/cisco-python-essentials-2.webp",
    certificate:
      "/certificates/cisco-python-essentials-2.pdf",
  },
];
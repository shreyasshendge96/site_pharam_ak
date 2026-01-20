
export interface Service {
  id: string;
  title: string;
  description: string;
  useCases: string[];
  benefits: string[];
  icon: React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

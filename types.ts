
export interface WorkExperience {
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  responsibilities: string | string[]; // Allow for both string and array for flexibility
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  graduationDate: string;
}

export interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  profilePicture?: string | null;
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
}

export type Template = 'professional' | 'creative' | 'elegant' | 'minimalist';

export interface QualificationMatch {
  userQualification: string;
  jobRequirement: string;
  explanation: string;
}

export interface KeywordGap {
    keyword: string;
    reason: string;
}

export interface LearningResource {
  title: string;
  type: 'Article' | 'Video' | 'Course';
  url: string;
}

// Represents the AI-tailored resume content as structured data
export interface TailoredResumeData {
  fullName: string;
  jobTitle: string;
  contact: {
    email: string;
    phone: string;
    website?: string;
    address?: string;
  };
  summary: string;
  workExperience: Array<{
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    responsibilities: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    fieldOfStudy?: string;
    graduationDate: string;
  }>;
  skills: string[];
  additionalInfo?: Array<{
    title: string;
    details: string;
  }>
}


export interface AnalysisResult {
  tailoredResume: TailoredResumeData;
  atsScore: number;
  atsScoreExplanation: string;
  qualificationMatches: QualificationMatch[];
  keywordGaps: KeywordGap[];
  learningResources: LearningResource[];
}

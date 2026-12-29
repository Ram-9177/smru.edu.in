// The course catalogue as the public pages read it (lib/developer/academic-schools.ts).

export type AcademicProgram = {
  id?: string;
  slug?: string;
  name: string;
  level?: string;
  overview?: string;
  duration?: string;
  eligibility?: string;
  partnerCode?: string;
  partnerCodes?: string[];
  partnerLeadUrl?: string;
};

export type AcademicDepartment = {
  id?: string;
  slug?: string;
  name: string;
  short?: string;
  about?: string;
  programs?: AcademicProgram[];
};

export type AcademicSchool = {
  id?: string;
  slug: string;
  name: string;
  short?: string;
  about?: string;
  overview?: string;
  visibility?: string;
  departments?: AcademicDepartment[];
  vision?: string[];
  mission?: string[];
  facilities?: { name: string; desc: string }[];
};

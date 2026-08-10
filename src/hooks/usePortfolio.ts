import { useState, useMemo } from 'react';
import type { PortfolioData, ProjectItem, ExperienceItem } from '../types/portfolio';
import rawPortfolioData from '../data/portfolio.json';

export interface UsePortfolioReturn {
  data: PortfolioData;
  loading: boolean;
  error: Error | null;
  highlightedProjects: ProjectItem[];
  allProjects: ProjectItem[];
  sortedProjects: ProjectItem[];
  experience: ExperienceItem[];
  getProjectById: (id: string) => ProjectItem | undefined;
}

export function usePortfolio(): UsePortfolioReturn {
  const [data] = useState<PortfolioData>(rawPortfolioData as unknown as PortfolioData);
  const [loading] = useState<boolean>(false);
  const [error] = useState<Error | null>(null);

  // Memoized calculations: highlight: true sorted first
  const sortedProjects = useMemo(() => {
    if (!data?.projects) return [];
    return [...data.projects].sort((a, b) => {
      if (a.highlight === b.highlight) return 0;
      return a.highlight ? -1 : 1;
    });
  }, [data?.projects]);

  const highlightedProjects = useMemo(() => {
    return sortedProjects.filter((p) => p.highlight);
  }, [sortedProjects]);

  const getProjectById = (id: string): ProjectItem | undefined => {
    return data?.projects.find((p) => p.id === id);
  };

  return {
    data,
    loading,
    error,
    highlightedProjects,
    allProjects: data.projects,
    sortedProjects,
    experience: data.experience,
    getProjectById,
  };
}

export default usePortfolio;

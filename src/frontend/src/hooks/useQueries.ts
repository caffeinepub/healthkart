import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Article, ContactSubmission, SheetsIntegrationDiagnostics } from '../backend';

// Query to get all articles
export function useGetAllArticles() {
  const { actor, isFetching } = useActor();

  return useQuery<Article[]>({
    queryKey: ['articles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

// Query to get a specific article by ID
export function useGetArticleById(id: bigint | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<Article | null>({
    queryKey: ['article', id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      try {
        return await actor.getArticleById(id);
      } catch (error) {
        console.error('Error fetching article:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

// Query to get Google Sheets integration diagnostics
export function useGetSheetsIntegrationDiagnostics() {
  const { actor, isFetching } = useActor();

  return useQuery<SheetsIntegrationDiagnostics>({
    queryKey: ['sheetsIntegrationDiagnostics'],
    queryFn: async () => {
      if (!actor) return { lastSheetsSubmissionResponse: undefined, lastSheetsSubmissionRequest: undefined };
      return actor.getSheetsIntegrationDiagnostics();
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutation to submit contact form (submits to backend and attempts Google Sheets sync)
export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<
    { submissionId: bigint; sheetsSuccess: boolean; sheetsError?: string },
    Error,
    {
      name: string;
      email: string;
      phone: string;
      zipCode: string;
      topicOfInterest: string;
    }
  >({
    mutationFn: async (data) => {
      if (!actor) throw new Error('Actor not initialized');
      
      try {
        // Submit to backend (which also attempts Google Sheets submission)
        const submissionId = await actor.submitContact(
          data.name,
          data.email,
          data.phone,
          data.zipCode,
          data.topicOfInterest
        );
        
        // Check if Sheets sync succeeded by querying diagnostics
        const diagnostics = await actor.getSheetsIntegrationDiagnostics();
        const sheetsResponse = diagnostics.lastSheetsSubmissionResponse;
        
        // If the response indicates an error, the Sheets sync failed
        const sheetsSuccess = sheetsResponse !== 'Error' && !sheetsResponse?.includes('Error');
        
        return {
          submissionId,
          sheetsSuccess,
          sheetsError: sheetsSuccess ? undefined : sheetsResponse || 'Unknown error'
        };
      } catch (error) {
        // If the backend trapped, it means the submission failed entirely
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactSubmissions'] });
      queryClient.invalidateQueries({ queryKey: ['sheetsIntegrationDiagnostics'] });
    },
  });
}

// Mutation to add a new article (admin functionality)
export function useAddArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      content: string;
      author: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addArticle(data.title, data.content, data.author, data.category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
}

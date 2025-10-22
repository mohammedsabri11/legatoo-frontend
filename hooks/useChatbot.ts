import { useMutation } from "@tanstack/react-query";
import { authApi } from "@/lib/api/auth";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  results?: Array<{
    chunk_id: number;
    content: string;
    similarity: number;
    source_type: string;
    law_metadata: {
      law_name: string;
      article_number: string;
    };
  }>;
  total_results?: number;
}

export function useSearchSimilarLaws() {
  return useMutation({
    mutationFn: (params: {
      query: string;
      top_k?: number;
      threshold?: number;
    }) => authApi.searchSimilarLaws(params),
  });
}


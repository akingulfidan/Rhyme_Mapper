import type { Target } from "./rhyme_graph_types";

export interface BackendResponse {
  lexicon: Record<string, string[]>;
  paths: Target[][];
  word_array: string[][];
}
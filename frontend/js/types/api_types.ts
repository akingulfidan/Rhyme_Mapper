export interface BackendResponse {
  lexicon: Record<string, string[]>;
  wordArray: string[][];
  instanceGraphs: InstanceGraph[];
}

export interface InstanceGraph {
  directed: boolean;
  multigraph: boolean;
  graph: Record<string, unknown>;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface GraphNode {
  id: number[];
}

export interface GraphEdge {
  source: number[]
  target: number[]
}
import type { GraphEdge, InstanceGraph } from "./api_types";

export interface IRhymeGraph {
  container: d3.Selection<SVGSVGElement, unknown, null, undefined>;
  graph: d3.Selection<SVGGElement, unknown, null, undefined>;
  rhymeGroup: d3.Selection<SVGGElement, unknown, null, undefined>;
  phonemeGroup: d3.Selection<SVGGElement, unknown, null, undefined>;
  lineNumberGroup: d3.Selection<SVGGElement, unknown, null, undefined>;
  zoom: d3.ZoomBehavior<SVGSVGElement, unknown>;
  identityTransform: d3.ZoomTransform;
  onDataChanged: (() => void)[];
  lineStartHeights: number[];
  graphMode: string;
  instanceGraphs: InstanceGraph[];

  destroy(): void;
  maxLineLength(): number;
  updatePositions(): void;
  changeGraphMode(graphMode: string): void;
  inputData(
    lexicon: Record<string, string[]>,
    wordArray: string[][],
    instanceGraphs: InstanceGraph[],
  ): void;
  calculateRhymePosition(phones: IPhone[], dim: string): number;
  createSvgPath(target_words: GraphEdge[]): string;
  drawPaths(): void;
  drawPhonemes(): void;
  drawLineNumbers(): void;
  renderGraph(): void;
  resetView(): void;
}

export type FilterFunction = (rhyme_path: InstanceGraph) => boolean;
export type FilterGenerator = (parameter : any) => FilterFunction;

export interface IPhone {
  sound: string;
  primaryStress: boolean;
  secondaryStress: boolean;
  x: number;
  y: number;
  assignPosition(x: number, y: number): void;
}

export interface IWord {
  text: string;
  phones: IPhone[];
  stress_to_end: IPhone[];
}

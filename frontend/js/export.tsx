import { getGraphContext } from "./context";
import { InputRow } from "./ui_utils";
import * as svgExport from "svg-exportjs-browser";

export default Export;

function Export() {
  return (
    <div id="settings" className="TabContent">
      <ExportSvg />
      <ExportPng />
      <ExportJpeg />
    </div>
  );
}

function ExportSvg() {
  const { graphSvgRef } = getGraphContext();

  async function handleClick() {
    if (!graphSvgRef.current) {
      throw new Error("[ExportSvg] Ref to the svg element does not exist");
    }
    await svgExport.downloadSvg(graphSvgRef.current, "svg_export");
  }

  return (
    <InputRow>
      <button id="exportSvg" onClick={handleClick}>
        Export SVG
      </button>
    </InputRow>
  );
}

function ExportPng() {
  const { graphSvgRef } = getGraphContext();

  async function handleClick() {
    if (!graphSvgRef.current) {
      throw new Error("[ExportPng] Ref to the svg element does not exist");
    }
    await svgExport.downloadPng(graphSvgRef.current, "png_export");
  }

  return (
    <InputRow>
      <button id="exportPng" onClick={handleClick}>
        Export PNG
      </button>
    </InputRow>
  );
}

function ExportJpeg() {
  const { graphSvgRef } = getGraphContext();

  async function handleClick() {
    if (!graphSvgRef.current) {
      throw new Error("[ExportPng] Ref to the svg element does not exist");
    }
    await svgExport.downloadJpeg(graphSvgRef.current, "jpeg_export");
  }

  return (
    <InputRow>
      <button id="exportJpeg" onClick={handleClick}>
        Export JPEG
      </button>
    </InputRow>
  );
}

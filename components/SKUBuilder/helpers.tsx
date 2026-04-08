export const SEGMENT_BB_CATEGORY: Record<string, string> = {
    AC: "Accessory",
    PU: "Pump",
    TO: "Tool",
    CC: "Common Component",
    SC: "SILCA Collaboration",
    RM: "Raw Material",
    AP: "Apparel",
    PG: "Packaging",
  };
   
  export const SEGMENT_CCC_FAMILY: Record<string, string> = {
    "001": "Super Pista",
    "002": "Pista",
    "003": "Imperatore",
    "004": "Impero",
    "005": "Ultimate",
    "006": "Tattico",
    "007": "Cielo",
    "008": "Mensola",
    "009": "Eolo",
    "010": "Leggero",
    "097": "Bulk Supplies",
    "098": "Standard Hardware",
    "099": "Promotional Items",
    "970": "M6x1 Hardware",
    "971": "M5x0.8 Hardware",
    "972": "M4x0.7 Hardware",
  };
   
  export const SEGMENT_DDD_TYPE: Record<string, string> = {
    ASY: "Assembly",
    COI: "Component / Individual",
    PKG: "Package",
    RAW: "Raw Material",
    JIG: "Jig / Fixture",
    TOL: "Tool",
  };
   
  export const SEGMENT_EE_SIZE: Record<string, string> = {
    "00": "One Size / Universal",
    "01": "Small / 60mm",
    "02": "Medium / 80mm",
    "03": "Large / 100mm",
    "04": "Extra Large / 120mm",
    "10": "200mm",
    "20": "300mm",
    "30": "400mm",
    "40": "500mm",
  };
   
 export const SEGMENT_FF_COLOR: Record<string, string> = {
    "00": "Standard / No Finish",
    BK: "Black",
    RD: "Red",
    SL: "Silver",
    GD: "Gold",
    BL: "Blue",
    GR: "Green",
    CH: "Charcoal",
    TI: "Titanium",
    CP: "Copper",
    NB: "Natural / Bare",
  };
   
  // ─── Types & helpers ──────────────────────────────────────────────────────────
   
 export type SkuState = {
    aa: string;
    bb: string;
    ccc: string;
    ddd: string;
    ee: string;
    ff: string;
  };
   
  export const buildSku = (s: SkuState): string => {
    const parts: string[] = [];
    if (s.aa) parts.push(s.aa);
    if (s.bb) parts.push(s.bb);
    if (s.ccc) parts.push(s.ccc);
    if (s.ddd) parts.push(s.ddd);
    const variant = (s.ee || "") + (s.ff || "");
    if (variant) parts.push(variant);
    return parts.join("-");
  }
   
  export const buildDescription = (s: SkuState): string => {
    const family = s.ccc ? SEGMENT_CCC_FAMILY[s.ccc] : null;
    const type = s.ddd ? SEGMENT_DDD_TYPE[s.ddd] : null;
    const color = s.ff && s.ff !== "00" ? SEGMENT_FF_COLOR[s.ff] : null;
    const size = s.ee && s.ee !== "00" ? SEGMENT_EE_SIZE[s.ee] : null;
    const category = s.bb ? SEGMENT_BB_CATEGORY[s.bb] : null;
   
    const parts: string[] = [];
    if (family) parts.push(family);
    if (category && !family) parts.push(category);
    if (type) parts.push(type);
    if (size) parts.push(size);
    if (color) parts.push(color);
   
    return parts.length > 0 ? parts.join(" ").toUpperCase() : "";
  }
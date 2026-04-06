export function parseProductDescription(raw) {
  const lines = raw.split("\n").map(line => line.trim()).filter(Boolean);

  const data = {
    features: [],
    packaging: {},
  };

  for (let line of lines) {
    // Description
    if (
      /^✅\s?\*/.test(line) || 
      /^\*/.test(line) || 
      /^✅/.test(line)
    ) {
      if (!data.description)
        data.description = line.replace(/✅|\*/g, "").trim();
    }

    // Brand
    else if (/Brand\s*[-:]/i.test(line)) {
      data.brand = line.split(/[-:]/)[1]?.trim();
    }

    // For Whom
    else if (/For\s*[-:]/i.test(line)) {
      data.forWhom = line.split(/[-:]/)[1]?.replace(/['"#]/g, "").trim();
    }

    // Quality
    else if (/Quality\s*[-:]/i.test(line)) {
      data.quality = line.split(/[-:]/)[1]?.trim();
    }

    // Model
    else if (/Model\s*[-:]/i.test(line)) {
      data.model = line.split(/[-:]/)[1]?.trim();
    }

    // Weight / Dimension
    else if (/Weight|Dimension/i.test(line)) {
      data.weight = line.split(/[-:]/)[1]?.trim();
    }

    // Case/Dial Size
    else if (/Case Size|Dial Size/i.test(line)) {
      data.caseSize = line.split(/[-:]/)[1]?.trim();
    }

    // Strap, Crystal, Color (optional)
    else if (/Strap/i.test(line)) {
      data.strapType = line.split(/[-:]/)[1]?.trim();
    } else if (/Crystal/i.test(line)) {
      data.crystalType = line.split(/[-:]/)[1]?.trim();
    } else if (/Colour|Color/i.test(line) && !data.color) {
      data.color = line.replace(/[#*-]/g, "").trim();
    }

    // Price
    else if (/Rs|₹|Price\s?:/i.test(line)) {
      const match = line.match(/(?:Rs|₹|Price\s?:)\s?(\d+)/i);
      if (match) data.price = parseInt(match[1]);
    }

    // COD
    else if (/Cash On Delivery/i.test(line) || /Cod Available/i.test(line)) {
      data.codAvailable = true;
    }

    // Note (single line note or promotional line)
    else if (line.startsWith("*") && !line.includes("If You")) {
      data.note = line.replace(/\*/g, "").trim();
    }

    // Packaging variations
    else if (/box is free/i.test(line)) {
      data.packaging.basicBoxFree = true;
    } else if (/Original.*Packaging/i.test(line)) {
      data.packaging.originalAvailable = true;
      const charge = line.match(/₹?(\d+)/);
      if (charge) data.packaging.extraCharge = parseInt(charge[1]);
    }

    // Feature line
    else if (
      line.startsWith("-") || 
      line.startsWith("✅") || 
      line.startsWith("✔️")
    ) {
      const cleaned = line.replace(/✅|✔️|-\s?|\*/g, "").trim();
      if (
        cleaned &&
        !/^Brand|^For|^Model|^Price|^Weight|^Quality|^Case Size|^Strap|^Crystal|^Colour/i.test(cleaned)
      ) {
        data.features.push(cleaned);
      }
    }
  }

  return data;
}

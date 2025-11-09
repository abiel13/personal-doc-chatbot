const createCanvas = () => {
  throw new Error("canvas is not available in this environment.");
};

const createImageData = () => {
  throw new Error("canvas image data is not supported in this environment.");
};

export { createCanvas, createImageData };

export default {
  createCanvas,
  createImageData,
};


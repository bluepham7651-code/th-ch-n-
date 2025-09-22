// Converts a File object to a GoogleGenerativeAI.Part object.
export const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // Splitting to get just the base64 data, e.g., from "data:image/png;base64,iVBORw0KGgo..."
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as a data URL string."));
      }
    };
    reader.onerror = (error) => {
        reject(error);
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

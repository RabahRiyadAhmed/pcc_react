// Permet à TypeScript de comprendre require.context (spécifique à Webpack)
declare const require: {
  context: (
    directory: string,
    useSubdirectories?: boolean,
    regExp?: RegExp
  ) => {
    keys: () => string[];
    <T>(id: string): T;
  };
};

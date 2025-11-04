declare module "feather-icons-react";
declare module "react-draft-wysiwyg";
declare module "react-sweetalert2";
declare module "google-maps-react";
declare interface NodeRequire {
  context(
    directory: string,
    useSubdirectories?: boolean,
    regExp?: RegExp
  ): {
    keys: () => string[];
    <T>(id: string): T;
  };
}
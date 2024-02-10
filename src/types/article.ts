export type ArticlePreview = {
  coverImage: {
    handle: string;
    height: number;
    fileName: string;
    mimeType: string;
    url: string;
    width: number;
  };
  createdBy: {
    name: string;
  };
  dateOverride: string;
  description: string;
  slug: string;
  stage: string;
  title: string;
};

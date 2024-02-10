/**
 * Represents a "resourceConnection" response type from the Hygraph API.
 *
 * @example ```
  type ArticleResourceConnection = ResourceConnection<ArticlePreview, 'articles', 'article'>;
 ```
 */
export type ResourceConnection<
  TValues,
  TResources extends string = "edges",
  TResource extends string = "node",
  TPage extends string = "page"
> = {
  [P in TPage]: {
    [RS in TResources]: {
      [R in TResource]: TValues;
    }[];
  };
};

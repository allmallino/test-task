export enum ContentType {
    TEXT_BLOCK = "text-block",
    LINE_CHART = "line-chart",
    BAR_CHART = "bar-chart"
  }
  
export type Content = {
    title: string
    type: ContentType
  }
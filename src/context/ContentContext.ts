import { createContext } from "react"
import type { Content } from "../types/contentType"

interface ContentContextType {
  content: Record<number, Content | null>
  setContent: React.Dispatch<React.SetStateAction<Record<number, Content | null>>>
}

export const ContentContext = createContext<ContentContextType | undefined>(undefined)

export type { ContentContextType }



import { createContext, useContext } from 'react'

export type SearchContextValue = {
  openSearch: (trigger?: HTMLElement | null) => void
  closeSearch: () => void
}

export const SearchContext = createContext<SearchContextValue | null>(null)

export function useSearch() {
  const value = useContext(SearchContext)
  if (!value) throw new Error('Search is only available inside the site layout.')
  return value
}

export interface SidebarProps {
  query: string
  likedCount: number
  onQueryChange: (query: string) => void
  onAddMusic: () => void
}

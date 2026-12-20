import {
  Palette, TrendingUp, PenTool, LayoutGrid, IdCard, Megaphone, MousePointerClick,
  Search, Share2, Target, Lightbulb, Eye, BookOpen, Layers,
} from 'lucide-react'

// Maps the icon names used in portfolioData.js to Lucide icons.
export const iconMap = {
  palette: Palette, trendingUp: TrendingUp, penTool: PenTool, layoutGrid: LayoutGrid,
  idCard: IdCard, megaphone: Megaphone, mousePointerClick: MousePointerClick,
  search: Search, share2: Share2, target: Target, lightbulb: Lightbulb,
  eye: Eye, bookOpen: BookOpen, layers: Layers,
}
export const getIcon = (name) => iconMap[name] || Layers

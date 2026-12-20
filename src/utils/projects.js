import { projectCategories } from '../data/portfolioData'

export const getCategory = (id) => projectCategories.find((c) => c.id === id)
export const getCategoryLabel = (id, lang) => getCategory(id)?.label[lang] ?? ''
export const getSubcategoryLabel = (catId, subId, lang) =>
  getCategory(catId)?.subcategories.find((s) => s.id === subId)?.label[lang] ?? ''

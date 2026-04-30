/** Route helpers — keep navigation consistent with catalog kinds */

export function catalogItemPath(item) {
  if (item.kind === 'case_cover') return `/case/${item.caseListingId}`
  
  // Use slug if available, fallback to title slug or ID
  const slug = item.productSlug || item.slug || (item.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')) || item.id;
  return `/product/${slug}`
}

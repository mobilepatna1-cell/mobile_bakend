import { useSearchParams } from 'react-router-dom'
import CatalogListingPage from './CatalogListingPage'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  return (
    <CatalogListingPage
      title="Search"
      subtitle="Find mobiles, accessories, and cases — same catalogue, Flipkart-style filters."
      forceKind={null}
      showSearchBanner={!!q.trim()}
    />
  )
}

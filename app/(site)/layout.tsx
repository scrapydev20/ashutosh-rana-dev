import SiteChrome from '@/components/SiteChrome'

// Route group: "(site)" is not part of any URL. Every blog page gets the
// header, banner and footer; /scratee sits outside this group and doesn't.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>
}

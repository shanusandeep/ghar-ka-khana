import { useState } from 'react'
import ReviewForm from '@/components/ReviewForm'
import ReviewsDisplay from '@/components/ReviewsDisplay'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import PageHeader from '@/components/PageHeader'
import PageBand from '@/components/PageBand'
import SiteFooter from '@/components/SiteFooter'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

const tabClass =
  'h-12 flex-1 rounded-md px-5 text-lg font-semibold text-ink data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-none sm:flex-none'

const Reviews = () => {
  const [activeTab, setActiveTab] = useState('view')

  return (
    <div className="min-h-screen bg-white text-ink">
      <PageHeader showBackButton backTo="/" activeSection="reviews" />
      <PageBand
        title="Customer reviews"
        surface="bg-pudina text-white"
        image="/images/dishes/chicken-biryani.webp"
        imageAlt="Chicken biryani"
      >
        What our customers say about eating with Ghar Ka Khana.
      </PageBand>

      <main className="container py-10 md:py-14">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 flex h-auto w-full justify-start gap-1 rounded-lg bg-ink/[0.07] p-1 sm:w-fit">
            <TabsTrigger value="view" className={tabClass}>Read reviews</TabsTrigger>
            <TabsTrigger value="submit" className={tabClass}>Write a review</TabsTrigger>
          </TabsList>
          <TabsContent value="view">
            <ReviewsDisplay showTitle={false} />
          </TabsContent>
          <TabsContent value="submit">
            <ReviewForm onSuccess={() => setActiveTab('view')} />
          </TabsContent>
        </Tabs>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  )
}

export default Reviews

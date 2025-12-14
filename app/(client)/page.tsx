import Container from '@/components/Container'
import HomeBanner from '@/components/HomeBanner'
import HomeCategories from '@/components/HomeCategories'
import LatestBlog from '@/components/LatestBlog'
import ProductsGrid from '@/components/ProductsGrid'
import ShopByBrands from '@/components/ShopByBrands'
import { getCategories } from '@/sanity/queries'


const page = async () => {
    const categories = await getCategories(6);
  return (
    <Container >
        <HomeBanner />
        <div className="py-10">
            <ProductsGrid />
        </div>
        <HomeCategories categories={categories}/>
        <ShopByBrands />
        <LatestBlog />
    </Container>
  )
}

export default page

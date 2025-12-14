import CategoryProducts from '@/components/CategoryProducts';
import Container from '@/components/Container';
import { Title } from '@/components/ui/Text';
import { getCategories } from '@/sanity/queries';
import React from 'react'

const CategoryPage = async({params}:{params:Promise<{slug:string}>}) => {
    const categories = await getCategories();
    const {slug} = await params;
  return (
    <div className="py-10">
        <Container >
            <Title > Products By Category : <span className="font-bold text-primary_blue capitalize tracking-wide">{slug && slug} </span> </Title>
            <CategoryProducts categories={categories} slug={slug} />
        </Container>
    </div>
  )
}

export default CategoryPage

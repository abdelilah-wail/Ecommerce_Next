import React from 'react'
import PriceFormatter from './PriceFormatter';
interface Props {
  price: number;
  discount: number;
  className?: string;
}
const PriceView = ({price,discount,className}:Props) => {
  return (
        <div className="flex items-center gap-2">
            <PriceFormatter amount={price} className="text-text_blue" />
            {price && discount && <PriceFormatter amount={price  + (price * discount)/100}  className="line-through text-xs font-normal text-[#64748B]"/>}
        </div>
  )
}

export default PriceView

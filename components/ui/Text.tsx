import { cn } from "@/lib/utils"


export const Title=({children , className}:{children?:React.ReactNode , className?:string})=>{
    return (
        <h2 className={cn('text-3xl  md:text-3xl  font-bold text-blue-950 capitalize tracking-wide font-poppins ',className)}>{children}</h2>
    )
}

export const SubTitle=({children , className}:{children?:React.ReactNode , className?:string})=>{
    return (
        <h3 className={cn('font-semibold text-shadow-text_blue font-poppins ',className)}>{children}</h3>
    )
}

export const SubText=({children , className}:{children?:React.ReactNode , className?:string})=>{
    return (
        <p className={cn('text-gray-600 text-sm',className)}>{children}</p>
    )
}

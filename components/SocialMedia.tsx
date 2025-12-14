import { Facebook, Github, Instagram, Linkedin, Slack, Youtube } from 'lucide-react';
import React from 'react'
import { Tooltip, TooltipProvider , TooltipTrigger} from './ui/tooltip';
import Link from 'next/link';
import { TooltipContent } from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

const socialLink = [
    {
        title: "Youtube",
        href: "#",
        icon: <Youtube className="w-5 h-5" />,
    },
    // {
    //     title: "Github",
    //     href: "#",
    //     icon: <Github className="w-5 h-5" />,
    // },
    {
        title: "Linkedin",
        href: "#",
        icon: <Linkedin className="w-5 h-5" />,
    },
    {
        title: "Facebook",
        href: "#",
        icon: <Facebook className="w-5 h-5" />,
    },
    {
        title: "Instagram",
        href: "#",
        icon: <Instagram className="w-5 h-5" />,
    },
    // {
    //     title: "Slack",
    //     href: "#",
    //     icon: <Slack className="w-5 h-5" />,
    // },
];

const SocialMedia = ({className}:{className?:string}) => {
    return (
        <TooltipProvider delayDuration={200}>
                <div className="inline-flex items-center gap-4 mt-1">
                    {socialLink.map((item) => (
                        <Tooltip  key={item?.title}>
                            <TooltipTrigger asChild>
                                <Link  key={item?.title} href={item?.href} className="border rounded-full p-2 hover:text-primary_blue hover:border-primary_blue hoverEffect ">
                                    {item?.icon}
                                </Link>
                            </TooltipTrigger>
                            <TooltipContent className={cn('bg-white text-black font-semibold rounded-md p-1 text-sm',className)}>
                                {item?.title}
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </div>
        </TooltipProvider>
    )
}

export default SocialMedia

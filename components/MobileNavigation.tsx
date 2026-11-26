"use client"

import React, { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { usePathname } from 'next/navigation';
import { navItems } from '@/constants'
import Link from 'next/link'

interface Props {
  ownerId: string;
  accountId: string;
  fullName: string;
  avatar: string;
  email: string;
}

const MobileNavigation = ({ownerId, accountId, fullName, avatar, email}: Props) => {

  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return <header className='mobile-header'>
      <Image src="/assets/icons/logo-full-brand.svg" alt="logo" width={120} height={52} className='h-auto' />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>
          <Image src="/assets/icons/menu.svg" alt='Search' width={30} height={30}/>
        </SheetTrigger>
        <SheetContent className='shad-sheet h-screen px-3'>
            <SheetTitle>
              <div className='header-user'>
                <Image src={avatar} alt='avatar' width={44} height={44} className='header-user-avatar' />
                <div className='sm:hidden lg:block'>
                  <p className='subtitle-2 capitalize'>{fullName}</p>
                  <p className='caption'>{email}</p>
                </div>
              </div>
              <Separator className="mb-4 bg-gray-300/20" />
            </SheetTitle>

            <nav className='mobile-nav'>
              <ul className='mobile-nav-list'>
                {navItems.map(({url, name, icon}) => (
                <Link key={name} href={url} className='lg:w-full'>
                  <li className={cn("sidebar-nav-item h5", pathname === url && "shad-active bg-ternary shadow-2xl")}>
                    <Image src={icon} alt={name} width={24} height={24} className={cn('nav-icon', pathname === url &&  'nav-icon-active')} />
                    <p className='hidden lg:block'>{name}</p>
                  </li>
                </Link>
              ))}
              </ul>
            </nav>

        </SheetContent>
      </Sheet>
  </header>
}

export default MobileNavigation

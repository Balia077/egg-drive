import React from 'react'
import Image from 'next/image'
import Search from '@/components/Search'
import FileUploader from '@/components/FileUploader'
import { signOutUser } from '@/lib/actions/user.actions'

const Header = ({userId, accountId}: {userId: string, accountId: string}) => {
  return <header className='header'>
        <Search />

        <div className='header-wraper flex-center'>
            <FileUploader ownerId={userId} accountId={accountId} />

            <form action={async () => {
                'use server';

                await signOutUser();
            }}>
                <button type='submit' className='sign-out-button flex-center bg-ternary/10 hover:bg-ternary/20'>
                    <Image src="/assets/icons/logout.svg" alt="logo" width={24} height={24} className="w-6" />
                </button>
            </form>
        </div>
  </header>
}

export default Header

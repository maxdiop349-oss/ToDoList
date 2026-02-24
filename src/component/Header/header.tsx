import React from 'react'

export default function Header() {
    return (
        <div className='bg-black flex items-center justify-between  p-10 mb-10'>
            <div className='flex items-center gap-4'>
                <img src='/react.svg' alt='logo' />
                <div >
                    <h1 className='text-white font-bold'>TaskFlow</h1>
                    <div className='text-neutral-600'>
                        <code>Eliminez le chaos, suivez le flux.</code>
                    </div>
                </div>
            </div>

            <code className='text-blue-600 '>v.1.0</code>
        </div>
    )
}

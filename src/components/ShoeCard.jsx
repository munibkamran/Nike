import React from 'react'

const ShoeCard = ({ imgURL, changeBigShoeImage, bigShoeImg }) => {

    const handleClick = () => {
        if (bigShoeImg !== imgURL) {
            changeBigShoeImage(imgURL)
        }
    }

    return (
        <div
            className={`rounded-xl bg-cover bg-center border-2
                ${bigShoeImg === imgURL ? 'border-red-500' : 'border-transparent'} 
                cursor-pointer max-sm:flex-1`}
            onClick={handleClick}
        >
            <div 
                className='h-20 w-20 flex justify-center items-center bg-center bg-cover rounded-xl'
                style={{ backgroundImage: 'url(thumbnail-background.svg)' }}
            >
                <img
                    src={imgURL}
                    alt="shoe collection"
                    width={127}
                    height={103}
                    className="object-contain"
                />
            </div>
        </div>
    )
}

export default ShoeCard

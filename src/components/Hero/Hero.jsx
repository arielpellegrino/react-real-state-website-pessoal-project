import React from 'react'
import { heroStats } from '../../contant/data'
import { RiArrowRightUpLongLine } from '@remixicon/react'


const Hero = () => {
    return (
        <section className='max-lg:py-20'>
            <div className='container grid gap-14 lg:grid-cols-2'>
                {/**------ Content ------*/}
                <div className='flex flex-col justify-center md:py-12'>
                    <h1>Discover Your Dream Property with Estatein</h1>
                    <p>
                        Your journey to finding the perfect property begins here.
                        Explore our listings to find the home that matches your dreams.
                    </p>

                    {/**------ Button wrapper */}
                    <div className=''>
                        <button className='primary-btn'> Learn More </button>
                        <button className='secondary-btn'>Browse Properties</button>
                    </div>

                    {/**------- Stats wrapper */}
                    <div className=''>
                        {heroStats.map(item => {
                            <div key={item.id}>
                                <h3 className=''>{item.value}</h3>
                                <p>{item.label}</p>
                            </div>
                        })}
                    </div>
                </div>

                {/**---- Banner */}
                <figure>
                    <img src='images\hero-banner.png' alt='hero banner' width={690} height={622} />

                    {/** Animated text */}
                    <div className=''>
                        <div>
                            <img src='/images/text-shape.svg' width={106} height={106} alt='text shape' />
                            <button className=''>
                                <RiArrowRightUpLongLine size={24}/>
                            </button>
                        </div>
                    </div>
                </figure>
            </div>
        </section>
    )
}

export default Hero
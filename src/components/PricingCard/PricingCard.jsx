import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
    const {name, price, description, features} = pricing
    return (
        <div className='border flex flex-col bg-amber-200 rounded-2xl' >
            {/* card header  */}
            <div>
                <h1 className='text-7xl' >{name}</h1>
                <h4 className='text-3xl' > {price} </h4>
            </div>
            {/* card body */}
            <div className='bg-amber-400 p-4 rounded-2xl mt-10 flex-1'>
                <p>{description}</p>
                {
                    features.map((feature,index) => <PricingFeature 
                        key ={index}
                        feature={feature} ></PricingFeature> )
                }
            </div>
            <button className="btn btn-full mt-4 bg-black">Subscribe</button>
        </div>
    );
};

export default PricingCard;
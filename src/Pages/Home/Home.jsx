import React from 'react';
import Header from '../../Components/Header/Header';
import LatestReviews from '../../Components/LatestReviews/LatestReviews';
import { useLoaderData } from 'react-router';

const Home = () => {
     const data = useLoaderData()
    console.log(data)
    return (

        <div className='w-11/12 mx-auto'>
            <header>
            
                 <div className='mt-8 mb-5'>
                    <h1 className='text-4xl font-bold text-center text-accent '><span className='text-primary'>FoodNear</span>: Local Food Lovers Network</h1>
                </div>
            <Header></Header>
            </header>
            <div>    <h1 className='font-bold text-4xl text-accent text-center mt-5'>Check Out Your Favourite Foods Here</h1> </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-10">
         {data.map(rev => <LatestReviews key={rev._id} rev={rev}/>)}
      </div>

        </div>
    );
};

export default Home;
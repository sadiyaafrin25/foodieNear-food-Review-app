import React from 'react';

export const LatestReviews = ({rev}) => {
    const {foodName, photo, restaurantName, foodReview}= rev
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={photo}
      alt="Food"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title text-accent text-xl">{foodName}</h2>
    <p className='text-accent '>From The resturant <span className='font-semibold'>{restaurantName} </span></p>
    <div className="card-actions">
      <button className="btn btn-sm btn-primary">View Details</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default LatestReviews;


import React from 'react'

import './listings-section.css';




import type { ListingSectionDto } from './listing-section-dto'



function ListingsSection({ name, listings }: ListingSectionDto) {
    return (
        <div>
            <h3>{name}</h3>
            <div className="listings-grid">
                {listings.map(listing => (
                    <div key={listing.id} className="listing-card">
                        <img src={listing.imageUrl} alt={listing.title} />
                        <h4>{listing.title}</h4>
                        <p>{listing.location}</p>
                        <p>${listing.pricePerNight} / night</p>
                        <p>⭐ {listing.rating} ({listing.numReviews})</p>
                    </div>
                ))}
            </div>
        </div>
    ) 
}

export default ListingsSection
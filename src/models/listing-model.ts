// create a new airbnb listing model, with dummy data and dummy array


// src/models/listing-model.ts

export interface Listing {
    id: string;
    title: string;
    location: string;
    pricePerNight: number;
    imageUrl: string;
    rating: number;
    numReviews: number;
    description: string;
}

export const listings: Listing[] = [
    {
        id: "1",
        title: "Modern Apartment in Lekki",
        location: "Lekki, Nigeria",
        pricePerNight: 120,
        imageUrl: "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?q=80&w=1930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        rating: 4.85,
        numReviews: 38,
        description: "A beautiful, modern apartment in the heart of Lekki. Close to the beach and nightlife."
    },
    {
        id: "2",
        title: "Cozy Room in London",
        location: "London, United Kingdom",
        pricePerNight: 150,
        imageUrl: "https://source.unsplash.com/random/400x300?room,london",
        rating: 4.96,
        numReviews: 54,
        description: "Comfortable room in central London, walking distance to Buckingham Palace."
    },
    {
        id: "3",
        title: "Beach House in Accra",
        location: "Accra, Ghana",
        pricePerNight: 200,
        imageUrl: "https://source.unsplash.com/random/400x300?beach,accra",
        rating: 4.78,
        numReviews: 29,
        description: "Enjoy the sea breeze in this lovely beach house in Accra."
    },
    {
        id: "4",
        title: "Downtown Condo",
        location: "Toronto, Canada",
        pricePerNight: 180,
        imageUrl: "https://source.unsplash.com/random/400x300?condo,toronto",
        rating: 4.88,
        numReviews: 41,
        description: "A stylish condo in downtown Toronto, perfect for nightlife lovers."
    },
    {
        id: "5",
        title: "Luxury Villa",
        location: "Mississauga, Canada",
        pricePerNight: 250,
        imageUrl: "https://source.unsplash.com/random/400x300?villa,mississauga",
        rating: 4.92,
        numReviews: 25,
        description: "Spacious luxury villa with a private pool and garden."
    },
    {
        id: "6",
        title: "Chic Studio",
        location: "Ikeja, Nigeria",
        pricePerNight: 90,
        imageUrl: "https://source.unsplash.com/random/400x300?studio,ikeja",
        rating: 4.70,
        numReviews: 19,
        description: "A modern studio apartment in the heart of Ikeja, close to shops and restaurants."
    },
    {
        id: "7",
        title: "Seaside Bungalow",
        location: "Accra, Ghana",
        pricePerNight: 170,
        imageUrl: "https://source.unsplash.com/random/400x300?bungalow,accra",
        rating: 4.80,
        numReviews: 32,
        description: "Relax in this cozy seaside bungalow with stunning ocean views."
    },
    {
        id: "8",
        title: "Urban Loft",
        location: "London, United Kingdom",
        pricePerNight: 160,
        imageUrl: "https://source.unsplash.com/random/400x300?loft,london",
        rating: 4.75,
        numReviews: 22,
        description: "Trendy loft apartment in the city, great for couples and solo travelers."
    },
    {
        id: "9",
        title: "Family Home",
        location: "Lekki, Nigeria",
        pricePerNight: 140,
        imageUrl: "https://source.unsplash.com/random/400x300?home,lekki",
        rating: 4.82,
        numReviews: 27,
        description: "Spacious family home with 3 bedrooms and a large backyard."
    },
    {
        id: "10",
        title: "Penthouse Suite",
        location: "Toronto, Canada",
        pricePerNight: 320,
        imageUrl: "https://source.unsplash.com/random/400x300?penthouse,toronto",
        rating: 4.98,
        numReviews: 15,
        description: "Experience luxury living in this penthouse suite with panoramic city views."
    }
];
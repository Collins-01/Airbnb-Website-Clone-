// create a listing dto that takes the name, and an array of listing. This dto will be passed through our reusable comonents


// src/layouts/listings/listing-section-dto.ts

// create a listing dto that takes the name, and an array of listing. This dto will be passed through our reusable comonents
// src/layouts/listings/listing-section-dto.ts
import type { Listing } from "../../models/listing-model";

export interface ListingSectionDto {
    name: string;
    listings: Listing[];
}
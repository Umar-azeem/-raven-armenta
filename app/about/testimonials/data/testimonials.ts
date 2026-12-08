export type Testimonial = {
  id: number
  name: string
  date: string
  rating: number
  review: string | null
}

// Add Raven's own verified reviews here when available.
export const testimonials: Testimonial[] = []

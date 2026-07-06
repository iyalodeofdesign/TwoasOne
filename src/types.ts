/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductImage {
  front: string;
  side: string;
  alt: string;
}

export interface RingProduct {
  id: string;
  name: string;
  collection: "The Classics" | "The Nature Suite" | "The Minimalist";
  tagline: string;
  description: string;
  details: string[];
  price: string;
  images: ProductImage;
  highlightedDetail: {
    title: string;
    description: string;
    macroImage: string;
  };
}

export interface ConsultationSubmission {
  id: string;
  name: string;
  email: string;
  story: string;
  submittedAt: string;
  status: "pending" | "reviewed";
}

export interface NewsletterSubmission {
  email: string;
  subscribedAt: string;
}

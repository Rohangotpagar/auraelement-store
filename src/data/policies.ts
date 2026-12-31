export type Policy = {
  slug: string;
  title: string;
  description: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping policy",
    description: "Aura Element shipping charges, dispatch and delivery information.",
    sections: [
      {
        heading: "Dispatch",
        paragraphs: [
          "Orders are normally prepared for dispatch within 24–48 hours. Delivery time after dispatch depends on your PIN code and courier availability.",
          "You can contact our team on WhatsApp or email if you need help with an order that is already on its way.",
        ],
      },
      {
        heading: "Delivery charges",
        paragraphs: [
          "Delivery is free when your order contains two or more bottles. A ₹70 delivery fee applies to single-bottle orders.",
          "Any applicable delivery charge is shown in your bag before checkout.",
        ],
      },
      {
        heading: "Delivery details",
        paragraphs: [
          "Please check your address and phone number before placing an order. Our team may contact you if the delivery information is incomplete.",
          "Once an order has been handed to the courier, delivery estimates can change because of weather, regional restrictions or courier delays.",
        ],
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns & refunds",
    description: "How to request help with a damaged, leaking or incorrect Aura Element order.",
    sections: [
      {
        heading: "Damaged, leaking or incorrect items",
        paragraphs: [
          "Contact us within 48 hours of delivery if your order arrives damaged, leaking or different from what you ordered. Include your order reference and clear photographs of the product and packaging.",
          "After reviewing the request, we will arrange an appropriate replacement or refund. Please keep the product and packaging until the request is resolved.",
        ],
      },
      {
        heading: "Opened fragrances",
        paragraphs: [
          "For hygiene and product-safety reasons, opened or used fragrances cannot be returned simply because the scent is not your preference.",
          "This does not affect your ability to report a damaged, leaking or incorrect item.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Approved refunds are returned to the original payment method once live payments are enabled. The time for the amount to appear depends on your bank or payment provider.",
          "Original delivery charges are not refundable unless the return is due to our error.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy policy",
    description: "How Aura Element handles information shared through this website and its contact channels.",
    sections: [
      {
        heading: "Information you share",
        paragraphs: [
          "When you contact us, you may share your name, email address, phone number and message. We use that information to respond to your enquiry and provide customer support.",
          "When online ordering is enabled, the delivery and order information needed to fulfil your purchase will also be processed.",
        ],
      },
      {
        heading: "Your shopping bag",
        paragraphs: [
          "This website stores your shopping bag in your browser so it remains available when you return. You can remove products from the bag or clear your browser storage at any time.",
          "The preview website does not include an advertising pixel or collect card details.",
        ],
      },
      {
        heading: "Service providers and external links",
        paragraphs: [
          "Our website may use hosting, analytics, payment and communication providers to operate the store. Those providers receive only the information needed for their service.",
          "Links to WhatsApp and Instagram take you to external services with their own privacy policies. Please review those policies before sharing information there.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For privacy questions or requests about your information, email auraelement.in@gmail.com.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of service",
    description: "The terms for using the Aura Element website and purchasing its products.",
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "By using this website, you agree to use it lawfully and not interfere with its operation, security or availability.",
          "Product descriptions, images and availability may be updated as the collection develops.",
        ],
      },
      {
        heading: "Pricing and orders",
        paragraphs: [
          "Prices are shown in Indian rupees. The current bundle offer is applied automatically to eligible products in the shopping bag.",
          "We may cancel or refuse an order affected by a pricing error, unavailable stock, incomplete delivery information or suspected fraud. If payment has already been taken, the affected amount will be refunded.",
        ],
      },
      {
        heading: "Fragrance information",
        paragraphs: [
          "Scent perception and longevity vary by person, weather, application and fabric. Product descriptions explain the character of each fragrance but cannot guarantee an identical experience for everyone.",
          "Patch-test new products where appropriate and stop use if irritation occurs. Keep fragrances away from children, flames and delicate surfaces.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Aura Element name, website design, copy and original visual assets may not be copied or reused for another business without permission.",
        ],
      },
    ],
  },
];

export function getPolicy(slug: string) {
  return policies.find((policy) => policy.slug === slug);
}
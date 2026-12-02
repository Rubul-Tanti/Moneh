export type Service = {
  slug: string
  name: string
  title: string
  description: string
  intro: string
  audience: string
  deliverables: string[]
  outcomes: string[]
  process: { title: string; description: string }[]
  faqs: { question: string; answer: string }[]
}

export const services: Service[] = [
  {
    slug: 'web-design',
    name: 'Web Design & Development',
    title: 'Web Design & Development for Growing Businesses',
    description:
      'Moneh designs and builds fast, responsive websites that explain your offer clearly and help visitors take the next step.',
    intro:
      'From a new business website to a custom web application, we bring strategy, design and development together around your goals. Every project is built to work smoothly on mobile, load quickly and be easy to maintain.',
    audience:
      'For startups and established businesses that need a credible new website, a thoughtful redesign or a custom web experience.',
    deliverables: [
      'Website strategy and page structure',
      'Responsive UI and visual design',
      'Frontend and backend development',
      'CMS or integrations where they fit',
      'Launch, analytics and technical SEO foundations',
    ],
    outcomes: [
      'A clearer first impression and value proposition',
      'A consistent experience across phones and desktops',
      'A maintainable site that supports your next stage of growth',
    ],
    process: [
      { title: 'Discover', description: 'Align on your audience, goals, content and project requirements.' },
      { title: 'Design', description: 'Shape the site structure and visual experience before development.' },
      { title: 'Build', description: 'Develop, test and refine the experience across devices.' },
      { title: 'Launch', description: 'Prepare the site for launch and review its performance.' },
    ],
    faqs: [
      { question: 'Can you redesign an existing website?', answer: 'Yes. We can improve an existing site or plan a complete redesign based on your goals, users and current platform.' },
      { question: 'Will the website work on mobile?', answer: 'Yes. Responsive layouts and mobile usability are considered throughout design and testing.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    title: 'Mobile App Development for iOS and Android',
    description:
      'Plan and build mobile applications that make useful services accessible on iOS and Android.',
    intro:
      'We help turn a product idea into a practical mobile experience—from validating the core user journey to building, testing and preparing the app for release.',
    audience:
      'For teams building a new mobile product or extending an existing web service to mobile users.',
    deliverables: [
      'Product discovery and feature definition',
      'Mobile UX and interface design',
      'Cross-platform app development',
      'API and third-party integrations',
      'Quality testing and release support',
    ],
    outcomes: [
      'A focused first release built around real user needs',
      'Consistent app experiences across iOS and Android',
      'A foundation that can grow with your product',
    ],
    process: [
      { title: 'Define', description: 'Prioritise users, product goals and essential first-release features.' },
      { title: 'Prototype', description: 'Map key flows and test the interface before full implementation.' },
      { title: 'Develop', description: 'Build the app and connect it to the required services.' },
      { title: 'Test & release', description: 'Validate core flows and prepare the app for release.' },
    ],
    faqs: [
      { question: 'Do you build for both iOS and Android?', answer: 'We can build cross-platform apps for both platforms, choosing an approach based on the product requirements.' },
      { question: 'Can an app connect to our existing website or software?', answer: 'Yes. We assess your current systems and integrate through available APIs or services where appropriate.' },
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    title: 'Digital Marketing That Connects Strategy to Growth',
    description:
      'Build a practical digital marketing plan across content, social media and campaigns to reach the right customers.',
    intro:
      'Good marketing starts with a clear audience and a consistent message. Moneh helps businesses plan and create digital campaigns that support measurable goals rather than disconnected activity.',
    audience:
      'For businesses that want a more consistent online presence, stronger campaign creative or a focused plan for customer acquisition.',
    deliverables: [
      'Audience and channel planning',
      'Campaign strategy and content calendar',
      'Social media content and creative direction',
      'Landing page and campaign recommendations',
      'Measurement and optimisation guidance',
    ],
    outcomes: [
      'More consistent communication across channels',
      'Campaigns connected to business objectives',
      'Clearer insight into what is reaching your audience',
    ],
    process: [
      { title: 'Understand', description: 'Review your offer, audience, current channels and goals.' },
      { title: 'Plan', description: 'Choose priorities, messaging and channels suited to your customers.' },
      { title: 'Create', description: 'Develop campaign assets and content for the selected channels.' },
      { title: 'Learn', description: 'Review results and refine the plan based on evidence.' },
    ],
    faqs: [
      { question: 'Which digital marketing channels do you support?', answer: 'Work can include social media, content, SEO and paid campaigns, depending on your goals and audience.' },
      { question: 'Can you help with campaign creative?', answer: 'Yes. We can support campaign messaging and creative alongside the digital experience.' },
    ],
  },
  {
    slug: 'seo',
    name: 'Search Engine Optimisation',
    title: 'SEO Services to Improve Your Organic Visibility',
    description:
      'Strengthen your website’s technical foundations and create useful content that helps customers find your business in search.',
    intro:
      'Sustainable SEO combines technical health, relevant content and a good user experience. We help identify the improvements that matter most for your site and your customers.',
    audience:
      'For businesses that want to grow qualified organic traffic and make their website easier for people and search engines to understand.',
    deliverables: [
      'Technical SEO and indexability review',
      'Search intent and keyword opportunity research',
      'On-page structure and content recommendations',
      'Internal linking and metadata improvements',
      'Measurement guidance for Search Console and analytics',
    ],
    outcomes: [
      'A site that is easier to crawl and understand',
      'Content aligned with real customer questions',
      'A measurable, prioritised roadmap for improvement',
    ],
    process: [
      { title: 'Audit', description: 'Review technical health, content and current search visibility.' },
      { title: 'Prioritise', description: 'Identify high-impact fixes and relevant content opportunities.' },
      { title: 'Improve', description: 'Implement or guide on-page and technical improvements.' },
      { title: 'Measure', description: 'Track visibility and meaningful business outcomes over time.' },
    ],
    faqs: [
      { question: 'How long does SEO take?', answer: 'SEO results take time and vary with competition, site history and implementation. We focus on sound improvements and track progress rather than promise a fixed ranking.' },
      { question: 'Can you guarantee first-page rankings?', answer: 'No responsible SEO provider can guarantee a specific search position. We can build a clear strategy and improve the factors within our control.' },
    ],
  },
  {
    slug: 'branding',
    name: 'Branding & Logo Design',
    title: 'Branding and Logo Design for Distinctive Businesses',
    description:
      'Create a distinctive visual identity and clear brand foundations that help your business stand out consistently.',
    intro:
      'A strong brand is more than a logo. We help define the visual direction and practical identity elements your team needs to communicate consistently across digital touchpoints.',
    audience:
      'For new businesses developing an identity or established teams ready to refresh an inconsistent brand.',
    deliverables: [
      'Brand discovery and visual direction',
      'Logo concepts and final logo assets',
      'Colour, type and graphic system',
      'Digital brand guidelines',
      'Key social and web applications',
    ],
    outcomes: [
      'A recognisable identity built for your audience',
      'Consistent visual communication across channels',
      'Practical assets your team can use confidently',
    ],
    process: [
      { title: 'Discover', description: 'Understand your business, audience, market and brand ambitions.' },
      { title: 'Explore', description: 'Develop and review visual directions that fit your positioning.' },
      { title: 'Refine', description: 'Improve the selected direction and create the identity system.' },
      { title: 'Deliver', description: 'Prepare final assets and guidelines for everyday use.' },
    ],
    faqs: [
      { question: 'Does branding include a logo?', answer: 'Yes. Logo design can be part of a broader identity system including colour, typography and visual guidelines.' },
      { question: 'Can you refresh an existing brand?', answer: 'Yes. We can evolve an existing identity while retaining the recognition and elements that still work.' },
    ],
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    title: 'Google Ads Campaigns Built Around Your Business Goals',
    description:
      'Plan and improve Google Ads campaigns with clear targeting, relevant landing pages and conversion measurement.',
    intro:
      'Paid search can help your business reach people actively looking for a product or service. Effective campaigns need a clear offer, considered targeting and measurement that goes beyond clicks.',
    audience:
      'For businesses ready to use paid search to generate relevant enquiries, sales or qualified traffic.',
    deliverables: [
      'Campaign and account structure recommendations',
      'Keyword and audience planning',
      'Ad copy and creative guidance',
      'Landing page and conversion tracking review',
      'Performance monitoring and optimisation plan',
    ],
    outcomes: [
      'Campaigns aligned to business objectives',
      'More useful visibility into lead and conversion quality',
      'A structured approach to testing and budget decisions',
    ],
    process: [
      { title: 'Set goals', description: 'Define the audience, offer and actions that matter to your business.' },
      { title: 'Structure', description: 'Organise campaigns around search intent and relevant landing pages.' },
      { title: 'Launch', description: 'Set up creative, targeting and conversion measurement.' },
      { title: 'Optimise', description: 'Review performance and make informed adjustments over time.' },
    ],
    faqs: [
      { question: 'Can Google Ads guarantee leads?', answer: 'No campaign can guarantee a specific number of leads. Results depend on the offer, market, budget, landing page and measurement quality.' },
      { question: 'Do you review landing pages too?', answer: 'Yes. Ad relevance and landing-page experience are important parts of campaign performance, so we consider them together.' },
    ],
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads',
    title: 'Meta Ads for Reaching and Converting the Right Audience',
    description:
      'Create and improve Facebook and Instagram advertising with audience-aware creative, clear goals and meaningful measurement.',
    intro:
      'Meta campaigns combine audience strategy with creative that earns attention. We help businesses shape a testing plan and connect campaign activity to useful outcomes.',
    audience:
      'For businesses looking to build awareness, generate enquiries or support sales through Facebook and Instagram.',
    deliverables: [
      'Campaign objective and audience planning',
      'Creative concepts and ad copy direction',
      'Campaign setup and placement guidance',
      'Pixel and conversion measurement review',
      'Testing and optimisation recommendations',
    ],
    outcomes: [
      'Campaign creative matched to audience and objective',
      'A structured approach to testing messages and formats',
      'Clearer reporting on meaningful actions',
    ],
    process: [
      { title: 'Plan', description: 'Align audience, campaign objectives, offer and budget.' },
      { title: 'Create', description: 'Develop creative directions and messages for testing.' },
      { title: 'Launch', description: 'Set up campaigns, placements and conversion measurement.' },
      { title: 'Improve', description: 'Learn from results and refine audiences and creative.' },
    ],
    faqs: [
      { question: 'Which platforms are included?', answer: 'Meta Ads can include placements across Facebook and Instagram, selected to match campaign goals.' },
      { question: 'Do you create ad creatives?', answer: 'We can provide creative direction and campaign assets as part of the agreed scope.' },
    ],
  },
  {
    slug: 'ai-integration',
    name: 'AI Integration',
    title: 'AI Integration and Automation for Practical Workflows',
    description:
      'Integrate AI assistants and automation into real business workflows with clear use cases and human oversight.',
    intro:
      'AI is most useful when it solves a real, repeated problem. We help identify suitable workflows and build integrations that fit your product, data and existing operations.',
    audience:
      'For businesses exploring AI automation, customer support assistants or intelligent features in an existing digital product.',
    deliverables: [
      'Workflow and opportunity discovery',
      'AI feature and integration design',
      'Model and third-party service integration',
      'Guardrails, review flows and error handling',
      'Testing and iteration recommendations',
    ],
    outcomes: [
      'A focused use case instead of AI for its own sake',
      'AI features integrated into existing user journeys',
      'Human review and operational limits considered from the start',
    ],
    process: [
      { title: 'Identify', description: 'Map the workflow and validate where AI can provide practical value.' },
      { title: 'Design', description: 'Define inputs, outputs, review needs and failure handling.' },
      { title: 'Integrate', description: 'Build and connect the AI capability to the product or workflow.' },
      { title: 'Evaluate', description: 'Test quality, safety and usefulness against agreed outcomes.' },
    ],
    faqs: [
      { question: 'Can AI be added to an existing product?', answer: 'Often, yes. We first review the product, data and integration options to determine a suitable approach.' },
      { question: 'Can AI outputs be reviewed by a person?', answer: 'Yes. Human review and escalation paths can be included where the workflow requires them.' },
    ],
  },
]

export function getServiceBySlug(slug: string | undefined): Service | undefined {
  return services.find((service) => service.slug === slug)
}

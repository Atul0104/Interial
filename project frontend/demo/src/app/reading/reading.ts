import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './reading.html',
  styleUrl: './reading.css'
})
export class Reading implements OnInit {

  product: any;

  blog_details = [
    {
      id: 1,
      video:'/kitchen/kitchen-2.jpg',
      title: 'Welcome to Your Dream Kitchen',
      intro:'Elegant. Functional. Tailored for You.',
      backButtonText: ' fa-solid fa-arrow-down',
      content: [
         {
          info:'The interior of a home reflects the style and personality of its owner. As an owner of a home, we always ponder interior design ideas to make our homes look colorful and vibrant and, at the same time, emanate positive vibes. But often, we get bothered by the question of when to hire an interior designer for the home. People usually hire an interior designer after the completion of the architecture of the new house. But is this the only time we can involve interior designers? From our experience on our projects in Pune, interior designers should be applied at the early stage of architectural design. However, a robust interior design can be done after the completion of the entire construction process of the home.',
          subtitle:'Importance of interior designers',
          text:'Interior designing is not only meant for style or beauty. Good interior design can make a small apartment look big. In short, it helps in space optimization as well! A studio apartment can look spacious with proper technique and comforting lighting. The efficiency and functionality of space increase manifold with the good color combination, texture, patterns, scale, size, etc. A good designer selects the right fittings, fixtures, and furniture that accentuate the house’s tone. <b>Veda-Living</b>, a team of highly qualified interior designers and architects, 3D artists, and executive engineers, offers consultation and advice on civil and furniture work, smart home decor, office design, workshop design, and bungalow design.'
        },
        {
          subtitle:'Why hire a design team for your home?',
          text:' Most of us do not possess design skills. But a design team understands clients’ needs and helps bring their dream homes alive. Veda-living expertise allows you to design the house according to Vastu shastra. They are qualified, skilled professionals who utilize every square foot to bring out the exact look and develop the client’s wishes or desires. They understand the importance of the right design and come up with unique and innovative design plans to create vibrant, colorful, and cozy designs.'
        },
        {
          subtitle: 'Quick note:',
          Text: 'If you are looking to get on a designer’s calendar, then look no beyond! With the Veda-living Interior design team, create happy moments in your comfortable nest. Achieve your dream space with us.'
        },
      ]
    
    },
    {
      id: 2,
     video:'/living/living-v.mp4',
      title: '"Modern Living, Timeless Style"',
      intro: 'Elegant. Functional. Tailored for You.',
      backButtonText: ' fa-solid fa-arrow-down',
      content: [
         {
          info:'Our home is undoubtedly the most comfortable space in the world. We want our home to be peaceful and beautiful. Homebuyers prefer bigger homes or 3 BHKs for more comfort and privacy. However, before planning to revamp your 3 BHK, create a mood board like what type of design you want. Make a list of your choice and ideas before planning the decor of every room. This blog is about 5 trending design ideas to decorate your 3 BHK to complement your desire for expansive living.',
          subtitle:'Utilize every corner  of your home',
          text:' You can make your 3 BHK more functional by utilizing every nook and corner of your home. Add functionality to every square foot of your home. For example, use the upper space of the cupboards in your kitchen or bathroom with decor pieces like planters with artificial flowers.'
        },
        {
          subtitle:'Functional furniture for each room',
          text:' Functional furniture is apt for small spaces and can be used smartly in bigger carpet areas to optimize space. Using the fold-out table, you can create extra space for the kitchen, living space or bedroom. These types of products give plenty of space to store knick-knacks. You can use modular beds with rolling storage bins. For dining space, you can use convertible tables, which can be used as a dining table or as a desk for work.'
        },
        {
          subtitle: 'Repurpose old furniture',
          Text: 'Repurpose any outdated furniture instead of throwing them out. For example, if you have a lampshade that is no more in use, repurpose it as a planter to hang plants off the wall. Likewise, you can repurpose mismatched chairs into a one-of-a-kind seating solution.'
        },
        {
          subtitle: 'Curate homes with unforgettable artifacts',
          Text: 'Artifacts breathe life into the interiors of a home. You can brighten -up often -forgettable corners or neglected nooks with antiques to create a design moment. Suppose you have a blank wall; decorate it with abstract paintings or hang a whimsical piece of art to create an instant ‘wow moment. You can reinforce a theme to address a specific style. If you want design ideas for your 3 BHK homes, visit Vedaa Interia for unique designs and modular furniture. Veda-living offers renovations, space planning, furnishing, and styling services. They also provide consultation services on designing home interiors. Visit Veda-living for design inspiration.',
         
        },
      ]
    },
    {
      id: 3,
      video:'/bedroom/bedroom-v.mp4',
      title: 'Refined Dining Moments',
      intro: 'Elegant. Functional. Tailored for You.',
      backButtonText: ' fa-solid fa-arrow-down',
      content: [
        {
        
          info:'2 BHK flats have only one thing in common; they are getting smaller day by day. The right interior design is required to make them look bigger and more spacious. The proper layout makes a flat look bigger and brighter. There are many possibilities and potentials to make your sanctum a true representation of yourself. From color combinations on the walls to modular furniture designs, a perfect design can give a fresh lease of life to your 2 BHK apartment. Here are some cherry-picked design ideas you can apply to your dream home.',
          subtitle:'Space availability in your apartment',
          text:' Before designing your space, assess the availability of space. Your space should have a fair balance of comfort and design. So, creating a plan that compliments your style and accentuates the room is necessary.'
        },
        {
          subtitle:'The color scheme on the walls',
          text:'  A good color combination for the walls of your living space creates the idea of spaciousness! There are mainly two types of color categories. One is warm colors, and the other is cool colors. Warm colors evoke a feeling of joy, love, and passion. Cool colors are more on giving calming impact. So choose a combination that evokes positivity and a peaceful ambiance.'
        },
        {
          subtitle: 'Furnishing tips for the bedrooms',
          Text: ' For bedrooms, consider wardrobes with sliding doors. Cabinets with sliding doors save more space. Use the full-length mirrors on the wardrobe doors to save space. Buy modular beds with storage space to store your extra quilt and pillows. To create warmth in your bedroom space, you can add a wood-finished wall for wall behind the bed. Use pendant lights as night lamps instead of bedside lamps. Use wardrobes with an in-built pull study desk and open shelf storage for the kid’s bedroom.'
        },
        {
          subtitle: 'Interior design for kitchen and dining area',
          Text: 'Use kitchen and dining space judiciously to fit in an extra cabinet or a counter bar. For example, consider a dining table with bottom drawers to store cutlery. Use armless chairs in neutral upholstery shades to create a sophisticated look while creating extra space.',
         
        },
        {
          subtitle: 'Customize your 2 BHK with Veda Interia Designs',
          Text: ' Maximize your 2 BHK with designs curated by Vedaa Interia. We work in tandem to understand your needs and requirements. We create multiple layout options for your 2 BHK for maximum space optimization. We develop themes according to your preferences. Check out some of our housing projects on our website that you are bound to love.',
         
        },
      ]
    },
    {
       id: 4,
      video:'/bedroom/bedroom-v.mp4',
      title: '"The Art of Rest"',
      intro: 'Elegant. Functional. Tailored for You.',
      backButtonText: ' fa-solid fa-arrow-down',
      content: [
        {
          info:' Welcome to Veda-living, the world of panache, passion, and perseverance. We strive to elevate your lifestyle with innovative and aesthetic interior designs that reflect your design aspirations. We offer design ideas for your living room, bedroom, and kitchen. Our team blends your style with expert guidance for perfect interiors. From layout planning to execution including POP, furniture installation, and final touch—Veda-living has you covered.',
          subtitle:'Services of Vedaa Interia',
          text1:' Renovations: Veda-living offers home renovation services at the doorstep. They customize your home according to the space available. They delicately balance the design and personal preference of the client.',
          text2:'Luxury Designer products– Veda-living offers luxury designer products for innovative home decor- designed with unique craftsmanship. They also create timeless handcrafted furniture that is intended to stand the test of time.',
          text3:'Space planning: We connect architects, artists, and interior designers to create exceptional spaces in your home. We are doing amazing projects across Pune city and intend to extend service across India.',
          text4:'Furnishing & Styling: We offer design services catering to varied budgets and scopes of work. Our designs revolve around traditional and contemporary styles, which reflect stories waiting to be told.',
          text5:'Consultations: Veda-living offers state-of-the-art technology to infuse a new lease of life into your home decor. They style homes with trendy designs, ideas, and quality modules that match your personality.'
        },
        {
          
          text:' Are you looking to renovate your home? Connect with Veda-living to transform your home with exceptional home designs. We work in tandem to understand your needs and requirements. We create multiple layout options for your space for maximum optimization. We help in developing themes according to the preference of the customers. Finally, we detail our designs, create 3-D images, and execute the final approved design. From final installation to the handover of keys, we ensure quality and perfection.'
        },
        
      ],
    }
  ];
  static ts: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.blog_details.find(item => item.id === id);
  }
}
Reading.ts




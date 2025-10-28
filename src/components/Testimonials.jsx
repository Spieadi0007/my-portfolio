import { useState } from 'react'

const testimonials = [
  {
    name: 'Umberto MATTEI',
    role: 'Product Manager',
    company: 'Orange Business',
    image: 'https://media.licdn.com/dms/image/v2/D4E03AQE9-ZQzo-oZ9g/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1697383700280?e=1762992000&v=beta&t=a0sw-aqFcwznw_ugFJd9Ov-yMYaAfOXf8DJsVZftFF4',
    text: 'I had the pleasure of mentoring Aditya through the GradGuide platform. During our mentorship, Aditya consistently demonstrated strong technical skills, a strategic mindset, and a genuine interest in driving impactful change.\n\nHe combines technical knowledge with strategic thinking and shows great empathy in product management. His clear communication and storytelling abilities help him engage effectively with both technical and non-technical teams.\n\nAditya is proactive, adaptable, and dedicated — his journey from engineering to product management showcases his commitment to growth. He has a strong foundation to excel further in product management and will be a valuable addition to any team.',
    linkedin: 'https://www.linkedin.com/in/umbertomattei/'
  },
  {
    name: 'Arnaud Courtel',
    role: 'Head of Digital & Growth',
    company: 'Didomi',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Arnaud-+Courtel-Image.jpg',
    text: 'Extremely reliable and committed, Aditya places human values at the forefront — humility, calmness, trust, mutual support, and attentiveness. It is extremely easy to communicate and work with him.\n\nPassionate about innovation, Aditya is a hardworking individual who never complains. He quickly adapted to the Ops challenges of the Digital team and helped develop the PRM (Hubspot) and its automations, becoming independent in just three weeks and adding great value.',
    linkedin: 'https://www.linkedin.com/in/arnaud-courtel/'
  },
  {
    name: 'Sohan Maheshwar',
    role: 'Developer Advocate',
    company: 'Amazon Web Services (AWS)',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/sohan_maheshwar_image.jfif',
    text: 'I worked closely with Aditya when he was chosen as an Alexa Student Influencer. He helped build a vibrant community around voice tech in his university, hosted workshops, and created Alexa skills to showcase his capabilities. His enthusiasm and willingness to learn set him apart from his peers.',
    linkedin: 'https://www.linkedin.com/in/sohanmaheshwar/'
  },
  {
    name: 'Karthikeyan Jawahar',
    role: 'Product Marketing Manager',
    company: 'Didomi',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Karthikeyan_Jawahar_Image.jfif',
    text: 'Aditya is a highly skilled business executive with creative ideas and a strong eagerness to learn daily. He combines technical expertise with business acumen to solve complex challenges and shows great empathy for stakeholders.\n\nI am confident in his ability to excel in Product Management roles and would gladly work with him again.',
    linkedin: 'https://www.linkedin.com/in/karthikeyan-jawahar/'
  },
  {
    name: 'Mani Venkatesh',
    role: 'Head of MSc - Big Data & AI, Associate Editor - Journal of Global Information Management',
    company: 'Montpellier Business School (MBS)',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Mani+Venkatesh_Image.jpg',
    text: 'Quick learner, efficient, and dedicated. I enjoyed our discussions and your new perspectives on digital transformation. Hardworking, technically sound, and sincere in completing tasks — I strongly recommend you for your future endeavors.',
    linkedin: 'https://www.linkedin.com/in/mani-venkatesh-94a822a/'
  },
  {
    name: 'Amit Kothari',
    role: 'Founder',
    company: 'Labdox',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Amit_Kothari_Image.jpg',
    text: 'Aditya has been working as a Voice Assistant instructor with us for eight months. His enthusiastic and friendly approach helped learners master voice concepts effectively. His passion for learning and exploring new technologies will take him to great career heights.',
    linkedin: 'https://www.linkedin.com/in/amit-kothari/'
  },
  {
    name: 'Animesh Singh',
    role: 'Assistant Manager - Product Design & Development',
    company: 'Levram Lifesciences',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Animesh_Singh_Image.jpg',
    text: 'I have known Aditya for three years — a versatile personality who balances academics and extracurriculars remarkably. His active participation, learning attitude, and calm demeanor make him unique. His achievements as an Alexa Student Influencer speak volumes of his hard work.',
    linkedin: 'https://www.linkedin.com/in/ianimeshsingh/'
  },
  {
    name: 'Abhishek Jha',
    role: 'Founder and CEO',
    company: 'SPADE',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Abhishek_Jha_Image.jpg',
    text: 'Aditya has shown that following your passion leads to great success. From co-curriculars to becoming Alexa Influencer of the Year, he has proven his technical and managerial excellence. I highly recommend him for both technical and management roles.',
    linkedin: 'https://www.linkedin.com/in/abhishekkrjha24/'
  },
  {
    name: 'Pooja',
    role: 'Co-founder & COO',
    company: 'SPADE EMS',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Pooja_Image.jpg',
    text: 'Aditya is a great leader with both technical and managerial prowess. He learns quickly, manages teams efficiently, and has been a valuable resource for our organization over the past four years.',
    linkedin: 'https://www.linkedin.com/in/mpooja18896/'
  },
  {
    name: 'Manish Singh Pathania',
    role: 'Senior Officer',
    company: 'Lovely Professional University',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Manish_Singh_Pathania_Image.jpg',
    text: 'From the first day I met Aditya, his spark for learning new technologies was evident. I’ve seen his journey from student influencer to award-winning achiever. He is determined and will surely reach his goals.',
    linkedin: 'https://www.linkedin.com/in/manish-singh-pathania-b741a158/'
  },
  {
    name: 'Chandni Kathuria',
    role: 'Assistant Professor',
    company: 'Lovely Professional University',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Chandni_kathuria_Image.jpg',
    text: 'I had the pleasure of teaching Aditya at Lovely Professional University. He excelled academically and actively participated in technical events. With his strong technical aptitude and dedication, I am confident he will do exceedingly well in his career.',
    linkedin: 'https://www.linkedin.com/in/chandni-kathuria-7076b279/'
  },
  {
    name: 'Richa Sharma',
    role: 'Director',
    company: 'Grit Immigration Services (GIS) Inc.',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Richa_Sharma_Image.jpg',
    text: 'As a mentor, I remember Aditya for his enthusiasm and dedication. His hard work on various projects was remarkable. He will be an asset to any organization, just as he was as a student.',
    linkedin: 'https://www.linkedin.com/in/richasharma2741/'
  },
  {
    name: 'Rashal Arfat',
    role: 'Analyst',
    company: 'HCL Technologies',
    image: 'https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Home/Testimonials/Rashal_Arfat_Image.jpg',
    text: 'I rarely come across talents like Aditya. We worked together for over two years, and his ability to handle multiple projects boosted team productivity. As a leader or team member, Aditya earns my highest recommendation.',
    linkedin: 'https://www.linkedin.com/in/rashal-arfat/'
  }
]


export default function Testimonials({ isDark }) {
  const [showAll, setShowAll] = useState(false)
  const [expandedTestimonials, setExpandedTestimonials] = useState([])

  // Show first 5 testimonials initially, all when expanded
  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 5)
  const hasMore = testimonials.length > 5

  const toggleTestimonial = (index) => {
    if (expandedTestimonials.includes(index)) {
      setExpandedTestimonials(expandedTestimonials.filter(i => i !== index))
    } else {
      setExpandedTestimonials([...expandedTestimonials, index])
    }
  }

  // Lego-style sizes for first 5 testimonials (2 rows)
  const cardSizes = [
    'md:col-span-1', // Row 1: Small
    'md:col-span-1', // Row 1: Small
    'md:col-span-1', // Row 1: Small
    'md:col-span-2', // Row 2: Large
    'md:col-span-1', // Row 2: Small
  ]

  return (
    <div id="testimonials" className="max-w-5xl animate-fade-in-delay-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {displayedTestimonials.map((testimonial, index) => {
          const size = cardSizes[index % cardSizes.length]
          return (<div
            key={`${testimonial.name}-${index}`}
            className={`group rounded-3xl p-5 border transition-all duration-300 ${size} ${
              isDark
                ? 'bg-gradient-to-br from-slate-800/50 to-slate-800/30 border-slate-700/50 hover:border-slate-600/70 hover:shadow-xl hover:shadow-purple-900/20'
                : 'bg-gradient-to-br from-white to-slate-50 border-slate-200 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-300/40'
            }`}
          >
            {/* Quote Icon */}
            <div className="mb-3">
              <svg className={`w-6 h-6 transition-colors ${
                isDark ? 'text-purple-500/30' : 'text-purple-400/40'
              }`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Testimonial Text */}
            <div className="mb-5">
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                expandedTestimonials.includes(index) || testimonial.text.length <= 100 ? 'max-h-[2000px]' : 'max-h-20'
              }`}>
                <p className={`text-sm leading-relaxed whitespace-pre-line transition-colors ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  "{testimonial.text}"
                </p>
              </div>
              {testimonial.text.length > 100 && (
                <button
                  onClick={() => toggleTestimonial(index)}
                  className={`mt-2 inline-flex items-center gap-1 text-xs font-medium transition-all hover:underline ${
                    isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
                  }`}
                >
                  {expandedTestimonials.includes(index) ? 'See less' : 'See more'}
                  <svg className={`w-3 h-3 transition-transform duration-300 ${expandedTestimonials.includes(index) ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Profile Section */}
            <div className="flex items-center gap-3 pt-3 border-t" style={{
              borderColor: isDark ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.5)'
            }}>
              {/* Profile Image */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover border-2 transition-transform group-hover:scale-105"
                style={{
                  borderColor: isDark ? 'rgba(100, 116, 139, 0.3)' : 'rgba(203, 213, 225, 0.5)'
                }}
              />

              {/* Name & Role */}
              <div className="flex-1 min-w-0">
                <div className={`font-semibold text-sm transition-colors ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {testimonial.name}
                </div>
                <div className={`text-xs transition-colors ${
                  isDark ? 'text-slate-500' : 'text-slate-600'
                }`}>
                  {testimonial.role}
                </div>
              </div>

              {/* LinkedIn Icon */}
              <a
                href={testimonial.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110 ${
                  isDark
                    ? 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400'
                    : 'bg-blue-100 hover:bg-blue-200 text-blue-600'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
          )
        })}
      </div>

      {/* Buttons Section - Left and Right on Desktop */}
      <div className={`mt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4 ${!hasMore ? 'md:justify-end' : ''}`}>
        {/* View More / Show Less Button - Left on Desktop */}
        {hasMore && (
          <div className="text-center md:text-left">
            <button
              onClick={() => setShowAll(!showAll)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                isDark
                  ? 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-purple-200 border border-purple-500/30'
                  : 'bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-900 border border-purple-200'
              }`}
            >
              {showAll ? 'Show Less' : `View More (${testimonials.length - 5} more)`}
              <svg
                className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

        {/* View All on LinkedIn - Right on Desktop */}
        <div className="text-center md:text-right">
          <a
            href="https://www.linkedin.com/in/adi-channe/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            View all on LinkedIn
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

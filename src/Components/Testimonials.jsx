import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const testimonials = [
  
  {
    name: 'Maya Kapoor',
    role: 'Fashion Blogger',
    image: 'https://i.pinimg.com/736x/ce/93/e4/ce93e4135fbd13942f164c2e4cbfc00e.jpg',
    quote: 'I landed 4 collaborations in one week thanks to their discovery tools. So easy and intuitive!',
  },
  {
    name: 'Rahul Singh',
    role: 'Digital Marketer',
    image: 'https://pbs.twimg.com/profile_images/1831391503291133952/9zdTVoa5_400x400.jpg',
    quote: 'It’s the perfect bridge between influencers and brands. Secure, fast, and super collaborative!',
  },
  {
    name: "Aditi Sharma",
    role: "Content Strategist",
    quote:
      "CollabSphere helped me connect with brands I never imagined working with. I landed 4 paid collaborations within my first month!",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Neeraj Mehta",
    role: "Fitness Influencer",
    quote:
      "The platform is super intuitive. I built my profile, explored active campaigns, and started earning — all within days!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sneha Iyer",
    role: "Beauty Blogger",
    quote:
      "I love how easy it is to pitch to brands and showcase my content portfolio. CollabSphere makes influencer marketing seamless!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rakesh Varma",
    role: "Tech Reviewer",
    quote:
      "From onboarding to campaign tracking, CollabSphere provides everything I need to grow as a digital creator.",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-16 px-6 sm:px-12 lg:px-20">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">🌟 Success Stories</h2>
      <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">
        Hear from creators and marketers who transformed their journey with CollabSphere.
      </p>

      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={20}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        className="max-w-3xl mx-auto"
      >
        {testimonials.map((user, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-gray-50 rounded-xl shadow-lg p-8 text-center transition-transform duration-300 hover:scale-[1.02]">
              <img
                src={user.image}
                alt={user.name}
                className="w-20 h-20 mx-auto mb-4 rounded-full object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.role}</p>
              <p className="mt-4 text-gray-600 italic">“{user.quote}”</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;




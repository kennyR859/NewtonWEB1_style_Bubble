import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useLanguage } from '../context/LanguageContext';

const STORIES = [
  {
    id: 1,
    name: "Sarah Kim",
    category: "admission",
    university: "Harvard University",
    major: "Computer Science",
    year: "2024",
    quote: "Newton School taught me how to think, not just how to test. That made all the difference.",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 2,
    name: "David Park",
    category: "improvement",
    title: "SAT Score Improvement",
    stats: "1200 → 1560",
    quote: "I never thought I could break 1500. The personalized coaching was incredible.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 3,
    name: "Emily Chen",
    category: "admission",
    university: "MIT",
    major: "Engineering",
    year: "2023",
    quote: "The math program here is world-class. It prepared me perfectly for engineering.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 4,
    name: "Michael Lee",
    category: "improvement",
    title: "ACT Score Improvement",
    stats: "26 → 35",
    quote: "The strategies they taught me were game-changers. I finished sections with time to spare.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 5,
    name: "Jessica Wu",
    category: "admission",
    university: "Princeton",
    major: "Economics",
    year: "2024",
    quote: "They helped me craft a story for my application that was authentically me.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 6,
    name: "Daniel Cho",
    category: "testimonial",
    role: "Parent",
    quote: "My son's confidence soared after just one semester. The teachers truly care.",
    rating: 5,
    image: null
  }
];

function TrendingUpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
  )
}

export default function SuccessStories() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'admission' | 'improvement' | 'testimonial'>('all');

  const filteredStories = STORIES.filter(story => filter === 'all' || story.category === filter);

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">{t('success.page.title')}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {t('success.page.subtitle')}
          </p>
        </div>
      </div>

      <div className="bg-[#F8FAFC] border-b border-gray-100 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold tracking-widest text-[#64748B] uppercase mb-8">{t('success.trusted')}</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-serif font-bold text-[#A51C30]">HARVARD</span>
            <span className="text-2xl font-serif font-bold text-[#A31F34]">MIT</span>
            <span className="text-2xl font-serif font-bold text-[#E77500]">PRINCETON</span>
            <span className="text-2xl font-serif font-bold text-[#00356B]">YALE</span>
            <span className="text-2xl font-serif font-bold text-[#C90016]">CORNELL</span>
            <span className="text-2xl font-serif font-bold text-[#003B5C]">COLUMBIA</span>
          </div>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-center mb-12 flex-wrap gap-4">
            <Button
              variant={filter === 'all' ? "default" : "outline"}
              onClick={() => setFilter('all')}
              className={filter === 'all' ? "bg-[#1E3A5F]" : ""}
            >
              {t('success.filter.all')}
            </Button>
            <Button
              variant={filter === 'admission' ? "default" : "outline"}
              onClick={() => setFilter('admission')}
              className={filter === 'admission' ? "bg-[#1E3A5F]" : ""}
            >
              {t('success.filter.admission')}
            </Button>
            <Button
              variant={filter === 'improvement' ? "default" : "outline"}
              onClick={() => setFilter('improvement')}
              className={filter === 'improvement' ? "bg-[#1E3A5F]" : ""}
            >
              {t('success.filter.improvement')}
            </Button>
            <Button
              variant={filter === 'testimonial' ? "default" : "outline"}
              onClick={() => setFilter('testimonial')}
              className={filter === 'testimonial' ? "bg-[#1E3A5F]" : ""}
            >
              {t('success.filter.testimonial')}
            </Button>
          </div>

          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredStories.map((story) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={story.id}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="p-8 space-y-4">
                        <div className="flex items-center gap-4 mb-4">
                          {story.image ? (
                            <img src={story.image} alt={story.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-[#1E3A5F] font-bold text-xl">
                              {story.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h3 className="font-heading font-bold text-lg text-[#1E3A5F]">{story.name}</h3>
                            <p className="text-xs text-[#64748B] uppercase tracking-wide font-medium">
                              {story.category === 'admission' ? `${t('success.classof')} ${story.year}` :
                                story.category === 'improvement' ? t('success.student') : story.role}
                            </p>
                          </div>
                        </div>

                        {story.category === 'admission' && (
                          <div className="bg-blue-50 p-4 rounded-xl mb-4">
                            <div className="flex items-center gap-2 text-[#2563EB] font-bold mb-1">
                              <Award size={18} />
                              <span>{t('success.accepted')}</span>
                            </div>
                            <p className="font-heading font-bold text-xl text-[#1E3A5F]">{story.university}</p>
                            <p className="text-sm text-[#64748B]">{story.major}</p>
                          </div>
                        )}

                        {story.category === 'improvement' && (
                          <div className="bg-green-50 p-4 rounded-xl mb-4">
                            <div className="flex items-center gap-2 text-[#059669] font-bold mb-1">
                              <TrendingUpIcon />
                              <span>{story.title}</span>
                            </div>
                            <p className="font-heading font-bold text-2xl text-[#1E3A5F]">{story.stats}</p>
                          </div>
                        )}

                        {story.category === 'testimonial' && (
                          <div className="flex gap-1 text-yellow-400 mb-2">
                            {[...Array(story.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                          </div>
                        )}

                        <div className="relative">
                          <Quote className="absolute -top-2 -left-2 text-gray-200" size={24} />
                          <p className="text-[#64748B] italic relative z-10 pl-4">"{story.quote}"</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

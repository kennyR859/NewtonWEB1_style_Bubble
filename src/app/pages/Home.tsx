import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Trophy, Star, CheckCircle, Sparkles, TrendingUp, Award, Target, Zap, GraduationCap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { GlassCard, GradientCard, FeatureCard, DarkCard } from '../components/ui/card';
import { useLanguage } from '../context/LanguageContext';
import FloatingOrbs from '../components/FloatingOrbs';

const HERO_IMAGE = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="font-['Inter',sans-serif] text-[#1E293B] bg-[#FAFBFC]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Mesh Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/5 via-transparent to-[#06B6D4]/5" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#7C3AED]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#06B6D4]/10 rounded-full blur-[120px]" />

        {/* Interactive Floating Orbs - Mouse repulsion effect */}
        <FloatingOrbs />

        <div className="container relative z-10 px-4 md:px-6 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left space-y-8"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md border border-black/5">
                <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
                <span className="text-sm font-medium text-[#64748B]">{t('hero.badge')}</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
                <span className="text-[#1E293B]">{t('hero.title1')}</span>
                <br />
                <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
                  {t('hero.title2')}
                </span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg text-[#64748B] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                {t('hero.description')}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="xl">
                  <Link to="/contact" className="flex items-center gap-2">
                    <span>{t('hero.cta1')}</span>
                    <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <Link to="/curriculum">{t('hero.cta2')}</Link>
                </Button>
              </motion.div>

              {/* Trust Badges */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
                {[
                  { value: "98%", label: t('hero.stat1') },
                  { value: "15+", label: t('hero.stat2') },
                  { value: "500+", label: t('hero.stat3') },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-2xl bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">{stat.value}</div>
                    <div className="text-xs text-[#64748B] font-medium">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] rounded-3xl blur-2xl opacity-20 scale-105" />
                <img
                  src={HERO_IMAGE}
                  alt="Students collaborating"
                  className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3] border border-white/50"
                />
                {/* Floating Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute -bottom-6 -left-6 md:left-6"
                >
                  <GlassCard className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <div className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-lg text-[#1E293B]">+360 pts</div>
                      <div className="text-sm text-[#64748B]">{t('hero.floatingStat')}</div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 text-[#7C3AED] font-semibold text-sm mb-4 tracking-wide uppercase">
              <Zap size={16} />
              {t('features.subtitle')}
            </span>
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-3xl md:text-4xl text-[#1E293B] mb-4 tracking-tight">
              {t('features.title')}
            </h2>
            <p className="text-[#64748B] text-lg">
              {t('features.description')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen size={28} />,
                title: t('features.item1.title'),
                desc: t('features.item1.desc')
              },
              {
                icon: <Trophy size={28} />,
                title: t('features.item2.title'),
                desc: t('features.item2.desc')
              },
              {
                icon: <Users size={28} />,
                title: t('features.item3.title'),
                desc: t('features.item3.desc')
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.desc}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#06B6D4]/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="Learning Together"
                className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-[#7C3AED] font-semibold text-sm tracking-wide uppercase">
                <Award size={16} />
                {t('about.subtitle')}
              </span>
              <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-3xl md:text-4xl text-[#1E293B] leading-tight tracking-tight">
                {t('about.title')}
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed">
                {t('about.description')}
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  t('about.point1'),
                  t('about.point2'),
                  t('about.point3')
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7C3AED]/10 to-[#06B6D4]/10 flex items-center justify-center">
                      <CheckCircle className="text-[#7C3AED]" size={14} />
                    </div>
                    <span className="text-[#1E293B]">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Button asChild variant="secondary" size="lg">
                  <Link to="/about" className="flex items-center gap-2">
                    <span>{t('about.cta')}</span>
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Section - Dark */}
      <section className="py-24 md:py-32 bg-[#0F172A] relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#06B6D4]/20 rounded-full blur-[150px]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-[#7C3AED] font-semibold text-sm mb-4 tracking-wide uppercase">
                <GraduationCap size={16} />
                {t('programs.subtitle')}
              </span>
              <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-3xl md:text-4xl text-white tracking-tight">
                {t('programs.title')}
              </h2>
            </div>
            <Button asChild variant="glass">
              <Link to="/curriculum" className="flex items-center gap-2">
                <span>{t('programs.viewAll')}</span>
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: t('programs.elem.title'),
                subtitle: t('programs.elem.grades'),
                desc: t('programs.elem.desc'),
                tags: [t('programs.elem.tag1'), t('programs.elem.tag2'), t('programs.elem.tag3')],
                gradient: "from-[#7C3AED] to-[#A78BFA]"
              },
              {
                title: t('programs.mid.title'),
                subtitle: t('programs.mid.grades'),
                desc: t('programs.mid.desc'),
                tags: [t('programs.mid.tag1'), t('programs.mid.tag2'), t('programs.mid.tag3')],
                gradient: "from-[#06B6D4] to-[#22D3EE]"
              },
              {
                title: t('programs.high.title'),
                subtitle: t('programs.high.grades'),
                desc: t('programs.high.desc'),
                tags: [t('programs.high.tag1'), t('programs.high.tag2'), t('programs.high.tag3')],
                gradient: "from-[#F59E0B] to-[#FBBF24]"
              }
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <DarkCard className="h-full p-8 hover:border-[#7C3AED]/30 group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Target size={24} className="text-white" />
                  </div>
                  <div className="text-sm font-medium text-[#64748B] mb-1">{program.subtitle}</div>
                  <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xl text-white mb-3">{program.title}</h3>
                  <p className="text-[#94A3B8] mb-6">{program.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {program.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium bg-white/5 px-3 py-1.5 rounded-full text-[#94A3B8] border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </DarkCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/5 to-[#06B6D4]/5" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "15+", label: t('stats.yearsLabel'), icon: <Star size={24} /> },
              { value: "500+", label: t('stats.studentsLabel'), icon: <Users size={24} /> },
              { value: "98%", label: t('stats.acceptance'), icon: <Award size={24} /> },
              { value: "95%", label: t('stats.satisfaction'), icon: <Trophy size={24} /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#7C3AED]/10 to-[#06B6D4]/10 flex items-center justify-center mb-4 text-[#7C3AED]">
                  {stat.icon}
                </div>
                <div className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-4xl bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-sm text-[#64748B] font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GradientCard className="p-12 md:p-16 text-center relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-40 h-40 border border-white/20 rounded-full" />
                <div className="absolute bottom-0 right-0 w-60 h-60 border border-white/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white/10 rounded-full" />
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                  <Sparkles size={32} className="text-white" />
                </div>
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-3xl md:text-4xl text-white mb-6 tracking-tight">
                  {t('cta.title')}
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
                  {t('cta.description')}
                </p>
                <Button asChild size="xl" variant="glass" className="bg-white text-[#7C3AED] hover:bg-white/90 border-0">
                  <Link to="/contact" className="flex items-center gap-2">
                    <span>{t('cta.button')}</span>
                    <ArrowRight size={18} />
                  </Link>
                </Button>
              </div>
            </GradientCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

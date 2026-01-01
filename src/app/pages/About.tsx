import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award, Target, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PRINCIPAL_IMAGE = "https://images.unsplash.com/photo-1674916974247-64a74f1ee042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlZHVjYXRpb24lMjBwcmluY2lwYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzEyNjA2NXww&ixlib=rb-4.1.0&q=80&w=1080";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">{t('about.page.title')}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {t('about.page.subtitle')}
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <div className="relative">
                <div className="absolute inset-0 bg-[#2563EB] rounded-2xl rotate-3 opacity-20 transform translate-x-2 translate-y-2"></div>
                <img
                  src={PRINCIPAL_IMAGE}
                  alt="Principal Kenny"
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[3/4] relative z-10"
                />
              </div>
              <div className="mt-6 text-center md:text-left">
                <h3 className="font-heading font-bold text-2xl text-[#1E3A5F]">Dr. Kenny Lee</h3>
                <p className="text-[#059669] font-medium">Principal & Founder</p>
              </div>
            </div>
            <div className="md:w-2/3 space-y-6">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#1E3A5F]">{t('about.principal.title')}</h2>
              <div className="prose prose-lg text-[#64748B]">
                <p>
                  {t('about.principal.welcome')}
                  <strong> {t('about.principal.quote')}</strong>
                </p>
                <p>
                  {t('about.principal.p1')}
                </p>
                <p>
                  {t('about.principal.p2')}
                </p>
                <p>
                  {t('about.principal.p3')}
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-[#2563EB] flex gap-4">
                <Quote className="text-[#2563EB] shrink-0" size={32} />
                <p className="italic text-[#1E3A5F] font-medium text-lg">
                  {t('about.principal.quoteText')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#1E3A5F] mb-4">{t('about.mission.title')}</h2>
            <p className="text-[#64748B] text-lg">{t('about.mission.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: t('about.mission.item1.title'),
                desc: t('about.mission.item1.desc')
              },
              {
                icon: Heart,
                title: t('about.mission.item2.title'),
                desc: t('about.mission.item2.desc')
              },
              {
                icon: Award,
                title: t('about.mission.item3.title'),
                desc: t('about.mission.item3.desc')
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-[#D1FAE5] rounded-full flex items-center justify-center mx-auto mb-6 text-[#059669]">
                  <item.icon size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mb-3">{item.title}</h3>
                <p className="text-[#64748B]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#1E3A5F] mb-12 text-center">{t('about.history.title')}</h2>
          <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {[
              { year: "2008", title: t('about.history.2008.title'), desc: t('about.history.2008.desc') },
              { year: "2012", title: t('about.history.2012.title'), desc: t('about.history.2012.desc') },
              { year: "2018", title: t('about.history.2018.title'), desc: t('about.history.2018.desc') },
              { year: "2023", title: t('about.history.2023.title'), desc: t('about.history.2023.desc') }
            ].map((item, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-[#2563EB] text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl shadow border border-gray-100">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-heading font-bold text-[#1E3A5F]">{item.title}</div>
                    <time className="font-mono font-medium text-[#059669]">{item.year}</time>
                  </div>
                  <div className="text-[#64748B]">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

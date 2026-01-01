import React, { useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function FAQ() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");

  const FAQS = [
    {
      category: "Admissions",
      question: t('faq.q1'),
      answer: t('faq.a1')
    },
    {
      category: "Admissions",
      question: t('faq.q2'),
      answer: t('faq.a2')
    },
    {
      category: "Academics",
      question: t('faq.q3'),
      answer: t('faq.a3')
    },
    {
      category: "Academics",
      question: t('faq.q4'),
      answer: t('faq.a4')
    },
    {
      category: "Tuition",
      question: t('faq.q5'),
      answer: t('faq.a5')
    },
    {
      category: "Tuition",
      question: t('faq.q6'),
      answer: t('faq.a6')
    }
  ];

  const filteredFaqs = FAQS.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">{t('faq.page.title')}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            {t('faq.page.subtitle')}
          </p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder={t('faq.search')}
              className="pl-10 h-12 rounded-full bg-white text-gray-900 border-none shadow-lg focus-visible:ring-2 focus-visible:ring-[#059669]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border border-gray-100 px-2 shadow-sm">
                  <AccordionTrigger className="text-left font-medium text-[#1E3A5F] px-4 py-4 hover:no-underline hover:text-[#2563EB]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 text-[#64748B]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">{t('faq.noResult')} "{search}".</p>
            </div>
          )}

          <div className="mt-16 text-center bg-white p-8 rounded-2xl shadow-md border border-gray-100">
            <div className="w-16 h-16 bg-blue-50 text-[#2563EB] rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={32} />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mb-2">{t('faq.stillQuestion')}</h3>
            <p className="text-[#64748B] mb-6">{t('faq.stillQuestion.desc')}</p>
            <Button asChild className="bg-[#1E3A5F] hover:bg-[#152943]">
              <Link to="/contact">{t('faq.contactSupport')}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

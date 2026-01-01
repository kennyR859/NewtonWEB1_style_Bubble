import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Check, Users, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Curriculum() {
  const { t } = useLanguage();

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">{t('curriculum.page.title')}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {t('curriculum.page.subtitle')}
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="math" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-2xl grid-cols-4 bg-[#F1F5F9] p-1 rounded-xl h-auto">
                <TabsTrigger value="math" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">{t('curriculum.tab.math')}</TabsTrigger>
                <TabsTrigger value="science" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">{t('curriculum.tab.science')}</TabsTrigger>
                <TabsTrigger value="english" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">{t('curriculum.tab.english')}</TabsTrigger>
                <TabsTrigger value="prep" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">{t('curriculum.tab.prep')}</TabsTrigger>
              </TabsList>
            </div>

            <div className="max-w-4xl mx-auto">
              <TabsContent value="math" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">{t('curriculum.math.title')}</h2>
                  <p className="text-[#64748B]">{t('curriculum.math.desc')}</p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="elementary">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.math.elementary')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.math.elementary.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="middle">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.math.middle')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.math.middle.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="high">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.math.high')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.math.high.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="advanced">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.math.ap')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.math.ap.desc')}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              <TabsContent value="science" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">{t('curriculum.science.title')}</h2>
                  <p className="text-[#64748B]">{t('curriculum.science.desc')}</p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="general">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.science.general')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.science.general.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="biology">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.science.biology')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.science.biology.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="chemistry">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.science.chemistry')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.science.chemistry.desc')}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="physics">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">{t('curriculum.science.physics')}</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      {t('curriculum.science.physics.desc')}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              <TabsContent value="english" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">{t('curriculum.english.title')}</h2>
                  <p className="text-[#64748B]">{t('curriculum.english.desc')}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-[#1E3A5F]">{t('curriculum.english.reading')}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-[#64748B]">
                      {t('curriculum.english.reading.desc')}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-[#1E3A5F]">{t('curriculum.english.writing')}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-[#64748B]">
                      {t('curriculum.english.writing.desc')}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="prep" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">{t('curriculum.prep.title')}</h2>
                  <p className="text-[#64748B]">{t('curriculum.prep.desc')}</p>
                </div>
                <Card className="bg-[#1E3A5F] text-white">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#059669]">{t('curriculum.prep.satact')}</h3>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> {t('curriculum.prep.full')}</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> {t('curriculum.prep.analysis')}</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> {t('curriculum.prep.time')}</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> {t('curriculum.prep.bootcamp')}</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#3B82F6]">{t('curriculum.prep.counseling')}</h3>
                        <p className="text-gray-300 mb-4">
                          {t('curriculum.prep.counseling.desc')}
                        </p>
                        <Button asChild variant="secondary" className="w-full">
                          <Link to="/contact">{t('curriculum.prep.schedule')}</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-12 text-center">{t('curriculum.format.title')}</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-t-4 border-t-[#2563EB]">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-[#2563EB]">
                  <Users size={32} />
                </div>
                <CardTitle className="text-2xl font-bold text-[#1E3A5F]">{t('curriculum.format.group.title')}</CardTitle>
                <CardDescription>{t('curriculum.format.group.desc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> {t('curriculum.format.group.size')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> {t('curriculum.format.group.peer')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> {t('curriculum.format.group.pace')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> {t('curriculum.format.group.price')}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#059669]">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-[#059669]">
                  <User size={32} />
                </div>
                <CardTitle className="text-2xl font-bold text-[#1E3A5F]">{t('curriculum.format.private.title')}</CardTitle>
                <CardDescription>{t('curriculum.format.private.desc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> {t('curriculum.format.private.custom')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> {t('curriculum.format.private.flex')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> {t('curriculum.format.private.weak')}</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> {t('curriculum.format.private.fast')}</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Heart, ShieldCheck, Smile, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Главная",
          id: "#hero",
        },
        {
          name: "О нас",
          id: "#about",
        },
        {
          name: "Услуги",
          id: "#features",
        },
        {
          name: "Цены",
          id: "#pricing",
        },
        {
          name: "Отзывы",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Контакты",
          id: "#contact",
        },
      ]}
      brandName="Стоматология Атырау"
      button={{
        text: "Записаться",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      imagePosition="right"
      title="Лучшие Стоматологии в Атырау"
      description="Найдите высококачественные и недорогие стоматологические услуги рядом с вами. Опытные врачи и современное оборудование для вашей здоровой улыбки."
      kpis={[
        {
          value: "5.0",
          label: "Рейтинг Клиники",
        },
        {
          value: "70+",
          label: "Довольных Пациентов",
        },
        {
          value: "20+",
          label: "Лет Опыта",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Записаться на Прием",
          href: "#contact",
        },
        {
          text: "Узнать Больше",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cute-smiling-european-redhead-girl-touching-cheeks-grinning-laughing-having-fun_176420-44164.jpg"
      imageAlt="Современная стоматологическая клиника"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-smiling-flirty-glance-closeup-portrait-blonde-model-with-ideal-skin-cyrly-hair_633478-1089.jpg",
          alt: "Довольный пациент 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-curly-haired-young-woman-keeps-hands-head-laughs-joyfully-keep-eyes-closed-wears-spectacles-casual-jumper-isolated-brown-background-positive-emotions-concept_273609-60060.jpg",
          alt: "Довольный пациент 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pleased-tender-caucasian-woman-touches-face-gently-smiles-toothily-looks-away-admires-something-has-healthy-clean-skin-wears-hat-jumper-isolated-pink-background-blank-space-away_273609-60345.jpg",
          alt: "Довольный пациент 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-woman_1303-9728.jpg",
          alt: "Довольный пациент 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          alt: "Довольный пациент 5",
        },
      ]}
      avatarText="Присоединяйтесь к 70+ довольным пациентам"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Здоровая Улыбка",
          icon: Smile,
        },
        {
          type: "text-icon",
          text: "Опытные Врачи",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Современное Оборудование",
          icon: Heart,
        },
        {
          type: "text-icon",
          text: "Безболезненное Лечение",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Качество и Забота",
          icon: Sparkles,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Сеть Стоматологических Клиник Рахат"
      description={[
        "Мы предлагаем высококачественные стоматологические услуги в Атырау. Наши профессиональные врачи используют передовые методики и современное оборудование, чтобы обеспечить комфорт и здоровье каждого пациента.",
        "Мы заботимся о вашей улыбке, предоставляя полный спектр услуг от профилактики до сложного лечения, всегда стремясь к идеальному результату.",
      ]}
      buttons={[
        {
          text: "Наша Миссия",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Консультация Стоматолога",
          description: "Комплексная оценка состояния полости рта и индивидуальный план лечения.",
          imageSrc: "http://img.b2bpic.net/free-photo/dentistry-team-explaining-radiography-sick-patient-doing-oral-care-examination-cure-toothache-stomatologist-assistant-consulting-x-ray-results-dental-drill-procedure_482257-32294.jpg",
          imageAlt: "Консультация стоматолога",
        },
        {
          title: "Профессиональная Чистка",
          description: "Эффективное удаление налета и зубного камня для здоровья десен и свежего дыхания.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-receiving-dental-treatment_107420-65466.jpg",
          imageAlt: "Профессиональная чистка зубов",
        },
        {
          title: "Лечение Кариеса",
          description: "Современные методы лечения кариеса с использованием качественных материалов.",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-treats-childs-tooth-using-rubber-dam-installing-filling-tooth_169016-66868.jpg",
          imageAlt: "Лечение кариеса",
        },
        {
          title: "Рентгенография Зубов",
          description: "Точная диагностика с помощью современного цифрового рентгеновского оборудования.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-orthodontist-woman-with-face-mask-explaining-dentistry-radiography-patient-discussing-oral-treatment-prevent-infection-medical-examination-dental-office-stomatology-concept_482257-39544.jpg",
          imageAlt: "Рентгенография зубов",
        },
        {
          title: "Детская Стоматология",
          description: "Заботливый подход и безболезненное лечение для самых маленьких пациентов.",
          imageSrc: "http://img.b2bpic.net/free-photo/little-girl-brushing-her-teeth-studio-shot_1150-11246.jpg",
          imageAlt: "Детская стоматология",
        },
        {
          title: "Ортодонтия",
          description: "Исправление прикуса и выравнивание зубов для идеальной улыбки.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-dentist-sitting-near-boy-clinic_23-2147905843.jpg",
          imageAlt: "Ортодонтия",
        },
      ]}
      title="Наши Услуги и Преимущества"
      description="Мы предлагаем широкий спектр стоматологических услуг, обеспечивая индивидуальный подход и высочайшее качество лечения для каждого пациента."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic_consultation",
          tag: "Стартовый",
          tagIcon: Sparkles,
          price: "2 000 тенге",
          period: "за услугу",
          description: "Первичная консультация и осмотр специалиста.",
          button: {
            text: "Записаться",
          },
          featuresTitle: "Включает:",
          features: [
            "Первичный осмотр",
            "Консультация врача",
            "Рекомендации",
          ],
        },
        {
          id: "full_diagnostics",
          tag: "Диагностика",
          tagIcon: Star,
          price: "5 500 тенге",
          period: "за услугу",
          description: "Полный комплекс диагностических процедур.",
          button: {
            text: "Выбрать",
          },
          featuresTitle: "Включает:",
          features: [
            "Первичный осмотр",
            "Консультация врача",
            "Рентгенография (1 снимок)",
            "План лечения",
          ],
        },
        {
          id: "complex_treatment",
          tag: "Премиум",
          tagIcon: Award,
          price: "15 000 тенге",
          period: "от",
          description: "Индивидуальный план лечения сложных случаев.",
          button: {
            text: "Узнать Детали",
          },
          featuresTitle: "Включает:",
          features: [
            "Первичный осмотр",
            "Консультация врача",
            "Полная диагностика",
            "Индивидуальный план",
            "Приоритетная запись",
          ],
        },
      ]}
      title="Наши Цены"
      description="Прозрачное ценообразование на все виды стоматологических услуг. Выберите подходящий план или услугу для вашей улыбки."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Здорово, что в Атырау есть стоматологическая клиника такого высокого уровня! Очень понравились врачи, профессионалы своего дела! Я очень довольна результатом и рекомендую эту клинику всем!"
      rating={5}
      author="Марина Смирнова"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-lady-black-jacket-posing-isolated-background-happy-cheerful-woman-dark-suit-laughing-looking-into-camera_197531-18513.jpg",
          alt: "Аватар Марина Смирнова",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-man-prepared-shake-hands_23-2148479535.jpg",
          alt: "Аватар Иван Петров",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-woman-expresses-her-gratitude-shows-thank-you-namaste-gesture-holding-hands_1258-203324.jpg",
          alt: "Аватар Анна Козлова",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-senior-man_23-2149207223.jpg",
          alt: "Аватар Сергей Сидоров",
        },
        {
          src: "http://img.b2bpic.net/free-photo/disappointed-man-wearing-denim-shirt_329181-3664.jpg",
          alt: "Аватар Елена Волкова",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq_1",
          title: "Как записаться на прием?",
          content: "Вы можете записаться на прием по телефону, указанному на сайте, или через онлайн-форму в разделе 'Контакты'. Наш администратор свяжется с вами для подтверждения.",
        },
        {
          id: "faq_2",
          title: "Какие виды оплаты вы принимаете?",
          content: "Мы принимаем оплату наличными, банковскими картами Visa и MasterCard, а также через Kaspi Pay.",
        },
        {
          id: "faq_3",
          title: "Есть ли у вас гарантия на лечение?",
          content: "Да, мы предоставляем гарантию на все виды стоматологических услуг. Срок гарантии зависит от вида лечения и обсуждается индивидуально.",
        },
      ]}
      title="Часто Задаваемые Вопросы"
      description="Найдите ответы на наиболее распространенные вопросы о наших стоматологических услугах, ценах и процедурах."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Свяжитесь с нами"
      title="Ваша Улыбка - Наш Приоритет"
      description="Оставьте заявку, и мы свяжемся с вами, чтобы обсудить ваши потребности и назначить прием в удобное для вас время."
      inputPlaceholder="Введите ваш email"
      buttonText="Отправить"
      termsText="Нажимая \"Отправить\", вы подтверждаете согласие с нашей Политикой конфиденциальности и обработки персональных данных."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "О нас",
          items: [
            {
              label: "О Проекте",
              href: "#",
            },
            {
              label: "Новости Проекта",
              href: "#",
            },
            {
              label: "Правовая Информация",
              href: "#",
            },
          ],
        },
        {
          title: "Услуги",
          items: [
            {
              label: "Консультация",
              href: "#",
            },
            {
              label: "Лечение Кариеса",
              href: "#",
            },
            {
              label: "Чистка Зубов",
              href: "#",
            },
          ],
        },
        {
          title: "Поддержка",
          items: [
            {
              label: "Подать Жалобу",
              href: "#",
            },
            {
              label: "Написать в Поддержку",
              href: "#",
            },
            {
              label: "Партнеры",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Стоматология Атырау"
      copyrightText="© 2026 ТОО “МЕДПОРТАЛ 103”"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

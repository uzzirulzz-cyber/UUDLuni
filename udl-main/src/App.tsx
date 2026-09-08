import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CourseCatalog } from './components/CourseCatalog';
import { WhyChooseUs } from './components/WhyChooseUs';
import { SubscriptionPlans } from './components/SubscriptionPlans';
import { StudentCommunity } from './components/StudentCommunity';
import { CertificatesShowcase } from './components/CertificatesShowcase';
import { FAQAndNewsletter } from './components/FAQAndNewsletter';
import { Footer } from './components/Footer';
import { CourseDetailModal } from './components/CourseDetailModal';
import { CourseRegistrationModal } from './components/CourseRegistrationModal';
import { AuthModal } from './components/AuthModal';
import { StudentPortal } from './components/StudentPortal';
import { AILanguageAssistant } from './components/AILanguageAssistant';
import { LessonClassroomModal } from './components/LessonClassroomModal';
import { ConversationPracticeModal } from './components/ConversationPracticeModal';
import { VocabSRSModal } from './components/VocabSRSModal';
import { PlacementAndExamModal } from './components/PlacementAndExamModal';
import { AdminDashboard } from './components/AdminDashboard';
import { BottomNavBar } from './components/BottomNavBar';

import { LANGUAGES, COURSES, INITIAL_STUDENT_PROFILE } from './data/universityData';
import { Language, Course, PricingPlan, StudentProfile } from './types';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(LANGUAGES[0]); // English default
  const [catalogLanguageFilter, setCatalogLanguageFilter] = useState<Language | null>(null);
  const [currentUser, setCurrentUser] = useState<StudentProfile | null>(INITIAL_STUDENT_PROFILE);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Drawers state
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);
  const [registrationCourse, setRegistrationCourse] = useState<Course | null>(null);
  const [registrationPlan, setRegistrationPlan] = useState<PricingPlan | null>(null);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const [isAITutorOpen, setIsAITutorOpen] = useState<boolean>(false);

  // New Production Pedagogical Feature Modals & Admin
  const [classroomLessonId, setClassroomLessonId] = useState<string | null>(null);
  const [isRoleplayOpen, setIsRoleplayOpen] = useState<boolean>(false);
  const [isVocabOpen, setIsVocabOpen] = useState<boolean>(false);
  const [isExamOpen, setIsExamOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Smooth scroll handler
  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSelectLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    setCatalogLanguageFilter(lang);
  };

  const handleEnrollCourse = (course: Course) => {
    setRegistrationCourse(course);
    setRegistrationPlan(null);
    setIsRegistrationOpen(true);
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    setRegistrationPlan(plan);
    setRegistrationCourse(null);
    setIsRegistrationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Global University Header */}
      <Header
        currentLanguage={currentLanguage}
        onSelectLanguage={handleSelectLanguage}
        currentUser={currentUser}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onLogout={() => setCurrentUser(null)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onOpenAITutor={() => setIsAITutorOpen(true)}
        onOpenClassroom={(lessonId) => setClassroomLessonId(lessonId || 'lesson-ur-1-1')}
        onOpenRoleplay={() => setIsRoleplayOpen(true)}
        onOpenVocab={() => setIsVocabOpen(true)}
        onOpenExam={() => setIsExamOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        searchQuery={searchQuery}
        onSearch={(q) => {
          setSearchQuery(q);
          if (q.trim()) {
            handleNavigateSection('courses');
          }
        }}
      />

      {/* Main Page Flow with bottom clearance for floating frosted bar */}
      <main className="flex-1 pb-24">
        
        {/* Hero Section with Open Book + 3D Multilingual Globe */}
        <section id="home">
          <HeroSection
            selectedLanguage={currentLanguage}
            onSelectLanguage={handleSelectLanguage}
            onExploreCourses={() => handleNavigateSection('courses')}
            onStartLearning={() => {
              if (currentUser) {
                setIsDashboardOpen(true);
              } else {
                setAuthModalMode('signup');
              }
            }}
            onOpenAITutor={() => setIsAITutorOpen(true)}
          />
        </section>

        {/* Featured Course Catalog & Quick Links */}
        <CourseCatalog
          courses={COURSES}
          languages={LANGUAGES}
          selectedLanguage={catalogLanguageFilter}
          onFilterByLanguage={(l) => setCatalogLanguageFilter(l)}
          onSelectCourse={(c) => setSelectedCourseDetail(c)}
          onEnrollCourse={handleEnrollCourse}
          onOpenDashboard={() => setIsDashboardOpen(true)}
          onOpenApplyModal={() => {
            setRegistrationCourse(COURSES[0]);
            setIsRegistrationOpen(true);
          }}
        />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Subscription / Tuition Plans */}
        <SubscriptionPlans onSelectPlan={handleSelectPlan} />

        {/* What Our Students Say (Testimonials & Global Community) */}
        <StudentCommunity />

        {/* Accredited Certificates & Diplomas Showcase */}
        <CertificatesShowcase />

        {/* FAQ Accordion & Newsletter Subscription */}
        <FAQAndNewsletter />

      </main>

      {/* Footer */}
      <Footer onNavigateSection={handleNavigateSection} />

      {/* Floating AI Language Assistant Trigger */}
      {!isAITutorOpen && (
        <button
          onClick={() => setIsAITutorOpen(true)}
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-30 flex items-center space-x-2 rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] active:scale-95"
        >
          <Sparkles className="h-4 w-4 animate-spin text-cyan-200" style={{ animationDuration: '4s' }} />
          <span>Athena AI Tutor</span>
          <span className="h-2 w-2 rounded-full bg-emerald-300 animate-ping"></span>
        </button>
      )}

      {/* Course Detail Modal */}
      {selectedCourseDetail && (
        <CourseDetailModal
          course={selectedCourseDetail}
          onClose={() => setSelectedCourseDetail(null)}
          onEnroll={(c) => {
            setSelectedCourseDetail(null);
            handleEnrollCourse(c);
          }}
        />
      )}

      {/* Course Registration / Enrollment Checkout Modal */}
      {isRegistrationOpen && (
        <CourseRegistrationModal
          course={registrationCourse}
          plan={registrationPlan}
          onClose={() => setIsRegistrationOpen(false)}
          onSuccess={(enrollmentData) => {
            if (!currentUser) {
              setCurrentUser({
                ...INITIAL_STUDENT_PROFILE,
                name: enrollmentData.studentName || 'Iqra Bibi',
                email: enrollmentData.studentEmail || 'iqra@student.udl.edu',
              });
            }
            setIsDashboardOpen(true);
          }}
        />
      )}

      {/* Auth Modal (Login / Sign Up) */}
      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onLoginSuccess={(profile) => {
            setCurrentUser(profile);
            setIsDashboardOpen(true);
          }}
        />
      )}

      {/* Student Learning Portal / Dashboard */}
      {isDashboardOpen && currentUser && (
        <StudentPortal
          student={currentUser}
          onClose={() => setIsDashboardOpen(false)}
          onOpenAITutor={() => setIsAITutorOpen(true)}
          onOpenClassroom={(lessonId) => setClassroomLessonId(lessonId || 'lesson-ur-1-1')}
          onOpenRoleplay={() => setIsRoleplayOpen(true)}
          onOpenVocab={() => setIsVocabOpen(true)}
          onOpenExam={() => setIsExamOpen(true)}
          onLogout={() => {
            setCurrentUser(null);
            setIsDashboardOpen(false);
          }}
        />
      )}

      {/* AI Language Assistant Panel */}
      <AILanguageAssistant
        isOpen={isAITutorOpen}
        onClose={() => setIsAITutorOpen(false)}
        initialLanguage={currentLanguage}
      />

      {/* Interactive AI Classroom Modal */}
      {classroomLessonId && (
        <LessonClassroomModal
          lessonId={classroomLessonId}
          onClose={() => setClassroomLessonId(null)}
          onCompleteLesson={(score) => {
            console.log('Lesson completed with score:', score);
          }}
        />
      )}

      {/* AI Teacher Live Conversation Roleplay Modal */}
      {isRoleplayOpen && (
        <ConversationPracticeModal
          initialLanguage="Urdu"
          onClose={() => setIsRoleplayOpen(false)}
        />
      )}

      {/* Spaced Repetition (SRS) Flashcards Bank Modal */}
      {isVocabOpen && (
        <VocabSRSModal
          onClose={() => setIsVocabOpen(false)}
        />
      )}

      {/* Official Accredited CEFR Examination Modal */}
      {isExamOpen && (
        <PlacementAndExamModal
          language="Urdu"
          level="B1"
          onClose={() => setIsExamOpen(false)}
        />
      )}

      {/* School Management Admin Console (Envato 6GXMW5K Architecture) */}
      {isAdminOpen && (
        <AdminDashboard
          onClose={() => setIsAdminOpen(false)}
          onOpenClassroom={(lessonId) => setClassroomLessonId(lessonId || 'lesson-ur-1-1')}
          onOpenExam={() => setIsExamOpen(true)}
        />
      )}

      {/* Premium Frost Glow Bottom Navigation Bar with Smart Menu */}
      <BottomNavBar
        activeSection={activeSection}
        onNavigate={handleNavigateSection}
        onOpenClassroom={(lessonId) => setClassroomLessonId(lessonId || 'lesson-ur-1-1')}
        onOpenRoleplay={() => setIsRoleplayOpen(true)}
        onOpenVocab={() => setIsVocabOpen(true)}
        onOpenExam={() => setIsExamOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenPortal={() => {
          if (currentUser) {
            setIsDashboardOpen(true);
          } else {
            setAuthModalMode('login');
          }
        }}
        onOpenAssistant={() => setIsAITutorOpen(true)}
      />

    </div>
  );
}

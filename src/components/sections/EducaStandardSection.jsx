import {
  BookOpen,
  Users,
  GraduationCap,
  Calendar,
  MessageSquare,
  TrendingUp,
} from "lucide-react";

export default function EducaStandardSection() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-green mb-4">
            The Educa Standard
          </h2>
          <p className="text-brand-green/70 max-w-xl mx-auto">
            A comprehensive ecosystem designed for student success.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-brand-green/10">
          
          {/* Card */}
          <div className="group p-10 border-b md:border-b lg:border-b border-r md:border-r lg:border-r border-brand-green/10">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Official Curriculum
            </h3>
            <p className="text-brand-green/70 text-sm">
              Aligned with Quebec&apos;s government standards.
            </p>
          </div>

          <div className="group p-10 border-b border-brand-green/10 lg:border-r">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Small Groups
            </h3>
            <p className="text-brand-green/70 text-sm">
              Max 5 students for personalized attention.
            </p>
          </div>

          <div className="group p-10 border-b border-brand-green/10">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Expert Instructors
            </h3>
            <p className="text-brand-green/70 text-sm">
              Qualified educators passionate about success.
            </p>
          </div>

          <div className="group p-10 border-b md:border-b-0 border-r border-brand-green/10">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Flexible Scheduling
            </h3>
            <p className="text-brand-green/70 text-sm">
              Book sessions that fit your family&apos;s life.
            </p>
          </div>

          <div className="group p-10 border-b md:border-b-0 border-r border-brand-green/10">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Parent Connect
            </h3>
            <p className="text-brand-green/70 text-sm">
              Direct line to tutors and progress updates.
            </p>
          </div>

          <div className="group p-10">
            <div className="mb-6 text-brand-green transition-transform duration-300 ease-out group-hover:-translate-x-1">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-brand-green mb-2">
              Analytics
            </h3>
            <p className="text-brand-green/70 text-sm">
              Track development with detailed insights.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

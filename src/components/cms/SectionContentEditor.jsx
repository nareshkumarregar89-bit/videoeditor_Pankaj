import React from 'react';
import ImageFieldEditor from './ImageFieldEditor';
import { TextField, TextAreaField, StringListEditor, ObjectListEditor } from './CmsFields';

export const CMS_PAGES = [
  { id: 'brand', label: 'Header, Footer & Brand', pageKey: 'brand' },
  { id: 'home', label: 'Home Page', pageKey: 'home' },
  { id: 'about', label: 'About Page', pageKey: 'about' },
  { id: 'works', label: 'Works Page', pageKey: 'works' },
  { id: 'services', label: 'Services & FAQs', pageKey: 'services' },
  { id: 'experience', label: 'Experience & Skills', pageKey: 'experience' },
  { id: 'contact', label: 'Contact & Socials', pageKey: 'contact' },
];

export const QUICK_SECTION_META = {
  brand: { title: 'Edit Header, Footer & Brand', pageKey: 'brand' },
  'home-hero': { title: 'Edit Home Hero & Portrait', pageKey: 'home' },
  'home-stats': { title: 'Edit Home Stats Bar', pageKey: 'home' },
  'home-showreel': { title: 'Edit Showreel & Recent Headings', pageKey: 'home' },
  'home-philosophy': { title: 'Edit Editorial Philosophy & Photo', pageKey: 'home' },
  'home-testimonials': { title: 'Edit Client Testimonials', pageKey: 'home' },
  'home-cta': { title: 'Edit Bottom Booking Banner', pageKey: 'home' },
  works: { title: 'Edit Works Page Text & Categories', pageKey: 'works' },
  about: { title: 'Edit About Page & Portrait', pageKey: 'about' },
  services: { title: 'Edit Services, Workflow & FAQs', pageKey: 'services' },
  experience: { title: 'Edit Experience, Skills & Hardware', pageKey: 'experience' },
  contact: { title: 'Edit Contact Details, Cards & Form', pageKey: 'contact' },
};

function BrandEditor({ data, setData }) {
  const nav = data.navLabels || {};
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Brand Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
        <TextField label="Role / Tagline" value={data.role} onChange={(v) => setData({ ...data, role: v })} />
      </div>

      <TextField
        label="Browser Tab Title (HTML Title)"
        value={data.pageTitle}
        onChange={(v) => setData({ ...data, pageTitle: v })}
      />

      <ImageFieldEditor
        label="Header Avatar Photo"
        value={data.avatar}
        onChange={(v) => setData({ ...data, avatar: v })}
        aspectClass="w-20 h-20"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Desktop Availability Pill"
          value={data.availabilityText}
          onChange={(v) => setData({ ...data, availabilityText: v })}
        />
        <TextField
          label="Mobile Availability Pill"
          value={data.mobileAvailabilityText}
          onChange={(v) => setData({ ...data, mobileAvailabilityText: v })}
        />
        <TextField
          label="Header CTA Button"
          value={data.navCtaText}
          onChange={(v) => setData({ ...data, navCtaText: v })}
        />
        <TextField
          label="Mobile Menu CTA Button"
          value={data.mobileNavCtaText}
          onChange={(v) => setData({ ...data, mobileNavCtaText: v })}
        />
      </div>

      <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-800">
          Navigation Link Labels
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {['home', 'works', 'about', 'services', 'experience', 'contact'].map((key) => (
            <TextField
              key={key}
              label={key}
              value={nav[key]}
              onChange={(v) => setData({ ...data, navLabels: { ...nav, [key]: v } })}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Footer Email"
          value={data.footerEmail}
          onChange={(v) => setData({ ...data, footerEmail: v })}
        />
        <TextField
          label="Footer Instagram Handle"
          value={data.footerInstagramHandle}
          onChange={(v) => setData({ ...data, footerInstagramHandle: v })}
        />
        <TextField
          label="Footer Instagram URL"
          value={data.footerInstagramUrl}
          onChange={(v) => setData({ ...data, footerInstagramUrl: v })}
        />
        <TextField
          label="Copyright Name"
          value={data.copyrightName}
          onChange={(v) => setData({ ...data, copyrightName: v })}
        />
      </div>

      <TextField
        label="Footer Bottom Tagline"
        value={data.footerTagline}
        onChange={(v) => setData({ ...data, footerTagline: v })}
      />

      <ObjectListEditor
        label="Footer Social Links"
        items={data.socials || []}
        onChange={(socials) => setData({ ...data, socials })}
        createEmptyItem={() => ({ name: 'New Social', href: 'https://' })}
        addLabel="Add Social Link"
        renderItem={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <TextField label="Platform Name" value={item.name} onChange={(v) => update({ name: v })} />
            <TextField label="URL" value={item.href} onChange={(v) => update({ href: v })} />
          </div>
        )}
      />
    </div>
  );
}

function HomeHeroEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <TextField label="Hero Badge" value={data.heroBadge} onChange={(v) => setData({ ...data, heroBadge: v })} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Headline Line 1"
          value={data.heroTitleLine1}
          onChange={(v) => setData({ ...data, heroTitleLine1: v })}
        />
        <TextField
          label="Headline Gradient Highlight"
          value={data.heroTitleHighlight}
          onChange={(v) => setData({ ...data, heroTitleHighlight: v })}
        />
      </div>
      <TextAreaField
        label="Hero Intro Paragraph"
        value={data.heroSubtitle}
        onChange={(v) => setData({ ...data, heroSubtitle: v })}
        rows={3}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Primary Button Text"
          value={data.heroPrimaryCta}
          onChange={(v) => setData({ ...data, heroPrimaryCta: v })}
        />
        <TextField
          label="Secondary Button Text"
          value={data.heroSecondaryCta}
          onChange={(v) => setData({ ...data, heroSecondaryCta: v })}
        />
      </div>
      <StringListEditor
        label="Hero Credential Bullet Points"
        items={data.heroTicks || []}
        onChange={(heroTicks) => setData({ ...data, heroTicks })}
        addLabel="Add Point"
      />
      <ImageFieldEditor
        label="Hero Portrait Photo"
        value={data.heroPhoto}
        onChange={(v) => setData({ ...data, heroPhoto: v })}
        aspectClass="w-24 h-28"
      />
      <TextField
        label="Hero Photo Alt Text"
        value={data.heroPhotoAlt}
        onChange={(v) => setData({ ...data, heroPhotoAlt: v })}
      />
    </div>
  );
}

function HomeStatsEditor({ data, setData }) {
  return (
    <ObjectListEditor
      label="Credibility Stats Cards"
      items={data.stats || []}
      onChange={(stats) => setData({ ...data, stats })}
      createEmptyItem={() => ({ value: '10+', label: 'New Metric', subtext: 'Description' })}
      addLabel="Add Stat Card"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextField label="Value" value={item.value} onChange={(v) => update({ value: v })} />
          <TextField label="Label" value={item.label} onChange={(v) => update({ label: v })} />
          <TextField label="Subtext" value={item.subtext} onChange={(v) => update({ subtext: v })} />
        </div>
      )}
    />
  );
}

function HomeShowreelEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <TextField
        label="Showreel Badge"
        value={data.showreelBadge}
        onChange={(v) => setData({ ...data, showreelBadge: v })}
      />
      <TextField
        label="Showreel Heading"
        value={data.showreelHeading}
        onChange={(v) => setData({ ...data, showreelHeading: v })}
      />
      <TextAreaField
        label="Showreel Subtitle"
        value={data.showreelSubtitle}
        onChange={(v) => setData({ ...data, showreelSubtitle: v })}
        rows={2}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TextField
          label="Recent Works Badge"
          value={data.recentBadge}
          onChange={(v) => setData({ ...data, recentBadge: v })}
        />
        <TextField
          label="Recent Works Heading"
          value={data.recentHeading}
          onChange={(v) => setData({ ...data, recentHeading: v })}
        />
        <TextField
          label="Browse Catalog Button"
          value={data.recentCtaText}
          onChange={(v) => setData({ ...data, recentCtaText: v })}
        />
      </div>
    </div>
  );
}

function HomePhilosophyEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <ImageFieldEditor
        label="Editorial Philosophy Section Photo"
        value={data.philosophyPhoto}
        onChange={(v) => setData({ ...data, philosophyPhoto: v })}
        aspectClass="w-24 h-28"
      />
      <TextField
        label="Philosophy Badge"
        value={data.philosophyBadge}
        onChange={(v) => setData({ ...data, philosophyBadge: v })}
      />
      <TextField
        label="Philosophy Quote Headline"
        value={data.philosophyQuote}
        onChange={(v) => setData({ ...data, philosophyQuote: v })}
      />
      <TextAreaField
        label="Philosophy Description"
        value={data.philosophyDescription}
        onChange={(v) => setData({ ...data, philosophyDescription: v })}
        rows={3}
      />
      <ObjectListEditor
        label="Craft Pillars Grid"
        items={data.craftPillars || []}
        onChange={(craftPillars) => setData({ ...data, craftPillars })}
        createEmptyItem={() => ({ title: 'New Pillar', desc: 'Description' })}
        addLabel="Add Pillar"
        renderItem={(item, update) => (
          <div className="space-y-2">
            <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
            <TextAreaField label="Description" value={item.desc} onChange={(v) => update({ desc: v })} rows={2} />
          </div>
        )}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Primary Button Text"
          value={data.philosophyPrimaryCta}
          onChange={(v) => setData({ ...data, philosophyPrimaryCta: v })}
        />
        <TextField
          label="Secondary Button Text"
          value={data.philosophySecondaryCta}
          onChange={(v) => setData({ ...data, philosophySecondaryCta: v })}
        />
      </div>
    </div>
  );
}

function HomeTestimonialsEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Testimonials Badge"
          value={data.testimonialsBadge}
          onChange={(v) => setData({ ...data, testimonialsBadge: v })}
        />
        <TextField
          label="Testimonials Heading"
          value={data.testimonialsHeading}
          onChange={(v) => setData({ ...data, testimonialsHeading: v })}
        />
      </div>
      <TextAreaField
        label="Testimonials Subtitle"
        value={data.testimonialsSubtitle}
        onChange={(v) => setData({ ...data, testimonialsSubtitle: v })}
        rows={2}
      />
      <ObjectListEditor
        label="Testimonials (Shown on Home & Experience Pages)"
        items={data.testimonials || []}
        onChange={(testimonials) => setData({ ...data, testimonials })}
        createEmptyItem={() => ({
          id: Date.now(),
          quote: 'Amazing editing work...',
          author: 'Client Name',
          role: 'Producer',
          company: 'Studio',
          project: 'Campaign',
        })}
        addLabel="Add Testimonial"
        renderItem={(item, update) => (
          <div className="space-y-2">
            <TextAreaField label="Quote" value={item.quote} onChange={(v) => update({ quote: v })} rows={2} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Author" value={item.author} onChange={(v) => update({ author: v })} />
              <TextField label="Role" value={item.role} onChange={(v) => update({ role: v })} />
              <TextField label="Company" value={item.company} onChange={(v) => update({ company: v })} />
              <TextField label="Project Tag" value={item.project} onChange={(v) => update({ project: v })} />
            </div>
          </div>
        )}
      />
    </div>
  );
}

function HomeCtaEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <TextField label="Banner Badge" value={data.ctaBadge} onChange={(v) => setData({ ...data, ctaBadge: v })} />
      <TextField label="Banner Heading" value={data.ctaHeading} onChange={(v) => setData({ ...data, ctaHeading: v })} />
      <TextAreaField
        label="Banner Description"
        value={data.ctaDescription}
        onChange={(v) => setData({ ...data, ctaDescription: v })}
        rows={2}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Primary Button"
          value={data.ctaPrimaryText}
          onChange={(v) => setData({ ...data, ctaPrimaryText: v })}
        />
        <TextField
          label="Secondary Button"
          value={data.ctaSecondaryText}
          onChange={(v) => setData({ ...data, ctaSecondaryText: v })}
        />
      </div>
    </div>
  );
}

function WorksEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <TextField label="Page Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
      <TextField label="Page Heading" value={data.heading} onChange={(v) => setData({ ...data, heading: v })} />
      <TextAreaField label="Page Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} rows={2} />

      <ObjectListEditor
        label="Filter Category Tabs"
        items={data.categories || []}
        onChange={(categories) => setData({ ...data, categories })}
        createEmptyItem={() => ({ id: `cat-${Date.now()}`, label: 'New Category' })}
        addLabel="Add Category"
        renderItem={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <TextField label="Category ID (e.g. all, commercial)" value={item.id} onChange={(v) => update({ id: v })} />
            <TextField label="Button Label" value={item.label} onChange={(v) => update({ label: v })} />
          </div>
        )}
      />

      <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-800">
          Private / NDA Reel Callout Card
        </label>
        <TextField label="Card Heading" value={data.ndaTitle} onChange={(v) => setData({ ...data, ndaTitle: v })} />
        <TextAreaField
          label="Card Description"
          value={data.ndaDescription}
          onChange={(v) => setData({ ...data, ndaDescription: v })}
          rows={2}
        />
        <TextField
          label="Card Button Text"
          value={data.ndaButtonText}
          onChange={(v) => setData({ ...data, ndaButtonText: v })}
        />
      </div>
    </div>
  );
}

function AboutEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Page Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <TextField label="Page Heading" value={data.heading} onChange={(v) => setData({ ...data, heading: v })} />
      </div>
      <TextAreaField label="Page Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} rows={2} />

      <ImageFieldEditor
        label="About Page Portrait Photo"
        value={data.portrait}
        onChange={(v) => setData({ ...data, portrait: v })}
        aspectClass="w-24 h-32"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TextField
          label="Experience Number (e.g. 8+)"
          value={data.experienceValue}
          onChange={(v) => setData({ ...data, experienceValue: v })}
        />
        <TextField
          label="Experience Title"
          value={data.experienceTitle}
          onChange={(v) => setData({ ...data, experienceTitle: v })}
        />
        <TextField
          label="Experience Subtitle"
          value={data.experienceSubtitle}
          onChange={(v) => setData({ ...data, experienceSubtitle: v })}
        />
      </div>

      <TextField label="Main Bio Quote" value={data.quote} onChange={(v) => setData({ ...data, quote: v })} />

      <StringListEditor
        label="Biography Paragraphs"
        items={data.bioParagraphs || []}
        onChange={(bioParagraphs) => setData({ ...data, bioParagraphs })}
        addLabel="Add Paragraph"
        multiline
      />

      <TextField
        label="Pillars Section Heading"
        value={data.pillarsHeading}
        onChange={(v) => setData({ ...data, pillarsHeading: v })}
      />

      <ObjectListEditor
        label="Core Storytelling Pillars"
        items={data.pillars || []}
        onChange={(pillars) => setData({ ...data, pillars })}
        createEmptyItem={() => ({ title: 'New Pillar', desc: 'Description' })}
        addLabel="Add Pillar"
        renderItem={(item, update) => (
          <div className="space-y-2">
            <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
            <TextAreaField label="Description" value={item.desc} onChange={(v) => update({ desc: v })} rows={2} />
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Primary CTA Button" value={data.primaryCta} onChange={(v) => setData({ ...data, primaryCta: v })} />
        <TextField label="Secondary CTA Button" value={data.secondaryCta} onChange={(v) => setData({ ...data, secondaryCta: v })} />
      </div>
    </div>
  );
}

function ServicesEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Page Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <TextField label="Page Heading" value={data.heading} onChange={(v) => setData({ ...data, heading: v })} />
      </div>
      <TextAreaField label="Page Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} rows={2} />

      <ObjectListEditor
        label="Services Cards"
        items={data.items || []}
        onChange={(items) => setData({ ...data, items })}
        createEmptyItem={() => ({
          id: `svc-${Date.now()}`,
          number: '05',
          title: 'New Service',
          subtitle: 'Tagline',
          description: 'Service details',
          deliverables: ['Deliverable 1'],
          icon: 'Film',
        })}
        addLabel="Add Service"
        renderItem={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Number" value={item.number} onChange={(v) => update({ number: v })} />
              <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1">
                  Icon
                </label>
                <select
                  value={item.icon || 'Film'}
                  onChange={(e) => update({ icon: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900"
                >
                  <option value="Film">Film</option>
                  <option value="Scissors">Scissors (Editing)</option>
                  <option value="Clapperboard">Clapperboard</option>
                  <option value="Palette">Palette (Color)</option>
                  <option value="Volume2">Volume2 (Audio)</option>
                </select>
              </div>
            </div>
            <TextField label="Subtitle" value={item.subtitle} onChange={(v) => update({ subtitle: v })} />
            <TextAreaField label="Description" value={item.description} onChange={(v) => update({ description: v })} rows={2} />
            <StringListEditor
              label="Deliverables List"
              items={item.deliverables || []}
              onChange={(deliverables) => update({ deliverables })}
              addLabel="Add Deliverable"
            />
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Workflow Eyebrow"
          value={data.workflowEyebrow}
          onChange={(v) => setData({ ...data, workflowEyebrow: v })}
        />
        <TextField
          label="Workflow Heading"
          value={data.workflowHeading}
          onChange={(v) => setData({ ...data, workflowHeading: v })}
        />
      </div>

      <ObjectListEditor
        label="Workflow Stages"
        items={data.workflowStages || []}
        onChange={(workflowStages) => setData({ ...data, workflowStages })}
        createEmptyItem={() => ({ step: 'STAGE 05', title: 'New Stage', desc: 'Stage details' })}
        addLabel="Add Stage"
        renderItem={(item, update) => (
          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Step Label" value={item.step} onChange={(v) => update({ step: v })} />
              <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
            </div>
            <TextAreaField label="Description" value={item.desc} onChange={(v) => update({ desc: v })} rows={2} />
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="FAQ Heading" value={data.faqHeading} onChange={(v) => setData({ ...data, faqHeading: v })} />
        <TextField label="FAQ Subtitle" value={data.faqSubtitle} onChange={(v) => setData({ ...data, faqSubtitle: v })} />
      </div>

      <ObjectListEditor
        label="FAQs"
        items={data.faqs || []}
        onChange={(faqs) => setData({ ...data, faqs })}
        createEmptyItem={() => ({ q: 'New Question?', a: 'Detailed answer...' })}
        addLabel="Add FAQ"
        renderItem={(item, update) => (
          <div className="space-y-2">
            <TextField label="Question" value={item.q} onChange={(v) => update({ q: v })} />
            <TextAreaField label="Answer" value={item.a} onChange={(v) => update({ a: v })} rows={2} />
          </div>
        )}
      />

      <TextField label="Bottom CTA Button" value={data.bottomCta} onChange={(v) => setData({ ...data, bottomCta: v })} />
    </div>
  );
}

function ExperienceEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Page Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <TextField label="Page Heading" value={data.heading} onChange={(v) => setData({ ...data, heading: v })} />
      </div>
      <TextAreaField label="Page Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} rows={2} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Timeline Heading" value={data.timelineHeading} onChange={(v) => setData({ ...data, timelineHeading: v })} />
        <TextField label="Timeline Subtitle" value={data.timelineSubtitle} onChange={(v) => setData({ ...data, timelineSubtitle: v })} />
      </div>

      <ObjectListEditor
        label="Career Timeline Entries"
        items={data.experiences || []}
        onChange={(experiences) => setData({ ...data, experiences })}
        createEmptyItem={() => ({
          period: '2026 — Present',
          role: 'Role Title',
          company: 'Studio Name',
          description: 'Role description',
          highlights: ['Highlight 1'],
        })}
        addLabel="Add Experience"
        renderItem={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Period" value={item.period} onChange={(v) => update({ period: v })} />
              <TextField label="Role" value={item.role} onChange={(v) => update({ role: v })} />
              <TextField label="Company" value={item.company} onChange={(v) => update({ company: v })} />
            </div>
            <TextAreaField label="Description" value={item.description} onChange={(v) => update({ description: v })} rows={2} />
            <StringListEditor
              label="Highlights"
              items={item.highlights || []}
              onChange={(highlights) => update({ highlights })}
              addLabel="Add Highlight"
            />
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Skills Eyebrow" value={data.skillsEyebrow} onChange={(v) => setData({ ...data, skillsEyebrow: v })} />
        <TextField label="Skills Heading" value={data.skillsHeading} onChange={(v) => setData({ ...data, skillsHeading: v })} />
      </div>

      <ObjectListEditor
        label="Skill Categories & Tools"
        items={data.skills || []}
        onChange={(skills) => setData({ ...data, skills })}
        createEmptyItem={() => ({
          category: 'New Skill Group',
          items: [{ name: 'Tool Name', level: 'Expert', desc: 'Description' }],
        })}
        addLabel="Add Skill Group"
        renderItem={(group, updateGroup) => (
          <div className="space-y-3">
            <TextField
              label="Category Name"
              value={group.category}
              onChange={(v) => updateGroup({ category: v })}
            />
            <ObjectListEditor
              label="Tools in Group"
              items={group.items || []}
              onChange={(items) => updateGroup({ items })}
              createEmptyItem={() => ({ name: 'New Tool', level: 'Expert', desc: 'Workflow details' })}
              addLabel="Add Tool"
              renderItem={(tool, updateTool) => (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <TextField label="Tool Name" value={tool.name} onChange={(v) => updateTool({ name: v })} />
                  <TextField label="Level" value={tool.level} onChange={(v) => updateTool({ level: v })} />
                  <TextField label="Description" value={tool.desc} onChange={(v) => updateTool({ desc: v })} />
                </div>
              )}
            />
          </div>
        )}
      />

      <TextField
        label="Hardware Banner Heading"
        value={data.hardwareHeading}
        onChange={(v) => setData({ ...data, hardwareHeading: v })}
      />

      <ObjectListEditor
        label="Hardware & Infrastructure Specs"
        items={data.hardwarePipeline || []}
        onChange={(hardwarePipeline) => setData({ ...data, hardwarePipeline })}
        createEmptyItem={() => ({ label: 'Hardware Label', val: 'Specification' })}
        addLabel="Add Hardware Spec"
        renderItem={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <TextField label="Spec Label" value={item.label} onChange={(v) => update({ label: v })} />
            <TextField label="Spec Value" value={item.val} onChange={(v) => update({ val: v })} />
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Endorsements Heading"
          value={data.endorsementsHeading}
          onChange={(v) => setData({ ...data, endorsementsHeading: v })}
        />
        <TextField
          label="Endorsements Subtitle"
          value={data.endorsementsSubtitle}
          onChange={(v) => setData({ ...data, endorsementsSubtitle: v })}
        />
      </div>
    </div>
  );
}

function ContactEditor({ data, setData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Page Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <TextField label="Page Heading" value={data.heading} onChange={(v) => setData({ ...data, heading: v })} />
      </div>
      <TextAreaField label="Page Subtitle" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} rows={2} />

      <TextField label="Intro Heading" value={data.introHeading} onChange={(v) => setData({ ...data, introHeading: v })} />
      <TextAreaField
        label="Intro Description"
        value={data.introDescription}
        onChange={(v) => setData({ ...data, introDescription: v })}
        rows={2}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Email Card Label" value={data.emailLabel} onChange={(v) => setData({ ...data, emailLabel: v })} />
        <TextField label="Direct Email Address" value={data.directEmail} onChange={(v) => setData({ ...data, directEmail: v })} />
        <TextField label="Instagram Card Label" value={data.instagramLabel} onChange={(v) => setData({ ...data, instagramLabel: v })} />
        <TextField label="Instagram Handle" value={data.instaHandle} onChange={(v) => setData({ ...data, instaHandle: v })} />
      </div>

      <TextField label="Instagram Profile URL" value={data.instaUrl} onChange={(v) => setData({ ...data, instaUrl: v })} />

      <ObjectListEditor
        label="Availability / Studio Info Cards"
        items={data.infoCards || []}
        onChange={(infoCards) => setData({ ...data, infoCards })}
        createEmptyItem={() => ({ title: 'Studio Info', desc: 'Details', icon: 'Globe' })}
        addLabel="Add Info Row"
        renderItem={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <TextField label="Title" value={item.title} onChange={(v) => update({ title: v })} />
            <TextField label="Description" value={item.desc} onChange={(v) => update({ desc: v })} />
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Icon
              </label>
              <select
                value={item.icon || 'Globe'}
                onChange={(e) => update({ icon: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900"
              >
                <option value="Globe">Globe</option>
                <option value="Clock">Clock</option>
                <option value="MapPin">MapPin</option>
              </select>
            </div>
          </div>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Form Heading" value={data.formHeading} onChange={(v) => setData({ ...data, formHeading: v })} />
        <TextField label="Form Subtitle" value={data.formSubtitle} onChange={(v) => setData({ ...data, formSubtitle: v })} />
      </div>

      <StringListEditor
        label="Project Type Dropdown Options"
        items={data.projectTypes || []}
        onChange={(projectTypes) => setData({ ...data, projectTypes })}
        addLabel="Add Project Type"
      />

      <StringListEditor
        label="Budget Dropdown Options"
        items={data.budgetOptions || []}
        onChange={(budgetOptions) => setData({ ...data, budgetOptions })}
        addLabel="Add Budget Option"
      />
    </div>
  );
}

/**
 * Renders either a single Quick-Edit section (e.g. 'home-hero') or a full page editor (e.g. 'home').
 */
export default function SectionContentEditor({ targetId, draft, onChangeDraft }) {
  const pageKey = QUICK_SECTION_META[targetId]?.pageKey || targetId;
  const pageData = draft[pageKey] || {};
  const setPageData = (nextPageData) => {
    onChangeDraft({ ...draft, [pageKey]: nextPageData });
  };

  const singleRenderers = {
    brand: () => <BrandEditor data={pageData} setData={setPageData} />,
    'home-hero': () => <HomeHeroEditor data={pageData} setData={setPageData} />,
    'home-stats': () => <HomeStatsEditor data={pageData} setData={setPageData} />,
    'home-showreel': () => <HomeShowreelEditor data={pageData} setData={setPageData} />,
    'home-philosophy': () => <HomePhilosophyEditor data={pageData} setData={setPageData} />,
    'home-testimonials': () => <HomeTestimonialsEditor data={pageData} setData={setPageData} />,
    'home-cta': () => <HomeCtaEditor data={pageData} setData={setPageData} />,
    works: () => <WorksEditor data={pageData} setData={setPageData} />,
    about: () => <AboutEditor data={pageData} setData={setPageData} />,
    services: () => <ServicesEditor data={pageData} setData={setPageData} />,
    experience: () => <ExperienceEditor data={pageData} setData={setPageData} />,
    contact: () => <ContactEditor data={pageData} setData={setPageData} />,
  };

  if (targetId === 'home') {
    return (
      <div className="space-y-8">
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            1. Hero Banner & Portrait Photo
          </h4>
          <HomeHeroEditor data={pageData} setData={setPageData} />
        </div>
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            2. Stats Bar
          </h4>
          <HomeStatsEditor data={pageData} setData={setPageData} />
        </div>
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            3. Showreel & Recent Projects Headings
          </h4>
          <HomeShowreelEditor data={pageData} setData={setPageData} />
        </div>
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            4. Editorial Philosophy & Photo
          </h4>
          <HomePhilosophyEditor data={pageData} setData={setPageData} />
        </div>
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            5. Testimonials
          </h4>
          <HomeTestimonialsEditor data={pageData} setData={setPageData} />
        </div>
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-4">
          <h4 className="text-sm font-black text-zinc-950 border-b border-zinc-100 pb-2">
            6. Bottom Booking Banner
          </h4>
          <HomeCtaEditor data={pageData} setData={setPageData} />
        </div>
      </div>
    );
  }

  const renderFn = singleRenderers[targetId];
  return renderFn ? renderFn() : null;
}

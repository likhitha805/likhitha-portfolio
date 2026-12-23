import { useEffect, useState } from 'react';
import { Save, Camera, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { PUBLIC_PROFILE_IMAGE_URL } from '../../services/portfolioService';
import { resolveMediaUrl } from '../../utils/media';

const ProfileTab = ({ profile, onRefresh, notify }) => {
  const [form, setForm] = useState({
    fullName: '',
    displayName: '',
    headline: '',
    tagline: '',
    role: '',
    shortBio: '',
    bio: '',
    location: '',
    email: '',
    availability: '',
    isAvailable: true,
    typingPhrases: '',
    focusAreas: '',
    github: '',
    linkedin: '',
    kaggle: '',
    twitter: '',
    scholar: '',
  });
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setForm({
      fullName: profile.fullName || '',
      displayName: profile.displayName || '',
      headline: profile.headline || '',
      tagline: profile.tagline || '',
      role: profile.role || '',
      shortBio: profile.shortBio || '',
      bio: profile.bio || '',
      location: profile.location || '',
      email: profile.email || '',
      availability: profile.availability || '',
      isAvailable: profile.isAvailable !== false,
      typingPhrases: (profile.typingPhrases || []).join('\n'),
      focusAreas: (profile.focusAreas || []).join(', '),
      github: profile.socials?.github || '',
      linkedin: profile.socials?.linkedin || '',
      kaggle: profile.socials?.kaggle || '',
      twitter: profile.socials?.twitter || '',
      scholar: profile.socials?.scholar || '',
    });
  }, [profile]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      await adminService.uploadProfilePhoto(file);
      notify('success', 'Profile photograph updated successfully!');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to upload profile photo.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.updateProfile({
        fullName: form.fullName,
        displayName: form.displayName,
        headline: form.headline,
        tagline: form.tagline,
        role: form.role,
        shortBio: form.shortBio,
        bio: form.bio,
        location: form.location,
        email: form.email,
        availability: form.availability,
        isAvailable: form.isAvailable,
        typingPhrases: form.typingPhrases
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        focusAreas: form.focusAreas
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        socials: {
          github: form.github,
          linkedin: form.linkedin,
          kaggle: form.kaggle,
          twitter: form.twitter,
          scholar: form.scholar,
          email: form.email,
        },
      });
      notify('success', 'Profile details saved.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const photoUrl = resolveMediaUrl(profile?.profileImage) || PUBLIC_PROFILE_IMAGE_URL;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-white">Profile &amp; Portrait</h2>
        <p className="text-xs text-slate-400">Update your hero headline, bio, social links, and portrait photo</p>
      </div>

      {/* Photo Upload Card */}
      <div className="glass-panel flex flex-col items-center gap-6 rounded-2xl p-6 sm:flex-row">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-electric-cyan/40 bg-navy-950">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Portrait"
              onError={(e) => {
                if (e.currentTarget.src.endsWith(PUBLIC_PROFILE_IMAGE_URL)) return;
                e.currentTarget.src = PUBLIC_PROFILE_IMAGE_URL;
              }}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold gradient-text">
              L
            </div>
          )}
        </div>
        <div className="text-center sm:text-left">
          <h3 className="font-display text-base font-semibold text-white">Profile Photograph</h3>
          <p className="mt-1 text-xs text-slate-400">
            Upload a high-resolution JPG, PNG, or WebP portrait (max 5 MB). Stored on the backend
            and displayed across your portfolio hero.
          </p>
          <label className="btn-secondary mt-4 cursor-pointer py-2 text-xs">
            {uploadingPhoto ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Camera className="h-4 w-4 text-electric-cyan" />
            )}
            {uploadingPhoto ? 'Uploading...' : 'Upload New Photo'}
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="glass-panel space-y-5 rounded-2xl p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
            <input
              className="input-field"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Display Name</label>
            <input
              className="input-field"
              value={form.displayName}
              onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Hero Headline</label>
            <input
              className="input-field"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Primary Role</label>
            <input
              className="input-field"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Hero Tagline</label>
          <textarea
            rows={2}
            className="input-field"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">About Section Short Intro</label>
          <input
            className="input-field"
            value={form.shortBio}
            onChange={(e) => setForm({ ...form, shortBio: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Full Bio (separate paragraphs with blank line)</label>
          <textarea
            rows={5}
            className="input-field"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Contact Email</label>
            <input
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Location</label>
            <input
              className="input-field"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Availability Badge</label>
            <input
              className="input-field"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Typing Phrases (one per line)</label>
            <textarea
              rows={3}
              className="input-field"
              value={form.typingPhrases}
              onChange={(e) => setForm({ ...form, typingPhrases: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Focus Areas (comma-separated)</label>
            <textarea
              rows={3}
              className="input-field"
              value={form.focusAreas}
              onChange={(e) => setForm({ ...form, focusAreas: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">GitHub URL</label>
            <input
              className="input-field"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">LinkedIn URL</label>
            <input
              className="input-field"
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Kaggle URL</label>
            <input
              className="input-field"
              value={form.kaggle}
              onChange={(e) => setForm({ ...form, kaggle: e.target.value })}
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={form.isAvailable}
            onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
            className="accent-cyan-400"
          />
          Show availability badge in Hero section
        </label>

        <div className="flex justify-end border-t border-slate-800 pt-4">
          <button type="submit" disabled={saving} className="btn-primary py-2.5 text-xs">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileTab;

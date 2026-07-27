import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const profileSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username cannot exceed 20 characters')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain alphanumeric characters and underscores'
    ),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .refine(
      (email) => email.endsWith('@flyrank.ai'),
      { message: 'Email must belong to the @flyrank.ai domain' }
    ),
  bio: z
    .string()
    .max(200, 'Bio cannot exceed 200 characters'),
  theme: z.enum(['light', 'dark', 'system']),
  newsletter: z.boolean(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileSettings() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: '',
      email: '',
      bio: '',
      theme: 'dark',
      newsletter: false,
    },
  });

  const watchedUsername = watch('username') || '';
  const watchedBio = watch('bio') || '';

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitSuccess(`Settings saved successfully for ${data.username}!`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 selection:bg-violet-500 selection:text-white">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="w-full max-w-lg bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-8 shadow-2xl transition-all duration-300">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
            Profile Settings
          </h1>
          <p className="text-sm text-slate-400">
            Update your account details and preferences. All changes are validated in real-time.
          </p>
        </div>

        {submitSuccess && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-sm font-medium animate-fadeIn"
          >
            {submitSuccess}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          {/* Username Input */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-baseline">
              <label
                htmlFor="username"
                className="text-sm font-semibold text-slate-200"
              >
                Username
              </label>
              <span className="text-[11px] text-slate-500 font-mono">
                {watchedUsername.length}/20
              </span>
            </div>
            <div className="relative">
              <input
                id="username"
                type="text"
                aria-invalid={errors.username ? 'true' : 'false'}
                aria-describedby={errors.username ? 'username-error' : undefined}
                className={`w-full px-4 py-3 bg-slate-950/80 border rounded-xl text-slate-100 placeholder:text-slate-600 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 outline-none ${
                  errors.username
                    ? 'border-rose-500/80 focus-visible:ring-rose-500/80'
                    : 'border-slate-800 focus:border-violet-500/80'
                }`}
                placeholder="e.g. janesmith_99"
                {...register('username')}
              />
            </div>
            {errors.username && (
              <p
                id="username-error"
                role="alert"
                className="text-xs font-medium text-rose-400 animate-slideDown"
              >
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-slate-200"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`w-full px-4 py-3 bg-slate-950/80 border rounded-xl text-slate-100 placeholder:text-slate-600 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 outline-none ${
                errors.email
                  ? 'border-rose-500/80 focus-visible:ring-rose-500/80'
                  : 'border-slate-800 focus:border-violet-500/80'
              }`}
              placeholder="username@flyrank.ai"
              {...register('email')}
            />
            {errors.email ? (
              <p
                id="email-error"
                role="alert"
                className="text-xs font-medium text-rose-400 animate-slideDown"
              >
                {errors.email.message}
              </p>
            ) : (
              <p className="text-[11px] text-slate-500">
                Must be a valid email in the @flyrank.ai domain.
              </p>
            )}
          </div>

          {/* Bio Textarea */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-baseline">
              <label
                htmlFor="bio"
                className="text-sm font-semibold text-slate-200"
              >
                Bio
              </label>
              <span className="text-[11px] text-slate-500 font-mono">
                {watchedBio.length}/200
              </span>
            </div>
            <textarea
              id="bio"
              rows={4}
              aria-invalid={errors.bio ? 'true' : 'false'}
              aria-describedby={errors.bio ? 'bio-error' : undefined}
              className={`w-full px-4 py-3 bg-slate-950/80 border rounded-xl text-slate-100 placeholder:text-slate-600 transition-all duration-200 resize-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 outline-none ${
                errors.bio
                  ? 'border-rose-500/80 focus-visible:ring-rose-500/80'
                  : 'border-slate-800 focus:border-violet-500/80'
              }`}
              placeholder="Tell us a bit about yourself..."
              {...register('bio')}
            />
            {errors.bio && (
              <p
                id="bio-error"
                role="alert"
                className="text-xs font-medium text-rose-400 animate-slideDown"
              >
                {errors.bio.message}
              </p>
            )}
          </div>

          {/* Theme Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="theme"
              className="text-sm font-semibold text-slate-200"
            >
              Interface Theme
            </label>
            <select
              id="theme"
              className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 outline-none focus:border-violet-500/80"
              {...register('theme')}
            >
              <option value="light" className="bg-slate-950 text-slate-100">Light Theme</option>
              <option value="dark" className="bg-slate-950 text-slate-100">Dark Theme</option>
              <option value="system" className="bg-slate-950 text-slate-100">System Preferences</option>
            </select>
          </div>

          {/* Newsletter Checkbox */}
          <div className="flex items-center gap-3 py-2">
            <div className="flex items-center">
              <input
                id="newsletter"
                type="checkbox"
                className="w-4.5 h-4.5 accent-violet-500 rounded border-slate-800 bg-slate-950 text-violet-500 cursor-pointer focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 outline-none"
                {...register('newsletter')}
              />
            </div>
            <label
              htmlFor="newsletter"
              className="text-sm font-medium text-slate-300 cursor-pointer select-none"
            >
              Subscribe to the FlyRank AI newsletter for product updates
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-indigo-500 disabled:from-slate-800 disabled:via-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-violet-500/20 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving settings...
              </>
            ) : (
              'Save Configuration'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

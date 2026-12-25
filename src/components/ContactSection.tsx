import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResume } from '../utils/resumeDownload';
import { retroAudio } from '../utils/retroAudio';

export function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [resumeSaved, setResumeSaved] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        retroAudio.play('close');
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      retroAudio.play('confirm');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API blocked
      setCopied(false);
    }
  };

  const handleDownloadResume = () => {
    retroAudio.play('confirm');
    downloadResume();
    setResumeSaved(true);
    window.setTimeout(() => setResumeSaved(false), 2400);
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    retroAudio.play('confirm');
    const subject = encodeURIComponent(
      `Game Dev Inquiry from ${senderName.trim() || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\nFrom: ${senderName.trim() || 'Visitor'}\nEmail: ${
        senderEmail.trim() || 'Not provided'
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setModalOpen(false);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0c090e] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Retro Ending / Continue Frame */}
        <div className="pixel-frame-crimson relative overflow-hidden bg-[#120d14] p-7 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
                Connect With Me
              </p>
              <h2
                className="font-pixel mt-3 text-2xl leading-tight tracking-wide text-[#f2ebe8] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.displayName}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#b9adaf]">
                Open to junior game developer opportunities, Unity gameplay
                programming collaborations, playtest feedback, and conversations
                about game design.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={() => {
                    retroAudio.play('open');
                    setModalOpen(true);
                  }}
                  className="pixel-btn-primary inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-pixel text-xs tracking-wider"
                >
                  <Send className="h-4 w-4" />
                  <span>Contact Me</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={() => retroAudio.play('select')}
                  className="pixel-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-pixel text-xs tracking-wider"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>

                <a
                  href={PROFILE.socials.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={() => retroAudio.play('select')}
                  className="pixel-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-pixel text-xs tracking-wider"
                >
                  <span>View My Games</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={handleDownloadResume}
                  className="pixel-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-pixel text-xs tracking-wider"
                >
                  {resumeSaved ? (
                    <>
                      <Check className="h-4 w-4 text-[#cf2a3c]" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Details & Social Links */}
            <div className="space-y-5 border-t border-[#2d222c] pt-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-w-0 items-center gap-2.5 text-[#ded5d2] transition-colors hover:text-[#cf2a3c]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#cf2a3c]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    aria-label="Copy email address"
                    onClick={handleCopyEmail}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#3a2c35] bg-[#17121a] text-[#cbbec0] transition-colors hover:border-[#cf2a3c] hover:text-[#ede6e3]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#cf2a3c]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-[#ded5d2] transition-colors hover:text-[#cf2a3c]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#cf2a3c]" />
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                </a>

                <p className="flex items-center gap-2.5 text-[#b9adaf]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#cf2a3c]" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>

              <div className="border-t border-[#261d27] pt-5">
                <p className="font-mono text-xs text-[#9a8e91]">Links</p>
                <div className="mt-3 flex flex-wrap gap-5 text-sm font-medium">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#ede6e3] underline decoration-[#5c252c] underline-offset-4 transition-colors hover:text-[#cf2a3c] hover:decoration-[#cf2a3c]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#ede6e3] underline decoration-[#5c252c] underline-offset-4 transition-colors hover:text-[#cf2a3c] hover:decoration-[#cf2a3c]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.socials.itch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#ede6e3] underline decoration-[#5c252c] underline-offset-4 transition-colors hover:text-[#cf2a3c] hover:decoration-[#cf2a3c]"
                  >
                    <span>itch.io</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#231b25] pt-8 text-xs text-[#8f8286] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Independent Game Developer.
          </p>
          <div className="flex items-center gap-6">
            <a href="#top" className="transition-colors hover:text-[#ede6e3]">
              Back to top
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#ede6e3]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.socials.itch}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#ede6e3]"
            >
              itch.io
            </a>
          </div>
        </footer>
      </div>

      {/* Contact Composer Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Send a message to Akash Anil"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060407]/90 p-4"
          onClick={() => {
            retroAudio.play('close');
            setModalOpen(false);
          }}
        >
          <div
            className="animate-modal-enter pixel-frame-crimson w-full max-w-lg bg-[#120e14] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2b222d] pb-3">
              <h3 className="font-pixel text-sm tracking-wider text-[#f2ebe8]">
                Send a Message
              </h3>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => {
                  retroAudio.play('close');
                  setModalOpen(false);
                }}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#46323d] bg-[#1a131c] text-[#ede6e3] hover:border-[#cf2a3c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleComposeSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2.5 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2.5 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, role, or feedback..."
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2.5 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
              </div>

              <p className="text-xs text-[#9a8e91]">
                Submitting opens your default email client addressed to{' '}
                <span className="text-[#ded5d2]">{PROFILE.email}</span>.
              </p>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.play('close');
                    setModalOpen(false);
                  }}
                  className="pixel-btn-secondary px-4 py-2 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="pixel-btn-primary px-5 py-2 font-pixel text-xs tracking-wider"
                >
                  Send Email
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

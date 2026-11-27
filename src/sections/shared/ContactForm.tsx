'use client';

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from '@/components/ui/toast';
import { ArrowRight } from '@/components/ui/icons';
import { cn } from '@/libs/utils';

/**
 * Same behaviour as the original form: EmailJS sendForm with the fields
 * name, email, phone, reason, message (the EmailJS template reads these names).
 */
const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', placeholder: 'Full name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'name@company.com' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: '+20 …' },
  { name: 'reason', label: 'Reason for contacting', type: 'text', autoComplete: 'off', placeholder: 'e.g. New project' },
] as const;

const inputCls =
  'mt-2 block w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base text-fg placeholder:text-fg-2/60 transition-colors focus:border-red focus:outline-none focus:ring-0';

export function ContactForm({ title = 'Send Us A Message' }: { title?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      toast({ tone: 'error', title: 'Message not sent', description: 'The contact form is not configured yet. Please email us directly.' });
      return;
    }
    setSending(true);
    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      toast({ tone: 'success', title: 'Success', description: 'Your message has been sent successfully.' });
      form.reset();
    } catch {
      toast({ tone: 'error', title: 'Message not sent', description: 'There was an error sending your message. Please try again or email us.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="border border-line bg-bg p-6 sm:p-10 lg:p-14">
      <h3 className="display text-h3">{title}</h3>
      <form ref={formRef} onSubmit={onSubmit} className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={`cf-${f.name}`} className="label text-fg-2">
              {f.label}
            </label>
            <input id={`cf-${f.name}`} name={f.name} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} required className={inputCls} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="label text-fg-2">
            Message
          </label>
          <textarea id="cf-message" name="message" rows={4} placeholder="Tell us about your project" required className={cn(inputCls, 'resize-y')} />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={sending} data-magnetic="" className="btn btn-red w-full justify-center disabled:opacity-60 sm:w-auto">
            <span>{sending ? 'Sending…' : 'Send message'}</span>
            <ArrowRight className="btn-arrow" />
          </button>
        </div>
      </form>
    </div>
  );
}

'use client';

import { useState } from 'react';
import CornerCutButton from './CornerCutButton';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
        <form onSubmit={handleSubmit} className="space-y-6 w-[820px] mx-auto p-8 bg-brand-darkGray">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-white text-sm font-montserrat uppercase font-semibold">
                이름 *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                className="w-full px-4 py-3 bg-brand-input border border-brand-inputBorder text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-white text-sm font-montserrat uppercase font-semibold">
                이메일 *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                className="w-full px-4 py-3 bg-brand-input border border-brand-inputBorder text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-white text-sm font-montserrat uppercase font-semibold">
              남길 메세지 *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Type your message"
              rows={6}
              className="w-full px-4 py-3 bg-brand-input border border-brand-inputBorder text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors resize-none"
              required
            />
          </div>

          <div className="flex justify-center pt-4">
            <CornerCutButton
              onClick={() => handleSubmit(new Event('submit') as any)}
              size="md"
            >
              Send
            </CornerCutButton>
          </div>
        </form>
  );
}

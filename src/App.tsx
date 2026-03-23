/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Linkedin, MapPin, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const contactData = [
  {
    icon: <Phone className="w-4 h-4" />,
    label: "Phone",
    value: "+44 7555 727386",
    href: "tel:+447555727386",
  },
  {
    icon: <Mail className="w-4 h-4" />,
    label: "Email",
    value: "sherwinsanmarkusmarkusmartinuk@gmail.com",
    href: "mailto:sherwinsanmarkusmarkusmartinuk@gmail.com",
  },
  {
    icon: <Linkedin className="w-4 h-4" />,
    label: "LinkedIn",
    value: "Sherwin San Markus Martin",
    href: "https://www.linkedin.com/in/sherwin-san-markus-martin-035743238/",
  },
  {
    icon: <MapPin className="w-4 h-4" />,
    label: "Location",
    value: "London, United Kingdom",
    href: "https://maps.google.com/?q=E14+3BN+London",
  }
];

const vcardData = `BEGIN:VCARD
VERSION:3.0
N:Martin;Sherwin San Markus;;;
FN:Sherwin San Markus Martin
TEL;TYPE=CELL:+447555727386
EMAIL:sherwinsanmarkusmarkusmartinuk@gmail.com
URL:https://www.linkedin.com/in/sherwin-san-markus-martin-035743238/
ADR;TYPE=HOME:;;E14 3BN;London;;E14 3BN;United Kingdom
END:VCARD`;

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#fcfcfc]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white border border-[#eeeeee] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden"
      >
        {/* Header / Profile Section */}
        <div className="p-8 pb-6 flex flex-col items-center text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative mb-6"
          >
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-sm">
              <img 
                src="https://picsum.photos/seed/sherwin/400/400" 
                alt="Sherwin San Markus Martin" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-4xl font-light tracking-tight text-[#1a1a1a] mb-1"
          >
            Sherwin San Markus Martin
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs uppercase tracking-[0.2em] text-[#999] font-medium mb-6"
          >
            London · United Kingdom
          </motion.p>

          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-12 h-[1px] bg-[#ddd] mb-8"
          />
        </div>

        {/* Contact List */}
        <div className="px-8 pb-8 space-y-5">
          {contactData.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              target={item.href.startsWith('http') ? "_blank" : undefined}
              rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + idx * 0.1 }}
              className="group flex items-center justify-between py-1 border-b border-transparent hover:border-[#eee] transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="text-[#333] group-hover:text-black transition-colors">
                  {item.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-[#bbb] font-bold mb-0.5">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-[#444] group-hover:text-black transition-colors truncate max-w-[240px]">
                    {item.value}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3 h-3 text-[#ccc] opacity-0 group-hover:opacity-100 transition-all transform translate-x-1 group-hover:translate-x-0" />
            </motion.a>
          ))}
        </div>

        {/* Footer / QR Section */}
        <div className="bg-[#fafafa] border-t border-[#f0f0f0] p-8 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="text-[11px] uppercase tracking-[0.15em] text-[#888] font-bold">
              Digital Contact
            </h3>
            <p className="text-[10px] text-[#aaa] font-medium">
              Scan to save to contacts
            </p>
          </div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="p-2 bg-white border border-[#eee] rounded-lg shadow-sm"
          >
            <QRCodeSVG 
              value={vcardData}
              size={64}
              level="M"
              fgColor="#1a1a1a"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

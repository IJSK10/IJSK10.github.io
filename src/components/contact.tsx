"use client";

import { useState } from "react";

export default function Contact() {
  
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-slate-100 mb-8">Get In Touch</h2>
      <p className="text-slate-300 mb-8">
        Have a question or want to work together? Leave a message!
      </p>

      <form 
        action="https://formspree.io/f/meeegkqd" 
        method="POST"
        className="flex flex-col gap-4 text-left"
      >
        <label className="text-slate-100">Name</label>
        <input 
          type="text" 
          name="name" 
          required 
          className="p-3 rounded bg-navy-800 border border-navy-700 text-slate-100 focus:outline-none focus:border-neon"
        />
        
        <label className="text-slate-100">Email</label>
        <input 
          type="email" 
          name="email" 
          required 
          className="p-3 rounded bg-navy-800 border border-navy-700 text-slate-100 focus:outline-none focus:border-neon"
        />
        
        <label className="text-slate-100">Message</label>
        <textarea 
          name="message" 
          rows={5} 
          required 
          className="p-3 rounded bg-navy-800 border border-navy-700 text-slate-100 focus:outline-none focus:border-neon"
        />
        
        <button 
          type="submit" 
          className="mt-4 py-3 px-6 bg-transparent border border-neon text-neon hover:bg-neon/10 rounded transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
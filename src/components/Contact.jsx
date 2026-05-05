import React from 'react'

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phoneNumber: '',
    message: ''
  })
  const [submitStatus, setSubmitStatus] = React.useState(null)

  const inputHandler = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const submitHandler = (e) => {
    e.preventDefault()
    // Validate form
    if (!formData.name || !formData.email || !formData.phoneNumber || !formData.message) {
      setSubmitStatus('error')
      return
    }
    // Success feedback
    console.log('Form Data:', formData)
    setSubmitStatus('success')
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phoneNumber: '', message: '' })
      setSubmitStatus(null)
    }, 2000)
  }

  return (
    <section id="contact" className='w-full scroll-mt-16 bg-gradient-to-br from-black via-slate-900 to-black py-12 px-4 md:px-8'>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
      </div>

      {/* Content */}
      <div className='relative z-10 max-w-6xl mx-auto'>
        
        {/* Section Header */}
        <div className='text-center mb-10'>
          <h2 className='text-4xl md:text-5xl font-bold mb-3'>
            <span className='text-white'>
              Get In Touch
            </span>
          </h2>
          <p className='text-gray-400 text-base max-w-2xl mx-auto'>
            Have a question or want to collaborate? I'd love to hear from you. Reach out anytime!
          </p>
        </div>

        {/* Main Container */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          
          {/* Contact Details Card */}
          <div className='flex flex-col justify-center'>
            <div className='group relative'>
              {/* Card background gradient */}
              <div className='absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500'></div>
              
              {/* Card content */}
              <div className='relative bg-slate-800/50 backdrop-blur border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300'>
                <h3 className='text-3xl font-bold text-white mb-10'>Contact Information</h3>
                
                {/* Email */}
                <div className='mb-10 flex items-start gap-4 group/item'>
                  <div className='flex-shrink-0'>
                    <div className='w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center group-hover/item:shadow-lg group-hover/item:shadow-indigo-500/50 transition-all duration-300'>
                      <svg className='w-7 h-7 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className='text-xs font-semibold text-indigo-400 uppercase tracking-widest'>Email Address</p>
                    <p className='text-lg text-white font-semibold mt-2 group-hover/item:text-purple-300 transition-colors'>pankajswami121006@gmail.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className='flex items-start gap-4 group/item'>
                  <div className='flex-shrink-0'>
                    <div className='w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover/item:shadow-lg group-hover/item:shadow-purple-500/50 transition-all duration-300'>
                      <svg className='w-7 h-7 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className='text-xs font-semibold text-purple-400 uppercase tracking-widest'>Phone Number</p>
                    <p className='text-lg text-white font-semibold mt-2 group-hover/item:text-pink-300 transition-colors'>+91 7988685830</p>
                  </div>
                </div>

                {/* Quick socials */}
                <div className='mt-10 pt-8 border-t border-purple-500/20'>
                  <p className='text-sm text-gray-400 mb-4'>Follow on social media</p>
                  <div className='flex gap-4'>
                    <a href='https://www.linkedin.com/in/pankajswami79/' target='_blank' rel='noopener noreferrer' className='w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-110'>
                      <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'><path d='M10 0C4.477 0 0 4.477 0 10c0 5.522 4.477 10 10 10s10-4.478 10-10c0-5.523-4.477-10-10-10zm3.7 10.5h-2.1v3.3h-1.5v-3.3h-2V9.2h2V7.9c0-1.7.4-2.7 2.6-2.7h2v1.4h-1.3c-.9 0-1 .4-1 1.1v1.3h2.3l-.3 1.4z'/></svg>
                    </a>
                    <a href='https://github.com/er-pankaj-79' target='_blank' rel='noopener noreferrer' className='w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-800 rounded-lg flex items-center justify-center text-white hover:shadow-lg hover:shadow-slate-500/50 transition-all duration-300 transform hover:scale-110'>
                      <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'><path d='M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.19.092-.926.35-1.558.636-1.914-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.765c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.163 20 14.413 20 10c0-5.523-4.477-10-10-10z'/></svg>
                    </a>
                    <a href='https://leetcode.com/u/Pankaj_79/' target='_blank' rel='noopener noreferrer' className='w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center text-white hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 transform hover:scale-110'>
                      <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'><path d='M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zm0 18.5c-4.687 0-8.5-3.813-8.5-8.5S5.313 1.5 10 1.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z'/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className='group relative'>
            {/* Card background gradient */}
            <div className='absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500'></div>
            
            {/* Card content */}
            <div className='relative bg-slate-800/50 backdrop-blur border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300'>
              <form onSubmit={submitHandler} className='space-y-4'>
                
                {/* Name & Email in same row */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  {/* Name Input */}
                  <div className='group/input'>
                    <label htmlFor='name' className='block text-sm font-semibold text-gray-300 mb-2 group-hover/input:text-indigo-400 transition-colors'>Full Name *</label>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      placeholder='John Doe'
                      value={formData.name}
                      onChange={inputHandler}
                      className='w-full px-4 py-3 bg-slate-700/50 border-2 border-purple-500/30 rounded-lg focus:border-indigo-500 focus:outline-none focus:shadow-lg focus:shadow-indigo-500/20 transition-all duration-200 text-white placeholder-gray-500'
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className='group/input'>
                    <label htmlFor='email' className='block text-sm font-semibold text-gray-300 mb-2 group-hover/input:text-indigo-400 transition-colors'>Email Address *</label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      placeholder='john@example.com'
                      value={formData.email}
                      onChange={inputHandler}
                      className='w-full px-4 py-3 bg-slate-700/50 border-2 border-purple-500/30 rounded-lg focus:border-indigo-500 focus:outline-none focus:shadow-lg focus:shadow-indigo-500/20 transition-all duration-200 text-white placeholder-gray-500'
                      required
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div className='group/input'>
                  <label htmlFor='phoneNumber' className='block text-sm font-semibold text-gray-300 mb-2 group-hover/input:text-indigo-400 transition-colors'>Phone Number</label>
                  <input
                    type='tel'
                    id='phoneNumber'
                    name='phoneNumber'
                    placeholder='+91 98765 43210'
                    value={formData.phoneNumber}
                    onChange={inputHandler}
                    className='w-full px-4 py-3 bg-slate-700/50 border-2 border-purple-500/30 rounded-lg focus:border-indigo-500 focus:outline-none focus:shadow-lg focus:shadow-indigo-500/20 transition-all duration-200 text-white placeholder-gray-500'
                    required
                  />
                </div>

                {/* Message Textarea */}
                <div className='group/input'>
                  <label htmlFor='message' className='block text-sm font-semibold text-gray-300 mb-2 group-hover/input:text-indigo-400 transition-colors'>Message</label>
                  <textarea
                    id='message'
                    name='message'
                    placeholder='Your message here...'
                    value={formData.message}
                    onChange={inputHandler}
                    rows='3'
                    className='w-full px-4 py-3 bg-slate-700/50 border-2 border-purple-500/30 rounded-lg focus:border-indigo-500 focus:outline-none focus:shadow-lg focus:shadow-indigo-500/20 transition-all duration-200 text-white placeholder-gray-500 resize-none'
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type='submit'
                  className='w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-purple-500/50'
                >
                  Send Message
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className='p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 flex items-center gap-2'>
                    <span>✓</span>
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className='p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 flex items-center gap-2'>
                    <span>✗</span>
                    <span>Please fill in all fields before sending.</span>
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
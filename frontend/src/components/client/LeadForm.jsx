import React, { useState, useEffect } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { api } from '../../services/api'

const LeadForm = ({
  title = 'Enquiry Now',
  subtitle = 'Interested? Let us know!',
  type = 'site',

  // NEW PROPS
  showMessage = true, // toggle textarea visibility
  messagePlaceholder = "I'm interested in...",
  defaultMessage = '', // pre-filled message text
  hiddenMessage = '' // message used when textarea is hidden
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: defaultMessage
  })

  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Update message if defaultMessage changes (useful when plan changes)
  useEffect(() => {
    if (defaultMessage) {
      setFormData(prev => ({ ...prev, message: defaultMessage }))
    }
  }, [defaultMessage])

  const handleChange = (e) => {
    const { name, value } = e.target
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    const finalMessage = showMessage
      ? formData.message
      : hiddenMessage || defaultMessage || 'Plan enquiry'

    try {
      const response = await api.client.enquiry.submit({
        type: type,
        name: formData.name,
        phone: formData.phone,
        message: finalMessage
      })

      if (response.success) {
        setStatus('success')
        setFormData({ name: '', phone: '', message: defaultMessage })
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error.message || 'Failed to submit enquiry. Please try again.'
      )
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-slate-900 px-8 py-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-slate-400 mt-2">{subtitle}</p>
      </div>

      <div className="p-8">
        {status === 'success' ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h4>
            <p className="text-slate-600">
              We received your enquiry and will contact you shortly.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 px-6 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {status === 'error' && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start">
                <AlertCircle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{errorMessage}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition-all"
                placeholder="eg, Arjun Kumar"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                maxLength={10}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition-all"
                placeholder="78XXXXXXXX"
              />
              <p className="mt-1 text-xs text-slate-500">10-digit mobile number</p>
            </div>

            {/* MESSAGE FIELD (TOGGLEABLE) */}
            {showMessage && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition-all resize-none"
                  placeholder={messagePlaceholder}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-lg transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900"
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
                  Sending...
                </span>
              ) : (
                <span className="flex items-center">
                  <Send className="w-5 h-5 mr-2" />
                  Send Enquiry
                </span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default LeadForm

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Download, LogOut, BarChart2, Calendar, ClipboardCheck, AlertCircle } from 'lucide-react';
import { fetchResponses, deleteResponse } from '../firebase';

export default function AdminDashboard({ onLogout }) {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Load responses from database
  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchResponses();
      setResponses(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch responses from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handle download of responses as JSON
  const handleExportJSON = () => {
    if (responses.length === 0) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(responses, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `letter_responses_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Handle document deletion
  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await deleteResponse(id);
      setResponses(prev => prev.filter(item => item.id !== id));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      alert('Failed to delete response.');
    } finally {
      setDeleting(false);
    }
  };

  // Format date helper
  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }) + ' ' + date.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="min-h-screen bg-rose-gradient-soft py-10 px-4 font-sans select-none">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Dashboard Nav */}
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-pure-white/70 backdrop-blur-md border border-pure-white/80 p-5 rounded-[2rem] shadow-sm mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-red/10 text-primary-red rounded-2xl">
              <BarChart2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">Admin Dashboard</h1>
              <p className="text-xs text-gray-500 font-medium">Viewing Recipient Submissions</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleExportJSON}
              disabled={responses.length === 0}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3 bg-pure-white hover:bg-gray-50 disabled:opacity-50 text-gray-700 font-semibold text-sm rounded-xl border border-gray-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </button>
            <button
              onClick={onLogout}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3 bg-primary-red hover:bg-primary-red/90 text-pure-white font-semibold text-sm rounded-xl transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-pure-white/50 border border-pure-white/70 p-5 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-100 text-primary-red rounded-xl">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Submissions</p>
              <h3 className="text-2xl font-black text-gray-800">{responses.length}</h3>
            </div>
          </div>
          <div className="bg-pure-white/50 border border-pure-white/70 p-5 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-3 bg-pink-100 text-pink-500 rounded-xl">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Latest Submission</p>
              <h3 className="text-sm font-semibold text-gray-800">
                {responses.length > 0 ? formatTime(responses[0].timestamp) : 'No responses yet'}
              </h3>
            </div>
          </div>
        </div>

        {/* Responses List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              className="w-10 h-10 border-4 border-primary-red border-t-transparent rounded-full mb-4"
            />
            <p className="text-gray-500 text-sm font-semibold">Retrieving submissions...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-primary-red p-4 rounded-2xl flex items-center gap-3 justify-center">
            <AlertCircle className="w-5 h-5" />
            <span className="font-semibold text-sm">{error}</span>
          </div>
        ) : responses.length === 0 ? (
          <div className="bg-pure-white/40 border border-pure-white/60 p-12 rounded-[2.5rem] text-center shadow-inner">
            <p className="text-gray-500 font-serif italic text-lg mb-2">"The mailbox is currently empty..."</p>
            <p className="text-gray-400 font-sans text-xs">When the recipient replies to your letter, their answers will show up here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {responses.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-pure-white rounded-3xl p-6 sm:p-8 shadow-md border border-pure-white flex flex-col justify-between"
              >
                {/* Response Item Card Header */}
                <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <span className="bg-soft-pink/40 text-primary-red text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      Submission #{responses.length - index}
                    </span>
                    <h4 className="text-xs text-gray-400 font-semibold mt-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatTime(item.timestamp)}
                    </h4>
                  </div>
                  
                  {/* Delete Button Triggers Modal Dialog inline */}
                  {deleteId === item.id ? (
                    <div className="flex items-center gap-1 bg-red-50 border border-red-200 px-2.5 py-1 rounded-xl">
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={deleting}
                        className="text-primary-red font-bold text-xs hover:underline cursor-pointer disabled:opacity-50"
                      >
                        Confirm
                      </button>
                      <span className="text-gray-400 text-xs">/</span>
                      <button
                        onClick={() => setDeleteId(null)}
                        disabled={deleting}
                        className="text-gray-500 font-bold text-xs hover:underline cursor-pointer disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteId(item.id)}
                      className="p-2 text-gray-400 hover:text-primary-red hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                      title="Delete entry"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  )}
                </div>

                {/* Submissions Answers List */}
                <div className="space-y-5">
                  {item.answers.map((answerObj, idx) => (
                    <div key={idx} className="space-y-1">
                      <span className="text-xs font-bold text-primary-red font-sans flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-primary-red rounded-full"></span>
                        Q: {answerObj.question}
                      </span>
                      <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 sm:p-4 text-sm text-gray-700 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                        {answerObj.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

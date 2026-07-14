import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchAPI } from '../api';
import { UploadCloud, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  email: string;
  skills: string[];
}

interface RankedCandidate {
  applicationId: string;
  candidate: Candidate;
  score: number;
  status: string;
}

const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<any>(null);
  const [candidates, setCandidates] = useState<RankedCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchJobData = async () => {
    try {
      const [jobRes, rankRes] = await Promise.all([
        fetchAPI(`/jobs/${id}`),
        fetchAPI(`/jobs/${id}/rank`)
      ]);
      setJob(jobRes.data);
      setCandidates(rankRes.data.rankedCandidates || []);
    } catch (error) {
      console.error("Failed to fetch job data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchJobData();
  }, [id]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadStatus(null);
    const formData = new FormData();
    formData.append('jobId', id!);
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    try {
      await fetchAPI('/resumes/upload', {
        method: 'POST',
        body: formData
      });
      setUploadStatus({ type: 'success', msg: 'Resumes successfully processed and candidates ranked!' });
      // Refresh the rankings
      await fetchJobData();
    } catch (err: any) {
      setUploadStatus({ type: 'error', msg: err.message || 'Failed to upload resumes' });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  if (loading) return <div className="container">Loading job details...</div>;
  if (!job) return <div className="container">Job not found.</div>;

  return (
    <div className="container animate-fade-in">
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 700 }}>{job.title}</h1>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '999px', 
                fontSize: '0.875rem', 
                fontWeight: 600,
                background: job.status === 'OPEN' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                color: job.status === 'OPEN' ? '#34d399' : '#f87171'
              }}>
                {job.status}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>{job.department}</p>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Description</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{job.description}</p>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Requirements</h3>
            <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{job.requirements}</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ranked Candidates</h2>
            {candidates.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No candidates have applied yet. Upload resumes to see rankings.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {candidates.map((app, index) => (
                  <div key={app.applicationId} style={{ 
                    padding: '1.5rem', 
                    background: 'rgba(255,255,255,0.02)', 
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem'
                  }}>
                    <div style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 700, 
                      color: index < 3 ? 'var(--primary)' : 'var(--text-muted)',
                      minWidth: '30px'
                    }}>
                      #{index + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{app.candidate.name}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{app.candidate.email}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {app.candidate.skills.slice(0, 5).map(skill => (
                          <span key={skill} style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: app.score > 70 ? '#34d399' : app.score > 40 ? '#fbbf24' : '#f87171' }}>
                        {app.score}%
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Match Score</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Upload Resumes</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Upload candidate PDF resumes. The AI will automatically parse skills, extract info, and rank them against this job's requirements.
            </p>
            
            <input 
              type="file" 
              multiple 
              accept="application/pdf" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileUpload} 
            />
            
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', marginBottom: '1rem' }}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? 'Processing AI Pipeline...' : <><UploadCloud size={20} /> Select PDFs</>}
            </button>
            
            {uploadStatus && (
              <div style={{ 
                padding: '1rem', 
                borderRadius: '8px', 
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                background: uploadStatus.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: uploadStatus.type === 'success' ? '#10b981' : '#ef4444'
              }}>
                {uploadStatus.type === 'success' ? <CheckCircle size={16} style={{ marginTop: '2px' }} /> : <AlertCircle size={16} style={{ marginTop: '2px' }} />}
                <span>{uploadStatus.msg}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;

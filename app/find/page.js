'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search, Loader2 } from 'lucide-react';
import states from '@/data/states.json';
import Navbar from '../../components/Navbar';

const occupations = [
    'Farmer', 'Student', 'Self-Employed', 'Business', 'Unemployed',
    'Labourer', 'Street Vendor', 'Salaried', 'Artisan', 'Homemaker', 'Other'
];

export default function FindPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        age: '', gender: '', state: '', occupation: '', income: '', category: '', disability: false
    });

    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();
            sessionStorage.setItem('schemeResults', JSON.stringify(data.schemes));
            sessionStorage.setItem('userProfile', JSON.stringify(form));
            router.push('/results');
        } catch (err) {
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const canProceed = () => {
        if (step === 1) return form.age && form.gender;
        if (step === 2) return form.occupation && form.income !== '';
        if (step === 3) return form.state && form.category;
        return false;
    };

    return (
        <>
            <Navbar links={[
                { href: '/', label: 'Home' },
                { href: '/chat', label: 'AI Assistant' },
                { href: '/about', label: 'About' },
            ]} />

            <div className="page-container">
                <h1 className="page-title">Find Your Schemes</h1>
                <p className="page-subtitle">Answer a few questions to discover eligible government schemes</p>

                <div className="form-card">
                    {/* Progress */}
                    <div className="step-progress">
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`step-dot ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`} />
                        ))}
                    </div>
                    <div className="step-label">
                        Step {step} of 3: {step === 1 ? 'Personal Details' : step === 2 ? 'Occupation & Income' : 'Location & Category'}
                    </div>

                    {/* Step 1: Personal */}
                    {step === 1 && (
                        <>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Age *</label>
                                    <input type="number" className="form-input" placeholder="Enter your age"
                                        value={form.age} onChange={e => update('age', e.target.value)}
                                        min="0" max="120" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Gender *</label>
                                    <select className="form-select" value={form.gender} onChange={e => update('gender', e.target.value)}>
                                        <option value="">Select gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">
                                    <input type="checkbox" checked={form.disability} onChange={e => update('disability', e.target.checked)}
                                        style={{ marginRight: '8px' }} />
                                    Person with Disability (80%+)
                                </label>
                            </div>
                        </>
                    )}

                    {/* Step 2: Occupation & Income */}
                    {step === 2 && (
                        <>
                            <div className="form-group">
                                <label className="form-label">Occupation *</label>
                                <select className="form-select" value={form.occupation} onChange={e => update('occupation', e.target.value)}>
                                    <option value="">Select occupation</option>
                                    {occupations.map(o => <option key={o} value={o}>{o}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Annual Family Income (₹) *</label>
                                <input type="number" className="form-input" placeholder="e.g., 150000"
                                    value={form.income} onChange={e => update('income', e.target.value)}
                                    min="0" />
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                                    {[50000, 100000, 200000, 500000].map(v => (
                                        <button key={v} className={`filter-tag ${form.income == v ? 'active' : ''}`}
                                            onClick={() => update('income', v.toString())}>
                                            ₹{(v / 100000).toFixed(v < 100000 ? 1 : 0)}L
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Step 3: State & Category */}
                    {step === 3 && (
                        <>
                            <div className="form-group">
                                <label className="form-label">State / UT *</label>
                                <select className="form-select" value={form.state} onChange={e => update('state', e.target.value)}>
                                    <option value="">Select state or UT</option>
                                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <div className="checkbox-group">
                                    {['General', 'OBC', 'SC', 'ST', 'Minority'].map(c => (
                                        <label key={c} className={`checkbox-label ${form.category === c.toLowerCase() ? 'selected' : ''}`}>
                                            <input type="radio" name="category" value={c.toLowerCase()}
                                                checked={form.category === c.toLowerCase()}
                                                onChange={e => update('category', e.target.value)} />
                                            {c}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Navigation */}
                    <div className="form-actions">
                        {step > 1 ? (
                            <button className="btn-secondary btn-small" onClick={() => setStep(step - 1)}>
                                <ArrowLeft size={16} /> Back
                            </button>
                        ) : <div />}
                        {step < 3 ? (
                            <button className="btn-primary btn-small" onClick={() => setStep(step + 1)} disabled={!canProceed()}>
                                Next <ArrowRight size={16} />
                            </button>
                        ) : (
                            <button className="btn-primary btn-small" onClick={handleSubmit}
                                disabled={!canProceed() || loading}>
                                {loading ? <><Loader2 size={16} className="spinner" /> Finding...</> : <><Search size={16} /> Find Schemes</>}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

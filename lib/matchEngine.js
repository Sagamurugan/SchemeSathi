import schemes from '@/data/schemes.json';

export function matchSchemes(userProfile) {
  const { age, gender, state, occupation, income, category, disability } = userProfile;
  const results = [];

  for (const scheme of schemes) {
    const e = scheme.eligibility;
    const reasons = [];
    let score = 0;
    let eligible = true;

    // Age check
    if (e.ageMin !== null && age < e.ageMin) { eligible = false; continue; }
    if (e.ageMax !== null && age > e.ageMax) { eligible = false; continue; }
    reasons.push(`Age ${age} is within eligible range`);
    score += 15;

    // Gender check
    if (e.gender !== 'all' && e.gender !== gender) { eligible = false; continue; }
    if (e.gender === gender && gender !== 'all') {
      reasons.push(`Specifically for ${gender} applicants`);
      score += 15;
    } else {
      score += 5;
    }

    // Income check
    if (e.maxIncome !== null) {
      if (income > e.maxIncome) { eligible = false; continue; }
      const incomeRatio = 1 - (income / e.maxIncome);
      score += Math.round(incomeRatio * 20);
      reasons.push(`Income ₹${income.toLocaleString('en-IN')} within ₹${e.maxIncome.toLocaleString('en-IN')} limit`);
    } else {
      score += 10;
      reasons.push('No income restriction');
    }

    // Occupation check
    if (e.occupations[0] !== 'any') {
      const occLower = occupation.toLowerCase();
      const matched = e.occupations.some(o => {
        if (o === occLower) return true;
        if (o === 'farmer' && ['farmer', 'agriculture'].includes(occLower)) return true;
        if (o === 'student' && ['student', 'college student'].includes(occLower)) return true;
        if (o === 'self-employed' && ['self-employed', 'business', 'freelancer', 'entrepreneur'].includes(occLower)) return true;
        if (o === 'business' && ['business', 'self-employed', 'entrepreneur', 'shopkeeper'].includes(occLower)) return true;
        if (o === 'unemployed' && ['unemployed', 'job seeker'].includes(occLower)) return true;
        if (o === 'labourer' && ['labourer', 'laborer', 'daily wage', 'construction worker'].includes(occLower)) return true;
        if (o === 'street-vendor' && ['street vendor', 'hawker', 'street-vendor'].includes(occLower)) return true;
        return false;
      });
      if (!matched) { eligible = false; continue; }
      reasons.push(`Occupation "${occupation}" matches scheme requirement`);
      score += 20;
    } else {
      score += 10;
      reasons.push('Open to all occupations');
    }

    // Category check
    if (e.categories && !e.categories.includes('general')) {
      if (!e.categories.includes(category?.toLowerCase())) {
        eligible = false; continue;
      }
      reasons.push(`${category.toUpperCase()} category eligible`);
      score += 15;
    } else if (e.categories?.includes(category?.toLowerCase())) {
      score += 10;
      reasons.push(`${category?.toUpperCase() || 'Your'} category eligible`);
    }

    // State check
    if (e.states !== 'all') {
      if (!e.states.includes(state)) { eligible = false; continue; }
      reasons.push(`Available in ${state}`);
      score += 10;
    } else {
      score += 5;
      reasons.push('Available across all states');
    }

    // Disability check
    if (e.disability && !disability) { eligible = false; continue; }
    if (e.disability && disability) {
      reasons.push('Applicable for persons with disabilities');
      score += 10;
    }

    // Bonus for category-specific schemes
    if (scheme.category.includes('sc-st-welfare') && ['sc', 'st'].includes(category?.toLowerCase())) {
      score += 10;
    }
    if (scheme.category.includes('women-child') && gender === 'female') {
      score += 10;
    }

    score = Math.min(score, 100);

    if (eligible) {
      results.push({
        ...scheme,
        matchScore: score,
        matchReasons: reasons
      });
    }
  }

  results.sort((a, b) => b.matchScore - a.matchScore);
  return results;
}

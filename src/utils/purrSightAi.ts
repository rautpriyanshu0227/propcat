import {
  PROPERTIES,
  JAIPUR_LOCALITIES,
  PROPERTY_TYPES,
  getLocalitySnapshots,
  formatINRCompact,
  formatINRExact,
  type JaipurLocality,
  type PropertyMetrics,
  type PropertyType,
} from '../data/properties';

export interface PurrSightMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  highlights?: string[];
  matchedProperties?: PropertyMetrics[];
}

export const SUGGESTED_QUESTIONS: string[] = [
  'Which property has the best rental yield?',
  'Compare Vaishali Nagar vs Sitapura',
  'Show villas under ₹2 Cr',
  'Explain the rental yield formula',
  'Top Investment Score across Jaipur?',
];

function findMentionedLocalities(query: string): JaipurLocality[] {
  const lower = query.toLowerCase();
  return JAIPUR_LOCALITIES.filter((loc) => lower.includes(loc.toLowerCase()));
}

function findMentionedType(query: string): PropertyType | null {
  const lower = query.toLowerCase();
  return PROPERTY_TYPES.find((t) => lower.includes(t.toLowerCase())) ?? null;
}

function formatPropertyLine(p: PropertyMetrics): string {
  return `${p.title} (${p.locality} · ${p.propertyType} · ${p.bhk} BHK): ${formatINRCompact(p.price)}, rent ${formatINRExact(p.monthlyRent)}/mo, ${p.rentalYield}% yield, Score ${p.investmentScore}/100.`;
}

export function answerWithPurrSight(rawQuery: string): {
  text: string;
  highlights: string[];
  matchedProperties: PropertyMetrics[];
} {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();
  const snapshots = getLocalitySnapshots(PROPERTIES);

  if (!query) {
    return {
      text: `Ask PurrSight AI about Jaipur homes, neighbourhood yields, budgets (₹15L–₹6Cr), or return formulas.`,
      highlights: [],
      matchedProperties: [],
    };
  }

  // 1. Formulas
  if (
    lower.includes('formula') ||
    lower.includes('how is yield') ||
    lower.includes('calculate') ||
    lower.includes('investment score')
  ) {
    const topProp = [...PROPERTIES].sort((a, b) => b.rentalYield - a.rentalYield)[0];
    const topScoreProp = [...PROPERTIES].sort((a, b) => b.investmentScore - a.investmentScore)[0];

    if (lower.includes('score') && !lower.includes('yield')) {
      return {
        text: `The PropCat Investment Score (0–100) combines Gross Rental Yield (up to 40 pts, benchmarked at 5.8%), 5-Year Price CAGR (up to 30 pts, benchmarked at 10%), and Connectivity & Livability (up to 30 pts). Across Jaipur, ${topScoreProp.title} (${topScoreProp.locality}) leads at ${topScoreProp.investmentScore}/100.`,
        highlights: [
          'Score = round(min(40, Yield/5.8 × 40) + min(30, CAGR/10 × 30) + Connectivity)',
          formatPropertyLine(topScoreProp),
        ],
        matchedProperties: [topScoreProp],
      };
    }

    return {
      text: `Gross Rental Yield = (Annual Rent ÷ Property Price) × 100, where Annual Rent = Monthly Rent × 12. In our illustrative dataset, ${topProp.title} in ${topProp.locality} earns ${formatINRExact(topProp.monthlyRent)}/mo (${formatINRExact(topProp.annualRent)}/yr) on ${formatINRCompact(topProp.price)}, yielding ${topProp.rentalYield}%.`,
      highlights: [
        'Rental Yield = (Annual Rent ÷ Property Price) × 100',
        formatPropertyLine(topProp),
      ],
      matchedProperties: [topProp],
    };
  }

  // 2. Compare two or more localities
  const mentionedLocalities = findMentionedLocalities(query);
  if (
    mentionedLocalities.length >= 2 ||
    (lower.includes('compare') && lower.includes('localit'))
  ) {
    const targets =
      mentionedLocalities.length >= 2
        ? snapshots.filter((s) => mentionedLocalities.includes(s.locality))
        : [...snapshots].sort((a, b) => b.avgYield - a.avgYield);

    if (mentionedLocalities.length >= 2) {
      const [first, second] = targets;
      const higherYield = first.avgYield >= second.avgYield ? first : second;
      const lowerPrice = first.avgPricePerSqFt <= second.avgPricePerSqFt ? first : second;
      const sampleTop = PROPERTIES.filter((p) =>
        mentionedLocalities.includes(p.locality)
      )
        .sort((a, b) => b.rentalYield - a.rentalYield)
        .slice(0, 2);

      return {
        text: `Comparing ${first.locality} and ${second.locality} (illustrative sample data): ${first.locality} averages ${first.avgYield}% yield at ₹${first.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft, while ${second.locality} averages ${second.avgYield}% yield at ₹${second.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft. ${higherYield.locality} leads on yield, while ${lowerPrice.locality} has the lower ₹/sq ft entry.`,
        highlights: targets.map(
          (s) =>
            `${s.locality} (${s.propertyCount} homes): ${s.avgYield}% avg yield · ₹${s.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft · ${s.avgCagr}% CAGR`
        ),
        matchedProperties: sampleTop,
      };
    }

    return {
      text: `Across Jaipur's residential corridors, ${targets[0].locality} leads average yield at ${targets[0].avgYield}%, followed by ${targets[1].locality} at ${targets[1].avgYield}%.`,
      highlights: targets
        .slice(0, 5)
        .map(
          (s) =>
            `${s.locality}: ${s.avgYield}% yield · ₹${s.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft (${s.propertyCount} listings)`
        ),
      matchedProperties: [],
    };
  }

  // 3. Budget + optional type filter
  const lakhMatch = lower.match(/under\s*₹?\s*(\d+(?:\.\d+)?)\s*(l|lac|lakh|lakhs)/i);
  const crMatch = lower.match(/under\s*₹?\s*(\d+(?:\.\d+)?)\s*(cr|crore|crores)/i);
  const mentionedType = findMentionedType(query);

  if (
    lakhMatch ||
    crMatch ||
    lower.includes('affordable') ||
    lower.includes('budget') ||
    lower.includes('cheapest')
  ) {
    let ceiling = 7500000;
    let label = '₹75 Lakhs';
    if (lakhMatch) {
      const val = parseFloat(lakhMatch[1]);
      ceiling = val * 100000;
      label = `₹${val} Lakhs`;
    } else if (crMatch) {
      const val = parseFloat(crMatch[1]);
      ceiling = val * 10000000;
      label = `₹${val} Cr`;
    }

    const matches = PROPERTIES.filter((p) => {
      if (p.price > ceiling) return false;
      if (mentionedType && p.propertyType !== mentionedType) return false;
      if (mentionedLocalities.length === 1 && p.locality !== mentionedLocalities[0]) return false;
      return true;
    }).sort((a, b) => b.rentalYield - a.rentalYield);

    if (matches.length === 0) {
      const pool = mentionedType
        ? PROPERTIES.filter((p) => p.propertyType === mentionedType)
        : PROPERTIES;
      const lowest = [...pool].sort((a, b) => a.price - b.price)[0];
      return {
        text: `No ${mentionedType ? mentionedType.toLowerCase() + ' ' : ''}sample listings sit under ${label}. The lowest entry option is ${lowest.title} in ${lowest.locality} at ${formatINRCompact(lowest.price)}.`,
        highlights: [formatPropertyLine(lowest)],
        matchedProperties: [lowest],
      };
    }

    return {
      text: `Found ${matches.length} ${mentionedType ? mentionedType.toLowerCase() + ' ' : ''}sample ${matches.length === 1 ? 'listing' : 'listings'} under ${label} (illustrative sample data), led by ${matches[0].title} (${matches[0].locality}) at ${matches[0].rentalYield}% yield.`,
      highlights: matches.slice(0, 4).map(formatPropertyLine),
      matchedProperties: matches.slice(0, 3),
    };
  }

  // 4. Single locality
  if (mentionedLocalities.length === 1) {
    const loc = mentionedLocalities[0];
    const snap = snapshots.find((s) => s.locality === loc)!;
    const locProps = PROPERTIES.filter((p) => p.locality === loc).sort(
      (a, b) => b.rentalYield - a.rentalYield
    );
    return {
      text: `${loc} includes ${locProps.length} illustrative properties averaging ${snap.avgYield}% gross yield, ₹${snap.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft, and ${snap.avgCagr}% 5-year CAGR (avg Score ${snap.avgScore}/100).`,
      highlights: locProps.slice(0, 4).map(formatPropertyLine),
      matchedProperties: locProps.slice(0, 3),
    };
  }

  // 5. Specific property type without budget
  if (mentionedType) {
    const matches = PROPERTIES.filter((p) => p.propertyType === mentionedType).sort(
      (a, b) => b.investmentScore - a.investmentScore
    );
    return {
      text: `Our dataset holds ${matches.length} illustrative ${mentionedType.toLowerCase()} listings ranging from ${formatINRCompact(Math.min(...matches.map((m) => m.price)))} to ${formatINRCompact(Math.max(...matches.map((m) => m.price)))}.`,
      highlights: matches.slice(0, 4).map(formatPropertyLine),
      matchedProperties: matches.slice(0, 3),
    };
  }

  // 6. Best rental yield
  if (
    (lower.includes('best') || lower.includes('highest') || lower.includes('top')) &&
    (lower.includes('yield') || lower.includes('rent') || lower.includes('return'))
  ) {
    const sorted = [...PROPERTIES].sort((a, b) => b.rentalYield - a.rentalYield);
    return {
      text: `${sorted[0].title} in ${sorted[0].locality} delivers the highest illustrative gross rental yield at ${sorted[0].rentalYield}% (${formatINRExact(sorted[0].monthlyRent)}/mo on ${formatINRCompact(sorted[0].price)}), followed by ${sorted[1].title} at ${sorted[1].rentalYield}%.`,
      highlights: sorted.slice(0, 4).map(formatPropertyLine),
      matchedProperties: sorted.slice(0, 3),
    };
  }

  // 7. Top Investment Score
  if (lower.includes('score') || lower.includes('top') || lower.includes('best overall')) {
    const sorted = [...PROPERTIES].sort((a, b) => b.investmentScore - a.investmentScore);
    return {
      text: `${sorted[0].title} (${sorted[0].locality}) holds the highest PropCat Investment Score at ${sorted[0].investmentScore}/100, balancing ${sorted[0].rentalYield}% yield, ${sorted[0].trend5YrCagr}% CAGR, and ${sorted[0].connectivityScore}/30 connectivity.`,
      highlights: sorted.slice(0, 4).map(formatPropertyLine),
      matchedProperties: sorted.slice(0, 3),
    };
  }

  // 8. Growth / CAGR
  if (lower.includes('growth') || lower.includes('appreciation') || lower.includes('cagr')) {
    const sorted = [...PROPERTIES].sort((a, b) => b.trend5YrCagr - a.trend5YrCagr);
    return {
      text: `${sorted[0].title} (${sorted[0].locality}) shows the strongest 5-year appreciation trend at ${sorted[0].trend5YrCagr}% CAGR across our illustrative sample dataset.`,
      highlights: sorted.slice(0, 4).map(formatPropertyLine),
      matchedProperties: sorted.slice(0, 3),
    };
  }

  // 9. BHK queries (1–5 BHK)
  const bhkMatch = lower.match(/\b([1-5])\s*bhk\b/i);
  if (bhkMatch) {
    const bhkNum = Number(bhkMatch[1]) as 1 | 2 | 3 | 4 | 5;
    const matches = PROPERTIES.filter((p) => p.bhk === bhkNum).sort(
      (a, b) => b.rentalYield - a.rentalYield
    );
    return {
      text: `There are ${matches.length} illustrative ${bhkNum} BHK ${matches.length === 1 ? 'listing' : 'listings'} spanning ${formatINRCompact(Math.min(...matches.map((m) => m.price)))} to ${formatINRCompact(Math.max(...matches.map((m) => m.price)))}.`,
      highlights: matches.slice(0, 4).map(formatPropertyLine),
      matchedProperties: matches.slice(0, 3),
    };
  }

  // 10. Honest dataset-grounded fallback
  const topYield = [...PROPERTIES].sort((a, b) => b.rentalYield - a.rentalYield)[0];
  return {
    text: `PurrSight AI answers directly from PropCat's Jaipur market index (${JAIPUR_LOCALITIES.join(', ')}). Ask about top yields (${topYield.title} at ${topYield.rentalYield}%), villas under ₹2 Cr, 1–5 BHK options, or any locality comparison.`,
    highlights: snapshots
      .slice(0, 5)
      .map(
        (s) =>
          `${s.locality}: ${s.avgYield}% avg yield · ₹${s.avgPricePerSqFt.toLocaleString('en-IN')}/sq ft`
      ),
    matchedProperties: [topYield],
  };
}

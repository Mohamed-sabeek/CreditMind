const generateMockAnalysis = () => {
    const scores = {
        revenue: '24 Crore',
        debt: '8 Crore',
        cashFlow: 'Stable',
        riskScore: 72,
        riskLevel: 'Medium',
        indicators: [
            { label: 'Debt Ratio', status: 'Healthy', value: '0.33' },
            { label: 'Revenue Stability', status: 'Stable', value: '15% Growth' },
            { label: 'Industry Risk', status: 'Moderate', value: 'B+' },
            { label: 'Litigation Risk', status: 'Low', value: 'None' }
        ]
    };

    const camReport = {
        overview: "The company shows strong growth in the SaaS sector with a stable client base.",
        character: "Promoters have over 20 years of experience in the technology domain.",
        capacity: "High repayment ability based on historical cash flows and future projections.",
        capital: "Debt-to-equity ratio is within acceptable limits for the industry.",
        recommendation: "Approved",
        approvedAmount: "45,00,000",
        interestRate: "9.5%",
        explanation: "Loan approved due to strong GST revenue and no outstanding litigation."
    };

    return { scores, camReport };
};

module.exports = {
    generateMockAnalysis
};

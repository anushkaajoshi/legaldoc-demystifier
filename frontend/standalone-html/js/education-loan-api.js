/**
 * Education Loan API Integration
 * Connects frontend with backend education loan analysis services
 */

class EducationLoanAPI {
    constructor() {
        this.baseURL = window.location.hostname === 'localhost' 
            ? 'http://localhost:5000/api' 
            : '/api';
        this.analysisCache = new Map();
    }

    /**
     * Upload and analyze education loan document
     * @param {File} file - The loan document file
     * @param {string} persona - Analysis persona (student, business, etc.)
     */
    async analyzeEducationLoan(file, persona = 'student') {
        try {
            console.log('🚀 Starting education loan analysis...');
            
            // Step 1: Upload document
            const uploadData = await this.uploadDocument(file);
            console.log('✅ Document uploaded:', uploadData);
            
            // Step 2: Analyze with enhanced service
            const analysisData = await this.getEnhancedAnalysis(
                uploadData.documentId, 
                'education-loan',
                persona
            );
            console.log('✅ Analysis completed:', analysisData);
            
            // Step 3: Get bank comparison
            const bankComparison = await this.getBankComparison(analysisData.analysisId);
            console.log('✅ Bank comparison completed:', bankComparison);
            
            // Combine results
            const combinedResult = {
                documentAnalysis: analysisData.analysis,
                bankComparison: bankComparison,
                metadata: {
                    ...analysisData.metadata,
                    analysisId: analysisData.analysisId,
                    documentId: uploadData.documentId
                }
            };
            
            // Cache for later use
            this.analysisCache.set(analysisData.analysisId, combinedResult);
            
            return combinedResult;
            
        } catch (error) {
            console.error('❌ Education loan analysis failed:', error);
            throw new Error(`Analysis failed: ${error.message}`);
        }
    }

    /**
     * Upload document to backend
     */
    async uploadDocument(file) {
        const formData = new FormData();
        formData.append('document', file);
        formData.append('documentType', 'education-loan');
        formData.append('timestamp', new Date().toISOString());

        const response = await fetch(`${this.baseURL}/documents/upload`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Upload failed: ${response.statusText}`);
        }

        return await response.json();
    }

    /**
     * Get enhanced analysis using multi-AI approach
     */
    async getEnhancedAnalysis(documentId, documentType, persona) {
        const response = await fetch(`${this.baseURL}/enhanced/analyze-enhanced`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                documentId,
                documentType,
                persona,
                analysisLevel: 'comprehensive'
            })
        });

        if (!response.ok) {
            throw new Error(`Analysis failed: ${response.statusText}`);
        }

        return await response.json();
    }

    /**
     * Get bank comparison results
     */
    async getBankComparison(analysisId) {
        try {
            // First, get the education loan analysis with bank comparison
            const response = await fetch(`${this.baseURL}/education-loan/compare/${analysisId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                return await response.json();
            }

            // Fallback: use local bank data for comparison
            console.log('⚠️ Using local bank comparison as fallback');
            return await this.getLocalBankComparison(analysisId);

        } catch (error) {
            console.log('⚠️ Backend unavailable, using local data');
            return await this.getLocalBankComparison(analysisId);
        }
    }

    /**
     * Fallback bank comparison using local data
     */
    async getLocalBankComparison(analysisId) {
        const bankData = await this.getBankData();
        
        // Mock extraction from analysis (in real implementation, get from analysis result)
        const mockExtractedInfo = {
            bankName: "HDFC Bank",
            loanAmount: { requested: "₹15,00,000" },
            interestRate: "11.5%",
            processingFee: "1%",
            tenure: "10 years"
        };

        // Score each bank based on our comparison factors
        const rankedBanks = this.rankBanks(bankData.educationLoans.banks, mockExtractedInfo);

        return {
            comparison: {
                methodology: "Multi-factor weighted scoring based on interest rates, fees, and features",
                extractedInfo: mockExtractedInfo
            },
            rankings: rankedBanks,
            recommendation: this.generateRecommendation(rankedBanks[0]),
            analysisId
        };
    }

    /**
     * Rank banks based on education loan criteria
     */
    rankBanks(banks, extractedInfo) {
        return banks.map(bank => {
            const loan = bank.educationLoan;
            
            // Calculate score based on weighted factors
            let score = 0;
            
            // Interest rate (25% weight) - lower is better
            const avgRate = (loan.interestRate.min + loan.interestRate.max) / 2;
            score += (15 - avgRate) * 2.5; // Max 25 points
            
            // Processing fee (10% weight) - lower is better
            score += (2 - loan.processingFee.percentage) * 5; // Max 10 points
            
            // Loan amount (20% weight) - higher max is better
            const maxAmount = loan.loanAmount.abroad.max;
            score += Math.min(maxAmount / 1000000, 20); // Max 20 points
            
            // Repayment tenure (15% weight) - longer is better
            score += Math.min(loan.repayment.tenureYears.max, 15); // Max 15 points
            
            // Processing speed (10% weight) - based on features
            const hasQuickProcessing = loan.specialFeatures.some(f => 
                f.toLowerCase().includes('quick') || f.toLowerCase().includes('fast')
            );
            score += hasQuickProcessing ? 10 : 5;
            
            // Special features (15% weight)
            score += Math.min(loan.specialFeatures.length * 2, 15);
            
            // Calculate savings (mock calculation)
            const currentRate = 11.5; // From extracted info
            const potentialSavings = Math.max(0, (currentRate - avgRate) * 15000 * 10 / 100);

            return {
                ...bank,
                score: Math.round(score * 10) / 10,
                rank: 0, // Will be set after sorting
                interestRate: `${loan.interestRate.min}% - ${loan.interestRate.max}%`,
                processingFee: `${loan.processingFee.percentage}%`,
                maxAmount: `₹${(loan.loanAmount.abroad.max / 1000000).toFixed(0)}L`,
                savings: Math.round(potentialSavings),
                pros: loan.pros,
                cons: loan.cons,
                keyFeatures: loan.specialFeatures.slice(0, 3)
            };
        })
        .sort((a, b) => b.score - a.score)
        .map((bank, index) => ({ ...bank, rank: index + 1 }));
    }

    /**
     * Generate recommendation based on top bank
     */
    generateRecommendation(topBank) {
        return {
            topChoice: topBank.name,
            reasoning: `${topBank.name} offers the best overall value with a score of ${topBank.score}/100, potentially saving you ₹${topBank.savings.toLocaleString()} over the loan tenure.`,
            nextSteps: [
                `Visit nearest ${topBank.name} branch with required documents`,
                "Compare final offer terms with your current loan approval",
                "Negotiate processing fee waiver if you have a good relationship with the bank",
                "Consider the processing time in your college admission timeline"
            ],
            keyAdvantages: topBank.pros.slice(0, 3),
            considerations: topBank.cons.slice(0, 2)
        };
    }

    /**
     * Get bank data (local fallback)
     */
    async getBankData() {
        return {
            educationLoans: {
                banks: [
                    {
                        id: "sbi",
                        name: "State Bank of India",
                        educationLoan: {
                            interestRate: { min: 9.15, max: 11.15 },
                            loanAmount: { 
                                domestic: { max: 1500000 },
                                abroad: { max: 30000000 }
                            },
                            processingFee: { percentage: 0.5 },
                            repayment: { tenureYears: { max: 15 } },
                            specialFeatures: [
                                "Tax benefits under Section 80E",
                                "Simple interest during moratorium",
                                "Scholarship facility available",
                                "Online application process"
                            ],
                            pros: ["Lower interest rates", "Government backing", "Wide branch network"],
                            cons: ["Lengthy documentation", "Slower processing time"]
                        }
                    },
                    {
                        id: "hdfc",
                        name: "HDFC Bank",
                        educationLoan: {
                            interestRate: { min: 9.50, max: 13.25 },
                            loanAmount: { 
                                domestic: { max: 2000000 },
                                abroad: { max: 40000000 }
                            },
                            processingFee: { percentage: 1.0 },
                            repayment: { tenureYears: { max: 20 } },
                            specialFeatures: [
                                "Quick processing (7-10 days)",
                                "Digital documentation",
                                "Education loan app",
                                "Pre-approved offers"
                            ],
                            pros: ["Fast approval process", "High loan amounts", "Digital-first approach"],
                            cons: ["Higher processing fees", "Stricter income requirements"]
                        }
                    },
                    {
                        id: "icici",
                        name: "ICICI Bank",
                        educationLoan: {
                            interestRate: { min: 9.50, max: 14.00 },
                            loanAmount: { 
                                domestic: { max: 2000000 },
                                abroad: { max: 50000000 }
                            },
                            processingFee: { percentage: 1.0 },
                            repayment: { tenureYears: { max: 20 } },
                            specialFeatures: [
                                "Instant approval up to ₹1 crore",
                                "Flexible EMI options",
                                "Study abroad specialists",
                                "Visa guidance support"
                            ],
                            pros: ["Very high loan limits", "Instant approval facility", "Strong international presence"],
                            cons: ["Higher interest rates", "Complex documentation for high amounts"]
                        }
                    },
                    {
                        id: "axis",
                        name: "Axis Bank",
                        educationLoan: {
                            interestRate: { min: 10.75, max: 15.20 },
                            loanAmount: { 
                                domestic: { max: 1500000 },
                                abroad: { max: 35000000 }
                            },
                            processingFee: { percentage: 1.0 },
                            repayment: { tenureYears: { max: 15 } },
                            specialFeatures: [
                                "Career guidance and counseling",
                                "Forex card facility",
                                "Study abroad loan specialists"
                            ],
                            pros: ["Specialized study abroad support", "Career counseling services"],
                            cons: ["Higher interest rates", "Lower loan limits for domestic studies"]
                        }
                    },
                    {
                        id: "pnb",
                        name: "Punjab National Bank",
                        educationLoan: {
                            interestRate: { min: 8.85, max: 11.15 },
                            loanAmount: { 
                                domestic: { max: 1000000 },
                                abroad: { max: 30000000 }
                            },
                            processingFee: { percentage: 0.5 },
                            repayment: { tenureYears: { max: 15 } },
                            specialFeatures: [
                                "Lowest processing fees",
                                "Simple application process",
                                "Quick approval for existing customers"
                            ],
                            pros: ["Competitive interest rates", "Low processing fees", "Government bank reliability"],
                            cons: ["Lower maximum loan amounts", "Limited digital services"]
                        }
                    },
                    {
                        id: "kotak",
                        name: "Kotak Mahindra Bank",
                        educationLoan: {
                            interestRate: { min: 10.50, max: 16.00 },
                            loanAmount: { 
                                domestic: { max: 2000000 },
                                abroad: { max: 50000000 }
                            },
                            processingFee: { percentage: 1.5 },
                            repayment: { tenureYears: { max: 20 } },
                            specialFeatures: [
                                "Premium banking experience",
                                "Dedicated relationship manager",
                                "Fast-track approval process"
                            ],
                            pros: ["High loan amounts", "Premium service quality", "Flexible repayment options"],
                            cons: ["Higher interest rates", "Higher processing fees", "Stringent eligibility criteria"]
                        }
                    }
                ]
            }
        };
    }

    /**
     * Get cached analysis result
     */
    getCachedAnalysis(analysisId) {
        return this.analysisCache.get(analysisId);
    }

    /**
     * Generate analysis report for download
     */
    async generateReport(analysisId, format = 'json') {
        const analysis = this.getCachedAnalysis(analysisId);
        if (!analysis) {
            throw new Error('Analysis not found');
        }

        if (format === 'json') {
            return {
                data: analysis,
                filename: `education_loan_analysis_${analysisId}.json`,
                mimeType: 'application/json'
            };
        }

        // For other formats, you could integrate with report generation services
        throw new Error(`Format ${format} not yet supported`);
    }

    /**
     * Check if backend is available
     */
    async checkBackendStatus() {
        try {
            const response = await fetch(`${this.baseURL}/health`, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });
            return response.ok;
        } catch (error) {
            console.log('Backend not available, using local fallback');
            return false;
        }
    }
}

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.EducationLoanAPI = EducationLoanAPI;
}

// Export for Node.js if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EducationLoanAPI;
}

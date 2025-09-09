const { OpenAI } = require('openai');
const axios = require('axios');
const natural = require('natural');
const sentiment = require('sentiment');
const compromise = require('compromise');
const keyword = require('keyword-extractor');
const franc = require('franc');
const { v4: uuidv4 } = require('uuid');
const textstat = require('textstat');

// Compromise plugins for better parsing
compromise.extend(require('compromise-dates'));
compromise.extend(require('compromise-numbers'));

class EnhancedAIService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
    });
    
    this.sentiment = new sentiment();
    
    // Initialize tokenizer
    this.tokenizer = new natural.WordTokenizer();
    
    // Initialize stemmer
    this.stemmer = natural.PorterStemmer;
    
    // Legal domain keywords for better analysis
    this.legalKeywords = [
      'contract', 'agreement', 'clause', 'liability', 'termination', 'breach',
      'penalty', 'damages', 'indemnity', 'warranty', 'guarantee', 'obligation',
      'payment', 'fee', 'interest', 'tenure', 'moratorium', 'collateral',
      'jurisdiction', 'governing law', 'dispute', 'arbitration', 'confidential'
    ];
  }

  // === FREE OPEN-SOURCE ANALYSIS FUNCTIONS ===

  /**
   * Analyze document structure and extract entities using NLP
   */
  async analyzeDocumentStructure(text) {
    const doc = compromise(text);
    
    // Extract dates
    const dates = doc.dates().json().map(d => ({
      text: d.text,
      date: d.date,
      context: this.getContextAroundText(text, d.text)
    }));
    
    // Extract numbers and amounts
    const numbers = doc.numbers().json().map(n => ({
      text: n.text,
      value: n.number,
      context: this.getContextAroundText(text, n.text)
    }));
    
    // Extract money amounts
    const moneyPattern = /[\$₹€£¥]\s*[\d,]+(?:\.\d{2})?|[\d,]+(?:\.\d{2})?\s*(?:rupees?|dollars?|euros?|pounds?|yen|lakh|crore)/gi;
    const moneyAmounts = text.match(moneyPattern) || [];
    
    // Extract percentages
    const percentagePattern = /\d+(?:\.\d+)?\s*%/g;
    const percentages = text.match(percentagePattern) || [];
    
    // Extract people and organizations
    const people = doc.people().json();
    const organizations = doc.organizations().json();
    const places = doc.places().json();
    
    return {
      dates,
      numbers,
      moneyAmounts,
      percentages,
      people,
      organizations,
      places,
      wordCount: text.split(' ').length,
      sentenceCount: text.split(/[.!?]+/).length
    };
  }

  /**
   * Perform sentiment analysis on document
   */
  analyzeSentiment(text) {
    const result = this.sentiment.analyze(text);
    
    let sentimentLevel = 'neutral';
    if (result.score > 2) sentimentLevel = 'positive';
    else if (result.score < -2) sentimentLevel = 'negative';
    
    return {
      score: result.score,
      comparative: result.comparative,
      calculation: result.calculation,
      tokens: result.tokens,
      words: result.words,
      positive: result.positive,
      negative: result.negative,
      level: sentimentLevel
    };
  }

  /**
   * Extract keywords and key phrases
   */
  extractKeywords(text) {
    const keywords = keyword.extract(text, {
      language: 'english',
      remove_digits: false,
      return_changed_case: true,
      remove_duplicates: true
    });
    
    // Filter for legal-relevant terms
    const legalTerms = keywords.filter(word => 
      this.legalKeywords.some(legal => 
        word.toLowerCase().includes(legal.toLowerCase())
      )
    );
    
    return {
      allKeywords: keywords.slice(0, 20), // Top 20 keywords
      legalTerms: legalTerms,
      keywordDensity: keywords.length / text.split(' ').length
    };
  }

  /**
   * Detect document language
   */
  detectLanguage(text) {
    const langCode = franc(text);
    const languageMap = {
      'eng': 'English',
      'hin': 'Hindi',
      'fra': 'French',
      'spa': 'Spanish',
      'deu': 'German',
      'ita': 'Italian',
      'por': 'Portuguese',
      'jpn': 'Japanese',
      'chi': 'Chinese',
      'ara': 'Arabic'
    };
    
    return {
      code: langCode,
      language: languageMap[langCode] || 'Unknown',
      confidence: langCode !== 'und' ? 0.8 : 0.1
    };
  }

  /**
   * Calculate document readability
   */
  calculateReadability(text) {
    try {
      return {
        fleschReading: textstat.fleschReadingEase(text),
        fleschKincaid: textstat.fleschKincaidGrade(text),
        gunningFog: textstat.gunningFog(text),
        smogIndex: textstat.smogIndex(text),
        automatedReadability: textstat.automatedReadabilityIndex(text),
        difficulty: this.getReadabilityLevel(textstat.fleschReadingEase(text))
      };
    } catch (error) {
      return {
        fleschReading: 50,
        difficulty: 'moderate'
      };
    }
  }

  getReadabilityLevel(score) {
    if (score >= 90) return 'very easy';
    if (score >= 80) return 'easy';
    if (score >= 70) return 'fairly easy';
    if (score >= 60) return 'standard';
    if (score >= 50) return 'fairly difficult';
    if (score >= 30) return 'difficult';
    return 'very difficult';
  }

  /**
   * Analyze document risks using pattern matching
   */
  analyzeRisksWithNLP(text) {
    const riskPatterns = {
      high: [
        /unlimited liability/gi,
        /personal guarantee/gi,
        /penalty.*\d+%/gi,
        /immediate termination/gi,
        /liquidated damages/gi,
        /automatic renewal/gi,
        /sole discretion/gi
      ],
      medium: [
        /limitation of liability/gi,
        /governing law/gi,
        /arbitration/gi,
        /confidentiality/gi,
        /notice period/gi,
        /late payment/gi,
        /interest.*\d+%/gi
      ],
      low: [
        /best efforts/gi,
        /reasonable/gi,
        /mutual agreement/gi,
        /standard terms/gi
      ]
    };

    const risks = {
      high: [],
      medium: [],
      low: []
    };

    Object.keys(riskPatterns).forEach(level => {
      riskPatterns[level].forEach(pattern => {
        const matches = text.match(pattern);
        if (matches) {
          matches.forEach(match => {
            risks[level].push({
              pattern: match,
              context: this.getContextAroundText(text, match),
              severity: level
            });
          });
        }
      });
    });

    // Calculate overall risk
    const riskScore = (risks.high.length * 3) + (risks.medium.length * 2) + (risks.low.length * 1);
    let overallRisk = 'low';
    if (riskScore > 8) overallRisk = 'high';
    else if (riskScore > 4) overallRisk = 'medium';

    return {
      overall: overallRisk,
      score: riskScore,
      risks: risks,
      totalFlags: risks.high.length + risks.medium.length + risks.low.length
    };
  }

  /**
   * Get context around a specific text match
   */
  getContextAroundText(fullText, searchText, contextWords = 10) {
    const index = fullText.toLowerCase().indexOf(searchText.toLowerCase());
    if (index === -1) return searchText;
    
    const words = fullText.split(' ');
    const searchWords = searchText.split(' ');
    let wordIndex = -1;
    
    for (let i = 0; i < words.length - searchWords.length + 1; i++) {
      if (words.slice(i, i + searchWords.length).join(' ').toLowerCase() === searchText.toLowerCase()) {
        wordIndex = i;
        break;
      }
    }
    
    if (wordIndex === -1) return searchText;
    
    const start = Math.max(0, wordIndex - contextWords);
    const end = Math.min(words.length, wordIndex + searchWords.length + contextWords);
    
    return words.slice(start, end).join(' ');
  }

  // === FREE API INTEGRATIONS ===

  /**
   * Use Hugging Face API for additional analysis (Free tier available)
   */
  async analyzeWithHuggingFace(text) {
    try {
      if (!process.env.HUGGINGFACE_API_KEY) {
        throw new Error('Hugging Face API key not configured');
      }

      const response = await axios.post(
        'https://api-inference.huggingface.co/models/nlptown/bert-base-multilingual-uncased-sentiment',
        { inputs: text.substring(0, 500) }, // Limit text length
        {
          headers: {
            'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        sentiment: response.data,
        provider: 'huggingface'
      };
    } catch (error) {
      console.warn('Hugging Face API unavailable:', error.message);
      return null;
    }
  }

  /**
   * Use Google Translate API for translation (has free tier)
   */
  async translateWithGoogle(text, targetLanguage = 'hi') {
    try {
      if (!process.env.GOOGLE_TRANSLATE_API_KEY) {
        throw new Error('Google Translate API key not configured');
      }

      const response = await axios.post(
        `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`,
        {
          q: text,
          target: targetLanguage,
          format: 'text'
        }
      );

      return {
        translatedText: response.data.data.translations[0].translatedText,
        detectedLanguage: response.data.data.translations[0].detectedSourceLanguage,
        provider: 'google'
      };
    } catch (error) {
      console.warn('Google Translate API unavailable:', error.message);
      return null;
    }
  }

  /**
   * Use MyMemory API for translation (completely free)
   */
  async translateWithMyMemory(text, targetLanguage = 'hi') {
    try {
      const langMap = {
        'hi': 'hi',
        'en': 'en',
        'es': 'es',
        'fr': 'fr',
        'de': 'de'
      };

      const response = await axios.get(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${langMap[targetLanguage] || targetLanguage}`
      );

      if (response.data.responseStatus === 200) {
        return {
          translatedText: response.data.responseData.translatedText,
          quality: response.data.responseData.match,
          provider: 'mymemory'
        };
      }
      
      throw new Error('Translation failed');
    } catch (error) {
      console.warn('MyMemory translation unavailable:', error.message);
      return null;
    }
  }

  // === ENHANCED ANALYSIS METHODS ===

  /**
   * Comprehensive document analysis combining multiple approaches
   */
  async comprehensiveAnalysis(documentText, persona = 'general') {
    const analysisId = uuidv4();
    
    // 1. Document structure analysis (free, local)
    const structure = await this.analyzeDocumentStructure(documentText);
    
    // 2. Sentiment analysis (free, local)
    const sentimentAnalysis = this.analyzeSentiment(documentText);
    
    // 3. Keyword extraction (free, local)
    const keywords = this.extractKeywords(documentText);
    
    // 4. Language detection (free, local)
    const language = this.detectLanguage(documentText);
    
    // 5. Readability analysis (free, local)
    const readability = this.calculateReadability(documentText);
    
    // 6. Risk analysis with NLP (free, local)
    const riskAnalysis = this.analyzeRisksWithNLP(documentText);
    
    // 7. Try external APIs (fallback to local if unavailable)
    let externalSentiment = null;
    try {
      externalSentiment = await this.analyzeWithHuggingFace(documentText);
    } catch (error) {
      console.log('External sentiment analysis unavailable');
    }
    
    // 8. OpenAI analysis (premium, with fallback)
    let aiAnalysis = null;
    try {
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-api-key-here') {
        aiAnalysis = await this.analyzeWithOpenAI(documentText, persona);
      }
    } catch (error) {
      console.log('OpenAI analysis unavailable, using local analysis');
    }
    
    // 9. Generate comprehensive summary
    const summary = this.generateComprehensiveSummary({
      structure,
      sentiment: sentimentAnalysis,
      keywords,
      language,
      readability,
      risks: riskAnalysis,
      externalSentiment,
      aiAnalysis,
      persona
    });
    
    return {
      id: analysisId,
      timestamp: new Date().toISOString(),
      analysis: {
        summary: summary,
        structure: structure,
        sentiment: sentimentAnalysis,
        keywords: keywords,
        language: language,
        readability: readability,
        risks: riskAnalysis,
        externalAnalysis: externalSentiment,
        aiAnalysis: aiAnalysis
      },
      metadata: {
        processingTime: Date.now(),
        analysisLevel: aiAnalysis ? 'premium' : 'standard',
        persona: persona
      }
    };
  }

  /**
   * Generate comprehensive summary combining all analyses
   */
  generateComprehensiveSummary(analysisData) {
    const { structure, sentiment, keywords, language, readability, risks, aiAnalysis, persona } = analysisData;
    
    // Build summary based on available data
    let summary = `Document Analysis Summary:\n\n`;
    
    // Document basics
    summary += `📄 Document Overview:\n`;
    summary += `- Language: ${language.language} (${language.confidence > 0.7 ? 'confident' : 'uncertain'})\n`;
    summary += `- Length: ${structure.wordCount} words, ${structure.sentenceCount} sentences\n`;
    summary += `- Readability: ${readability.difficulty} (${readability.fleschReading}/100)\n\n`;
    
    // Key findings
    if (structure.moneyAmounts.length > 0) {
      summary += `💰 Financial Terms: ${structure.moneyAmounts.slice(0, 3).join(', ')}\n`;
    }
    
    if (structure.dates.length > 0) {
      summary += `📅 Important Dates: ${structure.dates.length} date(s) found\n`;
    }
    
    if (structure.percentages.length > 0) {
      summary += `📊 Percentages: ${structure.percentages.slice(0, 3).join(', ')}\n`;
    }
    
    summary += `\n🔍 Risk Assessment:\n`;
    summary += `- Overall Risk: ${risks.overall.toUpperCase()}\n`;
    summary += `- Risk Factors Found: ${risks.totalFlags}\n`;
    summary += `- High Risk Items: ${risks.risks.high.length}\n`;
    summary += `- Medium Risk Items: ${risks.risks.medium.length}\n\n`;
    
    // Sentiment analysis
    summary += `😊 Document Sentiment: ${sentiment.level} (${sentiment.score > 0 ? '+' : ''}${sentiment.score})\n`;
    
    // Key terms
    if (keywords.legalTerms.length > 0) {
      summary += `⚖️ Legal Terms: ${keywords.legalTerms.slice(0, 5).join(', ')}\n`;
    }
    
    // AI analysis summary (if available)
    if (aiAnalysis && aiAnalysis.summary) {
      summary += `\n🤖 AI Analysis:\n${aiAnalysis.summary}\n`;
    }
    
    // Persona-specific recommendations
    summary += `\n📋 Recommendations for ${persona}:\n`;
    summary += this.getPersonaSpecificRecommendations(risks, sentiment, persona);
    
    return summary;
  }

  getPersonaSpecificRecommendations(risks, sentiment, persona) {
    let recommendations = '';
    
    switch (persona) {
      case 'student':
        recommendations += `- Review all financial obligations carefully\n`;
        recommendations += `- Ask for clarification on complex legal terms\n`;
        if (risks.overall === 'high') {
          recommendations += `- Consider seeking legal advice before signing\n`;
        }
        break;
        
      case 'business':
        recommendations += `- Assess impact on cash flow and operations\n`;
        recommendations += `- Review liability and indemnity clauses\n`;
        recommendations += `- Check termination and renewal conditions\n`;
        break;
        
      case 'lawyer':
        recommendations += `- Verify governing law and jurisdiction clauses\n`;
        recommendations += `- Review indemnity and limitation of liability terms\n`;
        recommendations += `- Check for any unusual or non-standard provisions\n`;
        break;
        
      case 'senior':
        recommendations += `- Take time to read and understand all terms\n`;
        recommendations += `- Consult with family or trusted advisor\n`;
        if (sentiment.level === 'negative') {
          recommendations += `- Be cautious as document contains concerning language\n`;
        }
        break;
        
      default:
        recommendations += `- Read all terms carefully\n`;
        recommendations += `- Seek professional advice if unsure\n`;
    }
    
    return recommendations;
  }

  // Existing OpenAI methods (fallback when available)
  async analyzeWithOpenAI(documentText, persona) {
    // Use existing OpenAI service methods
    const openaiService = require('./openaiService');
    return await openaiService.analyzeDocument(documentText, persona);
  }

  // Multi-provider translation with fallback
  async translateText(text, targetLanguage = 'hi') {
    // Try MyMemory (free) first
    let translation = await this.translateWithMyMemory(text, targetLanguage);
    
    if (!translation) {
      // Try Google (if configured)
      translation = await this.translateWithGoogle(text, targetLanguage);
    }
    
    if (!translation && process.env.OPENAI_API_KEY) {
      // Fallback to OpenAI
      const openaiService = require('./openaiService');
      const translatedText = await openaiService.translateText(text, targetLanguage);
      translation = { translatedText, provider: 'openai' };
    }
    
    return translation?.translatedText || text;
  }
}

module.exports = new EnhancedAIService();

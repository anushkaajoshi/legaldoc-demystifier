const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const enhancedAiService = require('../services/enhancedAiService');
const openaiService = require('../services/openaiService');

const router = express.Router();

// Enhanced document analysis with multiple AI services
router.post('/analyze-enhanced', async (req, res) => {
  try {
    const { documentId, persona = 'general', analysisLevel = 'comprehensive' } = req.body;

    if (!documentId) {
      return res.status(400).json({ error: 'Document ID is required' });
    }

    // Get document content
    const documentPath = path.join(__dirname, '../uploads', documentId);
    
    if (!await fs.pathExists(documentPath)) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Read document content (this would be extracted text from the uploaded file)
    const documentData = await fs.readJson(`${documentPath}.json`);
    const documentText = documentData.content;

    console.log('📄 Starting enhanced analysis...');
    const startTime = Date.now();

    let analysisResult;

    switch (analysisLevel) {
      case 'comprehensive':
        analysisResult = await enhancedAiService.comprehensiveAnalysis(documentText, persona);
        break;
        
      case 'standard':
        // Use free/local analysis only
        analysisResult = await enhancedAiService.analyzeDocumentStructure(documentText);
        break;
        
      case 'premium':
        // Use OpenAI if available, with enhanced preprocessing
        const structure = await enhancedAiService.analyzeDocumentStructure(documentText);
        const risks = enhancedAiService.analyzeRisksWithNLP(documentText);
        const aiAnalysis = await openaiService.analyzeDocument(documentText, persona);
        
        analysisResult = {
          id: `premium_${Date.now()}`,
          analysis: {
            ...aiAnalysis,
            enhancedStructure: structure,
            enhancedRisks: risks
          }
        };
        break;
        
      default:
        analysisResult = await enhancedAiService.comprehensiveAnalysis(documentText, persona);
    }

    const processingTime = Date.now() - startTime;
    console.log(`✅ Analysis completed in ${processingTime}ms`);

    // Save analysis result
    const analysisDir = path.join(__dirname, '../data/analyses');
    await fs.ensureDir(analysisDir);
    
    const analysisData = {
      ...analysisResult,
      documentId,
      processingTime,
      timestamp: new Date().toISOString()
    };

    await fs.writeJson(path.join(analysisDir, `${analysisResult.id}.json`), analysisData);

    res.json({
      analysisId: analysisResult.id,
      analysis: analysisResult.analysis,
      metadata: {
        processingTime,
        analysisLevel,
        persona,
        capabilities: {
          localNLP: true,
          sentimentAnalysis: true,
          riskDetection: true,
          keywordExtraction: true,
          languageDetection: true,
          readabilityAnalysis: true,
          freeTranslation: true,
          openaiIntegration: !!process.env.OPENAI_API_KEY,
          huggingfaceIntegration: !!process.env.HUGGINGFACE_API_KEY
        }
      }
    });

  } catch (error) {
    console.error('Enhanced analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze document',
      details: error.message 
    });
  }
});

// Compare document with industry standards
router.post('/compare-standards/:analysisId', async (req, res) => {
  try {
    const { analysisId } = req.params;
    const { industry = 'general', documentType = 'contract' } = req.body;

    // Get analysis
    const analysisPath = path.join(__dirname, '../data/analyses', `${analysisId}.json`);
    
    if (!await fs.pathExists(analysisPath)) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const analysisData = await fs.readJson(analysisPath);
    
    // Load industry standards (you would have these as JSON files or database)
    const standardsPath = path.join(__dirname, '../data/standards', `${industry}_${documentType}.json`);
    let standards = {};
    
    try {
      if (await fs.pathExists(standardsPath)) {
        standards = await fs.readJson(standardsPath);
      }
    } catch (error) {
      console.log('No specific standards found, using general standards');
      standards = await fs.readJson(path.join(__dirname, '../data/standards', 'general.json'));
    }

    // Compare analysis with standards
    const comparison = compareWithStandards(analysisData.analysis, standards);

    res.json({
      comparison,
      industry,
      documentType,
      analysisId,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Standards comparison error:', error);
    res.status(500).json({ 
      error: 'Failed to compare with standards',
      details: error.message 
    });
  }
});

// Get analysis summary with multiple perspectives
router.get('/summary/:analysisId', async (req, res) => {
  try {
    const { analysisId } = req.params;
    const { format = 'json', perspective = 'comprehensive' } = req.query;

    // Get analysis
    const analysisPath = path.join(__dirname, '../data/analyses', `${analysisId}.json`);
    
    if (!await fs.pathExists(analysisPath)) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const analysisData = await fs.readJson(analysisPath);
    
    let summary;
    
    switch (perspective) {
      case 'executive':
        summary = generateExecutiveSummary(analysisData.analysis);
        break;
      case 'technical':
        summary = generateTechnicalSummary(analysisData.analysis);
        break;
      case 'risk-focused':
        summary = generateRiskSummary(analysisData.analysis);
        break;
      case 'financial':
        summary = generateFinancialSummary(analysisData.analysis);
        break;
      default:
        summary = analysisData.analysis.summary || 'No summary available';
    }

    if (format === 'pdf') {
      // You could integrate with a PDF generation library here
      return res.status(501).json({ error: 'PDF format not yet implemented' });
    }

    res.json({
      analysisId,
      perspective,
      summary,
      metadata: analysisData.metadata,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Summary generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate summary',
      details: error.message 
    });
  }
});

// Enhanced translation with multiple providers
router.post('/translate-enhanced/:analysisId', async (req, res) => {
  try {
    const { analysisId } = req.params;
    const { targetLanguage = 'hi', section = 'summary', provider = 'auto' } = req.body;

    // Get analysis
    const analysisPath = path.join(__dirname, '../data/analyses', `${analysisId}.json`);
    
    if (!await fs.pathExists(analysisPath)) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const analysisData = await fs.readJson(analysisPath);
    
    // Get text to translate
    let textToTranslate = '';
    switch (section) {
      case 'summary':
        textToTranslate = analysisData.analysis.summary || '';
        break;
      case 'risks':
        textToTranslate = JSON.stringify(analysisData.analysis.risks, null, 2);
        break;
      case 'keywords':
        textToTranslate = analysisData.analysis.keywords?.allKeywords?.join(', ') || '';
        break;
      default:
        textToTranslate = analysisData.analysis.summary || '';
    }

    if (!textToTranslate) {
      return res.status(400).json({ error: 'No content found to translate' });
    }

    let translatedText;
    let usedProvider;

    // Use enhanced translation service with fallback
    translatedText = await enhancedAiService.translateText(textToTranslate, targetLanguage);
    usedProvider = 'enhanced_service';

    res.json({
      translationId: `${analysisId}_${targetLanguage}_${section}_${Date.now()}`,
      translatedText,
      originalText: textToTranslate,
      targetLanguage,
      section,
      provider: usedProvider,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Enhanced translation error:', error);
    res.status(500).json({ 
      error: 'Failed to translate content',
      details: error.message 
    });
  }
});

// Risk assessment with detailed breakdown
router.get('/risks/:analysisId', async (req, res) => {
  try {
    const { analysisId } = req.params;
    const { includeContext = true, severity = 'all' } = req.query;

    // Get analysis
    const analysisPath = path.join(__dirname, '../data/analyses', `${analysisId}.json`);
    
    if (!await fs.pathExists(analysisPath)) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const analysisData = await fs.readJson(analysisPath);
    
    let risks = analysisData.analysis.risks || { risks: { high: [], medium: [], low: [] } };
    
    // Filter by severity if requested
    if (severity !== 'all') {
      const filteredRisks = { high: [], medium: [], low: [] };
      filteredRisks[severity] = risks.risks[severity] || [];
      risks.risks = filteredRisks;
    }
    
    // Add risk mitigation suggestions
    const mitigationSuggestions = generateRiskMitigations(risks);
    
    res.json({
      analysisId,
      riskAssessment: risks,
      mitigationSuggestions,
      riskMatrix: generateRiskMatrix(risks),
      recommendations: generateRiskRecommendations(risks, analysisData.persona),
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Risk assessment error:', error);
    res.status(500).json({ 
      error: 'Failed to assess risks',
      details: error.message 
    });
  }
});

// === HELPER FUNCTIONS ===

function compareWithStandards(analysis, standards) {
  const comparison = {
    overallScore: 0,
    categories: [],
    recommendations: [],
    redFlags: []
  };

  // Compare risk levels
  if (standards.expectedRiskLevel && analysis.risks) {
    const riskComparison = {
      category: 'Risk Assessment',
      expected: standards.expectedRiskLevel,
      actual: analysis.risks.overall,
      score: analysis.risks.overall === standards.expectedRiskLevel ? 100 : 
             (analysis.risks.overall === 'low' && standards.expectedRiskLevel === 'medium') ? 80 : 60
    };
    comparison.categories.push(riskComparison);
  }

  // Add more comparison logic based on your standards
  return comparison;
}

function generateExecutiveSummary(analysis) {
  let summary = 'EXECUTIVE SUMMARY\n\n';
  
  if (analysis.risks) {
    summary += `Risk Level: ${analysis.risks.overall.toUpperCase()}\n`;
    summary += `Key Risk Areas: ${analysis.risks.risks?.high?.length || 0} high-priority items\n\n`;
  }
  
  if (analysis.structure) {
    summary += `Document Complexity: ${analysis.structure.wordCount} words\n`;
    summary += `Financial Terms: ${analysis.structure.moneyAmounts?.length || 0} monetary references\n\n`;
  }
  
  summary += 'RECOMMENDATION: ';
  summary += analysis.risks?.overall === 'high' ? 
    'Seek legal review before proceeding' : 
    'Document appears suitable for standard review process';
    
  return summary;
}

function generateTechnicalSummary(analysis) {
  return `TECHNICAL ANALYSIS\n\nNLP Metrics:\n- Language: ${analysis.language?.language || 'Unknown'}\n- Readability: ${analysis.readability?.difficulty || 'Unknown'}\n- Sentiment: ${analysis.sentiment?.level || 'Unknown'}\n- Keywords Extracted: ${analysis.keywords?.allKeywords?.length || 0}\n- Legal Terms: ${analysis.keywords?.legalTerms?.length || 0}`;
}

function generateRiskSummary(analysis) {
  const risks = analysis.risks || { risks: { high: [], medium: [], low: [] } };
  return `RISK ASSESSMENT\n\nHigh Risk: ${risks.risks.high.length} items\nMedium Risk: ${risks.risks.medium.length} items\nLow Risk: ${risks.risks.low.length} items\n\nOverall Risk: ${risks.overall?.toUpperCase() || 'UNKNOWN'}`;
}

function generateFinancialSummary(analysis) {
  const structure = analysis.structure || {};
  return `FINANCIAL ANALYSIS\n\nMonetary Terms: ${structure.moneyAmounts?.length || 0}\nPercentages: ${structure.percentages?.length || 0}\nImportant Dates: ${structure.dates?.length || 0}`;
}

function generateRiskMitigations(risks) {
  const mitigations = [];
  
  if (risks.risks?.high?.length > 0) {
    mitigations.push({
      priority: 'high',
      action: 'Immediate legal review required',
      timeframe: '1-2 business days'
    });
  }
  
  if (risks.risks?.medium?.length > 0) {
    mitigations.push({
      priority: 'medium',
      action: 'Schedule risk assessment meeting',
      timeframe: '1 week'
    });
  }
  
  return mitigations;
}

function generateRiskMatrix(risks) {
  return {
    impact: {
      high: risks.risks?.high?.length || 0,
      medium: risks.risks?.medium?.length || 0,
      low: risks.risks?.low?.length || 0
    },
    probability: 'Detected based on document patterns',
    mitigation: 'Review recommended clauses'
  };
}

function generateRiskRecommendations(risks, persona) {
  const recommendations = [];
  
  if (risks.overall === 'high') {
    recommendations.push('Seek professional legal advice before signing');
  }
  
  if (persona === 'business') {
    recommendations.push('Assess operational and financial impact');
  }
  
  return recommendations;
}

module.exports = router;

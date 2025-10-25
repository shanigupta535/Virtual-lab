'use client'
import { useState, useEffect } from 'react'
import Navbar from '@/component/Navbar'
export default function Home() {
  const [currentStep, setCurrentStep] = useState(1)
  const [experimentStarted, setExperimentStarted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [sequence, setSequence] = useState('')

  const sampleSequence = 'ATCG GCTA TAGC CTAG GATC CTAG GCTA TAGC CTAG GATC CTAG'

  useEffect(() => {
    // Generate a random DNA sequence when experiment starts
    if (experimentStarted) {
      const bases = ['A', 'T', 'C', 'G']
      let generatedSequence = ''
      for (let i = 0; i < 40; i++) {
        generatedSequence += bases[Math.floor(Math.random() * bases.length)]
        if ((i + 1) % 4 === 0 && i < 39) generatedSequence += ' '
      }
      setSequence(generatedSequence)
    }
  }, [experimentStarted])

  const startExperiment = () => {
    setExperimentStarted(true)
    setCurrentStep(1)
    setShowResults(false)
  }

  const resetExperiment = () => {
    setExperimentStarted(false)
    setCurrentStep(1)
    setShowResults(false)
    setSequence('')
  }

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
      if (currentStep + 1 === 5) {
        setShowResults(true)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      if (currentStep - 1 < 5) {
        setShowResults(false)
      }
    }
  }

  const getStepStatus = (stepNum) => {
    if (stepNum === currentStep) return 'active'
    if (stepNum < currentStep) return 'completed'
    return ''
  }

  const countBases = (base) => {
    if (!sequence) return 0
    return sequence.split('').filter(char => char === base).length
  }

  return (
    <>
      <Navbar />
      
      <div className="container">
        <div className="experiment-header">
          <h2>DNA Sequencing Experiment</h2>
          <p>Simulate the Sanger sequencing method to determine the nucleotide sequence of a DNA sample. Follow the steps below to extract, amplify, and sequence the DNA.</p>
        </div>

        <div className="experiment-container">
          <div className="sequencing-area">
            <h2 className="panel-title">Sequencing Process</h2>
            
            <div className="dna-sample">
              <div className="dna-helix-large">
                <div className="dna-strand"></div>
                {/* DNA bases animation */}
                {[...Array(8)].map((_, i) => (
                  <div 
                    key={i}
                    className="dna-base"
                    style={{
                      top: `${(i * 15) + 10}%`,
                      animationDelay: `${i * 0.5}s`
                    }}
                  ></div>
                ))}
              </div>
            </div>
            
            <div className="sequencer-machine">
              <div className="machine-display">
                <div className="sequence-output">
                  {experimentStarted ? sequence : 'ATCG GCTA TAGC CTAG GATC CTAG GCTA TAGC CTAG'}
                </div>
              </div>
              <div className="machine-controls">
                <div className="control-btn">▶</div>
                <div className="control-btn">❚❚</div>
                <div className="control-btn">■</div>
              </div>
            </div>
            
            <div className="sequencing-steps">
              {[1, 2, 3, 4, 5].map(step => (
                <div key={step} className={`step ${getStepStatus(step)}`}>
                  <div className="step-number">{step}</div>
                  <div className="step-content">
                    <h3>
                      {step === 1 && 'DNA Extraction'}
                      {step === 2 && 'PCR Amplification'}
                      {step === 3 && 'Sequencing Reaction'}
                      {step === 4 && 'Gel Electrophoresis'}
                      {step === 5 && 'Sequence Analysis'}
                    </h3>
                    <p>
                      {step === 1 && 'Isolate DNA from the sample cells'}
                      {step === 2 && 'Amplify the target DNA region'}
                      {step === 3 && 'Perform the sequencing with ddNTPs'}
                      {step === 4 && 'Separate DNA fragments by size'}
                      {step === 5 && 'Read and analyze the DNA sequence'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="control-panel">
            <h2 className="panel-title">Experiment Controls</h2>
            
            <div className="controls">
              <button className="btn" onClick={startExperiment} disabled={experimentStarted}>
                <span>▶</span> Start Experiment
              </button>
              <button className="btn btn-outline" onClick={resetExperiment}>
                <span>↺</span> Reset
              </button>
            </div>
            
            <div className="controls">
              <button className="btn btn-outline" onClick={prevStep} disabled={!experimentStarted || currentStep === 1}>
                <span>◀</span> Previous Step
              </button>
              <button className="btn btn-outline" onClick={nextStep} disabled={!experimentStarted || currentStep === 5}>
                Next Step <span>▶</span>
              </button>
            </div>
            
            <div className={`results-area ${showResults ? 'active' : ''}`}>
              <h3 className="results-title">Sequencing Results</h3>
              <div className="sequence-result">
                {sequence || 'Start the experiment to see results...'}
              </div>
              
              <h4>Base Composition:</h4>
              <div className="base-count">
                <div className="base">
                  <div className="base-color adenine"></div>
                  <span>Adenine (A): <span>{countBases('A')}</span></span>
                </div>
                <div className="base">
                  <div className="base-color thymine"></div>
                  <span>Thymine (T): <span>{countBases('T')}</span></span>
                </div>
                <div className="base">
                  <div className="base-color cytosine"></div>
                  <span>Cytosine (C): <span>{countBases('C')}</span></span>
                </div>
                <div className="base">
                  <div className="base-color guanine"></div>
                  <span>Guanine (G): <span>{countBases('G')}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <p>BioTech Virtual Lab &copy; 2023 | DNA Sequencing Simulation for Educational Purposes</p>
      </footer>
    </>
  )
}
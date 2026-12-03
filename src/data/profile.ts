export const profile = {
  name: 'Jacob de Nobel',
  role: 'Postdoctoral Researcher',
  institution: 'LIACS, Leiden University',
  email: 'j.p.de.nobel@liacs.leidenuniv.nl',
  github: 'https://github.com/jacobdenobel',
  scholar: 'https://scholar.google.com/citations?user=21xtWHIAAAAJ&hl=en',
  orcid: 'https://orcid.org/0000-0003-1169-1962',
  linkedin: 'https://www.linkedin.com/in/jacob-de-nobel-74b6b0139/',
};

export const software = [
  { name: 'Modular CMA-ES', category: 'Optimization algorithms', language: 'C++ · Python', description: 'A configurable framework for building and studying evolution strategies. Combine algorithmic components, investigate their interactions, and configure optimizers for different problems.', contribution: 'Development of the modular framework and research into its components, configuration, and search behaviour.', github: 'https://github.com/IOHprofiler/ModularCMAES', docs: 'https://iohprofiler.github.io/ModularCMAES/', research: '/research/optimization/' },
  { name: 'IOHexperimenter', category: 'Benchmarking infrastructure', language: 'C++ · Python', description: 'Benchmark problems and flexible experiment logging for iterative optimization heuristics. Record both performance and internal algorithm dynamics in reproducible experiments.', contribution: 'Core development of the experiment and logging infrastructure, Python/C++ integration, and scientific software.', github: 'https://github.com/IOHprofiler/IOHexperimenter', docs: 'https://iohprofiler.github.io/IOHexperimenter/', research: '/research/benchmarking/' },
  { name: 'IOHinspector & IOHanalyzer', category: 'Benchmark analysis', language: 'Python · R', description: 'Tools for processing, visualizing, and comparing optimization benchmark data, including anytime analysis of single- and multi-objective algorithms.', contribution: 'Contributions to benchmark-data processing and analysis, and development work on the IOHanalyzer redesign.', github: 'https://github.com/IOHprofiler/IOHinspector', docs: 'https://iohanalyzer.liacs.nl/', research: '/research/benchmarking/' },
  { name: 'PHAST', category: 'Computational auditory modelling', language: 'C++ · Python', description: 'Fast phenomenological simulation of the auditory nerve under electrical stimulation. The PHAST+ model makes long-duration adaptation and accommodation practical to simulate.', contribution: 'Development and calibration of efficient neural adaptation models, alongside the simulation software.', github: 'https://github.com/jacobdenobel/PHAST', research: '/research/auditory-modelling/' },
  { name: 'NeuroVoc', category: 'Model-based sound reconstruction', language: 'Python', description: 'A modular vocoder that reconstructs sound from simulated auditory-nerve activity, linking neural models to audio-based and perceptual evaluation.', contribution: 'Development of the vocoder framework, reconstruction pipeline, and experimental evaluation.', github: 'https://github.com/jacobdenobel/NeuroVoc', research: '/research/auditory-modelling/#listen' },
  { name: 'brucezilany', category: 'Auditory model interface', language: 'C++ · Python', description: 'Python access to the Bruce–Zilany auditory periphery model, supporting simulations of normal-hearing neural responses.', contribution: 'Development of the Python/C++ interface used in computational auditory modelling and NeuroVoc.', github: 'https://github.com/jacobdenobel/brucezilany', research: '/research/auditory-modelling/' },
];

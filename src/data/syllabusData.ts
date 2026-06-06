import { Subject } from '../types';

export const SUBJECTS: Subject[] = [
  {
    id: 'mfai',
    name: 'Mathematical Foundations for AI & DS',
    type: 'theory',
    chapters: [
      {
        id: 'mfai-ch1',
        name: 'Linear Algebra',
        studyHours: 0,
        topics: [
          { id: 'mfai-ch1-t1', name: 'Matrices', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t2', name: 'Elementary Row Operations', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t3', name: 'Row Echelon Form', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t4', name: 'Rank of Matrix', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t5', name: 'Systems of Linear Equations', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t6', name: 'Gauss Elimination', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t7', name: 'Eigenvalues', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t8', name: 'Eigenvectors', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t9', name: 'Diagonalization', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch1-t10', name: 'Quadratic Forms', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'mfai-ch2',
        name: 'Multivariable Calculus',
        studyHours: 0,
        topics: [
          { id: 'mfai-ch2-t1', name: 'Functions of Several Variables', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t2', name: 'Partial Derivatives', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t3', name: 'Higher Order Partial Derivatives', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t4', name: "Euler's Theorem", status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t5', name: 'Chain Rule', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t6', name: 'Jacobians', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t7', name: 'Taylor Series', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t8', name: 'Maxima and Minima', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch2-t9', name: 'Lagrange Multipliers', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'mfai-ch3',
        name: 'Probability & Statistics',
        studyHours: 0,
        topics: [
          { id: 'mfai-ch3-t1', name: 'Probability', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t2', name: 'Conditional Probability', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t3', name: 'Bayes Theorem', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t4', name: 'Random Variables', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t5', name: 'Probability Distributions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t6', name: 'Mean', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t7', name: 'Variance', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t8', name: 'Standard Deviation', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t9', name: 'Correlation', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'mfai-ch3-t10', name: 'Covariance', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'toc',
    name: 'Theory of Computation',
    type: 'theory',
    chapters: [
      {
        id: 'toc-ch1',
        name: 'Fundamentals',
        studyHours: 0,
        topics: [
          { id: 'toc-ch1-t1', name: 'Alphabet', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch1-t2', name: 'Strings', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch1-t3', name: 'Languages', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch1-t4', name: 'Language Operations', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'toc-ch2',
        name: 'Finite Automata',
        studyHours: 0,
        topics: [
          { id: 'toc-ch2-t1', name: 'Finite Automata', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t2', name: 'DFA', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t3', name: 'NFA', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t4', name: 'ε-NFA', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t5', name: 'NFA to DFA Conversion', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t6', name: 'DFA Minimization', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t7', name: 'Equivalence of FSM', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t8', name: 'Moore Machine', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch2-t9', name: 'Mealy Machine', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'toc-ch3',
        name: 'Regular Languages',
        studyHours: 0,
        topics: [
          { id: 'toc-ch3-t1', name: 'Regular Expressions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch3-t2', name: 'RE to FA Conversion', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch3-t3', name: 'FA to RE Conversion', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch3-t4', name: "Arden's Theorem", status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch3-t5', name: 'Pumping Lemma', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch3-t6', name: 'Closure Properties', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'toc-ch4',
        name: 'Context Free Grammar',
        studyHours: 0,
        topics: [
          { id: 'toc-ch4-t1', name: 'CFG', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch4-t2', name: 'Parse Trees', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch4-t3', name: 'Ambiguity', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch4-t4', name: 'CNF', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch4-t5', name: 'GNF', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'toc-ch4-t6', name: 'PDA', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'ds',
    name: 'Data Structures',
    type: 'theory',
    chapters: [
      { id: 'ds-ch1', name: 'Introduction', studyHours: 0, topics: [
        { id: 'ds-ch1-t1', name: 'Introduction', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        { id: 'ds-ch1-t2', name: 'Time Complexity', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        { id: 'ds-ch1-t3', name: 'Space Complexity', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch2', name: 'Arrays', studyHours: 0, topics: [
        { id: 'ds-ch2-t1', name: 'Arrays', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch3', name: 'Linked Lists', studyHours: 0, topics: [
        { id: 'ds-ch3-t1', name: 'Linked Lists', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch4', name: 'Stack', studyHours: 0, topics: [
        { id: 'ds-ch4-t1', name: 'Stack', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch5', name: 'Queue', studyHours: 0, topics: [
        { id: 'ds-ch5-t1', name: 'Queue', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch6', name: 'Trees', studyHours: 0, topics: [
        { id: 'ds-ch6-t1', name: 'Trees', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch7', name: 'Graphs', studyHours: 0, topics: [
        { id: 'ds-ch7-t1', name: 'Graphs', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch8', name: 'Hashing', studyHours: 0, topics: [
        { id: 'ds-ch8-t1', name: 'Hashing', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch9', name: 'Searching', studyHours: 0, topics: [
        { id: 'ds-ch9-t1', name: 'Searching', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'ds-ch10', name: 'Sorting', studyHours: 0, topics: [
        { id: 'ds-ch10-t1', name: 'Sorting', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
    ]
  },
  {
    id: 'dbms',
    name: 'DBMS',
    type: 'theory',
    chapters: [
      {
        id: 'dbms-ch1',
        name: 'Introduction to DBMS',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch1-t1', name: 'Introduction to DBMS', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch1-t2', name: 'File System vs DBMS', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch1-t3', name: 'Advantages of DBMS', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch1-t4', name: 'Types of DBMS', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch2',
        name: 'Database Architecture',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch2-t1', name: 'Database Architecture', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch2-t2', name: 'Three Schema Architecture', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch2-t3', name: 'Data Independence', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch3',
        name: 'ER Model',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch3-t1', name: 'ER Model', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch3-t2', name: 'Entity', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch3-t3', name: 'Attributes', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch3-t4', name: 'Relationships', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch3-t5', name: 'Cardinality', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch4',
        name: 'Relational Model',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch4-t1', name: 'Relational Model', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch4-t2', name: 'Keys', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-ch4-t3', name: 'Constraints', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch5',
        name: 'Relational Algebra',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch5-t1', name: 'Relational Algebra', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch6',
        name: 'SQL',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch6-t1', name: 'SQL', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch7',
        name: 'Functional Dependency',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch7-t1', name: 'Functional Dependency', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch8',
        name: 'Normalization',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch8-t1', name: 'Normalization', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch9',
        name: 'Transactions',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch9-t1', name: 'Transactions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      {
        id: 'dbms-ch10',
        name: 'Concurrency Control',
        studyHours: 0,
        topics: [
          { id: 'dbms-ch10-t1', name: 'Concurrency Control', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'cfo',
    name: 'Computational Fundamentals for Optimization',
    type: 'theory',
    chapters: [
      {
        id: 'cfo-ch1',
        name: 'Introduction to Optimization',
        studyHours: 0,
        topics: [
          { id: 'cfo-ch1-t1', name: 'Introduction to Optimization', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cfo-ch1-t2', name: 'Objective Functions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cfo-ch1-t3', name: 'Constraints', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      },
      { id: 'cfo-ch2', name: 'Linear Programming', studyHours: 0, topics: [
        { id: 'cfo-ch2-t1', name: 'Linear Programming', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'cfo-ch3', name: 'Graphical Method', studyHours: 0, topics: [
        { id: 'cfo-ch3-t1', name: 'Graphical Method', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'cfo-ch4', name: 'Simplex Method', studyHours: 0, topics: [
        { id: 'cfo-ch4-t1', name: 'Simplex Method', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'cfo-ch5', name: 'Transportation Problems', studyHours: 0, topics: [
        { id: 'cfo-ch5-t1', name: 'Transportation Problems', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'cfo-ch6', name: 'Assignment Problems', studyHours: 0, topics: [
        { id: 'cfo-ch6-t1', name: 'Assignment Problems', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
    ]
  },
  {
    id: 'econ',
    name: 'Economics',
    type: 'theory',
    chapters: [
      { id: 'econ-ch1', name: 'Demand and Supply', studyHours: 0, topics: [
        { id: 'econ-ch1-t1', name: 'Demand and Supply', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'econ-ch2', name: 'Market Structures', studyHours: 0, topics: [
        { id: 'econ-ch2-t1', name: 'Market Structures', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'econ-ch3', name: 'Cost Analysis', studyHours: 0, topics: [
        { id: 'econ-ch3-t1', name: 'Cost Analysis', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'econ-ch4', name: 'National Income', studyHours: 0, topics: [
        { id: 'econ-ch4-t1', name: 'National Income', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'econ-ch5', name: 'Inflation', studyHours: 0, topics: [
        { id: 'econ-ch5-t1', name: 'Inflation', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
      { id: 'econ-ch6', name: 'Economic Policies', studyHours: 0, topics: [
        { id: 'econ-ch6-t1', name: 'Economic Policies', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
      ]},
    ]
  },
  {
    id: 'java-lab',
    name: 'Java Lab',
    type: 'lab',
    chapters: [
      {
        id: 'java-lab-ch1',
        name: 'Java Fundamentals',
        studyHours: 0,
        topics: [
          { id: 'java-lab-ch1-t1', name: 'Basics', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t2', name: 'Input Output', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t3', name: 'Conditional Statements', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t4', name: 'Loops', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t5', name: 'Arrays', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t6', name: 'Strings', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t7', name: 'Classes and Objects', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t8', name: 'Inheritance', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t9', name: 'Polymorphism', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t10', name: 'Exception Handling', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'java-lab-ch1-t11', name: 'File Handling', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'unix-lab',
    name: 'Unix Lab',
    type: 'lab',
    chapters: [
      {
        id: 'unix-lab-ch1',
        name: 'Unix Fundamentals',
        studyHours: 0,
        topics: [
          { id: 'unix-lab-ch1-t1', name: 'Linux Commands', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t2', name: 'File Management', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t3', name: 'Permissions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t4', name: 'Shell Scripting', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t5', name: 'Variables', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t6', name: 'Conditions', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t7', name: 'Loops', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'unix-lab-ch1-t8', name: 'Process Management', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'dbms-lab',
    name: 'DBMS Lab',
    type: 'lab',
    chapters: [
      {
        id: 'dbms-lab-ch1',
        name: 'DBMS Operations',
        studyHours: 0,
        topics: [
          { id: 'dbms-lab-ch1-t1', name: 'DDL Commands', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t2', name: 'DML Commands', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t3', name: 'Constraints', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t4', name: 'Joins', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t5', name: 'Nested Queries', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t6', name: 'Views', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'dbms-lab-ch1-t7', name: 'Triggers', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  },
  {
    id: 'cp',
    name: 'Competitive Programming',
    type: 'lab',
    chapters: [
      {
        id: 'cp-ch1',
        name: 'CP Fundamentals',
        studyHours: 0,
        topics: [
          { id: 'cp-ch1-t1', name: 'Time Complexity', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t2', name: 'Arrays', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t3', name: 'Strings', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t4', name: 'Sorting', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t5', name: 'Searching', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t6', name: 'Recursion', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t7', name: 'STL', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t8', name: 'Greedy', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t9', name: 'Binary Search', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
          { id: 'cp-ch1-t10', name: 'Basic Dynamic Programming', status: 'not-started', studyHours: 0, problemsSolved: 0, revisionCount: 0, notes: '' },
        ]
      }
    ]
  }
];

export const MOTIVATIONAL_QUOTES = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "It always seems impossible until it's done. - Nelson Mandela",
  "Your limitation—it's only your imagination. Push boundaries, extend your RANGE.",
  "Great things never came from comfort zones.",
  "Dream it. Wish it. Do it. Make it real.",
  "Success doesn't just find you. You have to go out and get it.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don't stop when you're tired. Stop when you're done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
];

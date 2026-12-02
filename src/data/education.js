export const educationData = {
  degrees: [
    {
      id: 'bsc-cse',
      level: 'Undergraduate Degree',
      period: 'Expected Graduation: 2027',
      degree: 'BSc in Computer Science and Engineering',
      institution: 'Southeast University',
      department: 'Department of Computer Science and Engineering',
      details: [
        { label: 'Current CGPA', value: '3.50 / 4.00' },
        { label: 'Expected Graduation', value: '2027' },
        { label: 'Location', value: 'Dhaka, Bangladesh' },
        { label: 'Academic Status', value: 'Ongoing Undergraduate' }
      ],
      isPlaceholder: false,
      note: 'Core coursework spans algorithms, data structures, artificial intelligence, machine learning, and software engineering.'
    },
    {
      id: 'ssc',
      level: 'Secondary School Certificate (SSC)',
      period: '[Passing Year Placeholder]',
      degree: 'Secondary School Certificate — Science',
      institution: '[School Name Placeholder — Update in src/data/education.js]',
      department: '[Education Board Placeholder]',
      details: [
        { label: 'Board', value: '[Board Placeholder]' },
        { label: 'Passing Year', value: '[Year Placeholder]' },
        { label: 'Result / GPA', value: '[GPA Placeholder]' },
        { label: 'Group', value: 'Science' }
      ],
      isPlaceholder: true,
      note: 'Editable placeholder: add verified SSC institution, board, passing year, and GPA in src/data/education.js.'
    }
  ],
  overallCgpa: '3.50 / 4.00',
  semesterResultsNote:
    'Editable academic record template in src/data/education.js. Replace placeholder semester entries with official transcript grades and credit totals.',
  semesterResults: [
    {
      id: 'sem-1',
      semester: 'Semester 1',
      termLabel: '[Term / Year Placeholder]',
      credits: '[Credits Placeholder]',
      sgpa: '[SGPA Placeholder]',
      status: 'Placeholder — Update Transcript'
    },
    {
      id: 'sem-2',
      semester: 'Semester 2',
      termLabel: '[Term / Year Placeholder]',
      credits: '[Credits Placeholder]',
      sgpa: '[SGPA Placeholder]',
      status: 'Placeholder — Update Transcript'
    },
    {
      id: 'sem-3',
      semester: 'Semester 3',
      termLabel: '[Term / Year Placeholder]',
      credits: '[Credits Placeholder]',
      sgpa: '[SGPA Placeholder]',
      status: 'Placeholder — Update Transcript'
    },
    {
      id: 'sem-4',
      semester: 'Semester 4',
      termLabel: '[Term / Year Placeholder]',
      credits: '[Credits Placeholder]',
      sgpa: '[SGPA Placeholder]',
      status: 'Placeholder — Update Transcript'
    },
    {
      id: 'sem-current',
      semester: 'Cumulative Standing',
      termLabel: 'BSc in CSE (Through Current Term)',
      credits: '[Total Credits Placeholder]',
      sgpa: '3.50 / 4.00',
      status: 'Verified CGPA'
    }
  ]
};

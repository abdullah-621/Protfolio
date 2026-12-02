import SectionTitle from '../components/SectionTitle';
import { educationData } from '../data/education';

export default function SemesterResults() {
  return (
    <section id="semester-results" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="07. Semester Results"
          title="Academic Transcript Overview"
          subtitle={educationData.semesterResultsNote}
        />

        <div className="results-header-bar">
          <div>
            <strong style={{ display: 'block', fontSize: '1.05rem', fontFamily: 'var(--font-display)' }}>
              BSc in Computer Science and Engineering — Southeast University
            </strong>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Expected Graduation: 2027
            </span>
          </div>

          <div className="results-summary-stat">
            <span className="results-summary-label">Overall CGPA:</span>
            <span className="results-summary-value tabular-nums">{educationData.overallCgpa}</span>
          </div>
        </div>

        <div className="table-scroll">
          <table className="results-table">
            <thead>
              <tr>
                <th scope="col">Semester</th>
                <th scope="col">Term / Year</th>
                <th scope="col">Credits Completed</th>
                <th scope="col">SGPA / CGPA</th>
                <th scope="col">Record Status</th>
              </tr>
            </thead>
            <tbody>
              {educationData.semesterResults.map((row) => (
                <tr key={row.id}>
                  <td style={{ fontWeight: 600 }}>{row.semester}</td>
                  <td className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    {row.termLabel}
                  </td>
                  <td className="mono">{row.credits}</td>
                  <td className="mono" style={{ color: 'var(--highlight)', fontWeight: 600 }}>
                    {row.sgpa}
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

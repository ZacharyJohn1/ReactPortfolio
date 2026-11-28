export default function Work({ work, education, skills }) {
  return (
    <section className="section wrap" id="work">
      <h2>Work</h2>

      {work.length > 0 && (
        <ol className="timeline">
          {work.map((job) => (
            <li
              key={`${job.company}-${job.title}`}
              className={job.placeholder ? 'timeline__item is-placeholder' : 'timeline__item'}
            >
              <p className="timeline__dates">{job.dates}</p>
              <div>
                <h3>{job.title}</h3>
                <p className="timeline__where">
                  {job.company}
                  {job.location ? `, ${job.location}` : ''}
                </p>
                {job.points?.length > 0 && (
                  <ul className="timeline__points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="facts">
        {education.length > 0 && (
          <div>
            <h3 className="facts__heading">Education</h3>
            <ul className="facts__list">
              {education.map((item) => (
                <li key={item.school}>
                  <strong>{item.credential}</strong>
                  <span>
                    {item.school}, {item.location}
                    {item.dates ? `, ${item.dates}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <h3 className="facts__heading">Skills</h3>
            <ul className="facts__list">
              {skills.map((group) => (
                <li key={group.group}>
                  <strong>{group.group}</strong>
                  <span>{group.items.join(', ')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

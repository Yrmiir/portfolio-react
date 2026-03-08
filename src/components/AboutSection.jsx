import { aboutItems, toolGroups } from '../data.js'

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h3>Познакомимся поближе?</h3>
        <h2>Кто я и чем занимаюсь</h2>
        <div className="about__card">
          <ul className="about__list">
            {aboutItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="about__tools">
            <p>Что использую в проектах</p>
            {toolGroups.map((group) => (
              <div className="about__tools-group" key={group.title}>
                <p className="text-accent">{group.title}</p>
                <div className="about__icons">
                  {group.tools.map((tool) => (
                    <span className="about__icon" key={tool.name}>
                      <img src={tool.icon} alt={tool.alt} />
                      <span className="text-small">{tool.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

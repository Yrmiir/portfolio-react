import { useEffect, useState } from 'react'
import { projectsData } from '../data.js'
import ProjectCard from './ProjectCard.jsx'

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [viewerImage, setViewerImage] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') {
        return
      }

      if (viewerImage) {
        setViewerImage(null)
        return
      }

      if (selectedProject) {
        setSelectedProject(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, viewerImage])

  useEffect(() => {
    const isLocked = Boolean(selectedProject || viewerImage)

    document.body.classList.toggle('modal-open', isLocked)

    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [selectedProject, viewerImage])

  const closeModal = () => {
    setViewerImage(null)
    setSelectedProject(null)
  }

  const closeViewer = () => {
    setViewerImage(null)
  }

  return (
    <>
      <section id="portfolio" className="projects">
        <div className="container">
          <h2>Здесь я собрал свои актуальные проекты</h2>
          <ul className="projects__grid">
            {projectsData.map((project) => (
              <ProjectCard
                key={project.id}
                image={project.image}
                imageAlt={project.imageAlt}
                tags={project.tags}
                title={project.title}
                ariaLabel={`Открыть скриншоты проекта «${project.title}»`}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </ul>
        </div>
      </section>

      <div
        className={`project-modal${selectedProject ? ' is-open' : ''}`}
        id="project-modal"
        aria-hidden={!selectedProject}
      >
        <div className="project-modal__backdrop" onClick={closeModal} data-modal-close></div>
        <div
          className="project-modal__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            className="project-modal__close"
            type="button"
            onClick={closeModal}
            aria-label="Закрыть модальное окно"
          >
            ×
          </button>

          <h3 className="project-modal__title" id="project-modal-title">
            {selectedProject?.title}
          </h3>

          <ul className="project-modal__gallery" id="project-modal-gallery">
            {selectedProject?.screens.length ? (
              selectedProject.screens.map((screen, index) => (
                <li className="project-modal__item" key={screen}>
                  <img
                    className="project-modal__image"
                    src={screen}
                    alt={`${selectedProject.title}: скриншот ${index + 1}`}
                    loading="lazy"
                    onClick={() =>
                      setViewerImage({
                        src: screen,
                        alt: `${selectedProject.title}: скриншот ${index + 1}`,
                      })
                    }
                  />
                </li>
              ))
            ) : (
              <li className="project-modal__empty">
                Скриншоты для этого проекта пока не добавлены.
              </li>
            )}
          </ul>
        </div>
      </div>

      <div
        className={`screen-viewer${viewerImage ? ' is-open' : ''}`}
        id="screen-viewer"
        aria-hidden={!viewerImage}
      >
        <div className="screen-viewer__backdrop" onClick={closeViewer} data-viewer-close></div>
        <div className="screen-viewer__dialog" role="dialog" aria-modal="true">
          <button
            className="screen-viewer__close"
            type="button"
            onClick={closeViewer}
            aria-label="Закрыть просмотр скриншота"
          >
            ×
          </button>
          {viewerImage ? (
            <img
              className="screen-viewer__image"
              id="screen-viewer-image"
              src={viewerImage.src}
              alt={viewerImage.alt}
            />
          ) : null}
        </div>
      </div>
    </>
  )
}
